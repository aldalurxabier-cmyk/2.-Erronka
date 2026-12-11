<<<<<<< HEAD
function kalkulatu() { 
=======
<<<<<<< HEAD

=======
<<<<<<< HEAD

=======
<<<<<<< HEAD
function kalkulatu() {
    alert("Kaixo!");
}
>>>>>>> 6a9a3c8c9dbbbbca92bfdc797f3977a88dbb5bcd
=======
>>>>>>> fa71fa8e80ea4334b8e28997ea1707285abb6792
>>>>>>> c23a218da73af4cc142526ea75338a949fd68e19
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
