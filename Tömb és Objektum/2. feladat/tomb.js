let adatok = []; 

function adatBekuldes() { 
   
    let nev = document.getElementById("nev").value; 
    let telepules = document.getElementById("telepules").value; 
    let szuldatum = document.getElementById("szuldatum").value; 

    let szemely = { 
        nev: nev, 
        telepules: telepules, 
        szuletesidatum: szuldatum 
    };

    adatok.push(szemely); 
    console.log(adatok); 
}