function veletlenSzamGenerator() {
    
    let maxErtek = parseInt(prompt("Adj meg egy 0-nál nagyobb számot:")); 
    if (isNaN(maxErtek) || maxErtek <= 0) {
        alert("Hibás szám!");
        return;
    }

    
    let szamok = []; 
    for (let i = 0; i < 100; i++) {
        let generaltSzam = Math.floor(Math.random() * (maxErtek + 1)); 
        
        // ha 0, akkor +15:
        if (generaltSzam === 0) {
            generaltSzam += 15; 
        }
        szamok.push(generaltSzam); 
    }

    
    console.log("Tömb tartalma:", szamok); 
    console.log("Legnagyobb szám:", Math.max(...szamok)); 
    console.log("Legkisebb szám:", Math.min(...szamok));
}