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
  aj_comb: "Combustibles", anadir_comb: "Añadir combustible", buscar_comb: "Buscar combustible…", sin_comb_res: "Ninguno coincide", quitar: "Quitar",
  aj_mas: "Más combustibles",
  aj_media_h: "Comparar",
  aj_media: "Comparar con la media de la zona",
  xn: i => ["AdBlue", "Gasóleo B (agrícola)", "Diésel renovable", "Gasolina 95 Premium", "GNC (gas natural comprimido)", "GNL (gas natural licuado)", "Biogás comprimido", "Biogás licuado", "Biodiésel", "Gasolina 95 E10", "Gasolina 98 E10", "Hidrógeno", "Gasolina 95 E85", "Bioetanol", "Gasolina renovable"][i],
  vs_media: d => d === 0 ? "en la media" : (d > 0 ? "+" : "−") + Math.abs(d) + " cts " + "de la media",
  merece: "¿Merece la pena ir?", merece_nota: "Compara el ahorro con el gasto de ir hasta allí y volver (cálculo aproximado).", merece_cons: "Consumo (L/100 km)", merece_lit: "Litros que sueles echar",
  ahorras: x => `Ahorras ${x.toFixed(2).replace(".", ",")} €`, no_compensa: "No compensa", la_mas_cerca: "la más cerca", menos_desvio: "la de menos desvío",
});
Object.assign(TEXTOS.en, {
  ajustes: "Settings",
  cerrar: "Close",
  aj_radio: "Search radius",
  aj_comb: "Fuels", anadir_comb: "Add a fuel", buscar_comb: "Search fuels…", sin_comb_res: "No matches", quitar: "Remove",
  aj_mas: "More fuels",
  aj_media_h: "Compare",
  aj_media: "Compare with the local average",
  xn: i => ["AdBlue", "Agricultural diesel (type B)", "Renewable diesel", "Premium 95 petrol", "CNG (compressed natural gas)", "LNG (liquefied natural gas)", "Compressed biogas", "Liquefied biogas", "Biodiesel", "95 E10 petrol", "98 E10 petrol", "Hydrogen", "E85 petrol", "Bioethanol", "Renewable petrol"][i],
  vs_media: d => d === 0 ? "same as average" : (d > 0 ? "+" : "−") + Math.abs(d) + " c " + "vs. average",
  merece: "Is it worth the trip?", merece_nota: "Compares the saving with the cost of driving there and back (rough estimate).", merece_cons: "Consumption (L/100 km)", merece_lit: "Litres you usually fill",
  ahorras: x => `You save €${x.toFixed(2)}`, no_compensa: "Not worth it", la_mas_cerca: "the closest", menos_desvio: "the smallest detour",
});
Object.assign(TEXTOS.fr, {
  ajustes: "Paramètres",
  cerrar: "Fermer",
  aj_radio: "Rayon de recherche",
  aj_comb: "Carburants", anadir_comb: "Ajouter un carburant", buscar_comb: "Rechercher un carburant…", sin_comb_res: "Aucun résultat", quitar: "Retirer",
  aj_mas: "Autres carburants",
  aj_media_h: "Comparer",
  aj_media: "Comparer à la moyenne de la zone",
  xn: i => ["AdBlue", "Gazole B (agricole)", "Diesel renouvelable", "Sans plomb 95 Premium", "GNV (gaz naturel comprimé)", "GNL (gaz naturel liquéfié)", "Biogaz comprimé", "Biogaz liquéfié", "Biodiesel", "SP95-E10", "SP98-E10", "Hydrogène", "Superéthanol E85", "Bioéthanol", "Essence renouvelable"][i],
  vs_media: d => d === 0 ? "comme la moyenne" : (d > 0 ? "+" : "−") + Math.abs(d) + " c " + "par rapport à la moyenne",
  merece: "Ça vaut le détour ?", merece_nota: "Compare l’économie avec le coût de l’aller-retour (estimation approximative).", merece_cons: "Consommation (L/100 km)", merece_lit: "Litres que vous prenez d’habitude",
  ahorras: x => `Vous économisez ${x.toFixed(2).replace(".", ",")} €`, no_compensa: "Ça ne vaut pas le coup", la_mas_cerca: "la plus proche", menos_desvio: "celle avec le moins de détour",
});
Object.assign(TEXTOS.ca, {
  ajustes: "Configuració",
  cerrar: "Tanca",
  aj_radio: "Radi de cerca",
  aj_comb: "Combustibles", anadir_comb: "Afegeix un combustible", buscar_comb: "Cerca un combustible…", sin_comb_res: "Cap coincidència", quitar: "Treu",
  aj_mas: "Més carburants",
  aj_media_h: "Compara",
  aj_media: "Compara amb la mitjana de la zona",
  xn: i => ["AdBlue", "Gasoil B (agrícola)", "Dièsel renovable", "Gasolina 95 Premium", "GNC (gas natural comprimit)", "GNL (gas natural liquat)", "Biogàs comprimit", "Biogàs liquat", "Biodièsel", "Gasolina 95 E10", "Gasolina 98 E10", "Hidrogen", "Gasolina 95 E85", "Bioetanol", "Gasolina renovable"][i],
  vs_media: d => d === 0 ? "a la mitjana" : (d > 0 ? "+" : "−") + Math.abs(d) + " cts " + "de la mitjana",
  merece: "Val la pena anar-hi?", merece_nota: "Compara l’estalvi amb la despesa d’anar-hi i tornar (càlcul aproximat).", merece_cons: "Consum (L/100 km)", merece_lit: "Litres que sols posar",
  ahorras: x => `Estalvies ${x.toFixed(2).replace(".", ",")} €`, no_compensa: "No compensa", la_mas_cerca: "la més a prop", menos_desvio: "la de menys desviament",
});
Object.assign(TEXTOS.de, {
  ajustes: "Einstellungen",
  cerrar: "Schließen",
  aj_radio: "Suchumkreis",
  aj_comb: "Kraftstoffe", anadir_comb: "Kraftstoff hinzufügen", buscar_comb: "Kraftstoff suchen…", sin_comb_res: "Keine Treffer", quitar: "Entfernen",
  aj_mas: "Weitere Kraftstoffe",
  aj_media_h: "Vergleichen",
  aj_media: "Mit dem Durchschnitt der Gegend vergleichen",
  xn: i => ["AdBlue", "Agrardiesel (Typ B)", "Erneuerbarer Diesel", "Super 95 Premium", "CNG (Erdgas)", "LNG (Flüssigerdgas)", "Biogas (komprimiert)", "Biogas (verflüssigt)", "Biodiesel", "Super E10 (95)", "Super E10 (98)", "Wasserstoff", "E85", "Bioethanol", "Erneuerbares Benzin"][i],
  vs_media: d => d === 0 ? "wie der Durchschnitt" : (d > 0 ? "+" : "−") + Math.abs(d) + " ct " + "zum Durchschnitt",
  merece: "Lohnt sich die Fahrt?", merece_nota: "Vergleicht die Ersparnis mit den Kosten für Hin- und Rückfahrt (grobe Schätzung).", merece_cons: "Verbrauch (L/100 km)", merece_lit: "Übliche Tankmenge (Liter)",
  ahorras: x => `Du sparst ${x.toFixed(2).replace(".", ",")} €`, no_compensa: "Lohnt sich nicht", la_mas_cerca: "die nächste", menos_desvio: "die mit dem geringsten Umweg",
});
Object.assign(TEXTOS.it, {
  ajustes: "Impostazioni",
  cerrar: "Chiudi",
  aj_radio: "Raggio di ricerca",
  aj_comb: "Carburanti", anadir_comb: "Aggiungi un carburante", buscar_comb: "Cerca un carburante…", sin_comb_res: "Nessun risultato", quitar: "Togli",
  aj_mas: "Altri carburanti",
  aj_media_h: "Confronta",
  aj_media: "Confronta con la media della zona",
  xn: i => ["AdBlue", "Gasolio B (agricolo)", "Diesel rinnovabile", "Benzina 95 Premium", "GNC (metano compresso)", "GNL (gas naturale liquefatto)", "Biogas compresso", "Biogas liquefatto", "Biodiesel", "Benzina 95 E10", "Benzina 98 E10", "Idrogeno", "Benzina E85", "Bioetanolo", "Benzina rinnovabile"][i],
  vs_media: d => d === 0 ? "come la media" : (d > 0 ? "+" : "−") + Math.abs(d) + " cent " + "rispetto alla media",
  merece: "Vale la pena andarci?", merece_nota: "Confronta il risparmio con il costo di andata e ritorno (stima approssimativa).", merece_cons: "Consumo (L/100 km)", merece_lit: "Litri che metti di solito",
  ahorras: x => `Risparmi ${x.toFixed(2).replace(".", ",")} €`, no_compensa: "Non conviene", la_mas_cerca: "la più vicina", menos_desvio: "quella con la deviazione minore",
});
Object.assign(TEXTOS.pt, {
  ajustes: "Definições",
  cerrar: "Fechar",
  aj_radio: "Raio de pesquisa",
  aj_comb: "Combustíveis", anadir_comb: "Adicionar combustível", buscar_comb: "Procurar combustível…", sin_comb_res: "Sem resultados", quitar: "Remover",
  aj_mas: "Mais combustíveis",
  aj_media_h: "Comparar",
  aj_media: "Comparar com a média da zona",
  xn: i => ["AdBlue", "Gasóleo B (agrícola)", "Gasóleo renovável", "Gasolina 95 Premium", "GNC (gás natural comprimido)", "GNL (gás natural liquefeito)", "Biogás comprimido", "Biogás liquefeito", "Biodiesel", "Gasolina 95 E10", "Gasolina 98 E10", "Hidrogénio", "Gasolina E85", "Bioetanol", "Gasolina renovável"][i],
  vs_media: d => d === 0 ? "igual à média" : (d > 0 ? "+" : "−") + Math.abs(d) + " cts " + "da média",
  merece: "Vale a pena ir?", merece_nota: "Compara a poupança com o custo de ir lá e voltar (cálculo aproximado).", merece_cons: "Consumo (L/100 km)", merece_lit: "Litros que costuma abastecer",
  ahorras: x => `Poupa ${x.toFixed(2).replace(".", ",")} €`, no_compensa: "Não compensa", la_mas_cerca: "a mais perto", menos_desvio: "a de menor desvio",
});

// ---- ubicación: GPS, sitio predeterminado y buscar en otro sitio ----
Object.assign(TEXTOS.es, {
  aj_ubic: "Ubicación",
  usar_gps: "Usar el GPS",
  sitio_pred: "Sitio predeterminado",
  sin_sitio_corto: "Sin elegir",
  sin_sitio: "Has desactivado el GPS y todavía no hay un sitio predeterminado.",
  elegir_sitio: "Elegir un sitio",
  otro_sitio: "Buscar en otro sitio",
  volver_ubic: "Volver a tu ubicación",
  buscando_en: n => "Buscando en: {0}".replace("{0}", n),
  gps_pregunta: "¿Usar el GPS?",
  gps_nota: "Con el GPS, la app busca gasolineras cerca de donde estás. Sin él, las busca alrededor de un sitio que elijas y no pide el permiso de ubicación.",
  gps_si: "Sí, usar mi ubicación",
  gps_no: "No, elegir un sitio",
  lugar_ph: "Pueblo, calle o lugar…",
  buscar: "Buscar",
  lugar_ayuda: "Escribe un lugar y pulsa Buscar. La búsqueda usa OpenStreetMap (Nominatim).",
  lugar_red: "No se ha podido buscar: comprueba tu conexión a internet.",
  lugar_nada: "No se ha encontrado ese lugar.",
});
Object.assign(TEXTOS.en, {
  aj_ubic: "Location",
  usar_gps: "Use GPS",
  sitio_pred: "Default place",
  sin_sitio_corto: "Not chosen",
  sin_sitio: "GPS is off and there is no default place yet.",
  elegir_sitio: "Choose a place",
  otro_sitio: "Search somewhere else",
  volver_ubic: "Back to your location",
  buscando_en: n => "Searching around: {0}".replace("{0}", n),
  gps_pregunta: "Use GPS?",
  gps_nota: "With GPS, the app finds petrol stations near where you are. Without it, it searches around a place you choose and doesn't ask for location permission.",
  gps_si: "Yes, use my location",
  gps_no: "No, choose a place",
  lugar_ph: "Town, street or place…",
  buscar: "Search",
  lugar_ayuda: "Type a place and tap Search. Search uses OpenStreetMap (Nominatim).",
  lugar_red: "Couldn't search: check your internet connection.",
  lugar_nada: "That place wasn't found.",
});
Object.assign(TEXTOS.fr, {
  aj_ubic: "Position",
  usar_gps: "Utiliser le GPS",
  sitio_pred: "Lieu par défaut",
  sin_sitio_corto: "Non choisi",
  sin_sitio: "Le GPS est désactivé et aucun lieu par défaut n’est défini.",
  elegir_sitio: "Choisir un lieu",
  otro_sitio: "Chercher ailleurs",
  volver_ubic: "Revenir à votre position",
  buscando_en: n => "Recherche autour de : {0}".replace("{0}", n),
  gps_pregunta: "Utiliser le GPS ?",
  gps_nota: "Avec le GPS, l’appli cherche les stations-service près de vous. Sans lui, elle cherche autour d’un lieu de votre choix et ne demande pas l’autorisation de localisation.",
  gps_si: "Oui, utiliser ma position",
  gps_no: "Non, choisir un lieu",
  lugar_ph: "Ville, rue ou lieu…",
  buscar: "Rechercher",
  lugar_ayuda: "Saisissez un lieu puis appuyez sur Rechercher. La recherche utilise OpenStreetMap (Nominatim).",
  lugar_red: "Recherche impossible : vérifiez votre connexion internet.",
  lugar_nada: "Ce lieu est introuvable.",
});
Object.assign(TEXTOS.ca, {
  aj_ubic: "Ubicació",
  usar_gps: "Fes servir el GPS",
  sitio_pred: "Lloc predeterminat",
  sin_sitio_corto: "Sense triar",
  sin_sitio: "Has desactivat el GPS i encara no hi ha cap lloc predeterminat.",
  elegir_sitio: "Tria un lloc",
  otro_sitio: "Cerca en un altre lloc",
  volver_ubic: "Torna a la teva ubicació",
  buscando_en: n => "Cercant a: {0}".replace("{0}", n),
  gps_pregunta: "Vols fer servir el GPS?",
  gps_nota: "Amb el GPS, l’app cerca gasolineres a prop d’on ets. Sense, les cerca al voltant d’un lloc que triïs i no demana el permís d’ubicació.",
  gps_si: "Sí, fes servir la meva ubicació",
  gps_no: "No, triaré un lloc",
  lugar_ph: "Poble, carrer o lloc…",
  buscar: "Cerca",
  lugar_ayuda: "Escriu un lloc i prem Cerca. La cerca fa servir OpenStreetMap (Nominatim).",
  lugar_red: "No s’ha pogut cercar: comprova la connexió a internet.",
  lugar_nada: "No s’ha trobat aquest lloc.",
});
Object.assign(TEXTOS.de, {
  aj_ubic: "Standort",
  usar_gps: "GPS verwenden",
  sitio_pred: "Standardort",
  sin_sitio_corto: "Nicht gewählt",
  sin_sitio: "GPS ist aus und es gibt noch keinen Standardort.",
  elegir_sitio: "Ort wählen",
  otro_sitio: "Anderswo suchen",
  volver_ubic: "Zurück zu deinem Standort",
  buscando_en: n => "Suche rund um: {0}".replace("{0}", n),
  gps_pregunta: "GPS verwenden?",
  gps_nota: "Mit GPS sucht die App Tankstellen in deiner Nähe. Ohne GPS sucht sie rund um einen Ort deiner Wahl und fragt nicht nach der Standortberechtigung.",
  gps_si: "Ja, meinen Standort verwenden",
  gps_no: "Nein, einen Ort wählen",
  lugar_ph: "Ort, Straße oder Stadt…",
  buscar: "Suchen",
  lugar_ayuda: "Gib einen Ort ein und tippe auf Suchen. Die Suche nutzt OpenStreetMap (Nominatim).",
  lugar_red: "Suche nicht möglich: Prüfe deine Internetverbindung.",
  lugar_nada: "Dieser Ort wurde nicht gefunden.",
});
Object.assign(TEXTOS.it, {
  aj_ubic: "Posizione",
  usar_gps: "Usa il GPS",
  sitio_pred: "Luogo predefinito",
  sin_sitio_corto: "Non scelto",
  sin_sitio: "Il GPS è disattivato e non c’è ancora un luogo predefinito.",
  elegir_sitio: "Scegli un luogo",
  otro_sitio: "Cerca in un altro posto",
  volver_ubic: "Torna alla tua posizione",
  buscando_en: n => "Ricerca intorno a: {0}".replace("{0}", n),
  gps_pregunta: "Usare il GPS?",
  gps_nota: "Con il GPS l’app cerca i distributori vicino a te. Senza, li cerca intorno a un luogo che scegli e non chiede il permesso di localizzazione.",
  gps_si: "Sì, usa la mia posizione",
  gps_no: "No, scelgo un luogo",
  lugar_ph: "Paese, via o luogo…",
  buscar: "Cerca",
  lugar_ayuda: "Scrivi un luogo e tocca Cerca. La ricerca usa OpenStreetMap (Nominatim).",
  lugar_red: "Ricerca non riuscita: controlla la connessione a internet.",
  lugar_nada: "Luogo non trovato.",
});
Object.assign(TEXTOS.pt, {
  aj_ubic: "Localização",
  usar_gps: "Usar o GPS",
  sitio_pred: "Local predefinido",
  sin_sitio_corto: "Por escolher",
  sin_sitio: "O GPS está desligado e ainda não há um local predefinido.",
  elegir_sitio: "Escolher um local",
  otro_sitio: "Pesquisar noutro sítio",
  volver_ubic: "Voltar à sua localização",
  buscando_en: n => "A pesquisar em redor de: {0}".replace("{0}", n),
  gps_pregunta: "Usar o GPS?",
  gps_nota: "Com o GPS, a app procura postos de combustível perto de si. Sem ele, procura em redor de um local que escolher e não pede a permissão de localização.",
  gps_si: "Sim, usar a minha localização",
  gps_no: "Não, escolher um local",
  lugar_ph: "Localidade, rua ou local…",
  buscar: "Pesquisar",
  lugar_ayuda: "Escreva um local e toque em Pesquisar. A pesquisa usa o OpenStreetMap (Nominatim).",
  lugar_red: "Não foi possível pesquisar: verifique a ligação à internet.",
  lugar_nada: "Local não encontrado.",
});

// gasolineras en el camino entre dos sitios
Object.assign(TEXTOS.es, {
  ruta_titulo: "Gasolineras en el camino", ruta_desde: "Desde", ruta_hasta: "Hasta", mi_ubic: "Mi ubicación", elegir_destino: "Elegir destino",
  ruta_desvio: "Desvío máximo", ruta_ir: "Buscar en el camino", orden_camino: "Camino", camino: (a, b) => "Camino: {0} → {1}".replace("{0}", a).replace("{1}", b),
  salir_camino: "Salir del camino", desvio_max: n => "Desvío máximo: {0} km".replace("{0}", n), km_n: n => n + " km",
  km_camino: (k, d) => `km ${Math.round(k)} · desvío ${d.toFixed(1).replace(".", ",")} km`,
  ruta_red: "No se ha podido calcular la ruta: comprueba tu conexión a internet.", ruta_nada: "No se ha encontrado un camino entre esos dos sitios.", ruta_ubic: "No se ha podido obtener tu ubicación para empezar la ruta.",
});
Object.assign(TEXTOS.en, {
  ruta_titulo: "Stations along a route", ruta_desde: "From", ruta_hasta: "To", mi_ubic: "My location", elegir_destino: "Choose destination",
  ruta_desvio: "Maximum detour", ruta_ir: "Search along the route", orden_camino: "Route", camino: (a, b) => "Route: {0} → {1}".replace("{0}", a).replace("{1}", b),
  salir_camino: "Leave the route", desvio_max: n => "Maximum detour: {0} km".replace("{0}", n), km_n: n => n + " km",
  km_camino: (k, d) => `km ${Math.round(k)} · detour ${d.toFixed(1)} km`,
  ruta_red: "Couldn't work out the route: check your internet connection.", ruta_nada: "No route was found between those two places.", ruta_ubic: "Couldn't get your location to start the route.",
});
Object.assign(TEXTOS.fr, {
  ruta_titulo: "Stations sur le trajet", ruta_desde: "De", ruta_hasta: "À", mi_ubic: "Ma position", elegir_destino: "Choisir la destination",
  ruta_desvio: "Détour maximal", ruta_ir: "Chercher sur le trajet", orden_camino: "Trajet", camino: (a, b) => "Trajet : {0} → {1}".replace("{0}", a).replace("{1}", b),
  salir_camino: "Quitter le trajet", desvio_max: n => "Détour maximal : {0} km".replace("{0}", n), km_n: n => n + " km",
  km_camino: (k, d) => `km ${Math.round(k)} · détour ${d.toFixed(1).replace(".", ",")} km`,
  ruta_red: "Impossible de calculer l’itinéraire : vérifiez votre connexion internet.", ruta_nada: "Aucun itinéraire trouvé entre ces deux endroits.", ruta_ubic: "Impossible d’obtenir votre position pour démarrer l’itinéraire.",
});
Object.assign(TEXTOS.ca, {
  ruta_titulo: "Gasolineres pel camí", ruta_desde: "Des de", ruta_hasta: "Fins a", mi_ubic: "La meva ubicació", elegir_destino: "Tria la destinació",
  ruta_desvio: "Desviament màxim", ruta_ir: "Cerca pel camí", orden_camino: "Camí", camino: (a, b) => "Camí: {0} → {1}".replace("{0}", a).replace("{1}", b),
  salir_camino: "Surt del camí", desvio_max: n => "Desviament màxim: {0} km".replace("{0}", n), km_n: n => n + " km",
  km_camino: (k, d) => `km ${Math.round(k)} · desviament ${d.toFixed(1).replace(".", ",")} km`,
  ruta_red: "No s’ha pogut calcular la ruta: comprova la connexió a internet.", ruta_nada: "No s’ha trobat cap camí entre aquests dos llocs.", ruta_ubic: "No s’ha pogut obtenir la teva ubicació per començar la ruta.",
});
Object.assign(TEXTOS.de, {
  ruta_titulo: "Tankstellen auf der Strecke", ruta_desde: "Von", ruta_hasta: "Nach", mi_ubic: "Mein Standort", elegir_destino: "Ziel wählen",
  ruta_desvio: "Maximaler Umweg", ruta_ir: "Auf der Strecke suchen", orden_camino: "Strecke", camino: (a, b) => "Strecke: {0} → {1}".replace("{0}", a).replace("{1}", b),
  salir_camino: "Strecke verlassen", desvio_max: n => "Maximaler Umweg: {0} km".replace("{0}", n), km_n: n => n + " km",
  km_camino: (k, d) => `km ${Math.round(k)} · Umweg ${d.toFixed(1).replace(".", ",")} km`,
  ruta_red: "Die Route konnte nicht berechnet werden: Prüfe deine Internetverbindung.", ruta_nada: "Zwischen diesen beiden Orten wurde keine Route gefunden.", ruta_ubic: "Dein Standort für den Start der Route war nicht zu ermitteln.",
});
Object.assign(TEXTOS.it, {
  ruta_titulo: "Distributori lungo il percorso", ruta_desde: "Da", ruta_hasta: "A", mi_ubic: "La mia posizione", elegir_destino: "Scegli la destinazione",
  ruta_desvio: "Deviazione massima", ruta_ir: "Cerca lungo il percorso", orden_camino: "Percorso", camino: (a, b) => "Percorso: {0} → {1}".replace("{0}", a).replace("{1}", b),
  salir_camino: "Esci dal percorso", desvio_max: n => "Deviazione massima: {0} km".replace("{0}", n), km_n: n => n + " km",
  km_camino: (k, d) => `km ${Math.round(k)} · deviazione ${d.toFixed(1).replace(".", ",")} km`,
  ruta_red: "Impossibile calcolare il percorso: controlla la connessione a internet.", ruta_nada: "Nessun percorso trovato tra questi due luoghi.", ruta_ubic: "Impossibile ottenere la tua posizione per iniziare il percorso.",
});
Object.assign(TEXTOS.pt, {
  ruta_titulo: "Bombas no caminho", ruta_desde: "De", ruta_hasta: "Para", mi_ubic: "A minha localização", elegir_destino: "Escolher o destino",
  ruta_desvio: "Desvio máximo", ruta_ir: "Pesquisar no caminho", orden_camino: "Caminho", camino: (a, b) => "Caminho: {0} → {1}".replace("{0}", a).replace("{1}", b),
  salir_camino: "Sair do caminho", desvio_max: n => "Desvio máximo: {0} km".replace("{0}", n), km_n: n => n + " km",
  km_camino: (k, d) => `km ${Math.round(k)} · desvio ${d.toFixed(1).replace(".", ",")} km`,
  ruta_red: "Não foi possível calcular o trajeto: verifique a ligação à internet.", ruta_nada: "Não foi encontrado nenhum caminho entre esses dois locais.", ruta_ubic: "Não foi possível obter a sua localização para iniciar o trajeto.",
});

// ---- 30-nov (repaso): botón Aceptar, «Acerca de» y firma, como en Recordatorios ----
Object.assign(TEXTOS.es, {
  aceptar: "Aceptar",
  aj_acerca: "Acerca de",
  version_n: "Versión {0}",
  aj_acerca_p: "Precios oficiales del Ministerio, sin anuncios ni rastreo. Tus ajustes se quedan en este móvil.",
  aj_licencias: "Software libre (GPL-3.0). Mapa con Leaflet (BSD-2) y © colaboradores de OpenStreetMap; búsqueda de lugares con Nominatim y rutas con OSRM. Tipografía Nunito (SIL OFL 1.1).",
  codigo: "Código",
  firma: "Hecho por",
});
Object.assign(TEXTOS.en, {
  aceptar: "OK",
  aj_acerca: "About",
  version_n: "Version {0}",
  aj_acerca_p: "Official prices from the Spanish Ministry, no ads or tracking. Your settings stay on this phone.",
  aj_licencias: "Free software (GPL-3.0). Map with Leaflet (BSD-2) and © OpenStreetMap contributors; place search with Nominatim and routes with OSRM. Typeface: Nunito (SIL OFL 1.1).",
  codigo: "Code",
  firma: "Made by",
});
Object.assign(TEXTOS.fr, {
  aceptar: "OK",
  aj_acerca: "À propos",
  version_n: "Version {0}",
  aj_acerca_p: "Prix officiels du ministère espagnol, sans publicité ni pistage. Vos réglages restent sur ce téléphone.",
  aj_licencias: "Logiciel libre (GPL-3.0). Carte avec Leaflet (BSD-2) et © contributeurs d’OpenStreetMap ; recherche de lieux avec Nominatim et itinéraires avec OSRM. Police : Nunito (SIL OFL 1.1).",
  codigo: "Code",
  firma: "Créé par",
});
Object.assign(TEXTOS.ca, {
  aceptar: "D’acord",
  aj_acerca: "Quant a",
  version_n: "Versió {0}",
  aj_acerca_p: "Preus oficials del Ministeri, sense anuncis ni rastreig. Els teus ajustos es queden en aquest mòbil.",
  aj_licencias: "Programari lliure (GPL-3.0). Mapa amb Leaflet (BSD-2) i © col·laboradors d’OpenStreetMap; cerca de llocs amb Nominatim i rutes amb OSRM. Lletra: Nunito (SIL OFL 1.1).",
  codigo: "Codi",
  firma: "Fet per",
});
Object.assign(TEXTOS.de, {
  aceptar: "OK",
  aj_acerca: "Über",
  version_n: "Version {0}",
  aj_acerca_p: "Offizielle Preise des spanischen Ministeriums, ohne Werbung und Tracking. Deine Einstellungen bleiben auf diesem Handy.",
  aj_licencias: "Freie Software (GPL-3.0). Karte mit Leaflet (BSD-2) und © OpenStreetMap-Mitwirkende; Ortssuche mit Nominatim und Routen mit OSRM. Schrift: Nunito (SIL OFL 1.1).",
  codigo: "Code",
  firma: "Erstellt von",
});
Object.assign(TEXTOS.it, {
  aceptar: "OK",
  aj_acerca: "Informazioni",
  version_n: "Versione {0}",
  aj_acerca_p: "Prezzi ufficiali del Ministero spagnolo, senza pubblicità né tracciamento. Le tue impostazioni restano su questo telefono.",
  aj_licencias: "Software libero (GPL-3.0). Mappa con Leaflet (BSD-2) e © contributori di OpenStreetMap; ricerca dei luoghi con Nominatim e percorsi con OSRM. Carattere: Nunito (SIL OFL 1.1).",
  codigo: "Codice",
  firma: "Creato da",
});
Object.assign(TEXTOS.pt, {
  aceptar: "OK",
  aj_acerca: "Acerca de",
  version_n: "Versão {0}",
  aj_acerca_p: "Preços oficiais do Ministério espanhol, sem anúncios nem rastreio. As tuas definições ficam neste telemóvel.",
  aj_licencias: "Software livre (GPL-3.0). Mapa com Leaflet (BSD-2) e © colaboradores do OpenStreetMap; pesquisa de locais com Nominatim e rotas com OSRM. Tipo de letra: Nunito (SIL OFL 1.1).",
  codigo: "Código",
  firma: "Feito por",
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
