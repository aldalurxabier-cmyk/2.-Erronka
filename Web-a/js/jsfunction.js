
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

var Hilabeteak;
var Prezioa;

Hilabeteak = Number(prompt("Sartu hilabete kopurua (zenbaki osoa):"));

if (!Number.isInteger(Hilabeteak) || Hilabeteak <= 1) {
    alert("Hilabete kopurua ez da zuzena.");
} else if (Hilabeteak > 1) {
    Prezioa = Hilabeteak**2 + Hilabeteak + 2;
    alert(Prezioa + ' €');
}
}
function kalkulatutelesaiak() {

    var Hilabeteak;
    var Prezioa;    
    
    Hilabeteak = Number(prompt("Sartu hilabete kopurua (zenbaki osoa):"));

    if (!Number.isInteger(Hilabeteak) || Hilabeteak <= 1) {
    alert("Hilabete kopurua ez da zuzena.");
} else if (Hilabeteak > 1) {
    Prezioa = Hilabeteak+2;
    alert(Prezioa + ' €');
}
}