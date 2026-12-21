package io.github.de098.gasolineras

import android.content.Context
import java.io.IOException
import java.io.Reader
import java.net.HttpURLConnection
import java.net.URL
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.zip.GZIPInputStream

/**
 * Dónde y cómo se piden los precios al Ministerio.
 *
 * 19-dic-2026: el Ministerio movió el servicio de sedeaplicaciones.minetur.gob.es (da 503) a
 * energia.serviciosmin.gob.es, que a ratos contesta con la lista de ahora vacía. Por eso:
 *  1. La dirección no va fija: el Geoportal oficial dice cuál es la vigente (se pregunta cada hora y, además, en
 *     cuanto ninguna dirección da precios). Si la vuelven a cambiar, la app la sigue sola. Además se prueban la
 *     conocida y la antigua.
 *  2. Si ninguna da los precios de ahora (20-dic: la lista sale vacía), los PRECIOS DE AHORA de los 5 combustibles
 *     de siempre salen de la búsqueda del mapa del Geoportal (busquedaEstacionesMapa: id = IDEESS, precio y
 *     posición; 1,5 MB por combustible, toda España). Nombre, dirección y horario salen de la ficha del último día
 *     cerrado (archivo histórico, ayer o anteayer, 12 MB): se baja como mucho una vez al día y si no, se reutiliza
 *     lo guardado. Los combustibles poco comunes se quedan con el precio de la ficha.
 *  3. Si el Geoportal tampoco da precios, quedan los del último día cerrado. Su fecha va SIN hora («18/12/2026») y
 *     fechaCorta la enseña como «precios del 18/12 (el Ministerio no da los de hoy)». Si los de ese día ya están
 *     guardados, no se vuelven a bajar (SinNovedad) y se sigue enseñando lo guardado tal cual.
 */
object Ministerio {
    private const val GEOPORTAL = "https://geoportalgasolineras.es/rest/properties/urlSedeAplicaciones"
    private const val MAPA = "https://geoportalgasolineras.es/rest/busquedaEstacionesMapa"
    /** Número de producto del Geoportal de los 5 combustibles de siempre (95, 98, diésel, diésel+, GLP), en el orden de Datos.CLAVES. */
    private val PRODUCTOS = intArrayOf(1, 3, 4, 5, 17)
    private const val CONOCIDA = "https://energia.serviciosmin.gob.es"
    private const val ANTIGUA = "https://sedeaplicaciones.minetur.gob.es"
    private const val RUTA = "/ServiciosRESTCarburantes/PreciosCarburantes/"
    private const val CADA_CUANTO = 60L * 60 * 1000               // preguntar al Geoportal cada hora
    private const val SI_FALLA = 5L * 60 * 1000                   // y si nada da precios, otra vez (como mucho cada 5 min)
    private const val VIGENCIA_OTRO_DIA = 15L * 60 * 1000         // con precios de ayer, mirar cada 15 min si ya están los de ahora

    /**
     * No hay precios nuevos, pero no es un fallo: el Ministerio sigue sin dar los de ahora y los del último día
     * cerrado ya están guardados. Se enseña lo guardado sin «sin red» ni «web caída».
     */
    class SinNovedad : Exception("sin precios nuevos")

    /** Cuánto vale lo guardado: con precios de ayer se mira cada 15 min si ya están los de ahora (es poco: unos bytes). */
    fun vigencia(fecha: String, normal: Long): Long = if (deOtroDia(fecha)) minOf(normal, VIGENCIA_OTRO_DIA) else normal

    /** Fecha sin hora = precios de un día cerrado (el archivo histórico), no los de ahora. */
    fun deOtroDia(fecha: String): Boolean = Regex("^\\d+/\\d+/\\d+$").matches(fecha.trim())

    /** Direcciones a probar, en orden y sin repetir: la que anuncia el Geoportal, la conocida y la antigua. */
    private fun bases(c: Context, fallo: Boolean = false): List<String> {
        val p = c.getSharedPreferences("gasolineras", Context.MODE_PRIVATE)
        var dir = p.getString("min_dir", "") ?: ""
        val hace = System.currentTimeMillis() - p.getLong("min_dir_t", 0)
        if (hace > CADA_CUANTO || (fallo && hace > SI_FALLA)) {
            try {
                val con = URL(GEOPORTAL).openConnection() as HttpURLConnection
                try {
                    con.connectTimeout = 8000; con.readTimeout = 8000
                    if (con.responseCode == 200) {
                        val t = con.inputStream.bufferedReader().use { it.readText() }
                        val m = Regex("<urlSedeAplicaciones>\\s*(https://[^<\\s]+?)/?\\s*</urlSedeAplicaciones>").find(t)
                        val u = m?.groupValues?.get(1) ?: ""
                        // solo direcciones del Gobierno (.gob.es): nunca se manda la petición a cualquier sitio
                        if (Regex("^https://[a-z0-9.-]+\\.gob\\.es$").matches(u)) dir = u
                        // contestó: hasta la próxima vez vale lo que diga (o lo guardado si no trae nada válido)
                        p.edit().putString("min_dir", dir).putLong("min_dir_t", System.currentTimeMillis()).apply()
                    }
                } finally { con.disconnect() }
            } catch (_: Exception) { /* sin Geoportal: se usa la guardada y las de siempre */ }
        }
        return listOf(dir, CONOCIDA, ANTIGUA).filter { it.isNotEmpty() }.distinct()
    }

    /**
     * Baja los precios de toda España. leer() recibe el JSON (ya sin gzip ni BOM) y devuelve la lista y la fecha.
     * guardada / guardadas: fecha y lista de lo que ya hay en el móvil ("" y null si nada): los precios de ayer no
     * sustituyen a otros más nuevos, y la lista sirve de ficha de las gasolineras para los precios del Geoportal.
     * Errores: si ninguna dirección contesta, el fallo de conexión tal cual (IOException); si contestan pero sin
     * precios, ErrorUsuario (la web del Ministerio falla, no el móvil).
     */
    fun bajar(c: Context, guardada: String, guardadas: List<Est>?, leer: (Reader) -> Pair<List<Est>, String>): Pair<List<Est>, String> {
        val contestan = ArrayList<String>()
        val probadas = ArrayList<String>()
        var conexion: Exception? = null
        var codigo = 0
        // 1) precios de ahora; si ninguna dirección los da, se vuelve a preguntar al Geoportal por si la han cambiado
        for (fallo in listOf(false, true)) {
            if (fallo && contestan.isEmpty()) break   // no contesta nada: es la conexión del móvil, no una dirección nueva
            for (b in bases(c, fallo)) {
                if (b in probadas) continue
                probadas += b
                try {
                    val r = pedir(b + RUTA + "EstacionesTerrestres/", leer) { contestan += b }
                    if (r.first.isNotEmpty()) return r
                } catch (e: CodigoHttp) { codigo = e.codigo
                } catch (e: Exception) { if (b !in contestan) conexion = e }   // si contestó, era una respuesta rara: a por la siguiente
            }
        }
        if (contestan.isEmpty()) throw (conexion ?: IOException("sin conexión"))
        // 2) ficha de las gasolineras: la del último día cerrado, bajada como mucho una vez al día
        val p = c.getSharedPreferences("gasolineras", Context.MODE_PRIVATE)
        val hoy = LocalDate.now()
        val fichaDe = try { LocalDate.parse(p.getString("min_ficha", "") ?: "") } catch (_: Exception) { null }
        var ficha: List<Est>? = null
        var diaFicha: LocalDate? = null
        if (guardadas.isNullOrEmpty() || fichaDe == null || fichaDe.isBefore(hoy.minusDays(1))) {
            loop@ for (dias in 1L..2L) {
                val dia = hoy.minusDays(dias)
                if (fichaDe != null && !dia.isAfter(fichaDe) && !guardadas.isNullOrEmpty()) break   // la guardada ya es igual de nueva
                for (b in contestan) {
                    try {
                        val r = pedir(b + RUTA + "EstacionesTerrestresHist/" + dia.format(DateTimeFormatter.ofPattern("dd-MM-yyyy")), leer) {}
                        if (r.first.isNotEmpty()) {
                            ficha = r.first; diaFicha = dia
                            p.edit().putString("min_ficha", dia.toString()).apply()
                            break@loop
                        }
                    } catch (_: Exception) {}
                }
            }
        }
        val base = ficha ?: guardadas
        // 3) precios de ahora del Geoportal sobre la ficha
        if (!base.isNullOrEmpty()) {
            val ahora = preciosMapa()
            if (ahora != null) {
                val lista = base.map { e ->
                    val pr = e.precios.copyOf()
                    // no sale en la lista de ese combustible = no lo vende; si esa lista no llegó, queda el precio de la ficha
                    for (i in PRODUCTOS.indices) if (ahora[i].isNotEmpty()) pr[i] = ahora[i][e.id] ?: 0.0
                    Est(e.id, e.rotulo, e.dir, e.loc, e.horario, e.lat, e.lon, pr)
                }.filter { e -> e.precios.any { it > 0 } }
                if (lista.isNotEmpty())
                    return Pair(lista, java.time.LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss")))
            }
        }
        // 4) sin Geoportal: los precios del último día cerrado
        val f = ficha; val d = diaFicha
        if (f != null && d != null && mejorQue(d, guardada)) return Pair(f, d.format(DateTimeFormatter.ofPattern("dd/MM/yyyy")))
        // lo guardado es de estos últimos días: se enseña tal cual; si es más viejo, que se vea el aviso de fallo
        if (!guardadas.isNullOrEmpty() && !mejorQue(hoy.minusDays(2), guardada)) throw SinNovedad()
        throw ErrorUsuario(if (codigo != 0) Datos.s(R.string.err_ministerio, codigo) else Datos.s(R.string.err_vacia))
    }

    /**
     * Precios de ahora del Geoportal para los 5 combustibles de siempre, pedidos a la vez: por cada uno, IDEESS → precio.
     * null si no llega ninguno; si falla solo alguno, su mapa va vacío (y ese combustible se queda con el de la ficha).
     */
    private fun preciosMapa(): List<Map<String, Double>>? {
        val hilos = java.util.concurrent.Executors.newFixedThreadPool(PRODUCTOS.size)
        try {
            val tareas = PRODUCTOS.map { prod -> hilos.submit<Map<String, Double>?> { try { mapa(prod) } catch (_: Exception) { null } } }
            // el que no llegue se pide otra vez: si no, ese combustible saldría con el precio viejo y la hora de ahora
            val r = tareas.map { it.get() }.let { a ->
                if (a.all { it.isNullOrEmpty() }) a
                else a.mapIndexed { i, m -> if (m.isNullOrEmpty()) try { mapa(PRODUCTOS[i]) } catch (_: Exception) { null } else m }
            }
            if (r.all { it.isNullOrEmpty() }) return null
            return r.map { it ?: emptyMap() }
        } finally { hilos.shutdownNow() }
    }

    /** Lista del mapa del Geoportal de un combustible para toda España: {"estaciones":{"listaEstaciones":[{"id":1,"precio":1.349,…}]}}. */
    private fun mapa(producto: Int): Map<String, Double> {
        val filtro = org.json.JSONObject().put("tipoEstacion", "EESS").put("idProducto", producto)
            .put("idProvincia", org.json.JSONObject.NULL).put("idMunicipio", org.json.JSONObject.NULL).put("rotulo", "")
            .put("eessEconomicas", false).put("conPlanesDescuento", false).put("horarioInicial", "").put("horarioFinal", "")
            .put("calle", "").put("numero", "").put("codPostal", "").put("tipoVenta", org.json.JSONObject.NULL)
            .put("tipoServicio", org.json.JSONObject.NULL).put("idOperador", org.json.JSONObject.NULL).put("nombrePlan", "")
            .put("idTipoDestinatario", org.json.JSONObject.NULL).put("x0", "").put("y0", "").put("x1", "").put("y1", "")
        val con = URL(MAPA).openConnection() as HttpURLConnection
        try {
            con.connectTimeout = 15000
            con.readTimeout = 60000
            con.requestMethod = "POST"
            con.doOutput = true
            con.setRequestProperty("Content-Type", "application/json; charset=UTF-8")
            con.setRequestProperty("Accept", "application/json")   // sin esto contesta en XML
            con.outputStream.use { it.write(filtro.toString().toByteArray(Charsets.UTF_8)) }
            if (con.responseCode != 200) throw CodigoHttp(con.responseCode)
            val r = HashMap<String, Double>(12000)
            android.util.JsonReader(java.io.InputStreamReader(java.io.BufferedInputStream(con.inputStream), Charsets.UTF_8)).use { jr ->
                jr.beginObject()
                while (jr.hasNext()) {
                    if (jr.nextName() != "estaciones") { jr.skipValue(); continue }
                    jr.beginObject()
                    while (jr.hasNext()) {
                        if (jr.nextName() != "listaEstaciones") { jr.skipValue(); continue }
                        jr.beginArray()
                        while (jr.hasNext()) {
                            var id = ""; var precio = 0.0
                            jr.beginObject()
                            while (jr.hasNext()) {
                                when (jr.nextName()) {
                                    "id" -> if (jr.peek() == android.util.JsonToken.NULL) jr.nextNull() else id = jr.nextString()
                                    "precio" -> if (jr.peek() == android.util.JsonToken.NULL) jr.nextNull() else precio = jr.nextString().replace(',', '.').toDoubleOrNull() ?: 0.0
                                    else -> jr.skipValue()
                                }
                            }
                            jr.endObject()
                            if (id.isNotEmpty() && precio > 0) r[id] = precio
                        }
                        jr.endArray()
                    }
                    jr.endObject()
                }
                jr.endObject()
            }
            return r
        } finally { con.disconnect() }
    }

    /** ¿Los precios del día cerrado «dia» son más nuevos que lo guardado? Si son del mismo día, gana lo guardado. */
    private fun mejorQue(dia: LocalDate, guardada: String): Boolean {
        val m = Regex("^\\s*(\\d+)/(\\d+)/(\\d+)").find(guardada) ?: return true
        val (d, me, a) = m.destructured
        val g = try { LocalDate.of(a.toInt(), me.toInt(), d.toInt()) } catch (_: Exception) { return true }
        return dia.isAfter(g)
    }

    /** El Ministerio contestó con un código de error (503…). */
    private class CodigoHttp(val codigo: Int) : IOException("HTTP $codigo")

    private fun pedir(url: String, leer: (Reader) -> Pair<List<Est>, String>, contesta: () -> Unit): Pair<List<Est>, String> {
        val con = URL(url).openConnection() as HttpURLConnection
        try {
            con.connectTimeout = 15000
            con.readTimeout = 60000
            con.setRequestProperty("Accept-Encoding", "gzip")
            con.setRequestProperty("Accept", "application/json")
            val cod = con.responseCode
            contesta()
            if (cod != 200) throw CodigoHttp(cod)
            var flujo = con.inputStream
            if ("gzip".equals(con.contentEncoding, true)) flujo = GZIPInputStream(flujo)
            // se lee en flujo (son unos 12 MB): el JSON original nunca está entero en memoria
            val buf = java.io.BufferedInputStream(flujo)
            buf.mark(3)   // saltar el BOM de UTF-8 si lo trae
            if (!(buf.read() == 0xEF && buf.read() == 0xBB && buf.read() == 0xBF)) buf.reset()
            return java.io.InputStreamReader(buf, Charsets.UTF_8).use { leer(it) }
        } finally { con.disconnect() }
    }
}
