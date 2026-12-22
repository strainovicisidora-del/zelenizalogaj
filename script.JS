let dugmeZapocni = document.getElementById("dugmeZapocni");
let br=0;
let dugmeKontakt = document.getElementById("dugmeKontakt");


dugmeZapocni.addEventListener("click", function () {
    document.getElementById("porukaPocetak").innerHTML = "<strong>Odličan izbor!</strong> Izaberi plan ispod.";
    console.log("Kliknuto je dugme Započni Danas!");
    br++;
    console.log(br);
});


dugmeKontakt.addEventListener("click", function () {
    document.getElementById("porukaKontakt").innerHTML = "Preusmeravam te na <strong>Kontakt</strong> sekciju.";
    console.log("Kliknuto je dugme Kontaktiraj nas!");
});
