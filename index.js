
let genererMot = document.getElementById("genererMot");
let motCache = document.getElementById("motCache");
let form = document.getElementById("form");
let valider = document.getElementById("valider");
let inputReponse = document.getElementById("answer");
let gameOver = document.querySelector(".gameOver");
let abandonner = document.getElementById("nextWord")
let motADeviner = "";
let tentative = "";
let tableauAdeviner = [];
let tableauEtoile = [];
let count = 1

async function obtenirMot() {
    try {
        // 1. On attend la réponse du réseau
        const response = await fetch("https://random-word-api.herokuapp.com/word?lang=fr");
        // 2. On extrait le contenu au format JSON (qui est aussi une promesse)
        const listeMots = await response.json();

        // 3. L'API renvoie un tableau, donc on prend le premier élément [0]
        motADeviner = listeMots[0];
        motADeviner.toLowerCase();
        tableauAdeviner = motADeviner.split('')
        tableauEtoile = motADeviner.split("").map(() => "*")
        motCache.innerText = tableauEtoile.join(" ");
        genererMot.style.display = "none";
        valider.classList.toggle("valider");
        if(count % 2 == 0){
             gameOver.classList.toggle("succes");
             count += 1
        }
        console.log(count, tableauAdeviner)
        return motCache;
    } catch (erreur) {
        console.error("Erreur lors de la récupération :", erreur);
    }
}


function validerMot() {
    form.addEventListener('submit', (e) => {
        e.preventDefault()
    }
    )
    tentative = inputReponse.value.toLowerCase();
    console.log(tentative)

    for (let i = 0; i < motADeviner.length; i++) {
        if (tableauAdeviner[i] == tentative) {
            tableauEtoile[i] = tentative;
        }

    }
    console.log(tableauEtoile.join(""))
    motCache.innerText = tableauEtoile.join("");
    if (tableauEtoile.join("") == motADeviner) {
        genererMot.style.display = "block";
        valider.classList.toggle("valider");
        gameOver.classList.toggle("succes");
        count += 1;
        motADeviner = "";
       form.reset();
    }
    form.reset();
}

function regenerer(){
    count = 1
    motADeviner = ""; 
    valider.classList.toggle("valider");
    obtenirMot()
   
}

genererMot.addEventListener('click', obtenirMot);

abandonner.addEventListener('click', regenerer);
valider.addEventListener('click', validerMot);