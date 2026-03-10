// ===============================
// Inisialisasi Peta
// ===============================

var map = L.map('map').setView([-6.9,107.6],13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
maxZoom:19
}).addTo(map);


// ===============================
// Ambil data lampu
// ===============================

var lampuData = JSON.parse(localStorage.getItem("lampu")) || [];

var markerLayer = L.layerGroup().addTo(map);


// ===============================
// Tampilkan lampu saat halaman dibuka
// ===============================

function tampilkanLampu(){

markerLayer.clearLayers();

lampuData.forEach(function(d){

var marker = L.marker([d.lat,d.lng]).addTo(markerLayer);

marker.bindPopup(

"Koordinat<br>"+d.lat+", "+d.lng

);

});

}

tampilkanLampu();


// ===============================
// Klik peta isi koordinat otomatis
// ===============================

map.on('click',function(e){

document.getElementById("lat").value = e.latlng.lat.toFixed(6);

document.getElementById("lng").value = e.latlng.lng.toFixed(6);

});


// ===============================
// Tambah titik lampu
// ===============================

function tambahTitik(){

var lat=parseFloat(document.getElementById("lat").value);
var lng=parseFloat(document.getElementById("lng").value);

if(isNaN(lat)||isNaN(lng)){

alert("Koordinat tidak valid");
return;

}

var marker = L.marker([lat,lng]).addTo(markerLayer);

marker.bindPopup(

"Koordinat<br>"+lat+", "+lng

).openPopup();

lampuData.push({

lat:lat,
lng:lng

});

localStorage.setItem("lampu",JSON.stringify(lampuData));

map.setView([lat,lng],17);

}


// ===============================
// Export CSV
// ===============================

function exportCSV(){

let csv="Nama,Latitude,Longitude\n";

lampuData.forEach(function(d,i){

csv+="Lampu "+(i+1)+","+d.lat+","+d.lng+"\n";

});

var blob=new Blob([csv],{type:"text/csv"});

var link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="lampu-jalan.csv";

link.click();

}


// ===============================
// Hapus semua data
// ===============================

function hapusSemua(){

if(confirm("Hapus semua data lampu?")){

localStorage.removeItem("lampu");

location.reload();

}

}