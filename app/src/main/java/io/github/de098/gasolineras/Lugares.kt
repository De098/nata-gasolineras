package io.github.de098.gasolineras

import android.content.Context
import org.json.JSONArray
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder
import java.util.Locale

/** Un lugar encontrado: nombre corto y coordenadas. */
class Lugar(val nombre: String, val lat: Double, val lon: Double)

/** Fallo de red al buscar un lugar (la página lo cuenta con su propio texto traducido). */
class SinRed : Exception()

/**
 * Búsqueda de lugares con Nominatim (OpenStreetMap) y ajustes de ubicación: si se usa el GPS y cuál es el
 * sitio predeterminado cuando no se usa. Política de Nominatim: sin autocompletar (solo al pulsar Buscar),
 * máximo 1 petición por segundo y User-Agent propio.
 */
object Lugares {
    private const val PREFS = "gasolineras"
    private var ultimaPeticion = 0L

    private fun prefs(c: Context) = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    /** Si ya se contestó a «¿Usar el GPS?» (quien ya tenía concedido el permiso de antes no vuelve a verlo). */
    fun decidido(c: Context) = prefs(c).contains("gps_usar") || Ubicacion.tienePermiso(c)

    fun usaGps(c: Context) = prefs(c).getBoolean("gps_usar", true)

    fun ponerGps(c: Context, on: Boolean) { prefs(c).edit().putBoolean("gps_usar", on).apply() }

    /** Sitio predeterminado (para cuando el GPS está desactivado), si hay. */
    fun sitio(c: Context): Lugar? {
        val p = prefs(c)
        val la = p.getString("sitio_lat", null)?.toDoubleOrNull() ?: return null
        val lo = p.getString("sitio_lon", null)?.toDoubleOrNull() ?: return null
        return Lugar(p.getString("sitio_nombre", "") ?: "", la, lo)
    }

    fun ponerSitio(c: Context, nombre: String, lat: Double, lon: Double) {
        prefs(c).edit().putString("sitio_nombre", nombre).putString("sitio_lat", lat.toString())
            .putString("sitio_lon", lon.toString()).apply()
    }

    /** Busca lugares en España (hasta 6). Bloqueante: llamar desde un hilo aparte. */
    fun buscar(c: Context, consulta: String): List<Lugar> {
        esperarTurno()
        val version = try { c.packageManager.getPackageInfo(c.packageName, 0).versionName } catch (_: Exception) { "" }
        val url = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&countrycodes=es" +
            "&accept-language=${Locale.getDefault().language}&q=${URLEncoder.encode(consulta, "UTF-8")}"
        val con = URL(url).openConnection() as HttpURLConnection
        try {
            con.connectTimeout = 10000
            con.readTimeout = 15000
            con.setRequestProperty("User-Agent", "NataGasolineras/$version (https://github.com/De098/gasolineras)")
            if (con.responseCode != 200) throw SinRed()
            val a = JSONArray(con.inputStream.bufferedReader().readText())
            return (0 until a.length()).map { a.getJSONObject(it) }.map {
                // «Calle, Barrio, Ciudad, Provincia, País…» → las 3 primeras partes
                Lugar(it.getString("display_name").split(", ").take(3).joinToString(", "),
                    it.getDouble("lat"), it.getDouble("lon"))
            }
        } catch (e: java.io.IOException) {
            throw SinRed()
        } finally { con.disconnect() }
    }

    /** Garantiza al menos 1 s entre peticiones. */
    @Synchronized
    private fun esperarTurno() {
        val falta = ultimaPeticion + 1000 - System.currentTimeMillis()
        if (falta > 0) Thread.sleep(falta)
        ultimaPeticion = System.currentTimeMillis()
    }
}
