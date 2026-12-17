
function kalkulatu() {

var Plana;
var Hilabeteak;
var Prezioa;

Plana = parseInt(prompt("Sartu harpidetza plana (1, 2 edo 3):"));
Hilabeteak = parseInt(prompt("Sartu hilabete kopurua (zenbaki osoa):"));

if (Hilabeteak <= 0) {
    alert("Hilabete kopurua ez da zuzena.");
} else if (Plana === 1) {
    Prezioa = 5 * Hilabeteak;
    alert(Prezioa + ' €');
} else if (Plana === 2) {
    Prezioa = 10 * Hilabeteak;
    alert(Prezioa + ' €');
} else if (Plana === 3) {
    Prezioa = 15 * Hilabeteak;
    alert(Prezioa + ' €');
} else {
    alert("Plan okerra sartu duzu.");
}
}

function kalkulatufilmak() {

var Film_Prezioa
var Telesail_Prezioa
var Film_Kopurua
var Telesail_Kopurua

Film_Kopurua= parseInt(prompt("Sartu film kopurua (zenbaki osoa):"));
Telesail_Kopurua= parseInt(prompt("Sartu telesail kopurua (zenbaki osoa):"));

if (Film_Kopurua < 1) {
    alert("Film kopurua ez da zuzena.");
    if (Film_Kopurua.isInteger == false) {
        alert("Film kopurua ez da zenbaki osoa.");
    }
} else {
    Film_Prezioa = (Film_Kopurua^2) + (Film_Kopurua + 2);
alert("Film prezioa: " + Film_Prezioa + " €");
}

if (Telesail_Kopurua < 1) {
    alert("Telesail kopurua ez da zuzena.");
    if (Telesail_Kopurua.isInteger == false) {
        alert("Telesail kopurua ez da zenbaki osoa.");
    }
} else {
     Telesail_Prezioa = Telesail_Kopurua + 2
alert("Telesail prezioa: " + Telesail_Prezioa + " €");
}


}

function kalkulatutelesaiak() {}
