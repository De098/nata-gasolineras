package io.github.de098.gasolineras

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.view.ViewGroup
import android.view.WindowInsets
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.LinearLayout
import android.window.OnBackInvokedDispatcher
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.time.LocalDateTime
import kotlin.concurrent.thread

/**
 * Gasolineras. La interfaz es una página web empaquetada (assets/web/gasolineras.html) en un WebView. La página se
 * sirve desde un host inventado (nada sale por él); lo único que se pide de internet son las teselas del mapa de
 * OpenStreetMap. La página habla con la app por el puente «Gas» y las respuestas vuelven con window.alNativo({tipo: …}).
 */
class MainActivity : Activity() {

    companion object {
        private const val HOST = "gasolineras.local"
        private const val PERMISO = 1
        private const val PREFS = "gasolineras"
    }

    private lateinit var web: WebView
    private var pidiendo = false                  // el diálogo de permiso está en pantalla
    @Volatile private var otro: Pair<Double, Double>? = null   // «buscar en otro sitio» (temporal)
    @Volatile private var ruta: Camino? = null   // ruta activa (geometría simplificada; no se vuelve a pedir al recargar)
    private var ultima: Triple<Int, Int, Boolean>? = null   // (combustible, radio, forzar) de la última carga

    private inner class Puente {
        /** Calcula y devuelve (con alNativo) las gasolineras del radio. */
        @JavascriptInterface
        fun cargar(comb: Int, radio: Int, forzar: Boolean, nombreComb: String) {
            ultima = Triple(comb, radio, forzar)
            // se guardan también para el widget (que no pasa por la página)
            getSharedPreferences(PREFS, MODE_PRIVATE).edit().putInt("comb", comb).putInt("radio", radio)
                .remove("ocultas").putString("comb_nombre", nombreComb).apply()   // «ocultas»: de la 0.4, ya no se usa
            runOnUiThread { arrancar() }
        }

        /** Ajustes de ubicación como JSON: usar GPS, si ya se decidió y nombre del sitio predeterminado. */
        @JavascriptInterface
        fun config(): String = JSONObject().put("gps", Lugares.usaGps(this@MainActivity))
            .put("decidido", Lugares.decidido(this@MainActivity))
            .put("sitio", Lugares.sitio(this@MainActivity)?.nombre ?: JSONObject.NULL).toString()

        /** Activa o desactiva el GPS; solo al activarlo se pide el permiso (la página recarga después). */
        @JavascriptInterface
        fun ponerGps(on: Boolean) {
            Lugares.ponerGps(this@MainActivity, on)
            if (on && !Ubicacion.tienePermiso(this@MainActivity)) runOnUiThread { pedirPermiso() }
        }

        /** Guarda el sitio predeterminado. */
        @JavascriptInterface
        fun fijarSitio(nombre: String, lat: Double, lon: Double) = Lugares.ponerSitio(this@MainActivity, nombre, lat, lon)

        /** Busca gasolineras alrededor de otro punto (temporal) o, con NaN, vuelve a la ubicación normal. */
        @JavascriptInterface
        fun fijarOtro(lat: Double, lon: Double) { otro = if (lat.isNaN()) null else Pair(lat, lon) }

        /** Busca lugares por nombre; la respuesta llega con alNativo({tipo: "lugares", …}). */
        @JavascriptInterface
        fun buscarLugar(consulta: String) {
            thread {
                val r = JSONObject().put("tipo", "lugares")
                try {
                    val a = JSONArray()
                    for (l in Lugares.buscar(this@MainActivity, consulta))
                        a.put(JSONObject().put("n", l.nombre).put("lat", l.lat).put("lon", l.lon))
                    r.put("lista", a)
                } catch (_: Exception) { r.put("error", "red") }
                js(r)
            }
        }

        /** Calcula la ruta (con NaN en el origen, desde mi ubicación); responde con alNativo({tipo: "ruta", error?}) y, si va bien, la página recarga. */
        @JavascriptInterface
        fun rutaPedir(dLat: Double, dLon: Double, hLat: Double, hLon: Double, desvio: Int) {
            val fin: (Pair<Double, Double>?) -> Unit = { ini ->
                if (ini == null) js(JSONObject().put("tipo", "ruta").put("error", "ubic"))
                else thread {
                    val r = JSONObject().put("tipo", "ruta")
                    try {
                        ruta = Ruta.pedir(this@MainActivity, ini.first, ini.second, hLat, hLon, desvio.toDouble())
                        otro = null
                    } catch (_: SinRuta) { r.put("error", "nada") } catch (_: Exception) { r.put("error", "red") }
                    js(r)
                }
            }
            if (dLat.isNaN()) miPunto(fin) else fin(Pair(dLat, dLon))
        }

        /** Sale del modo ruta. */
        @JavascriptInterface
        fun quitarRuta() { ruta = null }

        /** Vuelve a pedir el permiso de ubicación. */
        @JavascriptInterface
        fun reintentar() = runOnUiThread { pedirPermiso() }

        /** Ajustes de la app (si el permiso se denegó para siempre). */
        @JavascriptInterface
        fun ajustes() = runOnUiThread {
            startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:$packageName")))
        }

        /** Versión de la app, para «Acerca de» en Ajustes. */
        @JavascriptInterface
        fun version(): String = try { packageManager.getPackageInfo(packageName, 0).versionName ?: "" } catch (_: Exception) { "" }

        /** Factor de letra de Android; la página lo aplica como zoom CSS (como Recordatorios). */
        @JavascriptInterface
        fun escala(): Float = resources.configuration.fontScale

        /** Abre la gasolinera en la app de mapas elegida. */
        @JavascriptInterface
        fun abrirMapa(lat: Double, lon: Double, nombre: String) = runOnUiThread {
            try { startActivity(Mapas.intent(this@MainActivity, lat, lon, nombre)) } catch (_: Exception) {}
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(estado: Bundle?) {
        super.onCreate(estado)
        Datos.iniciar(this)
        val raiz = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(getColor(R.color.fondo))
        }
        web = WebView(this).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true   // localStorage: radio, combustible, favoritas…
            settings.setSupportZoom(false)
            settings.textZoom = minOf(100, Math.round(resources.configuration.fontScale * 100))
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            settings.offscreenPreRaster = true   // dibuja de antemano lo que está fuera de pantalla: el mapa va más suave
            setBackgroundColor(getColor(R.color.fondo))
            webViewClient = Cliente()
            addJavascriptInterface(Puente(), "Gas")
        }
        raiz.addView(web, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f))
        if (Build.VERSION.SDK_INT >= 30) {
            // de borde a borde, dejando hueco para las barras del sistema y el teclado
            window.setDecorFitsSystemWindows(false)
            raiz.setOnApplyWindowInsetsListener { v, ins ->
                val s = ins.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.ime())
                v.setPadding(s.left, s.top, s.right, s.bottom)
                WindowInsets.CONSUMED
            }
        } else raiz.fitsSystemWindows = true   // Android 10: el sistema deja el hueco
        setContentView(raiz)
        if (Build.VERSION.SDK_INT >= 33)
            onBackInvokedDispatcher.registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT) { atras() }
        web.loadUrl("https://$HOST/")
        // al abrir la app; sin GPS (o sin haber contestado aún) no se pide nada
        if (Lugares.decidido(this) && Lugares.usaGps(this) && !Ubicacion.tienePermiso(this)) pedirPermiso()
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() = atras()

    private fun atras() {
        web.evaluateJavascript("window.atras ? atras() : false") { r -> if (r != "true") moveTaskToBack(true) }
    }

    private fun pedirPermiso() {
        pidiendo = true
        requestPermissions(arrayOf(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION), PERMISO)
    }

    override fun onRequestPermissionsResult(code: Int, permisos: Array<out String>, res: IntArray) {
        super.onRequestPermissionsResult(code, permisos, res)
        if (code != PERMISO) return
        pidiendo = false
        if (res.any { it == PackageManager.PERMISSION_GRANTED }) arrancar()
        else js(JSONObject().put("tipo", "sinPermiso"))
    }

    private fun js(o: JSONObject) {
        val t = o.toString().replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
        runOnUiThread { web.evaluateJavascript("window.alNativo($t)", null) }
    }

    /** 22-dic: número de la última petición. Lo que conteste una anterior (p. ej. el GPS, que tarda, después de
     *  elegir otro sitio) se descarta para que no pise lo que se ha pedido ahora. */
    @Volatile private var turno = 0
    private fun jsDe(n: Int, o: JSONObject) { if (n == turno) js(o) }

    private fun arrancar() {
        val (comb, radio, forzar) = ultima ?: return
        val n = ++turno
        if (pidiendo) return   // cuando conteste el diálogo se repite solo
        ruta?.let { js(JSONObject().put("tipo", "cargando")); buscarRuta(n, it, comb, radio, forzar); return }
        otro?.let { js(JSONObject().put("tipo", "cargando")); buscarEn(n, it.first, it.second, comb, radio, forzar); return }
        if (!Lugares.decidido(this)) return   // la página aún pregunta «¿Usar el GPS?»
        if (!Lugares.usaGps(this)) {
            val s = Lugares.sitio(this)
            if (s == null) { js(JSONObject().put("tipo", "sinSitio")); return }
            js(JSONObject().put("tipo", "cargando"))
            buscarEn(n, s.lat, s.lon, comb, radio, forzar)
            return
        }
        if (!Ubicacion.tienePermiso(this)) { js(JSONObject().put("tipo", "sinPermiso")); return }
        js(JSONObject().put("tipo", "cargando"))
        Ubicacion.obtener(this) { loc ->
            if (loc == null) {
                jsDe(n, JSONObject().put("tipo", "sinUbicacion"))
                return@obtener
            }
            Ubicacion.guardar(this, loc.latitude, loc.longitude)
            if (n == turno) buscarEn(n, loc.latitude, loc.longitude, comb, radio, forzar)
        }
    }

    /** Mi punto de partida: GPS o sitio predeterminado, según el ajuste (null si no hay). */
    private fun miPunto(fin: (Pair<Double, Double>?) -> Unit) {
        if (!Lugares.usaGps(this)) { fin(Lugares.sitio(this)?.let { Pair(it.lat, it.lon) }); return }
        if (!Ubicacion.tienePermiso(this)) { fin(null); return }
        runOnUiThread { Ubicacion.obtener(this) { loc -> fin(loc?.let { Pair(it.latitude, it.longitude) }) } }
    }

    /** Fila de la lista para la página. */
    private fun fila(e: Est, km: Double, precio: Double, ahora: LocalDateTime): JSONObject {
        val p = Horario.parsear(e.horario)
        return JSONObject().put("id", e.id).put("r", e.rotulo).put("d", e.dir).put("l", e.loc)
            .put("km", km).put("lat", e.lat).put("lon", e.lon).put("p", precio)
            .put("ab", Horario.estado(p, ahora)).put("h24", Horario.es24h(p))
    }

    /** Trabajo con datos en un hilo aparte; cualquier fallo se le cuenta a la página. */
    private fun enHilo(n: Int? = null, trabajo: () -> Unit) {
        thread {
            try { trabajo() }
            catch (e: ErrorUsuario) { fallo(n, JSONObject().put("tipo", "error").put("mensaje", e.message)) }
            catch (e: Exception) { fallo(n, JSONObject().put("tipo", "error").put("mensaje", Datos.s(R.string.err_precios))) }
        }
    }
    private fun fallo(n: Int?, o: JSONObject) { if (n == null || n == turno) js(o) }

    /** Gasolineras del radio alrededor de un punto cualquiera (GPS, sitio predeterminado u otro sitio). */
    private fun buscarEn(n: Int, lat: Double, lon: Double, comb: Int, radio: Int, forzar: Boolean) = enHilo(n) {
        val r = Datos.obtener(this, forzar)
        val cerca = Datos.cercanas(r.lista, lat, lon, comb, radio.toDouble())
        val ahora = LocalDateTime.now()
        val a = JSONArray()
        for (g in cerca) a.put(fila(g.e, g.km, g.precio, ahora))
        jsDe(n, JSONObject().put("tipo", "datos").put("comb", comb).put("lat", lat).put("lon", lon)
            .put("radio", radio).put("fecha", Datos.fechaCorta(r.fecha)).put("sinRed", r.sinRed).put("lista", a))
        Widgets.actualizarTodos(this)
    }

    /** Gasolineras en el camino: «km» es desde el inicio por la ruta y «dv» el desvío; va también la línea para dibujarla. */
    private fun buscarRuta(n: Int, cam: Camino, comb: Int, radio: Int, forzar: Boolean) = enHilo(n) {
        val r = Datos.obtener(this, forzar)
        val ahora = LocalDateTime.now()
        val a = JSONArray()
        for (g in Ruta.filtrar(r.lista, cam, comb)) a.put(fila(g.e, g.km, g.precio, ahora).put("dv", g.desvio))
        val trazo = JSONArray()
        for (i in cam.lat.indices) trazo.put(JSONArray().put(Math.round(cam.lat[i] * 1e5) / 1e5).put(Math.round(cam.lon[i] * 1e5) / 1e5))
        jsDe(n, JSONObject().put("tipo", "datos").put("comb", comb).put("lat", cam.lat[0]).put("lon", cam.lon[0])
            .put("radio", radio).put("fecha", Datos.fechaCorta(r.fecha)).put("sinRed", r.sinRed).put("lista", a).put("ruta", trazo))
    }

    private fun mime(p: String) = when (p.substringAfterLast('.', "")) {
        "html" -> "text/html"; "js" -> "text/javascript"; "css" -> "text/css"; "svg" -> "image/svg+xml"
        "png" -> "image/png"; "woff2" -> "font/woff2"; else -> "application/octet-stream"
    }

    private inner class Cliente : WebViewClient() {
        override fun shouldInterceptRequest(v: WebView, r: WebResourceRequest): WebResourceResponse? {
            val host = r.url.host
            if (host == "tile.openstreetmap.org") return null   // únicas peticiones a internet: teselas del mapa
            if (host != HOST) return WebResourceResponse("text/plain", "utf-8", 404, "Bloqueado", emptyMap(), ByteArrayInputStream(ByteArray(0)))
            var path = r.url.path ?: "/"
            if (path == "/") path = "/gasolineras.html"
            if (path.contains("..")) return WebResourceResponse("text/plain", "utf-8", 404, "No", emptyMap(), ByteArrayInputStream(ByteArray(0)))
            return try {
                WebResourceResponse(mime(path), "utf-8", assets.open("web$path"))
            } catch (_: Exception) {
                WebResourceResponse("text/plain", "utf-8", 404, "No encontrado", emptyMap(), ByteArrayInputStream(ByteArray(0)))
            }
        }

        // los enlaces de fuera (firma, código en GitHub) se abren en el navegador, nunca dentro de la app
        override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean {
            if (r.url.host == HOST) return false
            try { startActivity(Intent(Intent.ACTION_VIEW, r.url)) } catch (_: Exception) {}
            return true
        }
    }
}
