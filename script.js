var map=L.map('map').setView([-6.953,110.31],15);
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{attribution:'Esri'}).addTo(map);
var poly=[[-6.949,110.306],[-6.949,110.314],[-6.956,110.314],[-6.956,110.306]];
L.polygon(poly,{color:'orange'}).addTo(map).bindPopup('<b>Area Kajian</b><br>Wisata Mangrove Tapak');