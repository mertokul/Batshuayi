let takimListesi = document.querySelector("#takimSec");
let batshuayiResmi = document.querySelector("#batshuayi");

takimListesi.addEventListener("change", degistir);

function degistir() {
    let secilen = this.value;
    batshuayiResmi.src = "images/" + secilen + ".png";

  if(secilen === "galatasaray"){
        document.getElementById("aciklama").innerText = "Ortalama Golcü"; 
        document.getElementById("enerji").style.width = "60%";
        document.getElementById("enerji").style.backgroundColor = "orange";  
    } 
    else if(secilen === "fenerbahce"){ 
        document.getElementById("aciklama").innerText = "Kurtarıcı Golcü"; 
        document.getElementById("enerji").style.width = "90%";
        document.getElementById("enerji").style.backgroundColor = "green";  
    } 
    else if(secilen === "besiktas"){ 
        document.getElementById("aciklama").innerText = "Direk Ustası ( Emenike )"; 
        document.getElementById("enerji").style.width = "30%";
        document.getElementById("enerji").style.backgroundColor = "red";  
    }
}