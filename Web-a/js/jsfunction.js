
var Plana;
var Hilabeteak;
var Prezioa;

Plana = parseInt(prompt("Sartu harpidetza plana (Oinarrizkoa, Estandarra edo Premium):"));
Hilabeteak = parseInt(prompt("Sartu hilabete kopurua (zenbaki osoa):"));

if (Hilabeteak <= 0) {
    alert("Hilabete kopurua ez da zuzena.");
} else if (Plana === Oinarrizkoa) {
    Prezioa = 5 * Hilabeteak;
    alert(Prezioa + ' €');
} else if (Plana === Estandarra) {
    Prezioa = 10 * Hilabeteak;
    alert(Prezioa + ' €');
} else if (Plana === Premium) {
    Prezioa = 15 * Hilabeteak;
    alert(Prezioa + ' €');
} else {
    alert("Plan okerra sartu duzu.");
}

