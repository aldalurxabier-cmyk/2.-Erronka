---
layout: page
title: Markatze Lengoaiak
---

## Sarrera
Atal honetan, gure enpresarentzat webgune estatiko bat garatuko dugu, HTML, CSS eta JavaScript erabiliz. Webgunearen helburua gure streaming plataforma aurkeztea eta eskaintzen dituen filmak, telesailak eta harpidetza-planak erakustea izango da. Plataformaren bidez, erabiltzaileek gai sozial desberdinak lantzen dituzten edukiak ezagutu ahal izango dituzte, hala nola hezkidetza, bullying-a, sexu-indarkeria, LGTBIQ+ eta giza eskubideak...

## Erabilitako Programak
- **HTML**: Testuak, izenburuak, irudiak eta estekak sortzeko.

- **CSS**: Koloreak, tamainak, botoiak eta elementuen kokapena aldatzeko.

- **JS**: Funtzioak egiteko.

- **Visual Studio Code**: Kodea idazteko eta editatzeko.

![Mi foto](../irudiak/visual.png)


- **GitHub**: Fitxategiak gordetzeko eta lana antolatzeko.

![MI foto](../irudiak/github.png)

## Karpeta eta fitxategien egitura
- **css/**: styleserronka.css fitxategia gordetzen du; webgunearen diseinua definitzen du.

- **doc/img/**: Irudiak gaika antolatzen ditu.

- **HTML fitxategiak**: Webguneko sei orriak dira.

- **Markdown fitxategiak (.md)**: Dokumentazioa idazteko erabiltzen dira.

- **_config.yml**: GitHub Pages edo Jekyll erabiltzen bada, konfigurazioa zehazten du.

- **JS**: Web-orrialdeari funtzioak ezartzeko.

## Webgunearen diseinua eta nabigazioa

Webguneko nabigazioa orri guztietan antzekoa da. Goiburuan ZineStream-en logotipoa agertzen da, eta menuan lau botoi daude: Hasiera, Katalogoa, Harpidetza-planak eta Alokairua. Botoi horien bidez, erabiltzaileak webguneko orri batetik bestera joan daiteke.

Erabiltzaileak hiru harpidetza-planak aukeratu ditzake, prezioak eta ezaugarriak ikusi, eta kalkulatu botoia erabiliz, aukeratutako planaren prezioa kalkulatu.


Erabiltzaileak katalogoan nabigatu dezake, filmak eta telesailak ikusi, IMDb-n haien informazioa kontsultatu eta kartelen gainean klik eginez alokairuaren prezioa kalkulatu.

![MI foto](../irudiak/edukia.png)





## HTML etiketak
```html
<!DOCTYPE html>
<html lang="eu">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hasiera - ZineStream</title>
    <link rel="stylesheet" href="Web-a/css/style.css">
</head>
<body>

   
    <header>
            <img src="Web-a/img/logoa.png" alt="ZineStream logoa" class="logoa">
            <h1>ZineStream - Streaming Plataforma</h1>
        <nav>
            <a href="index.html">Hasiera</a>
            <a href="katalogoa.html">Katalogoa</a>
            <a href="Harpidetza_Planak.html">Harpidetza-planak</a>
            <a href="alokairua.html">Alokairua</a>
        </nav>
    </header>
    <h2>Zer da gure plataforma?</h2>
        <p>Ongi etorri <b>ZineStream</b> plataformara! Filmak, telesailak eta dokumentalak online ikusteko euskal streaming zerbitzua gara.</p>
        <p>Gure helburua eduki onenak edozein gailutan (mugikorra, ordenagailua, tableta edo telebista) eta prezio eskuragarrian eskaintzea da.</p>
    <h2>Gure zerbitzuak</h2>
           
    <h3>Katalogoa</h3>
            <p>Ezagutu gure film eta telesailen bilduma osoa, generoka antolatuta.</p>
           
            <h3>Harpidetza-planak</h3>
            <p>Oinarrizkoa, Estandarra eta Premium planak. Kalkulatu zure kostua erraz!</p>
     
            <h3>Alokairua</h3>
            <p>Harpidetzarik gabe, alokatu nahi duzun filma edo telesaila eguneka.</p>
       
            <h3>Gure abantailak</h3>
            <ul>
                <li><b>Iragarkirik gabe:</b> ikusi zure film eta telesail gogokoenak etenik gabe.</li>
                <li><b>Hainbat hizkuntzatan:</b> edukiak euskaraz, gaztelaniaz eta jatorrizko bertsioan azpitituluekin.</li>
                <li><b>Edozein gailutan:</b> hasi filma telebistan eta jarraitu mugikorrean edo ordenagailuan.</li>
                <li><b>Konpromisorik gabe:</b> edozein unetan aldatu edo bertan behera utzi dezakezu harpidetza.</li>
            </ul>
       
   
    <footer>
        <p><b>ZineStream S.L.</b> | Otaola Hiribidea 29, 20600 Eibar (Gipuzkoa)</p>
        <p>Telefonoa: 943 00 11 22 | Emaila: info@zinestream.eus</p>
    </footer>

    <script src="Web-a/js/jsfunction.js"></script>
</body>
</html>
```
- **!DOCTYPE html**: Nabigatzaileari dokumentua HTML5 formatuan dagoela adierazten dio.

- **html**: HTML dokumentu osoa biltzen duen etiketa nagusia da. 

- **head**: Dokumentuaren konfigurazioari buruzko informazioa gordetzen du. 

- **meta**: Dokumentuari buruzko informazioa ematen du.

- **title**: Nabigatzaileko fitxan agertzen den orriaren izena zehazten du.

- **link**: Kanpoko fitxategiak HTML dokumentuarekin lotzeko erabiltzen da.

- **body**: Web-orrian ikusiko den eduki guztia biltzen du.

- **header**: Web-orriaren goiburua sortzen du. 

- **img**: Irudiak web-orrian erakusteko erabiltzen da. 

- **h1, h2 eta h3**: Izenburuak sortzeko erabiltzen dira. 

- **nav**: Web-orriaren nabigazio-menua sortzeko erabiltzen da.

- **a**: Estekak sortzeko erabiltzen da.

- **p**: Testuak paragrafoetan antolatzeko erabiltzen da.

- **b**: Testuaren zati bat letra lodiz erakusteko erabiltzen da.

- **div**: Eduki edo elementu desberdinak talde batean biltzeko erabiltzen da.

- **ul**: Ordenatu gabeko zerrendak sortzeko erabiltzen da.

- **ol**: Zenbakidun zerrendak sortzeko erabiltzen da.

- **li**: Zerrenda bateko elementu bakoitza sortzeko erabiltzen da.

- **table**: Datuak taula batean antolatzeko erabiltzen da.

- **tr**: Taula bateko errenkada sortzeko erabiltzen da.

- **td**: Taula bateko gelaxka sortzeko erabiltzen da.

- **button**: Botoiak sortzeko erabiltzen da.

- **onclick**: Elementu batean klik egitean JavaScript funtzio bat exekutatzeko erabiltzen da.

- **footer**: Web-orriaren oina sortzen du. 

- **script**: JavaScript kodea HTML dokumentuarekin lotzeko  erabiltzen da.

- **class**: HTML elementuei izen bat emateko erabiltzen da.

## CSS Propietateak 
```css
body {
    background-color: #141414;
    color: white;
    font-family: Arial;
    margin: 0;
    text-align: center;
}

header {
    background-color: #E50914;
    padding: 20px;
    text-align: center;
    width: 100%;
    box-sizing: border-box;
}

h1 {
    color: black;
}

nav {
    margin-top: 20px;
}

nav a {
    background-color: #333;
    color: white;
    text-decoration: none;
    padding: 10px;
    margin: 5px;
    border-radius: 15px;
}

h2 {
    text-align: center;
    margin-top: 40px;
}

h3 {
    color: red;
    margin-left: 20px;
    text-align: center;
}

.pelikulak {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-bottom: 30px;
}

.pelikula {
    text-align: center;
    width: 200px;
}

.pelikula img {
    width: 180px;
    height: 250px;
    margin: 10px;
    display: block;
    border-radius: 15px;
}

.pelikula a {
    display: block;
    text-align: center;
    color: #E50914;
    text-decoration: none;
    margin-top: 10px;
}

img:hover {
    transform: scale(1.1);
}

footer{background-color: #E50914;
    padding: 20px;
    text-align: center;
    }

    table{
        border: #141414;
        text-align: center;
    }

    .logoa {
    width: 100px;
    height: auto;}

    table {
    margin: 20px auto;
    border-collapse: collapse;
    text-align: center;
}
td {
    border: 1px solid white;
    padding: 12px 20px;
}

.planes {
    display: flex;
    justify-content: center;
    gap: 20px;
}

.planes img {
    width: 250px;
    border-radius: 20px;
}



button {
    padding: 12px 30px;
    font-size: 18px;
    margin-top: 20px;
    border-radius: 8px;
    cursor: pointer;
}
```
- **body**: Web orri osoaren itxura orokorra aldatzen du.

- **background-color**: Atzeko planoaren kolorea aldatzen du.

- **color**: Testuaren kolorea aldatzen du.

- **font-family**: Letra mota aldatzen du.

- **margin**: Kanpoko marjina ezartzen du.

- **text-align**: Testua lerrokatzen du.

- **header**: Web orriaren goiko zatia aldatzen du.

- **padding**: Edukiaren eta ertzaren arteko barneko espazioa ezartzen du.

- **width**: Elementu baten zabalera ezartzen du.

- **box-sizing**: Elementu baten zabalera eta altuera nola kalkulatzen diren kontrolatzen du.

- **h1**: Izenburu nagusia aldatzen du.

- **nav**: Nabigazio eremua aldatzen du.

- **nav a**: Nabigazio barruko estekak aldatzen ditu.

- **text-decoration**: Testuaren apaingarriak gehitzen edo kentzen ditu, azpimarra adibidez.

- **border-radius**: Elementu baten ertzak biribiltzen ditu.

- **h2**: Bigarren mailako izenburuak aldatzen ditu.

- **margin-top**: Goiko marjina ezartzen du.

- **h3**: Hirugarren mailako izenburuak aldatzen ditu.

- **margin-left**: Ezkerreko marjina ezartzen du.

- **display**: Elementu bat orrian nola erakusten den zehazten du.

- **justify-content**: Elementuak horizontalki antolatzen eta 
lerrokatzen ditu.

- **gap**: Elementuen arteko espazioa ezartzen du.

- **margin-bottom**: Beheko marjina ezartzen du.

- **.pelikula**: Pelikula klasea duten elementuak aldatzen ditu.

- **img**: Web orriko irudiak aldatzen ditu.

- **height**: Elementu baten altuera ezartzen du.

- **display: block**: Elementua lerro propio batean erakusten du.

- **hover**: Sagua elementu baten gainetik pasatzean aldaketak aplikatzen ditu.

- **transform**: Elementu baten tamaina, posizioa edo forma aldatzeko aukera ematen du.

- **footer**: Web orriaren beheko zatia aldatzen du.

- **table**: Taulen itxura aldatzen du.

- **border**: Elementu baten ertzak ezartzen ditu.

- **border-collapse**: Taula bateko gelaxken ertzak elkartzen ditu.

- **td**: Taula bateko gelaxkak aldatzen ditu.

- **.logoa**: Logoa klasea duten elementuak aldatzen ditu.

- **.planes**: Harpidetza planen antolaketa aldatzen du.

- **button**: Botoien itxura aldatzen du.

- **font-size**: Letren tamaina aldatzen du.

- **cursor**: Saguaren kurtsorearen itxura aldatzen du.


    

## JS funtzioak
### Kalkulatu funtzioa (Harpidetza-Plana)

Funtzio hau harpidetza-planen prezioa kalkulatzeko sortu dugu. Lehenik, erabiltzaileari harpidetza-plana aukeratzeko eskatzen diogu **prompt()** metodoaren bidez (1, 2 edo 3). Ondoren, alokairuaren iraupena hilabetetan eskatzen diogu.

**parseInt()** metodoa erabiltzen dugu sartutako datuak zenbaki oso bihurtzeko. Ondoren, **if** eta **else if** baldintzen bidez, aukeratutako plana eta hilabete kopurua egiaztatzen ditugu.

- 1. plana: Hilabete bakoitzeko 5 € kalkulatzen ditugu.
- 2. plana: Hilabete bakoitzeko 10 € kalkulatzen ditugu.
- 3. plana: Hilabete bakoitzeko 15 € kalkulatzen ditugu.

Hilabete kopurua 0 edo txikiagoa bada, errore-mezu bat erakusten diogu erabiltzaileari. Plan oker bat aukeratzean baita abisu bat erakusten da.

Azkenik, aukeratutako planaren eta hilabete kopuruaren arabera, guztizko prezioa kalkulatzen dugu eta **alert()** metodoaren bidez eurotan erakusten diogu erabiltzaileari.

FORMULA: **Planaren prezioa x hilabeteak**

![Mi foto](../irudiak/harpidetza%20plana.png)

### Funtzioaren kodea
```js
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
```
- **function**: Funtzio bat sortzeko erabiltzen da.

- **var**: Aldagai bat deklaratzeko erabiltzen da.

- **prompt()**: Erabiltzaileari datuak eskatzeko leiho bat irekitzen du.

- **parseInt()**: Sartutako datua zenbaki oso bihurtzen du.

- **if**: Baldintza bat egia den egiaztatzen du.

- **else if**: Beste baldintza bat egia den egiaztatzen du.

- **else**: Aurreko baldintzak betetzen ez direnean exekutatzen da.

- **alert()**: Mezu bat pantailan erakusten du.

- **===**: Bi balio berdinak diren konparatzen du.

### Kalkulatufilmak eta Kalkulatutelesaiak funtzioak

Funtzio hau filmen eta telesailen alokairuaren prezioa kalkulatzeko sortu dugu. Lehenik, erabiltzaileari alokairuaren iraupena hilabetetan eskatzen diogu **prompt()** metodoaren bidez.

**Number()** metodoa erabiltzen dugu sartutako datua zenbaki bihurtzeko. Ondoren, **Number.isInteger()** metodoaren bidez zenbakia osoa den egiaztatzen dugu, eta **if** eta **else if** baldintzak erabiltzen ditugu datuak zuzenak diren konprobatzeko.

Hilabete kopurua ez bada zuzena, errore-mezu bat erakusten diogu erabiltzaileari.

Azkenik, kalkulatutako prezioa **alert()** metodoaren bidez eurotan erakusten diogu erabiltzaileari.

 TELESAIAK: **y = x+2**

 FILMA: **y = x^2 + x + 2**

![Mi foto](../irudiak/film.png)
### Funtzioaren kodea
```js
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
```
- **function**: Funtzio bat sortzeko erabiltzen da.

- **var**: Aldagai bat deklaratzeko erabiltzen da.

- **Number()**: Sartutako datua zenbaki bihurtzen du.

- **prompt()**: Erabiltzaileari datuak eskatzeko leiho bat irekitzen du.

- **Number.isInteger()**: Zenbaki bat osoa den egiaztatzen du.

- **if**: Baldintza bat egia den egiaztatzen du.

- **else if**: Beste baldintza bat egia den egiaztatzen du.

- **alert()**: Mezu bat pantailan erakusten du.



