
function kalkulatu() {
    alert("Kaixo!");
    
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
