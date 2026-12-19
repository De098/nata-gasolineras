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
 *  2. Si ninguna da los precios de ahora, se bajan los del último día cerrado (ayer; si no, anteayer) del archivo
 *     histórico del propio Ministerio. Su fecha va SIN hora («18/12/2026») y fechaCorta la enseña como
 *     «precios del 18/12 (el Ministerio no da los de hoy)». Si los de ese día ya están guardados, no se vuelven a
 *     bajar (SinNovedad) y se sigue enseñando lo guardado tal cual.
 */
object Ministerio {
    private const val GEOPORTAL = "https://geoportalgasolineras.es/rest/properties/urlSedeAplicaciones"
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
     * guardada: fecha de lo que ya hay en el móvil ("" si nada): los precios de ayer no sustituyen a otros más nuevos.
     * Errores: si ninguna dirección contesta, el fallo de conexión tal cual (IOException); si contestan pero sin
     * precios, ErrorUsuario (la web del Ministerio falla, no el móvil).
     */
    fun bajar(c: Context, guardada: String, leer: (Reader) -> Pair<List<Est>, String>): Pair<List<Est>, String> {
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
        // 2) sin precios de ahora: los del último día cerrado, solo de las direcciones que contestan
        val hoy = LocalDate.now()
        for (dias in 1L..2L) {
            val dia = hoy.minusDays(dias)
            if (!mejorQue(dia, guardada)) throw SinNovedad()   // ya está guardado lo de ese día (o algo más nuevo)
            for (b in contestan) {
                try {
                    val r = pedir(b + RUTA + "EstacionesTerrestresHist/" + dia.format(DateTimeFormatter.ofPattern("dd-MM-yyyy")), leer) {}
                    if (r.first.isNotEmpty()) return Pair(r.first, dia.format(DateTimeFormatter.ofPattern("dd/MM/yyyy")))
                } catch (_: Exception) {}
            }
        }
        throw ErrorUsuario(if (codigo != 0) Datos.s(R.string.err_ministerio, codigo) else Datos.s(R.string.err_vacia))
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
