/* Gasolineras: los textos de la página, en castellano (es) e inglés británico (en).
   Idioma: según el del móvil (el WebView sigue al sistema). Castellano si es es, ca, gl o eu (cualquier región);
   inglés en cualquier otro caso. Como Android al elegir res/values-*, se recorre la lista de idiomas del móvil y se
   toma el primero que sea de esos o inglés.
   Uso: tr("clave", ...huecos). Un texto es una cadena con {0}, {1}… o una función (para plurales y números). */
"use strict";

const TEXTOS = {
  es: {
    app: "Gasolineras",
    // fijos del HTML
    actualizado: "Actualizado", mapa: "Mapa", lista: "Lista", orden: "Orden:", precio: "Precio", distancia: "Distancia",
    solo_abiertas: "Solo abiertas ahora",
    // combustibles (botones cortos)
    c0: "95", c1: "98", c2: "Diésel", c3: "Diésel+", c4: "GLP",
    // dinámicos
    radio: n => `Radio: ${n} km`,
    n_gas: n => n === 1 ? "1 gasolinera" : `${n} gasolineras`,
    buscando: "buscando…", cargando: "Cargando…",
    pie: (fecha, sinRed) => `Ministerio · ${fecha}${sinRed ? " (sin red: datos guardados)" : ""}`,
    precio_fmt: p => p.toFixed(3).replace(".", ",") + " €",
    num3: p => p.toFixed(3).replace(".", ","),
    km_fmt: k => k.toFixed(1).replace(".", ",") + " km",
    cerrada: "Cerrada", h24: "24 h", favorita: "Favorita", anadir_fav: "Añadir a favoritas", quitar_fav: "Quitar de favoritas", favoritas: "Favoritas", cerca: "Cerca de ti",
    sin_gas: "No hay gasolineras en este radio con ese combustible.",
    toca_gas: "Toca una gasolinera del mapa para verla aquí.",
    sin_permiso: "Hace falta el permiso de ubicación para buscar gasolineras cerca de ti.",
    sin_ubic: "No se ha podido obtener tu ubicación. Activa el GPS o la ubicación del móvil.",
    error: "Ha habido un error.",
    reintentar: "Reintentar", ajustes_app: "Ajustes de la app",
  },
  en: {
    app: "Cheap Fuel",
    actualizado: "Updated", mapa: "Map", lista: "List", orden: "Sort by:", precio: "Price", distancia: "Distance",
    solo_abiertas: "Open now",
    c0: "95", c1: "98", c2: "Diesel", c3: "Diesel+", c4: "LPG",
    radio: n => `Within ${n} km`,
    n_gas: n => n === 1 ? "1 station" : `${n} stations`,
    buscando: "searching…", cargando: "Loading…",
    pie: (fecha, sinRed) => `Source: Spanish government · ${fecha}${sinRed ? " (offline: showing saved prices)" : ""}`,
    precio_fmt: p => "€" + p.toFixed(3),
    num3: p => p.toFixed(3),
    km_fmt: k => k.toFixed(1) + " km",
    cerrada: "Closed", h24: "24 h", favorita: "Favourite", anadir_fav: "Add to favourites", quitar_fav: "Remove from favourites", favoritas: "Favourites", cerca: "Near you",
    sin_gas: "No petrol stations within this radius sell that fuel.",
    toca_gas: "Tap a station on the map to see its details here.",
    sin_permiso: "Location access is needed to find petrol stations near you.",
    sin_ubic: "Couldn't find your location. Turn on GPS or location services on your phone.",
    error: "Something went wrong.",
    reintentar: "Try again", ajustes_app: "App settings",
  },
  // francés (France): espacio fino antes de «:» y del €, coma decimal
  fr: {
    app: "Carburant pas cher",
    actualizado: "Mis à jour", mapa: "Carte", lista: "Liste", orden: "Trier par :", precio: "Prix", distancia: "Distance",
    solo_abiertas: "Ouvertes maintenant",
    c0: "95", c1: "98", c2: "Gazole", c3: "Gazole+", c4: "GPL",
    radio: n => `Rayon : ${n} km`,
    n_gas: n => n === 1 ? "1 station" : `${n} stations`,
    buscando: "recherche…", cargando: "Chargement…",
    pie: (fecha, sinRed) => `Source : gouvernement espagnol · ${fecha}${sinRed ? " (hors ligne : derniers prix enregistrés)" : ""}`,
    precio_fmt: p => p.toFixed(3).replace(".", ",") + " €",
    num3: p => p.toFixed(3).replace(".", ","),
    km_fmt: k => k.toFixed(1).replace(".", ",") + " km",
    cerrada: "Fermée", h24: "24h/24", favorita: "Favori", anadir_fav: "Ajouter aux favoris", quitar_fav: "Retirer des favoris", favoritas: "Favoris", cerca: "Autour de vous",
    sin_gas: "Aucune station ne vend ce carburant dans ce rayon.",
    toca_gas: "Touchez une station sur la carte pour afficher ses détails ici.",
    sin_permiso: "L’accès à votre position est nécessaire pour trouver les stations autour de vous.",
    sin_ubic: "Impossible de trouver votre position. Activez le GPS ou la localisation sur votre téléphone.",
    error: "Un problème est survenu.",
    reintentar: "Réessayer", ajustes_app: "Paramètres de l’appli",
  },
  // catalán
  ca: {
    app: "Benzineres",
    actualizado: "Actualitzat", mapa: "Mapa", lista: "Llista", orden: "Ordena per:", precio: "Preu", distancia: "Distància",
    solo_abiertas: "Només obertes ara",
    c0: "95", c1: "98", c2: "Dièsel", c3: "Dièsel+", c4: "GLP",
    radio: n => `Radi: ${n} km`,
    n_gas: n => n === 1 ? "1 benzinera" : `${n} benzineres`,
    buscando: "cercant…", cargando: "Carregant…",
    pie: (fecha, sinRed) => `Font: Ministeri per a la Transició Ecològica · ${fecha}${sinRed ? " (sense connexió: preus desats)" : ""}`,
    precio_fmt: p => p.toFixed(3).replace(".", ",") + " €",
    num3: p => p.toFixed(3).replace(".", ","),
    km_fmt: k => k.toFixed(1).replace(".", ",") + " km",
    cerrada: "Tancada", h24: "24 h", favorita: "Preferida", anadir_fav: "Afegeix a preferides", quitar_fav: "Treu de preferides", favoritas: "Preferides", cerca: "A prop teu",
    sin_gas: "No hi ha cap benzinera en aquest radi amb aquest carburant.",
    toca_gas: "Toca una benzinera del mapa per veure-la aquí.",
    sin_permiso: "Cal el permís d’ubicació per buscar benzineres a prop teu.",
    sin_ubic: "No s’ha pogut saber on ets. Activa el GPS o la ubicació del mòbil.",
    error: "Hi ha hagut un error.",
    reintentar: "Torna-ho a provar", ajustes_app: "Configuració de l’app",
  },
  // alemán (de tú, como la mayoría de apps libres)
  de: {
    app: "Günstig tanken",
    actualizado: "Stand", mapa: "Karte", lista: "Liste", orden: "Sortieren:", precio: "Preis", distancia: "Entfernung",
    solo_abiertas: "Nur geöffnete",
    c0: "Super", c1: "Super Plus", c2: "Diesel", c3: "Diesel+", c4: "LPG",
    radio: n => `Umkreis: ${n} km`,
    n_gas: n => n === 1 ? "1 Tankstelle" : `${n} Tankstellen`,
    buscando: "suche…", cargando: "Wird geladen…",
    pie: (fecha, sinRed) => `Quelle: spanisches Ministerium · ${fecha}${sinRed ? " (offline: gespeicherte Preise)" : ""}`,
    precio_fmt: p => p.toFixed(3).replace(".", ",") + " €",
    num3: p => p.toFixed(3).replace(".", ","),
    km_fmt: k => k.toFixed(1).replace(".", ",") + " km",
    cerrada: "Geschlossen", h24: "24 h", favorita: "Favorit", anadir_fav: "Zu Favoriten", quitar_fav: "Aus Favoriten entfernen", favoritas: "Favoriten", cerca: "In deiner Nähe",
    sin_gas: "In diesem Umkreis gibt es keine Tankstelle mit dieser Kraftstoffsorte.",
    toca_gas: "Tippe auf eine Tankstelle auf der Karte, um sie hier zu sehen.",
    sin_permiso: "Für Tankstellen in deiner Nähe braucht die App Zugriff auf deinen Standort.",
    sin_ubic: "Dein Standort wurde nicht gefunden. Schalte GPS bzw. die Standortermittlung ein.",
    error: "Da ist etwas schiefgelaufen.",
    reintentar: "Nochmal versuchen", ajustes_app: "App-Einstellungen",
  },
  // italiano
  it: {
    app: "Pieno Conveniente",
    actualizado: "Aggiornato", mapa: "Mappa", lista: "Elenco", orden: "Ordina per:", precio: "Prezzo", distancia: "Distanza",
    solo_abiertas: "Solo aperti ora",
    c0: "95", c1: "98", c2: "Gasolio", c3: "Gasolio+", c4: "GPL",
    radio: n => `Raggio: ${n} km`,
    n_gas: n => n === 1 ? "1 distributore" : `${n} distributori`,
    buscando: "ricerca…", cargando: "Caricamento…",
    pie: (fecha, sinRed) => `Fonte: governo spagnolo · ${fecha}${sinRed ? " (offline: prezzi salvati)" : ""}`,
    precio_fmt: p => p.toFixed(3).replace(".", ",") + " €",
    num3: p => p.toFixed(3).replace(".", ","),
    km_fmt: k => k.toFixed(1).replace(".", ",") + " km",
    cerrada: "Chiuso", h24: "H24", favorita: "Preferito", anadir_fav: "Aggiungi ai preferiti", quitar_fav: "Togli dai preferiti", favoritas: "Preferiti", cerca: "Vicino a te",
    sin_gas: "Nessun distributore in questo raggio vende questo carburante.",
    toca_gas: "Tocca un distributore sulla mappa per vederlo qui.",
    sin_permiso: "Serve l’accesso alla posizione per trovare i distributori vicino a te.",
    sin_ubic: "Non riesco a trovare la tua posizione. Attiva il GPS o la localizzazione del telefono.",
    error: "Qualcosa è andato storto.",
    reintentar: "Riprova", ajustes_app: "Impostazioni dell’app",
  },
  // portugués (de Portugal)
  pt: {
    app: "Combustível Barato",
    actualizado: "Atualizado", mapa: "Mapa", lista: "Lista", orden: "Ordenar por:", precio: "Preço", distancia: "Distância",
    solo_abiertas: "Só abertos agora",
    c0: "95", c1: "98", c2: "Gasóleo", c3: "Gasóleo+", c4: "GPL",
    radio: n => `Raio: ${n} km`,
    n_gas: n => n === 1 ? "1 posto" : `${n} postos`,
    buscando: "a procurar…", cargando: "A carregar…",
    pie: (fecha, sinRed) => `Fonte: Governo de Espanha · ${fecha}${sinRed ? " (sem ligação: preços guardados)" : ""}`,
    precio_fmt: p => p.toFixed(3).replace(".", ",") + " €",
    num3: p => p.toFixed(3).replace(".", ","),
    km_fmt: k => k.toFixed(1).replace(".", ",") + " km",
    cerrada: "Fechado", h24: "24 h", favorita: "Favorito", anadir_fav: "Adicionar aos favoritos", quitar_fav: "Remover dos favoritos", favoritas: "Favoritos", cerca: "Perto de si",
    sin_gas: "Não há postos neste raio com este combustível.",
    toca_gas: "Toque num posto no mapa para o ver aqui.",
    sin_permiso: "É preciso acesso à localização para encontrar postos perto de si.",
    sin_ubic: "Não foi possível obter a sua localização. Ligue o GPS ou a localização do telemóvel.",
    error: "Algo correu mal.",
    reintentar: "Tentar de novo", ajustes_app: "Definições da app",
  },
};

// ---- ajustes (ventana en medio): textos nuevos ----
Object.assign(TEXTOS.es, {
  ajustes: "Ajustes",
  cerrar: "Cerrar",
  aj_radio: "Radio de búsqueda",
  aj_restr: "Venta restringida",
  aj_restr_t: "Mostrar gasolineras de venta restringida",
  aj_restr_ex: "Son cooperativas y otras estaciones que solo venden a sus socios.",
  aj_mas: "Más combustibles",
  aj_marcas: "Marcas visibles",
  buscar_marca: "Buscar marca…",
  sin_marcas: "No hay marcas que mostrar todavía (aparecen al descargar los precios).",
  aj_media_h: "Comparar",
  aj_media: "Comparar con la media de la zona",
  xn: i => ["AdBlue", "Gasóleo B (agrícola)", "Diésel renovable", "Gasolina 95 Premium", "GNC (gas natural comprimido)", "GNL (gas natural licuado)", "Biogás comprimido", "Biogás licuado", "Biodiésel", "Gasolina 95 E10", "Gasolina 98 E10", "Hidrógeno", "Gasolina 95 E85", "Bioetanol", "Gasolina renovable"][i],
  vs_media: d => d === 0 ? "en la media" : (d > 0 ? "+" : "−") + Math.abs(d) + " cts " + "de la media",
});
Object.assign(TEXTOS.en, {
  ajustes: "Settings",
  cerrar: "Close",
  aj_radio: "Search radius",
  aj_restr: "Restricted sales",
  aj_restr_t: "Show stations with restricted sales",
  aj_restr_ex: "These are co-operatives and other stations that only sell to their members.",
  aj_mas: "More fuels",
  aj_marcas: "Visible brands",
  buscar_marca: "Search brands…",
  sin_marcas: "No brands to show yet (they appear once prices are downloaded).",
  aj_media_h: "Compare",
  aj_media: "Compare with the local average",
  xn: i => ["AdBlue", "Agricultural diesel (type B)", "Renewable diesel", "Premium 95 petrol", "CNG (compressed natural gas)", "LNG (liquefied natural gas)", "Compressed biogas", "Liquefied biogas", "Biodiesel", "95 E10 petrol", "98 E10 petrol", "Hydrogen", "E85 petrol", "Bioethanol", "Renewable petrol"][i],
  vs_media: d => d === 0 ? "same as average" : (d > 0 ? "+" : "−") + Math.abs(d) + " c " + "vs. average",
});
Object.assign(TEXTOS.fr, {
  ajustes: "Paramètres",
  cerrar: "Fermer",
  aj_radio: "Rayon de recherche",
  aj_restr: "Vente restreinte",
  aj_restr_t: "Afficher les stations à vente restreinte",
  aj_restr_ex: "Ce sont des coopératives et d’autres stations qui ne vendent qu’à leurs adhérents.",
  aj_mas: "Autres carburants",
  aj_marcas: "Enseignes visibles",
  buscar_marca: "Rechercher une enseigne…",
  sin_marcas: "Aucune enseigne à afficher pour l’instant (elles apparaissent après le téléchargement des prix).",
  aj_media_h: "Comparer",
  aj_media: "Comparer à la moyenne de la zone",
  xn: i => ["AdBlue", "Gazole B (agricole)", "Diesel renouvelable", "Sans plomb 95 Premium", "GNV (gaz naturel comprimé)", "GNL (gaz naturel liquéfié)", "Biogaz comprimé", "Biogaz liquéfié", "Biodiesel", "SP95-E10", "SP98-E10", "Hydrogène", "Superéthanol E85", "Bioéthanol", "Essence renouvelable"][i],
  vs_media: d => d === 0 ? "comme la moyenne" : (d > 0 ? "+" : "−") + Math.abs(d) + " c " + "par rapport à la moyenne",
});
Object.assign(TEXTOS.ca, {
  ajustes: "Configuració",
  cerrar: "Tanca",
  aj_radio: "Radi de cerca",
  aj_restr: "Venda restringida",
  aj_restr_t: "Mostra les benzineres de venda restringida",
  aj_restr_ex: "Són cooperatives i altres estacions que només venen als seus socis.",
  aj_mas: "Més carburants",
  aj_marcas: "Marques visibles",
  buscar_marca: "Cerca una marca…",
  sin_marcas: "Encara no hi ha marques per mostrar (apareixen en baixar els preus).",
  aj_media_h: "Compara",
  aj_media: "Compara amb la mitjana de la zona",
  xn: i => ["AdBlue", "Gasoil B (agrícola)", "Dièsel renovable", "Gasolina 95 Premium", "GNC (gas natural comprimit)", "GNL (gas natural liquat)", "Biogàs comprimit", "Biogàs liquat", "Biodièsel", "Gasolina 95 E10", "Gasolina 98 E10", "Hidrogen", "Gasolina 95 E85", "Bioetanol", "Gasolina renovable"][i],
  vs_media: d => d === 0 ? "a la mitjana" : (d > 0 ? "+" : "−") + Math.abs(d) + " cts " + "de la mitjana",
});
Object.assign(TEXTOS.de, {
  ajustes: "Einstellungen",
  cerrar: "Schließen",
  aj_radio: "Suchumkreis",
  aj_restr: "Eingeschränkter Verkauf",
  aj_restr_t: "Tankstellen mit eingeschränktem Verkauf anzeigen",
  aj_restr_ex: "Das sind Genossenschaften und andere Tankstellen, die nur an ihre Mitglieder verkaufen.",
  aj_mas: "Weitere Kraftstoffe",
  aj_marcas: "Sichtbare Marken",
  buscar_marca: "Marke suchen…",
  sin_marcas: "Noch keine Marken vorhanden (sie erscheinen, sobald die Preise geladen sind).",
  aj_media_h: "Vergleichen",
  aj_media: "Mit dem Durchschnitt der Gegend vergleichen",
  xn: i => ["AdBlue", "Agrardiesel (Typ B)", "Erneuerbarer Diesel", "Super 95 Premium", "CNG (Erdgas)", "LNG (Flüssigerdgas)", "Biogas (komprimiert)", "Biogas (verflüssigt)", "Biodiesel", "Super E10 (95)", "Super E10 (98)", "Wasserstoff", "E85", "Bioethanol", "Erneuerbares Benzin"][i],
  vs_media: d => d === 0 ? "wie der Durchschnitt" : (d > 0 ? "+" : "−") + Math.abs(d) + " ct " + "zum Durchschnitt",
});
Object.assign(TEXTOS.it, {
  ajustes: "Impostazioni",
  cerrar: "Chiudi",
  aj_radio: "Raggio di ricerca",
  aj_restr: "Vendita limitata",
  aj_restr_t: "Mostra i distributori a vendita limitata",
  aj_restr_ex: "Sono cooperative e altri impianti che vendono solo ai propri soci.",
  aj_mas: "Altri carburanti",
  aj_marcas: "Marchi visibili",
  buscar_marca: "Cerca un marchio…",
  sin_marcas: "Nessun marchio da mostrare per ora (compaiono dopo aver scaricato i prezzi).",
  aj_media_h: "Confronta",
  aj_media: "Confronta con la media della zona",
  xn: i => ["AdBlue", "Gasolio B (agricolo)", "Diesel rinnovabile", "Benzina 95 Premium", "GNC (metano compresso)", "GNL (gas naturale liquefatto)", "Biogas compresso", "Biogas liquefatto", "Biodiesel", "Benzina 95 E10", "Benzina 98 E10", "Idrogeno", "Benzina E85", "Bioetanolo", "Benzina rinnovabile"][i],
  vs_media: d => d === 0 ? "come la media" : (d > 0 ? "+" : "−") + Math.abs(d) + " cent " + "rispetto alla media",
});
Object.assign(TEXTOS.pt, {
  ajustes: "Definições",
  cerrar: "Fechar",
  aj_radio: "Raio de pesquisa",
  aj_restr: "Venda restrita",
  aj_restr_t: "Mostrar postos de venda restrita",
  aj_restr_ex: "São cooperativas e outros postos que só vendem aos seus associados.",
  aj_mas: "Mais combustíveis",
  aj_marcas: "Marcas visíveis",
  buscar_marca: "Procurar marca…",
  sin_marcas: "Ainda não há marcas para mostrar (aparecem depois de descarregar os preços).",
  aj_media_h: "Comparar",
  aj_media: "Comparar com a média da zona",
  xn: i => ["AdBlue", "Gasóleo B (agrícola)", "Gasóleo renovável", "Gasolina 95 Premium", "GNC (gás natural comprimido)", "GNL (gás natural liquefeito)", "Biogás comprimido", "Biogás liquefeito", "Biodiesel", "Gasolina 95 E10", "Gasolina 98 E10", "Hidrogénio", "Gasolina E85", "Bioetanol", "Gasolina renovável"][i],
  vs_media: d => d === 0 ? "igual à média" : (d > 0 ? "+" : "−") + Math.abs(d) + " cts " + "da média",
});

/** Idioma de la página: "es", "en", "fr", "ca", "de", "it" o "pt". */
const IDIOMA = (() => {
  const SIMILARES = ["es", "gl", "eu"];   // gallego y euskera: castellano
  const lista = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]);
  for (const l of lista) {
    const base = String(l || "").toLowerCase().split(/[-_]/)[0];
    if (SIMILARES.includes(base)) return "es";
    if (base === "en") return "en";
    if (base === "fr") return "fr";
    if (["ca", "de", "it", "pt"].includes(base)) return base;
  }
  return "en";
})();
document.documentElement.lang = IDIOMA === "en" ? "en-GB" : IDIOMA;

/** Texto de la clave en el idioma elegido (si falta: en otro idioma, el inglés; si no, el castellano; si no, la propia clave). */
function tr(clave, ...args) {
  let v = TEXTOS[IDIOMA][clave];
  if (v === undefined && IDIOMA !== "es") v = TEXTOS.en[clave];
  if (v === undefined) v = TEXTOS.es[clave];
  if (v === undefined) return clave;
  if (typeof v === "function") return v(...args);
  return v.replace(/\{(\d+)\}/g, (_, i) => args[i] === undefined ? "" : args[i]);
}

/** Rellena los textos fijos del HTML: data-t (contenido), data-t-placeholder, data-t-title, data-t-aria, data-t-alt. */
function traducirPagina() {
  for (const e of document.querySelectorAll("[data-t]")) e.textContent = tr(e.dataset.t);
  for (const e of document.querySelectorAll("[data-t-placeholder]")) e.placeholder = tr(e.dataset.tPlaceholder);
  for (const e of document.querySelectorAll("[data-t-title]")) e.title = tr(e.dataset.tTitle);
  for (const e of document.querySelectorAll("[data-t-aria]")) e.setAttribute("aria-label", tr(e.dataset.tAria));
  for (const e of document.querySelectorAll("[data-t-alt]")) e.alt = tr(e.dataset.tAlt);
}
