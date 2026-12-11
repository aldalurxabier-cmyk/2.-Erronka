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
<<<<<<< HEAD

=======
>>>>>>> 06d9747e470ec6c764dfcf62ac5acb34122520bb
>>>>>>> fa71fa8e80ea4334b8e28997ea1707285abb6792
