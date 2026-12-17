// Il codice
const codiceSegreto = "4826";

// I 5 numeri
const numeriIndizio = ["17533", "93114", "51870", "13797", "25516"];

// postazioni
const postazioni = document.querySelectorAll(".postazione");

postazioni.forEach((postazione, index) => {
    postazione.addEventListener("click", function () {
        let messaggio = "";
        
      
        if (index === 0) {
            messaggio = "Hai trovato il FOGLIO ROSSO! Contiene il numero: " + numeriIndizio[0];
        } else if (index === 2) {
            messaggio = "Hai trovato il FOGLIO BLU! Contiene il numero: " + numeriIndizio[1];
        } else if (index === 4) {
            messaggio = "Hai trovato il FOGLIO VERDE! Contiene il numero: " + numeriIndizio[2];
        } else if (index === 6) {
            messaggio = "Hai trovato il FOGLIO GIALLO! Contiene il numero: " + numeriIndizio[3];
        } else if (index === 8) {
            messaggio = "Hai trovato il FOGLIO ROSA! Contiene il numero: " + numeriIndizio[4];
        } else {
            messaggio = "La cassetta di questa postazione è vuota... Continua a cercare!";
        }
        
        // messaggio
        alert(messaggio);
    });
});

// verifica codice in "Esempio 0000"
document.getElementById("verifica").addEventListener("click", function () {
    
    const inputCodice = document.getElementById("codice");
    
   
    let testoInserito = "";
    if (inputCodice) {
        testoInserito = inputCodice.value.trim();
    } else {
        
        const inputAlternativo = document.querySelector("input");
        if (inputAlternativo) {
            testoInserito = inputAlternativo.value.trim();
        } else {
            alert("Errore: Non trovo la casella di testo nella pagina HTML!");
            return;
        }
    }
    
    // controllo se il codice è "4826"
    if (testoInserito === codiceSegreto) {
        alert("CODICE GIUSTO! Stai per scappare...");
        // reindirizzamento
        window.location.href = "scappato.html"; 
    } else {
        alert("CODICE SBAGLIATO! La porta resta bloccata. Ricontrolla i numeri pari dei fogli!");
    }
});
