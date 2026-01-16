//initialiser la carte et le fond de carte 
var map = L.map('map', {
center: [48.111, -1.677],
zoom: 10 });

// Ajouter des fonds de carte
var baselayers = {
  
  OrthoRM: L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?',
                         {layers: 'raster:ortho2021'}),
  
OSM: L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/" target="_blank">Humanitarian OpenStreetMap Team</a> hosted by <a href="https://openstreetmap.fr/" target="_blank">OpenStreetMap France</a>'
}),
  
ESRI: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
	attribution: 'Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom, 2012'
}),
  
carto: L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
	subdomains: 'abcd',
	maxZoom: 20
}),
  
 sat: L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.{ext}', {
	minZoom: 0,
	maxZoom: 20,
	attribution: '&copy; CNES, Distribution Airbus DS, © Airbus DS, © PlanetObserver (Contains Copernicus Data) | &copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
	ext: 'jpg'
})};

baselayers.OSM.addTo(map);

// Ajouter l'echelle cartographique
L.control.scale().addTo(map);

// Ajouter des marqueurs manuels avec logos


var blacky = L.icon({
iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIN2yiGLWesz-6mpcaTX4i3WfxNe-Y6emlXw&s',
iconSize: [50, 50] });
var blacky = L.marker([48.1024284, -1.6965505], {icon: blacky});


//CONTENU POPUPSIGAT
var popuprennes2 = '<h1>Université Rennes 2 </h1> <br> <img src ="https://esigat.wordpress.com/wp-content/uploads/2025/11/whatsapp-image-2025-09-19-a-15.39.53_ec27dad0.jpg" width="350"> <iframe width="350" height="315" src="https://www.youtube.com/embed/nkFzkFcPMyg?si=ScpxYZdwf8kU_1Bu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
var customOptions = {'maxWidth': '500', 'className' : 'custom'}

var rennes2icone = L.icon({
iconUrl: 'https://pbs.twimg.com/profile_images/1443962339129241602/RKD897Ry_400x400.jpg',
iconSize: [30, 30] });
var Rennes2 = L.marker([48.118423179917166, -1.7026061065942963],{icon: rennes2icone}).bindPopup(popuprennes2,customOptions);


//insertion couche WMS 
var Circulation = L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?',
{layers: 'trp_rout:v_rva_trafic_fcd',
 format: 'image/png',
 transparent: true});

var batiments = L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?',
{layers: 'ref_cad:batiment',
 format: 'image/png',
 transparent: true});

var metro = L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?',
{layers: 'trp_coll:metro_station',
 format: 'image/png',
 transparent: true}).addTo(map);

// Ajout des Stations de vélos

var url = 'https://raw.githubusercontent.com/mastersigat/data/main/velostar.geojson';
$.getJSON(url, function (geojson) {
var velos = L.geoJson(geojson,
                     {
// Transformer les marqueurs en point
pointToLayer: function (geoJsonPoint, latlng) {
return L.circleMarker(latlng);
},
// Modifier la symbologie des points
style: function (geoJsonFeature) {
return {
fillColor: '#023e82',
radius: 4,
fillOpacity: 0.7,
stroke: false};
},
}
                     ).addTo(map);
  // Ajout Popup
velos.bindPopup(function(velos) {console.log(velos.feature.properties);
return "<h2> Station : "+velos.feature.properties.nom+"</h2>"+"<hr><h3>"
+velos.feature.properties.nombreemplacementstheorique+ "&nbsp; vélos</h3>" ;
});
});


// Deéclarer couche a afficher

var couches = { 
  "Traffic en temps réel": Circulation,
    "Batiements": batiments,
"Metro": metro,
"blacky": blacky,
 "salle des sigat": Rennes2,
  
};


L.control.layers(baselayers, couches,{ 
  position: 'topleft',
  collapsed: true 
  }).addTo(map);