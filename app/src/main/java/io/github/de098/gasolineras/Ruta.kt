package io.github.de098.gasolineras

import android.content.Context
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import kotlin.math.*

/** OSRM no encontró camino entre los dos sitios. */
class SinRuta : Exception()

/** Línea de la ruta ya simplificada (un punto cada ~500 m): coordenadas y km acumulados desde el inicio. */
class Camino(val lat: DoubleArray, val lon: DoubleArray, val acum: DoubleArray, val desvioKm: Double)

/** Gasolinera cercana a la ruta: km desde el inicio (por la ruta) y desvío (distancia a la línea). */
class EnCamino(val e: Est, val km: Double, val desvio: Double, val precio: Double)

/**
 * Rutas con el servidor OSRM de FOSSGIS (routing.openstreetmap.de): una sola petición por búsqueda, con User-Agent propio.
 * La geometría simplificada se guarda en memoria (MainActivity) para no volver a pedirla al recargar.
 */
object Ruta {
    private const val SALTO_KM = 0.5

    /** Pide la ruta en coche y la simplifica. Bloqueante: llamar desde un hilo aparte. */
    fun pedir(c: Context, lat1: Double, lon1: Double, lat2: Double, lon2: Double, desvioKm: Double): Camino {
        val version = try { c.packageManager.getPackageInfo(c.packageName, 0).versionName } catch (_: Exception) { "" }
        val url = "https://routing.openstreetmap.de/routed-car/route/v1/driving/$lon1,$lat1;$lon2,$lat2?overview=full&geometries=geojson"
        val con = URL(url).openConnection() as HttpURLConnection
        try {
            con.connectTimeout = 10000
            con.readTimeout = 30000
            con.setRequestProperty("User-Agent", "NataGasolineras/$version (https://github.com/De098/gasolineras)")
            if (con.responseCode == 400) throw SinRuta()   // «NoRoute» o punto fuera de la red de carreteras
            if (con.responseCode != 200) throw SinRed()
            val j = JSONObject(con.inputStream.bufferedReader().readText())
            if (j.optString("code") != "Ok") throw SinRuta()
            val co = j.getJSONArray("routes").getJSONObject(0).getJSONObject("geometry").getJSONArray("coordinates")
            val la = ArrayList<Double>(); val lo = ArrayList<Double>(); val ac = ArrayList<Double>()
            var km = 0.0
            for (i in 0 until co.length()) {
                val p = co.getJSONArray(i)   // GeoJSON: [lon, lat]
                if (la.isEmpty()) { la += p.getDouble(1); lo += p.getDouble(0); ac += 0.0; continue }
                val d = Datos.distancia(la.last(), lo.last(), p.getDouble(1), p.getDouble(0))
                if (d >= SALTO_KM || i == co.length() - 1) { km += d; la += p.getDouble(1); lo += p.getDouble(0); ac += km }
            }
            return Camino(la.toDoubleArray(), lo.toDoubleArray(), ac.toDoubleArray(), desvioKm)
        } catch (e: java.io.IOException) {
            throw SinRed()
        } catch (e: org.json.JSONException) {
            throw SinRed()
        } finally { con.disconnect() }
    }

    /** Las que venden ese combustible a menos del desvío máximo de la línea (marcas ocultas fuera). Sin orden. */
    fun filtrar(lista: List<Est>, c: Camino, comb: Int, ocultas: Set<String>): List<EnCamino> {
        val d = c.desvioKm
        val n = c.lat.size
        // caja envolvente de la ruta ampliada con el desvío: descarta casi todas sin más cuentas
        val minLat = c.lat.min() - d / 111.0; val maxLat = c.lat.max() + d / 111.0
        val dLon = d / (111.0 * cos(Math.toRadians((minLat + maxLat) / 2)))
        val minLon = c.lon.min() - dLon; val maxLon = c.lon.max() + dLon
        val res = ArrayList<EnCamino>()
        for (e in lista) {
            if (e.precios[comb] <= 0 || e.lat !in minLat..maxLat || e.lon !in minLon..maxLon) continue
            if (ocultas.isNotEmpty() && Datos.marca(e.rotulo) in ocultas) continue
            // plano equirectangular centrado en la gasolinera: x e y en km
            val kx = 111.32 * cos(Math.toRadians(e.lat)); val ky = 111.19
            var mejor2 = Double.MAX_VALUE; var kmMejor = 0.0
            for (i in 0 until max(1, n - 1)) {
                val j = min(i + 1, n - 1)
                val ax = (c.lon[i] - e.lon) * kx; val ay = (c.lat[i] - e.lat) * ky
                val vx = (c.lon[j] - e.lon) * kx - ax; val vy = (c.lat[j] - e.lat) * ky - ay
                val l2 = vx * vx + vy * vy
                val t = if (l2 == 0.0) 0.0 else (-(ax * vx + ay * vy) / l2).coerceIn(0.0, 1.0)   // punto más cercano del segmento
                val px = ax + t * vx; val py = ay + t * vy
                val d2 = px * px + py * py
                if (d2 < mejor2) { mejor2 = d2; kmMejor = c.acum[i] + t * (c.acum[j] - c.acum[i]) }
            }
            val dist = sqrt(mejor2)
            if (dist <= d) res += EnCamino(e, kmMejor, dist, e.precios[comb])
        }
        return res
    }
}
