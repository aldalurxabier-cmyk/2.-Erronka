---
layout: page
title: Datu Baseak
---

## Aurkibidea

1. [Sarrera eta Datu-basearen Migrazioa (Access -> MariaDB/MySQL)](#1-sarrera-eta-datu-basearen-migrazioa-access---mariadbmysql)
2. [Diseinu Fisikoa: Datu-basea eta Taulak Sortzea (`CREATE DATABASE` eta `CREATE TABLE`)](#2-diseinu-fisikoa-datu-basea-eta-taulak-sortzea-create-database-eta-create-table)
3. [Gakoen Zehaztapenak eta Osotasun Erreferentziala (`PK` eta `FK`)](#3-gakoen-zehaztapenak-eta-osotasun-erreferentziala-pk-eta-fk)
4. [Osotasun-arauak (6 Arauak)](#4-osotasun-arauak-6-arauak)
5. [Datuen Txertaketa eta Eguneraketa (`INSERT`, `ALTER TABLE`, `UPDATE`)](#5-datuen-txertaketa-eta-eguneraketa-insert-alter-table-update)
6. [Adimen Artifizialari (AA) Emandako PROMPT-ak eta Izandako Arazoak](#6-adimen-artifizialari-aa-emandako-prompt-ak-eta-izandako-arazoak)
7. [Kontsultak (SQL)](#7-kontsultak-sql)
8. [Transakzioak eta Datuen Osotasuna](#8-transakzioak-eta-datuen-osotasuna)
9. [Integritate Erreferentzialaren Frogak Taula Gurasoetan (`UPDATE` eta `DELETE`)](#9-integritate-erreferentzialaren-frogak-taula-gurasoetan-update-eta-delete)
10. [Urruneko Konexioa Bezero-ekipo Batetik](#10-urruneko-konexioa-bezero-ekipo-batetik)

---

## 1. Sarrera eta Datu-basearen Migrazioa (Access -> MariaDB/MySQL)

Erronka 2 honen helburu nagusia gure streaming plataformaren azpiegitura teknologikoa martxan jartzea da. Plataformak katalogo zabala eskaintzen du (pelikulak, dokumentalak eta telesailak), eta arreta berezia jartzen die gai sozialei (**hezkidetza, bullying-a, sexu-indarkeria, LGTBIQ+ eta giza eskubideak**).

Lehenengo erronkan Microsoft Access-en (`2. Erronka DB1.accdb`) diseinatutako eredu erlazionaletik abiatuta, datu-basea MariaDB / MySQL zerbitzari batera (XAMPP ingurunean) migratu eta egokitu dugu, `Erronka2_DB` izenarekin.

Migrazio honetan **10 taula normalizatuak** sortu dira (`Erabiltzailea`, `Plana`, `Profila`, `Edukiak`, `Dokumentalak`, `Pelikulak`, `Episodioak`, `Denboraldiak`, `Serieak` eta `Bistaratzea`), bezero-ekipoetatik datuak kontsultatu eta kudeatu ahal izateko.

![Access-eko eredu erlazionala](img/01_access_eredua.png)

---

## 2. Diseinu Fisikoa: Datu-basea eta Taulak Sortzea (`CREATE DATABASE` eta `CREATE TABLE`)

Datu-basearen egitura fisikoa sortzeko **DDL** (*Data Definition Language*) lengoaia erabili dugu. Lengoaia honetako komandoen eta klausulen bidez datu-basea bera, taulak, zutabeen datu-motak, gakoak (`PK` eta `FK`) eta osotasun-arauak definitzen dira.

### 2.1. Datu-basea sortzeko eta hautatzeko erabilitako komandoak

* `CREATE DATABASE Erronka2_DB;`: MariaDB/MySQL zerbitzarian `Erronka2_DB` izeneko datu-base hutsa sortzen du.
* `USE Erronka2_DB;`: Hortik aurrera exekutatuko diren komando guztiak (taulak sortu, datuak txertatu, kontsultak egin...) datu-base horren barruan exekuta daitezen hautatzen du.

```sql
CREATE DATABASE Erronka2_DB;
USE Erronka2_DB;
```

### 2.2. Taulak sortzeko erabilitako elementu guztien azalpena (`CREATE TABLE`)

`CREATE TABLE taula_izena (...)` sententziaren barruan, taula bakoitzaren egitura definitzeko ondorengo datu-motak, propietateak eta murrizketak erabili ditugu:

#### A) Datu-motak (*Data Types*)
* **`INT`**: zenbaki osoak (hamartarrik gabeak) gordetzeko erabili da. Identifikatzaileetan (`ErabiltzaileID`, `PlanID`, `ProfilID`, `EdukiaID`, `denboraldiID`, `SerieID`), minututako iraupenetan (`iraupena`, `Ikustaldi_denbora`), gutxieneko adinean (`adin_gutxienekoa`), episodio-zenbakian (`episodio_zenbakia`), denboraldi kopuruan (`denboraldi_kopurua`) eta balorazioetan (`balorazioa`) erabili dugu.
* **`VARCHAR(n)`**: luzera aldakorreko testu-kateak gordetzeko erabili da, parentesi artean gehienezko karaktere kopurua (`n`) mugatuz biltegiratzea optimizatzeko:
  * `VARCHAR(30)`: rol motarako (`mota_rol`, adib. `'Heldua'` edo `'Haurra'`).
  * `VARCHAR(50)`: pertsonen eta planen izenetarako (`izena`, `abizena`).
  * `VARCHAR(100)`: posta elektronikoetarako (`posta`), pasahitzetarako (`pasahitza`) eta dokumentalen gaietarako (`gaia`).
  * `VARCHAR(150)`: edukien eta episodioen izenburu luzeetarako (`titulua`).
  * `VARCHAR(255)`: denboraldien deskribapen edo sinopsietarako (`sinopsia`).
* **`DATE`**: datak `YYYY-MM-DD` formatu estandarrean gordetzeko erabili da (`sortze_data`, `Hasiera_data`, `Amaiera_data`, `estrenatze_data` eta `ikustaldi_data`).
* **`FLOAT`**: zenbaki dezimalak gordetzeko erabili da, zehazki harpidetza-planen prezioak (`prezioa`, adib. `7.99`, `11.99`, `15.99`) zehaztasunez gordetzeko.

#### B) Gakoak eta Identifikatzaileak (`PRIMARY KEY`, `AUTO_INCREMENT`, `FOREIGN KEY`)
* **`PRIMARY KEY`**: taula bakoitzean erregistro bakoitza modu bakarrean identifikatzen duen gako nagusia ezartzen du (ezin da errepikatu eta ezin da `NULL` izan).
  * Taula bakunetan zutabe bakar baten gainean jarri da (`ErabiltzaileID`, `PlanID`, `ProfilID`, `EdukiaID`, `denboraldiID`, `SerieID`).
  * `Bistaratzea` taulan gako nagusi konposatua eratu da `PRIMARY KEY (ProfilID, EdukiaID)` erabiliz, profil berak eduki bera birritan erregistratzea galarazteko.
* **`AUTO_INCREMENT`**: gako nagusiarekin batera erabili da (`INT AUTO_INCREMENT PRIMARY KEY`) erregistro berri bat txertatzean datu-baseak automatikoki zenbaki bakar eta jarraitu bat (`1, 2, 3...`) eslei diezaion. Espezializazio-tauletan (`Dokumentalak`, `Pelikulak`, `Episodioak`) ez da jarri, beren `EdukiaID` balioa zuzenean `Edukiak` taula gurasotik hartzen dutelako.
* **`FOREIGN KEY (zutabea) REFERENCES taula_gurasoa(zutabe_gurasoa)`**: bi taularen arteko erlazioa sortzen duen kanpoko gakoa da. Taula seme-alaban sartzen den balioa taula gurasoan aurrez existitzea behartzen du. Horregatik, taula gurasoak taula seme-alabak baino lehenago sortu dira script-ean.

#### C) Osotasun Erreferentzialeko Klausulak (`ON UPDATE` / `ON DELETE`)
* **`ON UPDATE CASCADE`**: taula gurasoan gako nagusiaren IDa aldatzen bada, aldaketa hori automatikoki hedatzen da taula seme-alabetako kanpoko gakoetara.
* **`ON DELETE CASCADE`**: taula gurasoko erregistro bat ezabatzean, harekin lotutako menpeko erregistro guztiak automatikoki ezabatzen ditu (adib. `Erabiltzailea` ezabatzean bere `Profila` erregistroak ezabatzea, edo `Edukiak` ezabatzean bere `Pelikulak`/`Dokumentalak`/`Episodioak` erregistroa ezabatzea).
* **`ON DELETE RESTRICT`**: taula gurasoko erregistro bat ezabatzea blokeatzen du taula seme-alaban erregistro lotuak badaude (adib. harpidetza-planak dituen erabiltzaile bat edo ikustaldiak dituen eduki bat ezabatzea eragozteko).

#### D) Osotasun-murrizketak (`NOT NULL`, `UNIQUE`, `CHECK`)
* **`NOT NULL`**: zutabe horretan balio hutsa (`NULL`) uztea debekatzen du; erregistroa gordetzeko derrigorrez bete beharreko eremua da (`Edukiak.titulua`).
* **`UNIQUE (zutabea)`**: zutabe horretan balio bikoiztuak sartzea eragozten du (`Erabiltzailea.posta` bakarra izateko).
* **`CHECK (baldintza)`**: sartzen den datuak baldintza logiko jakin bat betetzen duela egiaztatzen du (`prezioa >= 0`, `adin_gutxienekoa >= 0`, `iraupena > 0`, `Ikustaldi_denbora > 0`).

---

### 2.3. Taula bakoitzaren azalpena eta SQL kodea

#### 1. `Erabiltzailea` taula (Taula gurasoa)
Plataforman izena ematen duten erabiltzaileen kontu nagusiak gordetzen ditu. `ErabiltzaileID` gako nagusi autoinkrementala du, alta-data (`sortze_data`), pasahitza eta posta elektronikoa. Posta bera bi kontutan errepika ez dadin `UNIQUE (posta)` murrizketa ezarri da.

```sql
CREATE TABLE Erabiltzailea (
    ErabiltzaileID INT AUTO_INCREMENT PRIMARY KEY,
    sortze_data DATE,
    pasahitza VARCHAR(100),
    posta VARCHAR(100),
    UNIQUE (posta)
);
```

#### 2. `Plana` taula (Taula seme-alaba -> `Erabiltzailea`)
Erabiltzaile bakoitzak kontratatutako harpidetza-planak (`Oinarrizkoa`, `Estandarra`, `Premium`), prezioa eta indarraldi-datak (`Hasiera_data`, `Amaiera_data`) gordetzen ditu. `ErabiltzaileID` kanpoko gakoaren bidez `Erabiltzailea` taularekin lotzen da (1:N erlazioa). `ON DELETE RESTRICT` jarri da plana duen erabiltzailerik ezabatu ez dadin, eta `CHECK (prezioa >= 0)` prezio negatiboak saihesteko.

```sql
CREATE TABLE Plana (
    PlanID INT AUTO_INCREMENT PRIMARY KEY,
    izena VARCHAR(50),
    prezioa FLOAT,
    Hasiera_data DATE,
    Amaiera_data DATE,
    ErabiltzaileID INT,
    FOREIGN KEY (ErabiltzaileID) REFERENCES Erabiltzailea(ErabiltzaileID)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CHECK (prezioa >= 0)
);
```

#### 3. `Profila` taula (Taula seme-alaba -> `Erabiltzailea`)
Erabiltzaile-kontu beraren barruan sortzen diren profilak gordetzen ditu (`izena` eta `mota_rol`, adib. `'Heldua'` edo `'Haurra'`). `ErabiltzaileID` kanpoko gakoak `Erabiltzailea` taulara jotzen du, eta `ON DELETE CASCADE` erabili da erabiltzaile-kontu bat ezabatzean bere profil guztiak ere automatikoki ezaba daitezen.

```sql
CREATE TABLE Profila (
    ProfilID INT AUTO_INCREMENT PRIMARY KEY,
    izena VARCHAR(50),
    mota_rol VARCHAR(30),
    ErabiltzaileID INT,
    FOREIGN KEY (ErabiltzaileID) REFERENCES Erabiltzailea(ErabiltzaileID)
        ON UPDATE CASCADE ON DELETE CASCADE
);
```

#### 4. `Edukiak` taula (Superklasea / Taula gurasoa)
Katalogoko ikus-entzunezko eduki guztien informazio komuna gordetzen du: `EdukiaID` gako nagusia, izenburua (`NOT NULL` murrizketarekin, titulurik gabeko edukirik egon ez dadin), estreinaldi-data (`estrenatze_data`) eta gutxieneko adina (`CHECK (adin_gutxienekoa >= 0)`).

```sql
CREATE TABLE Edukiak (
    EdukiaID INT AUTO_INCREMENT PRIMARY KEY,
    titulua VARCHAR(150) NOT NULL,
    estrenatze_data DATE,
    adin_gutxienekoa INT,
    CHECK (adin_gutxienekoa >= 0)
);
```

#### 5. `Dokumentalak` taula (Espezializazioa 1:1 -> `Edukiak`)
Dokumental motako edukien datu espezifikoa (`gaia`, adibidez `Bullying-a`, `Hezkidetza`, `LGTBIQ+`, `Giza eskubideak`) gordetzen du. `EdukiaID` eremua aldi berean gako nagusia (`PK`) eta `Edukiak` taularako gako kanpotarra (`FK`) da.

```sql
CREATE TABLE Dokumentalak (
    EdukiaID INT PRIMARY KEY,
    gaia VARCHAR(100),
    FOREIGN KEY (EdukiaID) REFERENCES Edukiak(EdukiaID)
        ON UPDATE CASCADE ON DELETE CASCADE
);
```

#### 6. `Pelikulak` taula (Espezializazioa 1:1 -> `Edukiak`)
Pelikulen minututako iraupena (`iraupena`) gordetzen du. `EdukiaID` gako nagusi eta kanpotarraren bidez `Edukiak` taularekin lotzen da (1:1), eta `CHECK (iraupena > 0)` murrizketak iraupena zero baino handiagoa izatea behartzen du.

```sql
CREATE TABLE Pelikulak (
    EdukiaID INT PRIMARY KEY,
    iraupena INT,
    FOREIGN KEY (EdukiaID) REFERENCES Edukiak(EdukiaID)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CHECK (iraupena > 0)
);
```

#### 7. `Episodioak` taula (Espezializazioa 1:1 -> `Edukiak`)
Telesailen atalen informazioa gordetzen du (`episodio_zenbakia`, kapituluaren titulua eta iraupena), `EdukiaID` gakoaren bidez `Edukiak` taularekin lotuta (1:1).

```sql
CREATE TABLE Episodioak (
    EdukiaID INT PRIMARY KEY,
    episodio_zenbakia INT,
    titulua VARCHAR(150),
    iraupena INT,
    FOREIGN KEY (EdukiaID) REFERENCES Edukiak(EdukiaID)
        ON UPDATE CASCADE ON DELETE CASCADE
);
```

#### 8. `Denboraldiak` taula (Taula seme-alaba -> `Episodioak`)
Telesailen denboraldiak gordetzen ditu (`denboraldiID` autoinkrementala, sinopsia eta `estrenatze_data`), `EdukiaID` kanpoko gakoaren bidez `Episodioak` taularekin lotuta.

```sql
CREATE TABLE Denboraldiak (
    denboraldiID INT AUTO_INCREMENT PRIMARY KEY,
    sinopsia VARCHAR(255),
    estrenatze_data DATE,
    EdukiaID INT,
    FOREIGN KEY (EdukiaID) REFERENCES Episodioak(EdukiaID)
        ON UPDATE CASCADE ON DELETE CASCADE
);
```

#### 9. `Serieak` taula (Taula seme-alaba -> `Denboraldiak`)
Telesailen egitura orokorra eta duten denboraldi kopurua gordetzen ditu (`SerieID` gako nagusia eta `denboraldi_kopurua`), `denboraldiID` kanpoko gakoaren bidez `Denboraldiak` taularekin lotuta.

```sql
CREATE TABLE Serieak (
    SerieID INT AUTO_INCREMENT PRIMARY KEY,
    denboraldiID INT,
    denboraldi_kopurua INT,
    FOREIGN KEY (denboraldiID) REFERENCES Denboraldiak(denboraldiID)
        ON UPDATE CASCADE ON DELETE CASCADE
);
```

#### 10. `Bistaratzea` taula (N:M erlazio-taula -> `Profila` eta `Edukiak`)
Profil bakoitzak ikusitako edukiak, emandako denbora (`Ikustaldi_denbora`), ikustaldiaren data (`ikustaldi_data`) eta balorazioa (`balorazioa`) erregistratzen ditu. Bi gako kanpotar ditu (`ProfilID` eta `EdukiaID`) eta bien arteko gako nagusi konposatua (`PRIMARY KEY (ProfilID, EdukiaID)`). `CHECK (Ikustaldi_denbora > 0)` arauak denbora positiboa izatea bermatzen du, eta `ON DELETE RESTRICT` jarri da ikustaldiak dituen edukirik zuzenean ezabatu ez dadin.

```sql
CREATE TABLE Bistaratzea (
    ProfilID INT,
    EdukiaID INT,
    Ikustaldi_denbora INT,
    ikustaldi_data DATE,
    balorazioa INT,
    PRIMARY KEY (ProfilID, EdukiaID),
    FOREIGN KEY (ProfilID) REFERENCES Profila(ProfilID)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (EdukiaID) REFERENCES Edukiak(EdukiaID)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CHECK (Ikustaldi_denbora > 0)
);
```

![Diseinu fisikoa phpMyAdmin Designer-en](img/02_phpmyadmin_designer.png)

---

## 3. Gakoen Zehaztapenak eta Osotasun Erreferentziala (`PK` eta `FK`)

### 3.1. Gako Nagusiak (`PRIMARY KEY`) eta Kanpotarrak (`FOREIGN KEY`)

Erregistro bakoitza modu bakarrean identifikatzeko eta taulen arteko erlazioak ezartzeko, ondorengo gako-egitura definitu da:

| Taula | Gako Nagusia (`PRIMARY KEY`) | Gako Kanpotarra (`FOREIGN KEY`) | Zehaztapenak |
| :--- | :--- | :--- | :--- |
| **`Erabiltzailea`** | `ErabiltzaileID` | — | `AUTO_INCREMENT` bidez identifikatzaile bakarra sortzen du. |
| **`Plana`** | `PlanID` | `ErabiltzaileID -> Erabiltzailea` | 1:N erlazioa; erabiltzaile batek harpidetza-plan bat edo gehiago izan ditzake. |
| **`Profila`** | `ProfilID` | `ErabiltzaileID -> Erabiltzailea` | 1:N erlazioa; kontu batek hainbat profil (heldu zein haur) izan ditzake. |
| **`Edukiak`** | `EdukiaID` | — | Katalogoko eduki guztien superklasea (`AUTO_INCREMENT`). |
| **`Dokumentalak`** | `EdukiaID` | `EdukiaID -> Edukiak` | 1:1 espezializazioa; PK eta FK eremu bera da. |
| **`Pelikulak`** | `EdukiaID` | `EdukiaID -> Edukiak` | 1:1 espezializazioa; PK eta FK eremu bera da. |
| **`Episodioak`** | `EdukiaID` | `EdukiaID -> Edukiak` | 1:1 espezializazioa; PK eta FK eremu bera da. |
| **`Denboraldiak`** | `denboraldiID` | `EdukiaID -> Episodioak` | Denboraldi bakoitza bere episodioekin lotzen du. |
| **`Serieak`** | `SerieID` | `denboraldiID -> Denboraldiak` | Telesail bakoitzaren denboraldiak eta kopurua lotzen ditu. |
| **`Bistaratzea`** | `(ProfilID, EdukiaID)` | `ProfilID -> Profila`<br>`EdukiaID -> Edukiak` | Gako nagusi konposatua: profil batek ezin du eduki bera birritan erregistratu bistaratze-taulan. |

### 3.2. Osotasun Erreferentziala (*Referential Integrity*)

Osotasun erreferentziala datu-base erlazionalen oinarrizko arau multzoa da, taulen arteko loturak beti zuzenak eta koherenteak direla bermatzen duena. Horri esker, ez da "erregistro umezurtzik" sortzen (hau da, taula seme-alaba batean ezin da existitu taula gurasoan existitzen ez den identifikatzaile bat erreferentziatzen duen erregistrorik).

`Erronka2_DB` datu-basean hiru jokabide konfiguratu dira gako kanpotarretan:

1. **`ON UPDATE CASCADE` (erlazio guztietan):** Taula guraso batean gako nagusiaren balioa aldatzen bada (adibidez, `ErabiltzaileID` edo `EdukiaID` eguneratzen bada), aldaketa hori automatikoki hedatzen da erreferentziatutako taula seme-alaba guztietara, lotura hautsi gabe.
2. **`ON DELETE CASCADE` (menpekotasun zuzena duten tauletan):** Taula gurasoko erregistro bat ezabatzean, harekin lotutako menpeko erregistroak ere automatikoki ezabatzen dira:
   * `Erabiltzailea` ezabatzean, bere `Profila` erregistroak ezabatzen dira, eta horiekin batera profil horien `Bistaratzea` historiala.
   * `Edukiak` taulatik eduki bat ezabatzean, bere azpiklaseko erregistroa (`Dokumentalak`, `Pelikulak` edo `Episodioak -> Denboraldiak -> Serieak`) automatikoki ezabatzen da.
3. **`ON DELETE RESTRICT` (datu kritikoak babesteko):** Taula gurasoko erregistro bat ezabatzea blokeatzen du taula seme-alaban lotutako erregistroak badaude:
   * `Plana -> Erabiltzailea`: ezin da erabiltzaile bat ezabatu harpidetza-plan aktibo edo historiko bat lotuta badu (fakturazio-historia babesteko).
   * `Bistaratzea -> Edukiak`: ezin da katalogoko eduki bat zuzenean ezabatu erabiltzaileek dagoeneko ikusi badute eta bistaratze-erregistroak baditu.

---

## 4. Osotasun-arauak (6 Arauak)

Osotasun-arauak datu-basean gordetzen den informazioa egiazkoa, zuzena eta negozio-logikarekin bateragarria dela ziurtatzeko ezartzen diren murrizketak dira. Gako nagusiez (`PRIMARY KEY`) eta kanpotarrez (`FOREIGN KEY`) gain, `Erronka2_DB` datu-basean **6 osotasun-arau esplizitu** ezarri dira:

1. **`UNIQUE (posta)` - `Erabiltzailea` taulan:**
   * *Helburua:* Bi erabiltzaile desberdinek posta elektroniko bera erabiltzea eragozten du. Horrela, kontu bakoitza bakarra da sisteman.
2. **`CHECK (prezioa >= 0)` - `Plana` taulan:**
   * *Helburua:* Harpidetza-plan baten prezioa negatiboa izatea galarazten du, `0` (doako promozioa) edo balio positiboak bakarrik onartuz.
3. **`NOT NULL` - `Edukiak.titulua` zutabean:**
   * *Helburua:* Katalogoan sartzen den eduki orok izenburua izatera behartzen du; ezin da edukirik sortu titulua hutsik utzita.
4. **`CHECK (adin_gutxienekoa >= 0)` - `Edukiak` taulan:**
   * *Helburua:* Eduki bati esleitutako gutxieneko adina `0` edo handiagoa dela bermatzen du (adin guztientzako edukiak `0` gisa adieraziz).
5. **`CHECK (iraupena > 0)` - `Pelikulak` taulan:**
   * *Helburua:* Pelikula baten minututako iraupena zero baino handiagoa izatea behartzen du, `0` minutuko edo iraupen negatiboko pelikulak saihestuz.
6. **`CHECK (Ikustaldi_denbora > 0)` - `Bistaratzea` taulan:**
   * *Helburua:* Erabiltzaile batek eduki bat ikusten emandako denbora gutxienez minutu 1ekoa (`0` baino handiagoa) dela ziurtatzen du.

---

## 5. Datuen Txertaketa eta Eguneraketa (`INSERT`, `ALTER TABLE`, `UPDATE`)

### 5.1. `INSERT INTO` sententziaren erabilera eta datu-bolumena

Taulak datuz betetzeko **DML** (*Data Manipulation Language*) lengoaiako `INSERT INTO` sententzia erabili dugu:

```sql
INSERT INTO taula_izena (zutabe1, zutabe2, ...) VALUES
(balio1, balio2, ...),
(balio3, balio4, ...);
```

Errubrikako gutxieneko bolumenak gainditzeko eta plataforma modu errealistan probatzeko, ondorengo datu-multzoa kargatu da:

* **`Erabiltzailea` (50 erregistro):** Access-etik inportatutako 3 erabiltzaileei (`1..3` IDak) beste 47 erabiltzaile berri (`4..50` IDak) gehitu zaizkie, bakoitza bere posta elektroniko bakarrarekin.
* **`Plana` (50 erregistro):** Erabiltzaile bakoitzari harpidetza-plan bat esleitu zaio (`Oinarrizkoa` 7,99 €, `Estandarra` 11,99 € eta `Premium` 15,99 €).
* **`Profila` (55 erregistro):** 50 erabiltzaileentzako profil nagusiak (`1..50` IDak) eta lehenengo 5 erabiltzaileentzako haur-profil gehigarriak (`51..55` IDak) sortu dira.
* **`Edukiak` eta taula seme-alabak (50 erregistro):** Lehenengo 3 edukiei 47 eduki berri (`4..50` IDak) gehitu zaizkie: 20 pelikula (`Pelikulak`, `4..23` IDak), 15 dokumental (`Dokumentalak`, `24..38` IDak) eta 12 telesail/episodio (`Episodioak` `39..50`, `Denboraldiak` `4..15` eta `Serieak` `1..12`). Horien artean, erronkak eskatzen dituen gai sozialeko edukiak nabarmendu dira (hezkidetza, bullying-a, sexu-indarkeria, LGTBIQ+ eta giza eskubideak).
* **`Bistaratzea` (2.500 erregistro):** 50 profil nagusietako bakoitzari 50 edukien ikustaldi bana esleitu zaio ($50 \times 50 = 2.500$ erregistro), 500 errenkadako 5 bloketan banatuta.

**Datu-baseko datuekin egindako `INSERT` adibideak:**

```sql
-- Erabiltzaile berrien txertaketa adibidea
INSERT INTO Erabiltzailea (ErabiltzaileID, sortze_data, pasahitza, posta) VALUES
(4, '2026-10-02', 'Ane2026!', 'ane.etxebarria@gmail.com'),
(5, '2026-10-03', 'JonPass1!', 'jon.mendizabal@gmail.com');

-- Gai sozialeko dokumentalen txertaketa adibidea
INSERT INTO Edukiak (EdukiaID, titulua, estrenatze_data, adin_gutxienekoa) VALUES
(24, 'Isiltasuna apurtzen: Eskola-jazarpena', '2024-03-15', 7),
(25, 'Berdintasunaren haziak ikasgelan', '2024-05-10', 0),
(26, 'Kolore guztietako ahotsak', '2023-06-28', 12);

INSERT INTO Dokumentalak (EdukiaID, gaia) VALUES
(24, 'Bullying-a'),
(25, 'Hezkidetza'),
(26, 'LGTBIQ+');

-- Bistaratzeen txertaketa adibidea
INSERT INTO Bistaratzea (ProfilID, EdukiaID, Ikustaldi_denbora) VALUES
(1, 1, 58),
(1, 2, 70),
(1, 3, 11);
```

| Taula | Erregistro_kopurua |
| :--- | :---: |
| `Erabiltzailea` | 52 |
| `Edukiak` | 52 |
| `Bistaratzea` | 2500 |

### 5.2. Egituraren hedapena eta datuen eguneraketa (`ALTER TABLE` eta `UPDATE`)

`Bistaratzea` taula informazio gehiagorekin aberasteko (edukia noiz ikusi zen eta erabiltzaileak zer puntuazio eman zion jakiteko), `ALTER TABLE` aginduaren bidez bi zutabe berri gehitu ditugu: `ikustaldi_data` (`DATE`) eta `balorazioa` (`INT`).

Zutabe hauetan ez da `CHECK` edo `NOT NULL` murrizketa berririk jarri, IE3 atalean dokumentatutako **6 osotasun-arauak** zehatz-mehatz mantentzeko.

Ondoren, lehendik zeuden 2.500 erregistroetan balio errealistak jartzeko (`NULL` baliorik utzi gabe), `UPDATE Bistaratzea SET ... WHERE ...` sententziak erabili dira, erabiltzaileen alta-daten ondorengo datak (`2026-11-21` eta `2026-12-14` artekoak) eta 1etik 5era bitarteko puntuazioak esleituz:

```sql
-- Bi zutabe berriak gehitu
ALTER TABLE Bistaratzea ADD ikustaldi_data DATE;
ALTER TABLE Bistaratzea ADD balorazioa INT;

-- Lehendik dauden erregistroak eguneratu
UPDATE Bistaratzea
SET ikustaldi_data = '2026-11-23', balorazioa = 3
WHERE ProfilID = 1 AND EdukiaID >= 1 AND EdukiaID <= 10;
```

![Bistaratzea taula zutabe berriekin eguneratuta](img/03_bistaratzea_eguneratuta.png)

---

## 6. Adimen Artifizialari (AA) Emandako PROMPT-ak eta Izandako Arazoak

### 6.1. Erabilitako PROMPT-ak

Datu-bolumen handia (50 erabiltzaile, 50 eduki eta 2.500 bistaratze) modu koherentean eta SQL estandarrean sortzeko, ondorengo prompt-ak eman zaizkio Adimen Artifizialari:

#### 1. PROMPT-a: 50 erabiltzaile, harpidetzak, profilak eta 50 eduki (gai sozialak barne) sortzeko

```text
Jokatu datu-baseen administratzaile gisa eta sortu SQL script bat INSERT INTO sententziekin, nire Erronka2_DB datu-basea datuz betetzeko MySQL / MariaDB-n.

1. MAILA TEKNIKOA ETA ARAU ZORROTZAK:
- Erabili soilik klasean ikusitako oinarrizko INSERT INTO taula (zutabeak) VALUES ... sententziak.
- EZ erabili aldagairik, begiztarik, biltegiratutako prozedurarik ezta azpikontsultarik ere.
- Errespetatu datu-basearen murrizketa guztiak: posta elektroniko bakarrak (UNIQUE), prezioak >= 0, gutxieneko adinak >= 0, iraupenak > 0 eta txertatze-ordena (taula gurasoak taula seme-alabak baino lehenago), FOREIGN KEY murrizketak betetzeko.
- Eskapatu behar bezala testu barruko komatxo sinpleak ('') erabiliz eta erabili datak 'YYYY-MM-DD' formatuan.

2. KONTUAN IZAN LEHENDIK DAUDEN DATUAK (EZ ERREPIKATU ID HAUEK):
- Datu-basean dagoeneko existitzen dira 1, 2 eta 3 IDak Erabiltzailea, Edukiak, Dokumentalak, Episodioak eta Denboraldiak tauletan. Plana, Profila eta Serieak taulak hutsik daude.

3. SORTU BEHARREKO DATU-BOLUMENA:
- Erabiltzailea (ErabiltzaileID, sortze_data, pasahitza, posta): txertatu 47 erabiltzaile berri (4tik 50era bitarteko IDak) guztira 50 erabiltzailera iristeko, euskal/gaztelaniazko benetako izenekin eta posta elektroniko bakarrekin.
- Plana (PlanID, izena, prezioa, Hasiera_data, Amaiera_data, ErabiltzaileID): txertatu 50 plan (1etik 50era bitarteko IDak), plan aktibo bat esleituz 1etik 50era bitarteko ErabiltzaileID bakoitzari ('Oinarrizkoa' 7.99, 'Estandarra' 11.99 eta 'Premium' 15.99 bezalako planak konbinatuz).
- Profila (ProfilID, izena, mota_rol, ErabiltzaileID): txertatu gutxienez 50 profil (1etik 50era bitarteko IDak, bat 1etik 50era bitarteko ErabiltzaileID bakoitzeko, 'Heldua' edo 'Haurra' bezalako rolak erabiliz).
- Edukiak (EdukiaID, titulua, estrenatze_data, adin_gutxienekoa): txertatu 47 eduki berri (4tik 50era bitarteko IDak) guztira 50 edukitara iristeko. Sartu gai sozialeko izenburuen atal nabarmendu bat (hezkidetza, bullying-a, sexu-indarkeria, LGTBIQ+, giza eskubideak) beste hainbat izenburu askotarikoekin batera.
- Banatu eduki berriak (4tik 50era bitarteko IDak) modu txukunean beren taula seme-alaben artean:
  * Pelikulak (EdukiaID, iraupena): 20 pelikula (4tik 23ra bitarteko EdukiaID) minututako iraupena > 0 dutenak.
  * Dokumentalak (EdukiaID, gaia): 15 dokumental berri (24tik 38ra bitarteko EdukiaID) honelako gaiekin: 'Giza eskubideak', 'Hezkidetza', 'LGTBIQ+', 'Bullying-a', 'Ingurumena', etab.
  * Episodioak (EdukiaID, episodio_zenbakia, titulua, iraupena): 12 episodio berri (39tik 50era bitarteko EdukiaID) iraupena > 0 dutenak.
- Denboraldiak (denboraldiID, sinopsia, estrenatze_data, EdukiaID): txertatu 12 denboraldi berri (4tik 15era bitarteko denboraldiID), bakoitzak Episodioak taulako EdukiaID berriei (39tik 50era) erreferentzia eginez.
- Serieak (SerieID, denboraldiID, denboraldi_kopurua): txertatu 12 serie (1etik 12ra bitarteko SerieID), 4tik 15era bitarteko denboraldiID-ei erreferentzia eginez.

4. IRTEERA-FORMATUA:
Eman SQL script osoa, taulen arabera ordenatuta, MariaDB/MySQL-n errorerik gabe kopiatzeko eta itsasteko prest.
```

#### 2. PROMPT-a: 2.500 bistaratze (`Bistaratzea`) sortzeko

```text
Jokatu datu-baseen administratzaile gisa eta sortu SQL script bat INSERT INTO sententziekin, nire Erronka2_DB datu-baseko Bistaratzea taula datuz betetzeko MySQL / MariaDB-n.

1. LEHENDIK DAUDEN DATUEN TESTUINGURUA: Erronka2_DB datu-basean dagoeneko kargatuta daude:
- 50 erabiltzaile (1etik 50era bitarteko ErabiltzaileID) beren 50 profil nagusiekin (1etik 50era bitarteko ProfilID, ProfilID bakoitza bere ErabiltzaileID berarekin bat etorriz).
- 50 eduki (1etik 50era bitarteko EdukiaID): 1etik 3ra Access-etik inportatuak, 4tik 23ra pelikulak (Pelikulak), 24tik 38ra dokumentalak (Dokumentalak) eta 39tik 50era telesailetako episodioak (Episodioak).

2. BETE BEHARREKO BOLUMENA ETA ARAU ZORROTZAK:
- Sortu zehazki 2.500 erregistro Bistaratzea (ProfilID, EdukiaID, Ikustaldi_denbora) taulan: 50 bistaratze 50 profiletako bakoitzeko (1etik 50era bitarteko ProfilID bakoitza 1etik 50era bitarteko EdukiaID bakoitzarekin gurutzatuta).
- Errespetatu PRIMARY KEY (ProfilID, EdukiaID) gako nagusi konposatua, (ProfilID, EdukiaID) bikoterik errepikatu gabe.
- Errespetatu CHECK (Ikustaldi_denbora > 0) araua: esleitu bistaratze-denbora errealistak minututan (0 baino handiagoak diren zenbaki osoak, adibidez 5 eta 130 minutu artekoak, episodioekin, dokumentalekin edo pelikulekin koherenteak).
- Errespetatu Profila (ProfilID) eta Edukiak (EdukiaID) tauletarako kanpoko gakoak (FOREIGN KEY), soilik 1etik 50era bitarteko IDak erabiliz.

3. SQL MAILA TEKNIKOA:
- Erabili soilik klasean ikusitako oinarrizko INSERT INTO Bistaratzea (ProfilID, EdukiaID, Ikustaldi_denbora) VALUES ... sententziak (INSERT sententzia bakoitzeko 500 errenkadako blokeetan multzoka ditzakezu, MariaDB/MySQL-k azkar eta memoria-etenik gabe exekuta ditzan).
- EZ erabili biltegiratutako prozedurarik, begiztarik, aldagairik ezta sintaxi aurreraturik ere.

4. IRTEERA-FORMATUA:
Sartu USE Erronka2_DB; hasieran eta eman SQL script osoa, errorerik gabe exekutatzeko prest.
```

#### 3. PROMPT-a: `Bistaratzea` taulan zutabe berriak gehitzeko eta 2.500 erregistroak eguneratzeko

```text
Jokatu datu-baseen administratzaile gisa eta sortu SQL script bat nire Erronka2_DB datu-baseko Bistaratzea taula aldatzeko MySQL/MariaDB-n (XAMPP ingurunean), bi zutabe berri gehituz eta lehendik dauden 2.500 erregistroetarako datuak betez.

1. EGUNGO TAULAREN TESTUINGURUA:
- Bistaratzea taulak dagoeneko 2.500 erregistro ditu (1etik 50era bitarteko ProfilID 1etik 50era bitarteko EdukiaID-rekin gurutzatuta), ProfilID, EdukiaID eta Ikustaldi_denbora zutabeekin.
- Plataformako erabiltzaileek '2026-10-02' eta '2026-11-20' artean eman zuten alta.

2. EGITURAREN ALDAKETAK (DDL):
- Gehitu Bistaratzea taulari ALTER TABLE bidez honako bi zutabe hauek:
  * ikustaldi_data, DATE motakoa (edukia ikusi zen data).
  * balorazioa, INT motakoa (profilak emandako 1etik 5erako puntuazioa).
- OSO GARRANTZITSUA (IE3 ERRUBRIKA): EZ gehitu CHECK, UNIQUE ezta NOT NULL murrizketa berririk zutabe hauetan, datu-basean dagoeneko dokumentatuta dauden 6 integritate-arauak zehatz-mehatz mantentzeko.

3. 2.500 ERREGISTROEN EGUNERAKETA (DML):
- Erabili klasean ikusitako oinarrizko UPDATE Bistaratzea SET ... WHERE ... sententziak lehendik dauden 2.500 errenkadetan ikustaldi_data eta balorazioa betetzeko, NULL baliorik utzi gabe.
- Esleitu erabiltzaileen altaren ondorengo data koherenteak ('2026-11-21' eta '2026-12-14' artekoak) eta 1etik 5era bitarteko puntuazio oso askotarikoak.
- EZ erabili biltegiratutako prozedurarik, begiztarik, trigger-ik ezta sintaxi aurreraturik ere.

4. IRTEERA-FORMATUA:
Sartu USE Erronka2_DB; hasieran eta eman SQL kode garbia exekutatzeko prest.
```

---

### 6.2. Prozesuan izandako arazoak eta konponbideak

Datu-basea sortzean eta AA bidez sortutako SQL scriptak exekutatzean, ondorengo arazo teknikoak sortu ziren eta honela konpondu genituen:

1. **Access-eko eremu-izenetako parentesiak (`mota(Rol)`):** Microsoft Access-en `Profila` taulako zutabeak parentesiak zituen izenean. MySQL-ra pasatzean sintaxi-arazoak saihesteko, zutabea `mota_rol` izen estandarizatuarekin sortu genuen.
2. **Gako nagusi bikoiztuak (`Duplicate entry for key 'PRIMARY'`):** Hasierako probetan Access-etik inportatutako lehen 3 erregistroek (`1`, `2` eta `3` IDek) talka egiten zuten AAri eskatutako datu berriekin. Arazoa konpontzeko, erabiltzaile eta eduki berrien identifikatzaileak `4` IDtik aurrera hasteko agindu genion prompt-ean.
3. **Taulen txertatze-ordena (`FOREIGN KEY constraint fails`):** Taula seme-alabak (`Plana`, `Profila`, `Bistaratzea`, etab.) taula gurasoak (`Erabiltzailea`, `Edukiak`) baino lehen betetzen saiatzean, MariaDB-k errorea ematen zuen kanpoko gakoagatik. Scripta zorrotz ordenatu zen: lehenik taula gurasoak eta ondoren menpekoak.
4. **SQL sintaxi-erroreak txertatze partzialetan (`NSERT` eta amaierako koma `,`):** `Bistaratzea` taulako 2.500 erregistroko bloke handitik lerro solte batzuk probatzeko kopiatzean, bi sintaxi-errore gertatu ziren: `INSERT` komandoari hasierako `I` letra falta zitzaion (`NSERT INTO`) eta probako azken lerroa komaz (`,`) amaitzen zen puntu eta komaz (`;`) beharrean. `INSERT` ondo idatziz eta blokearen amaieran `;` jarriz konpondu zen.
5. **Komatxo sinpleak testuen barruan:** Zenbait edukiren izenburuetan apostrofoak agertzen zirenez (adib. `Cat's in the Bag`), SQL-k katearen amaiera zela uste zuen eta errorea ematen zuen. Komatxo sinpleak bikoiztuz (`''`) eskapatu ziren.
6. **IE3ko 6 osotasun-arauak mantentzea taula aldatzean:** `Bistaratzea` taulan `ikustaldi_data` eta `balorazioa` zutabeak gehitzean, nahita ez zen `CHECK` edo `NOT NULL` berririk gehitu, aurrez dokumentatutako 6 osotasun-arauak aldaezin mantentzeko.
7. **Kontsulta jakin batzuetan emaitza hutsak (`0 rows`) hasierako datuekin (4., 6., 8. eta 9. kontsultak):** Hasierako karga masiboan 50 edukiek dagoeneko ikustaldiak zituztenez, harpidetza guztiak aktibo zeudenez eta erabiltzaile bakoitzak hileko kuota bakarra (7,99 €–15,99 €) zuenez, 0 ikustaldiko edukiak (4. kontsulta), kadukatutako harpidetzak (6. kontsulta) edo 20 € baino gehiagoko gastu metatua (8. eta 9. kontsultak) bilatzen zituzten kontsultek ez zuten errenkadarik itzultzen. Arazoa konpontzeko, 4. PROMPT-a erabiliz proba-datu espezifikoak txertatu genituen:

```sql
USE Erronka2_DB;

-- 1. Eduki berri bat 0 ikustaldirekin (4. kontsultarako)
INSERT INTO Edukiak (EdukiaID, titulua, estrenatze_data, adin_gutxienekoa)
VALUES (51, 'Ziberjazarpenari aurre egiten', '2026-12-10', 12);

INSERT INTO Dokumentalak (EdukiaID, gaia)
VALUES (51, 'Bullying-a');

-- 2. Erabiltzaile bat harpidetza kadukatuta (6. kontsultarako)
INSERT INTO Erabiltzailea (ErabiltzaileID, sortze_data, pasahitza, posta)
VALUES (51, '2026-10-01', 'Kadukatua26!', 'mikel.agirre@gmail.com');

INSERT INTO Plana (PlanID, izena, prezioa, Hasiera_data, Amaiera_data, ErabiltzaileID)
VALUES (51, 'Estandarra', 11.99, '2026-10-01', '2026-11-01', 51);

-- 3. Aurreko hilabeteetako berritzeak zenbait erabiltzailerentzat (> 20 € gastua izateko 8. eta 9. kontsultetan)
INSERT INTO Plana (PlanID, izena, prezioa, Hasiera_data, Amaiera_data, ErabiltzaileID)
VALUES
(52, 'Premium', 15.99, '2026-10-05', '2026-11-05', 1),
(53, 'Premium', 15.99, '2026-10-10', '2026-11-10', 2),
(54, 'Estandarra', 11.99, '2026-10-12', '2026-11-12', 4),
(55, 'Estandarra', 11.99, '2026-11-01', '2026-12-01', 51);
```

> **Erabilitako 4. Prompt-a:**
> ```text
> Jokatu datu-baseen administratzaile gisa eta sortu SQL script labur bat nire Erronka2_DB datu-basean (MySQL / MariaDB) proba-datu gehigarri batzuk sartzeko, erronkako kontsulta guztiek (bereziki 4., 6., 8. eta 9. kontsultek) emaitza errealak itzul ditzaten.
> 
> 1. DETEKTATUTAKO ARAZOA:
> - Une honetan kargatuta dauden 50 edukiek ikustaldiak dituzte (4. kontsultak, 0 ikustaldiko edukienak, ez du emaitzarik itzuliko).
> - 50 erabiltzaileen harpidetza guztiak aktibo daude (6. kontsultak, kadukatutako harpidetzenak, ez du emaitzarik itzuliko).
> - Erabiltzaile bakoitzak hilabete bakarreko plana du ordainduta (7,99 € eta 15,99 € artekoa), beraz inork ez du 20 € baino gehiago gastatu (8. eta 9. kontsultek ez dute emaitzarik itzuliko).
> 
> 2. SARTU BEHARREKO PROBA-DATUAK (DML):
> - Sartu eduki berri bat (EdukiaID = 51) Edukiak eta Dokumentalak tauletan, Bistaratzea taulan erregistrorik gabe (0 ikustaldi).
> - Sartu erabiltzaile berri bat (ErabiltzaileID = 51) amaitze-data pasatuta duen plan batekin (Amaiera_data < CURDATE()).
> - Sartu aurreko hilabeteetako harpidetza-berritze gehigarri batzuk (PlanID 52tik 55era) lehendik dauden zenbait erabiltzailerentzat (adib. 1, 2, 4 eta 51 IDak, tartean A edo B letraz hasten diren abizenak dituztenak), guztira 20 € baino gehiagoko gastua pila dezaten.
> 
> 3. ARAU TEKNIKOAK ETA IRTEERA:
> - Erabili oinarrizko INSERT INTO sententziak, FOREIGN KEY eta UNIQUE murrizketak errespetatuz.
> - Sartu USE Erronka2_DB; hasieran eta eman SQL kode garbia exekutatzeko prest.
> ```

8. **`Erabiltzailea` taulan `abizena` zutabea falta izatea (9. kontsulta):** Erronkako 9. kontsultak 20 € baino gehiago gastatu eta abizena `A` edo `B` letraz hasten zuten erabiltzaileak ateratzea eskatzen zuen. Hasierako diseinuan (Access-etik migratutako egituran), `Erabiltzailea` taulak `ErabiltzaileID`, `sortze_data`, `pasahitza` eta `posta` zutabeak baino ez zituen, eta ez zegoen abizena gordetzeko zutabe espezifikorik. Arazoa konpontzeko eta kontsulta modu zehatzean exekutatu ahal izateko, `ALTER TABLE` aginduaren bidez `abizena VARCHAR(50)` zutabea gehitu genuen `Erabiltzailea` taulan (murrizketa berririk gehitu gabe, IE3 atalean dokumentatutako 6 osotasun-arauak mantentzeko) eta `UPDATE` sententzien bidez erabiltzaile guztien abizenak bete genituen:

```sql
ALTER TABLE Erabiltzailea ADD abizena VARCHAR(50);

UPDATE Erabiltzailea SET abizena = 'Arana' WHERE ErabiltzaileID = 1;
UPDATE Erabiltzailea SET abizena = 'Bilbao' WHERE ErabiltzaileID = 2;
UPDATE Erabiltzailea SET abizena = 'Goikoetxea' WHERE ErabiltzaileID = 3;
UPDATE Erabiltzailea SET abizena = 'Etxebarria' WHERE ErabiltzaileID = 4;
-- (Gainontzeko erabiltzaileen abizenak 5etik 51ra eguneratu dira)
UPDATE Erabiltzailea SET abizena = 'Agirre' WHERE ErabiltzaileID = 51;
```

---

## 7. Kontsultak (SQL)

### 1. Zuen datubaseko seriei buruzko informazioa atera (`edukiaren_id`, `kapituloaren tituloa`, `kapituloaren xehetasunak`, `seriearen denboraldia edo tituloa`, `seriearen izena`).

```sql
SELECT e.EdukiaID, e.titulua, e.episodio_zenbakia, e.iraupena, d.denboraldiID, d.sinopsia, d.estrenatze_data, s.SerieID, s.denboraldi_kopurua
FROM episodioak e
INNER JOIN denboraldiak d ON d.EdukiaID = e.EdukiaID
INNER JOIN serieak s ON s.denboraldiID = d.denboraldiID;
```

![1. kontsultaren emaitza](img/04_kontsulta_01.png)

---

### 2. Erabiltzaile bakoitzak egin dituen ikustaldi kopuru totala.

```sql
SELECT e.ErabiltzaileID, e.posta, COUNT(b.EdukiaID) AS Ikustaldi_Kopuru_Totala
FROM erabiltzailea e
INNER JOIN profila p ON p.ErabiltzaileID = e.ErabiltzaileID
INNER JOIN bistaratzea b ON b.ProfilID = p.ProfilID
GROUP BY e.ErabiltzaileID;
```

![2. kontsultaren emaitza](img/05_kontsulta_02.png)

---

### 3. Edukien zerrenda, ikustaldien arabera ordenatuta. Gehienetik gutxienera (soilik bost ikusienak).

```sql
SELECT e.EdukiaID, e.titulua, COUNT(b.ProfilID) AS Ikustaldi
FROM edukiak e
INNER JOIN bistaratzea b ON e.EdukiaID = b.EdukiaID
GROUP BY e.EdukiaID, e.titulua
ORDER BY Ikustaldi DESC
LIMIT 5;
```

![3. kontsultaren emaitza](img/06_kontsulta_03.png)

---

### 4. 0 ikustaldi dituzten eduki guztien zerrenda. Eduki denek ikustaldiak badauzkate, sartu ezazu eduki berri bat.

```sql
SELECT e.EdukiaID, e.titulua, COUNT(b.EdukiaID) AS ikustaldi
FROM Edukiak e
LEFT JOIN Bistaratzea b ON e.EdukiaID = b.EdukiaID
WHERE b.EdukiaID IS NULL;
```

![4. kontsultaren emaitza](img/07_kontsulta_04.png)

---

### 5. Plan bakoitzeko egon diren ikustaldi kopurua.

```sql
SELECT pl.PlanID, pl.izena, pl.prezioa, COUNT(b.EdukiaID) AS Ikustaldi_Kopurua
FROM plana pl
INNER JOIN erabiltzailea e ON pl.ErabiltzaileID = e.ErabiltzaileID
INNER JOIN profila p ON e.ErabiltzaileID = p.ErabiltzaileID
INNER JOIN bistaratzea b ON p.ProfilID = b.ProfilID
GROUP BY pl.izena
ORDER BY pl.prezioa;
```

![5. kontsultaren emaitza](img/08_kontsulta_05.png)

---

### 6. Suskripzioa kadukatuta edo inaktibo daukaten erabiltzaileen zerrenda (halakorik ez balego, sartu beste erabiltzaile bat).

```sql
SELECT e.ErabiltzaileID, e.posta, pl.izena, pl.Hasiera_data, pl.Amaiera_data
FROM Erabiltzailea e
INNER JOIN Plana pl ON e.ErabiltzaileID = pl.ErabiltzaileID
WHERE pl.Amaiera_data < CURDATE();
```

![6. kontsultaren emaitza](img/09_kontsulta_06.png)

---

### 7. Erabiltzaile bakoitzak suskripziotan gastatu duen diru kopuru totala azken hiru hilabetetan (ez du balio `MONTH` eta horrelako funtzioak erabiltzea).

```sql
SELECT e.ErabiltzaileID, e.posta, pl.izena, ROUND(SUM(pl.prezioa), 2) AS Gastua_Azken_3_Hilabetetan
FROM erabiltzailea e
INNER JOIN plana pl ON e.ErabiltzaileID = pl.ErabiltzaileID
WHERE pl.Hasiera_data >= '2026-09-01'
GROUP BY e.ErabiltzaileID, e.posta, pl.izena
ORDER BY Gastua_Azken_3_Hilabetetan;
```

![7. kontsultaren emaitza](img/10_kontsulta_07.png)

---

### 8. Erabiltzaile bakoitzak suskripziotan gastatu duen diru kopuru totala, baina 20 € baino gehiago gastatu dutenak soilik.

```sql
SELECT e.ErabiltzaileID, e.posta, pl.izena, ROUND(SUM(pl.prezioa), 2) AS Gastuta_Guztira
FROM erabiltzailea e
INNER JOIN plana pl ON e.ErabiltzaileID = pl.ErabiltzaileID
GROUP BY e.ErabiltzaileID, e.posta
HAVING SUM(pl.prezioa) >= 20
ORDER BY Gastuta_Guztira;
```

![8. kontsultaren emaitza](img/11_kontsulta_08.png)

---

### 9. Erabiltzaile bakoitzak suskripziotan gastatu duen diru kopuru totala, baina 20 € baino gehiago gastatu dutenak soilik eta abizena `A` edo `B` letraz hasten bada.

```sql
SELECT e.ErabiltzaileID, e.abizena, e.posta, pl.izena, ROUND(SUM(pl.prezioa), 2) AS Gastuta_Guztira
FROM erabiltzailea e
INNER JOIN plana pl ON e.ErabiltzaileID = pl.ErabiltzaileID
WHERE e.abizena LIKE 'A%' OR e.abizena LIKE 'B%'
GROUP BY e.ErabiltzaileID, e.posta
HAVING SUM(pl.prezioa) >= 20
ORDER BY Gastuta_Guztira;
```

![9. kontsultaren emaitza](img/12_kontsulta_09.png)

---

### 10. Guztira gure plataforman ikusi diren minutu kopurua.

```sql
SELECT SUM(b.Ikustaldi_denbora) AS minutu_kopurua_guztira
FROM bistaratzea b;
```

![10. kontsultaren emaitza](img/13_kontsulta_10.png)

---

### 11. Erabiltzaile bakoitzak denera ikusi dituen minutu kopurua.

```sql
SELECT e.ErabiltzaileID, e.abizena, e.posta, SUM(b.Ikustaldi_denbora) AS minutuak_guztira
FROM Bistaratzea b
INNER JOIN profila p ON b.ProfilID = p.ProfilID
INNER JOIN erabiltzailea e ON p.ErabiltzaileID = e.ErabiltzaileID
GROUP BY e.ErabiltzaileID, e.abizena, e.posta;
```

![11. kontsultaren emaitza](img/14_kontsulta_11.png)

---

### 12. Zenbat minutu egon da telebista gehien ikusi duen erabiltzailea?

```sql
SELECT e.ErabiltzaileID, e.abizena, e.posta, SUM(b.Ikustaldi_denbora) AS minutuak_guztira
FROM Bistaratzea b
INNER JOIN profila p ON b.ProfilID = p.ProfilID
INNER JOIN erabiltzailea e ON p.ErabiltzaileID = e.ErabiltzaileID
GROUP BY e.ErabiltzaileID, e.abizena, e.posta
ORDER BY minutuak_guztira DESC
LIMIT 1;
```

![12. kontsultaren emaitza](img/15_kontsulta_12.png)

---

### 13. Zenbat minutu egon da telebista gutxien ikusi duen erabiltzailea?

```sql
SELECT e.ErabiltzaileID, e.abizena, e.posta, SUM(b.Ikustaldi_denbora) AS minutuak_guztira
FROM Bistaratzea b
INNER JOIN profila p ON b.ProfilID = p.ProfilID
INNER JOIN erabiltzailea e ON p.ErabiltzaileID = e.ErabiltzaileID
GROUP BY e.ErabiltzaileID, e.abizena, e.posta
ORDER BY minutuak_guztira ASC
LIMIT 1;
```

![13. kontsultaren emaitza](img/16_kontsulta_13.png)

---

### 14. Zenbat eduki ezberdin ikusi ditu erabiltzaile bakoitzak?

```sql
SELECT e.ErabiltzaileID, e.abizena, e.posta, COUNT(DISTINCT b.ProfilID, b.EdukiaID) AS eduki_ezberdinak
FROM erabiltzailea e
INNER JOIN profila p ON e.ErabiltzaileID = p.ErabiltzaileID
INNER JOIN bistaratzea b ON p.ProfilID = b.ProfilID
INNER JOIN edukiak ed ON b.EdukiaID = ed.EdukiaID
GROUP BY e.ErabiltzaileID, e.abizena, e.posta;
```

![14. kontsultaren emaitza](img/17_kontsulta_14.png)

---

### 15. Kalkulatu ezazu zenbat ikustaldi izan diren guztira eduki motaren arabera (zenbat film ikustaldi, episodio ikustaldi...).

```sql
SELECT COUNT(p.EdukiaID) AS pelikula_ikustaldiak, COUNT(d.EdukiaID) AS dokumental_ikustaldiak, COUNT(ep.EdukiaID) AS episodio_ikustaldiak
FROM bistaratzea b
INNER JOIN edukiak e ON b.EdukiaID = e.EdukiaID
LEFT JOIN pelikulak p ON e.EdukiaID = p.EdukiaID
LEFT JOIN episodioak ep ON e.EdukiaID = ep.EdukiaID
LEFT JOIN dokumentalak d ON e.EdukiaID = d.EdukiaID;
```

![15. kontsultaren emaitza](img/18_kontsulta_15.png)

---

### 16. Sortu itzazu beste 5 kontsulta, gutxienez 3 taula kontsultako eta klasean landutako tresnak erabiliz (`GROUP BY`, `COUNT`, `ORDER BY`, `LEFT JOIN`, `HAVING`, `WHERE`, `LIKE`, `AND`, `OR`, `AS`, `NOT`...)

#### 16.1. Dokumental sozialen (`Bullying` edo `Hezkidetza` gaietakoak) ikustaldi kopurua

```sql
SELECT e.EdukiaID, e.titulua, d.gaia, COUNT(b.ProfilID) AS ikustaldi_kopurua
FROM Edukiak e
INNER JOIN Dokumentalak d ON e.EdukiaID = d.EdukiaID
INNER JOIN Bistaratzea b ON e.EdukiaID = b.EdukiaID
WHERE d.gaia LIKE '%Bullying%' OR d.gaia LIKE '%Hezkidetza%'
GROUP BY e.EdukiaID, e.titulua, d.gaia;
```

![16.1 kontsultaren emaitza](img/19_kontsulta_16_1.png)

#### 16.2. Helduen profilek 12 urtetik gorako edukietan egindako ikustaldi kopurua

```sql
SELECT p.ProfilID, p.izena, COUNT(b.EdukiaID) AS ikustaldi_kopurua
FROM Profila p
INNER JOIN Bistaratzea b ON p.ProfilID = b.ProfilID
INNER JOIN Edukiak e ON b.EdukiaID = e.EdukiaID
WHERE p.mota_rol = 'Heldua' AND e.adin_gutxienekoa >= 12
GROUP BY p.ProfilID, p.izena;
```

![16.2 kontsultaren emaitza](img/20_kontsulta_16_2.png)

#### 16.3. `Oinarrizkoa` plana EZ duten erabiltzaileen profilak

```sql
SELECT u.ErabiltzaileID, u.posta, pl.izena AS plana, COUNT(pr.ProfilID) AS profil_kopurua
FROM Erabiltzailea u
INNER JOIN Plana pl ON u.ErabiltzaileID = pl.ErabiltzaileID
INNER JOIN Profila pr ON u.ErabiltzaileID = pr.ErabiltzaileID
WHERE NOT pl.izena = 'Oinarrizkoa'
GROUP BY u.ErabiltzaileID, u.posta, pl.izena
ORDER BY profil_kopurua DESC;
```

![16.3 kontsultaren emaitza](img/21_kontsulta_16_3.png)

#### 16.4. 90 minutu baino gehiago irauten duten eta 3tik gorako batez besteko balorazioa duten pelikulak

```sql
SELECT e.EdukiaID, e.titulua, p.iraupena, ROUND(AVG(b.balorazioa), 2) AS batez_besteko_nota
FROM Edukiak e
INNER JOIN Pelikulak p ON e.EdukiaID = p.EdukiaID
INNER JOIN Bistaratzea b ON e.EdukiaID = b.EdukiaID
WHERE p.iraupena > 90
GROUP BY e.EdukiaID, e.titulua, p.iraupena
HAVING AVG(b.balorazioa) > 3
ORDER BY batez_besteko_nota DESC;
```

![16.4 kontsultaren emaitza](img/22_kontsulta_16_4.png)

#### 16.5. Telesailen episodio guztien zerrenda, bakoitzaren iraupenarekin eta ikustaldi kopuruarekin (ikustaldi gutxienetik gehienera ordenatuta)

```sql
SELECT e.EdukiaID, ep.titulua, ep.iraupena, COUNT(b.ProfilID) AS ikustaldi_kopurua
FROM Episodioak ep
INNER JOIN Edukiak e ON ep.EdukiaID = e.EdukiaID
LEFT JOIN Bistaratzea b ON e.EdukiaID = b.EdukiaID
GROUP BY e.EdukiaID, ep.titulua, ep.iraupena
ORDER BY ikustaldi_kopurua ASC;
```

![16.5 kontsultaren emaitza](img/23_kontsulta_16_5.png)

---

## 8. Transakzioak eta Datuen Osotasuna

### 8.1. Zer da transakzio bat eta zertarako erabiltzen da?

Transakzio bat datu-base baten barruan lan-unitate bakar eta zatiezin (**atomiko**) gisa exekutatzen diren SQL aginduen multzo bat da. Bere helburu nagusia datu-basearen osotasuna eta koherentzia bermatzea da, batez ere elkarrekin erlazionatuta dauden hainbat taulatan aldi berean datuak sartu, aldatu edo ezabatu behar direnean.

Transakzio orok **ACID** propietateak betetzen ditu:

* **Atomikotasuna (*Atomicity*):** transakzioaren barruko agindu guztiak behar bezala exekutatzen dira, edo bat ere ez da aplikatzen. Tarteko urratsen batek huts egiten badu, egindako guztia atzera botatzen da eta ez da daturik erdizka gordetzen.
* **Koherentzia (*Consistency*):** transakzioak datu-basea egoera baliodun batetik beste egoera baliodun batera eramaten du, gako nagusiak (`PK`), kanpoko gakoak (`FK`) eta osotasun-murrizketak une oro errespetatuz.
* **Isolamendua (*Isolation*):** aldi berean exekutatzen diren transakzioek ez diote elkarri eragiten bakoitza amaitu eta baieztatu arte.
* **Iraunkortasuna (*Durability*):** transakzioa baieztatzen denean (`COMMIT`), egindako aldaketak betiko gordetzen dira datu-basean, nahiz eta gero sistemak huts egin edo zerbitzaria berrabiarazi.

#### Transakzioak kontrolatzeko SQL agindu nagusiak
* `START TRANSACTION;`: transakzio berri bat hasten du; hortik aurrera egiten diren aldaketak behin-behinean geratzen dira, baieztatu edo bertan behera utzi arte.
* `COMMIT;`: transakzioaren barruan egindako aldaketa guztiak behin betiko gordetzen ditu datu-basean.
* `ROLLBACK;`: transakzioaren barruan errore bat gertatzen bada edo bertan behera utzi nahi bada, egindako aldaketa guztiak desegiten ditu eta datu-basea transakzioa hasi aurreko egoerara itzultzen du.

---

### 8.2. Gure datu-basean (`Erronka2_DB`) egindako bi transakzioak

#### 8.2.1. 1. Transakzioa: Erabiltzaile berri baten alta osoa (`Erabiltzailea`, `Plana` eta `Profila` tauletan)

* **Helburua eta azalpena:** Plataforman erabiltzaile berri bat erregistratzean, hiru taulatan aldi berean sartu behar dira datuak: lehenik `Erabiltzailea` taulan kontu nagusia sortu, ondoren `Plana` taulan bere harpidetza-plana esleitu, eta azkenik `Profila` taulan bere profil nagusia sortu. Hiru `INSERT` agindu horiek transakzio bakar baten barruan sartuz gero, ziurtatzen dugu ez dela sekula sortuko harpidetza-planik edo profilik gabeko erabiltzailerik. Horretarako, `LAST_INSERT_ID()` funtzioa erabili dugu `Erabiltzailea` taulan sortutako `ErabiltzaileID` gako nagusia jaso eta beste bi tauletan kanpoko gako (`FK`) gisa txertatzeko.

```sql
USE Erronka2_DB;

START TRANSACTION;

-- 1. Erabiltzaile berria sartu Erabiltzailea taulan
INSERT INTO Erabiltzailea (sortze_data, pasahitza, posta, abizena)
VALUES ('2026-12-17', 'PasahitzaBerria26!', 'ane.mendia@gmail.com', 'Mendia');

-- Sortu berri den ErabiltzaileID balioa aldagaian gorde
SET @azken_erabiltzailea = LAST_INSERT_ID();

-- 2. Erabiltzaile horri harpidetza-plana esleitu Plana taulan
INSERT INTO Plana (izena, prezioa, Hasiera_data, Amaiera_data, ErabiltzaileID)
VALUES ('Premium', 15.99, '2026-12-17', '2027-01-17', @azken_erabiltzailea);

-- 3. Erabiltzaile horren profil nagusia sortu Profila taulan
INSERT INTO Profila (izena, mota_rol, ErabiltzaileID)
VALUES ('Ane Nagusia', 'Heldua', @azken_erabiltzailea);

-- Aldaketa guztiak behin betiko gorde
COMMIT;
```

* **Egiaztapena:** Transakzioa baieztatu ondoren (`COMMIT`), hiru taulak `INNER JOIN` bidez lotuz egiaztatu dugu erabiltzailea (`ErabiltzaileID = 52`), bere `Premium` plana eta `Ane Nagusia` profila behar bezala gorde direla:

![1. transakzioaren egiaztapena](img/24_transakzioa_01.png)

---

#### 8.2.2. 2. Transakzioa: Pelikula berri bat katalogoan gehitzea (`Edukiak` eta `Pelikulak` tauletan)

* **Helburua eta azalpena:** Gure katalogoak herentzia-egitura duenez (`Edukiak` taula gurasoa da eta `Pelikulak` 1:1 espezializazioa), pelikula berri bat gehitzean datuak bi tauletan sartu behar dira aldi berean: datu orokorrak (`titulua`, `estrenatze_data`, `adin_gutxienekoa`) `Edukiak` taulan, eta datu espezifikoa (`iraupena`) `Pelikulak` taulan. Transakzioari esker, bi `INSERT` aginduak bloke bakar batean exekutatzen dira, `Edukiak` taulan iraupenik gabeko pelikula osatugaberik geratzea saihestuz.

```sql
USE Erronka2_DB;

START TRANSACTION;

-- 1. Edukiaren datu orokorrak sartu Edukiak taula gurasoan
INSERT INTO Edukiak (titulua, estrenatze_data, adin_gutxienekoa)
VALUES ('Itzaletik Argira', '2026-12-17', 12);

-- Sortutako EdukiaID gako nagusia jaso
SET @azken_edukia = LAST_INSERT_ID();

-- 2. Pelikularen datu espezifikoa sartu Pelikulak taulan
INSERT INTO Pelikulak (EdukiaID, iraupena)
VALUES (@azken_edukia, 118);

-- Bi tauletako aldaketak baieztatu
COMMIT;
```

* **Egiaztapena:** `Edukiak` eta `Pelikulak` taulak lotuta kontsultatuz, `Itzaletik Argira` pelikula (`EdukiaID = 52`) bi tauletan behar bezala erregistratuta geratu dela egiaztatu dugu:

![2. transakzioaren egiaztapena](img/25_transakzioa_02.png)

---

### 8.3. `ROLLBACK` aginduaren froga (transakzio baten atomikotasuna)

Transakzio baten atomikotasuna praktikan frogatzeko, erregistro berri bat txertatu dugu `Edukiak` taulan `START TRANSACTION;` aginduaren barruan, baina `COMMIT;` egin beharrean `ROLLBACK;` exekutatu dugu aldaketa bertan behera uzteko:

```sql
START TRANSACTION;

-- Behin-behineko erregistroa sartu
INSERT INTO Edukiak (titulua, estrenatze_data, adin_gutxienekoa)
VALUES ('Proba Rollback', '2026-12-17', 16);

-- Saioaren barruan behin-behinean agertzen dela egiaztatu
SELECT * FROM Edukiak ORDER BY EdukiaID DESC LIMIT 2;

-- Aldaketa desegin eta atzera bota
ROLLBACK;

-- Erregistroa desagertu dela eta datu-basea aurreko egoerara itzuli dela egiaztatu
SELECT * FROM Edukiak ORDER BY EdukiaID DESC LIMIT 2;
```

1. **`ROLLBACK` aurretik:** `INSERT` agindua exekutatu eta lehen `SELECT` kontsulta egitean, `'Proba Rollback'` (`EdukiaID = 54`) behin-behinean agertzen da taularen lehen errenkadan:

![ROLLBACK aurretik](img/26_rollback_aurretik.png)

2. **`ROLLBACK` ondoren:** `ROLLBACK;` agindua exekutatzean, datu-baseak transakzioaren barruko txertaketa desegiten du; bigarren `SELECT` kontsultan ikusten den bezala, `54` erregistroa desagertu egin da eta taula aurreko egoera berera itzuli da (`52 - Itzaletik Argira` azken erregistro gisa mantenduz):

![ROLLBACK ondoren](img/27_rollback_ondoren.png)

---

## 9. Integritate Erreferentzialaren Frogak Taula Gurasoetan (`UPDATE` eta `DELETE`)

Datu-basearen diseinu fisikoan ezarritako kanpoko gakoek (`FOREIGN KEY`) benetan funtzionatzen dutela egiaztatzeko, taula gurasoetan (`Edukiak` eta `Erabiltzailea`) datuak aldatzeko (`UPDATE`) eta ezabatzeko (`DELETE`) probak egin ditugu, `CASCADE` eta `RESTRICT` klausulen portaera zuzenean egiaztatuz.

### 9.1. `UPDATE` sententzia taula gurasoan (`ON UPDATE CASCADE`)

`UPDATE` sententzia taula batean lehendik dauden erregistroen balioak aldatzeko erabiltzen da (`UPDATE taula SET zutabea = balio_berria WHERE baldintza;`). Gure datu-baseko erlazio guztietan `ON UPDATE CASCADE` konfiguratu dugunez, taula guraso batean gako nagusiaren IDa aldatzean, aldaketa hori automatikoki hedatzen da taula seme-alabetako kanpoko gakoetara, datuen arteko lotura hautsi gabe.

* **Adibidea (`Edukiak` -> `Pelikulak`):** `Edukiak` taula gurasoan `'Itzaletik Argira'` pelikularen `EdukiaID` gako nagusia `52` baliotik `99` baliora aldatu dugu, eta `Pelikulak` taula seme-alaban kanpoko gakoa ere automatikoki `99` bihurtu dela egiaztatu dugu:

```sql
-- Taula gurasoan (Edukiak) gako nagusia eguneratu
UPDATE Edukiak SET EdukiaID = 99 WHERE EdukiaID = 52;

-- Taula seme-alaban (Pelikulak) ere IDa automatikoki eguneratu dela egiaztatu
SELECT * FROM Pelikulak WHERE EdukiaID = 99;
```

![ON UPDATE CASCADE froga](img/28_update_cascade.png)

---

### 9.2. `DELETE` sententzia taula gurasoan (`ON DELETE RESTRICT` eta `ON DELETE CASCADE`)

`DELETE` sententzia DML lengoaiako komandoa da eta taula bateko erregistro bat edo gehiago ezabatzeko erabiltzen da, betiere `WHERE` klausularen bidez zein errenkada ezabatu nahi diren zehaztuz (bestela taula osoko datuak ezabatuko liratekeelako):

```sql
DELETE FROM taula_izena WHERE baldintza;
```

Taula guraso bateko erregistro bat ezabatzen saiatzean, datu-baseak kanpoko gakoetan konfiguratutako integritate erreferentzialeko arauak aplikatzen ditu:

#### A) Ezabaketa blokeatzea (`ON DELETE RESTRICT`)

`Plana` taulan `ON DELETE RESTRICT` ezarri dugu `Erabiltzailea` taularekiko. Horrek esan nahi du ezin dela erabiltzaile bat ezabatu harpidetza-plan bat lotuta badu, fakturazio-historia babesteko.

* **Adibidea (`Erabiltzailea` -> `Plana`):** `Erabiltzailea` taula gurasotik `ErabiltzaileID = 52` (`ane.mendia@gmail.com`) ezabatzen saiatzean, MariaDB-k `#1451` errorea itzultzen du eta eragiketa blokeatzen du:

```sql
DELETE FROM Erabiltzailea WHERE ErabiltzaileID = 52;
```

![ON DELETE RESTRICT errorea](img/29_delete_restrict.png)

#### B) Ezabaketa kaskadan (`ON DELETE CASCADE`)

Aldiz, menpekotasun zuzena duten espezializazio-tauletan (`Pelikulak`, `Dokumentalak`, `Episodioak`) `ON DELETE CASCADE` konfiguratu dugu. Horri esker, `Edukiak` taula gurasotik eduki bat ezabatzean (ikustaldirik ez badu), bere taula seme-alabako erregistroa ere automatikoki ezabatzen da, erregistro umezurtzik utzi gabe.

* **Adibidea (`Edukiak` -> `Pelikulak`):** `Edukiak` taula gurasotik `EdukiaID = 99` pelikula ezabatzean, `Pelikulak` taulako erregistroa ere automatikoki ezabatu dela egiaztatu dugu (`0` errenkada itzuliz):

```sql
-- Taula gurasotik (Edukiak) erregistroa ezabatu
DELETE FROM Edukiak WHERE EdukiaID = 99;

-- Taula seme-alabatik (Pelikulak) ere automatikoki ezabatu dela egiaztatu
SELECT * FROM Pelikulak WHERE EdukiaID = 99;
```

![ON DELETE CASCADE froga](img/30_delete_cascade.png)

---

## 10. Urruneko Konexioa Bezero-ekipo Batetik

Gure datu-basea arkitektura bezero-zerbitzari batean funtzionatzeko prestatu dugu. Horrela, zerbitzaria martxan duen ordenagailutik kanpo, sare lokaleko beste ekipo batetik (bezeroa) `Erronka2_DB` datu-basera konektatu eta kontsultak modu remotoan exekutatu daitezke.

Horretarako, urrats hauek jarraitu ditugu zerbitzarian eta bezero-ekipoan:

### 10.1. Windows Defender Firewall-ean `3306` portua irekitzea

Modu lehenetsian, Windows-eko suebakiak (*Firewall*) kanpoko konexioak blokeatzen ditu. MariaDB/MySQL zerbitzariak erabiltzen duen `3306` TCP portua irekitzeko, sarrerako arau berri bat sortu dugu:

1. **Windows Defender Firewall** kontrol-panelean sartu eta **Konfigurazio aurreratua** (*Configuración avanzada*) atala ireki dugu:

![Windows Defender Firewall](img/31_firewall_panel.png)

2. **Sarrerako arauak** (*Reglas de entrada*) > **Arau berria** (*Nueva regla...*) aukeratu, arau mota gisa **Portua** (*Puerto*) markatu, **TCP** protokoloa eta **`3306`** portua zehaztu, eta konexioa baimendu dugu:

![Firewall arau berria - Portua](img/32_firewall_regla_puerto.png)

3. Azkenik, arauari **`MySQL 3306`** izena jarri diogu erraz identifikatzeko:

![Firewall arau berria - Izena](img/33_firewall_regla_nombre.png)

---

### 10.2. Zerbitzariaren konfigurazioa (`my.ini`) eta IP helbidea

Zerbitzariak `localhost` (`127.0.0.1`) helbidetik soilik ez ezik, sareko edozein IP helbidetatik datozen eskaerak entzun ditzan, XAMPP-eko MariaDB konfigurazio-fitxategian (`my.ini`) `bind-address` lerroa komentatuta (`#`) dagoela egiaztatu dugu. Horrez gain, zerbitzariaren sare lokaleko IPv4 helbidea egiaztatu dugu `ipconfig` komandoaren bidez (`192.168.0.6`):

```ini
# Change here for bind listening
# bind-address="0.0.0.0"
# bind-address = ::1          # for ipv6
```

---

### 10.3. Urruneko erabiltzailea sortzea eta baimenak ematea (SQL)

Segurtasuna mantentzeko eta `root` erabiltzailea kanpotik ez erabiltzeko, urruneko konexioetarako erabiltzaile espezifiko bat sortu dugu zerbitzarian (`'Xabi'@'%'`, `%` ikurrak sareko edozein ekipok konektatzea baimentzen baitu), eta `Erronka2_DB` datu-basean kontsultak (`SELECT`) egiteko baimenak esleitu dizkiogu:

```sql
CREATE USER 'Xabi'@'%' IDENTIFIED BY 'Erronka2026!';
GRANT SELECT ON Erronka2_DB.* TO 'Xabi'@'%';
FLUSH PRIVILEGES;
```

---

### 10.4. Bezero-ekipotik konektatzea eta kontsulta exekutatzea

Behin zerbitzaria prestatuta, sare lokaleko beste ordenagailu batetik terminala ireki eta zerbitzariaren IP helbidera (`192.168.0.6`) eta `3306` portura konektatu gara `Xabi` erabiltzailearekin:

```bash
mysql -u Xabi -p -h 192.168.0.6 -P 3306
```

Pasahitza sartu ondoren, `USE ERRONKA2_DB;` aginduarekin gure datu-basea hautatu eta katalogoko lehen 5 edukiak ateratzeko kontsulta exekutatu dugu modu remotoan:

```sql
SELECT EdukiaID, titulua, adin_gutxienekoa FROM Edukiak LIMIT 5;
```

![Urruneko konexioa bezero-ekipotik](img/34_urruneko_konexioa.png)