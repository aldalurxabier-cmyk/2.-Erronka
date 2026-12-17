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

![Access-eko eredu erlazionala](img/db/01_access_eredua.png)

---

## 2. Diseinu Fisikoa: Datu-basea eta Taulak Sortzea (`CREATE DATABASE` eta `CREATE TABLE`)

Datu-basearen egitura fisikoa sortzeko **DDL** (*Data Definition Language*) lengoaia erabili dugu. Lengoaia honetako komandoen eta klausulen bidez datu-basea bera, taulak, zutabeen datu-motak, gakoak (`PK` eta `FK`) eta osotasun-arauak definitzen dira.

### 2.1. Datu-basea sortzeko eta hautatzeko erabilitako komandoak

* `CREATE DATABASE Erronka2_DB;`: MariaDB/MySQL zerbitzarian `Erronka2_DB` izeneko datu-base hutsa sortzen du.
* `USE Erronka2_DB;`: Hortik aurrera exekutatuko diren komando guztiak datu-base horren barruan aplikatzeko balio du.

### 2.2. Taulak sortzeko kode osoa eta datu-moten justifikazioa

Taulak **mendekotasun-ordena** errespetatuz sortu ditugu: lehenik taula gurasoak (`Plana`, `Edukiak`, `Serieak`), eta ondoren haien gako arrotzak (`FOREIGN KEY`) dituzten taula semeak.

* **`INT`**: Zenbaki osoak gordetzeko erabili dugu (identifikatzaileak, iraupena minututan, denboraldi kopurua, urtea, ikustaldi denbora).
* **`VARCHAR(n)`**: Luzera aldakorreko testu-kateak gordetzeko (izenak, posta elektronikoa, pasahitza, generoak, hizkuntzak), behar den memoria soilik okupatzeko.
* **`DECIMAL(6,2)`**: Prezioak zehaztasun osoz gordetzeko (`Plana` taulan), koma higikorreko akatsak saihestuz.
* **`DATE` eta `DATETIME`**: Harpidetza-datak, estreinaldi-datak (`DATE`) eta ikustaldien une zehatza (`DATETIME`) gordetzeko.
* **`BOOLEAN`**: Balio logikoak gordetzeko (`TRUE`/`FALSE`), adibidez `Aktiboa` edo `Kontrol_gurasoa`.

```sql
CREATE DATABASE IF NOT EXISTS Erronka2_DB
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE Erronka2_DB;

-- 1. PLANA taula (Taula gurasoa)
CREATE TABLE Plana (
    PlanaID INT NOT NULL,
    Izena VARCHAR(50) NOT NULL,
    Prezioa DECIMAL(6,2) NOT NULL,
    Kalitatea VARCHAR(20) NOT NULL,
    Gailu_kopurua INT NOT NULL,
    CONSTRAINT pk_plana PRIMARY KEY (PlanaID),
    CONSTRAINT uq_plana_izena UNIQUE (Izena),
    CONSTRAINT ck_plana_prezioa CHECK (Prezioa >= 0),
    CONSTRAINT ck_plana_gailuak CHECK (Gailu_kopurua BETWEEN 1 AND 10)
);

-- 2. ERABILTZAILEA taula
CREATE TABLE Erabiltzailea (
    ErabiltzaileID INT NOT NULL,
    Izena VARCHAR(50) NOT NULL,
    Abizena VARCHAR(80) NOT NULL,
    Emaila VARCHAR(120) NOT NULL,
    Pasahitza VARCHAR(255) NOT NULL,
    Harpidetza_data DATE NOT NULL,
    Aktiboa BOOLEAN NOT NULL DEFAULT TRUE,
    PlanaID INT NOT NULL,
    CONSTRAINT pk_erabiltzailea PRIMARY KEY (ErabiltzaileID),
    CONSTRAINT uq_erabiltzailea_emaila UNIQUE (Emaila),
    CONSTRAINT fk_erabiltzailea_plana FOREIGN KEY (PlanaID)
        REFERENCES Plana(PlanaID)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

-- 3. PROFILA taula
CREATE TABLE Profila (
    ProfilaID INT NOT NULL,
    Izena VARCHAR(50) NOT NULL,
    Hizkuntza VARCHAR(30) NOT NULL DEFAULT 'Euskara',
    Kontrol_gurasoa BOOLEAN NOT NULL DEFAULT FALSE,
    ErabiltzaileID INT NOT NULL,
    CONSTRAINT pk_profila PRIMARY KEY (ProfilaID),
    CONSTRAINT fk_profila_erabiltzailea FOREIGN KEY (ErabiltzaileID)
        REFERENCES Erabiltzailea(ErabiltzaileID)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- 4. EDUKIAK taula (Superklasea)
CREATE TABLE Edukiak (
    EdukiaID INT NOT NULL,
    Izenburua VARCHAR(150) NOT NULL,
    Mota VARCHAR(20) NOT NULL,
    Generoa VARCHAR(50) NOT NULL,
    Urtea INT NOT NULL,
    Adin_kalifikazioa VARCHAR(10) NOT NULL,
    Hizkuntza_originala VARCHAR(30) NOT NULL,
    CONSTRAINT pk_edukiak PRIMARY KEY (EdukiaID),
    CONSTRAINT ck_edukiak_mota CHECK (Mota IN ('Pelikula', 'Dokumentala', 'Seriea')),
    CONSTRAINT ck_edukiak_urtea CHECK (Urtea >= 1900)
);

-- 5. PELIKULAK taula (Azpiklasea)
CREATE TABLE Pelikulak (
    EdukiaID INT NOT NULL,
    Iraupena_min INT NOT NULL,
    Zuzendaria VARCHAR(100) NOT NULL,
    CONSTRAINT pk_pelikulak PRIMARY KEY (EdukiaID),
    CONSTRAINT ck_pelikulak_iraupena CHECK (Iraupena_min > 0),
    CONSTRAINT fk_pelikulak_edukiak FOREIGN KEY (EdukiaID)
        REFERENCES Edukiak(EdukiaID)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- 6. DOKUMENTALAK taula (Azpiklasea)
CREATE TABLE Dokumentalak (
    EdukiaID INT NOT NULL,
    Iraupena_min INT NOT NULL,
    Gaia VARCHAR(100) NOT NULL,
    CONSTRAINT pk_dokumentalak PRIMARY KEY (EdukiaID),
    CONSTRAINT ck_dokumentalak_iraupena CHECK (Iraupena_min > 0),
    CONSTRAINT fk_dokumentalak_edukiak FOREIGN KEY (EdukiaID)
        REFERENCES Edukiak(EdukiaID)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- 7. SERIEAK taula (Azpiklasea)
CREATE TABLE Serieak (
    EdukiaID INT NOT NULL,
    Denboraldi_kop INT NOT NULL,
    Egoera VARCHAR(30) NOT NULL,
    CONSTRAINT pk_serieak PRIMARY KEY (EdukiaID),
    CONSTRAINT ck_serieak_denboraldiak CHECK (Denboraldi_kop >= 1),
    CONSTRAINT fk_serieak_edukiak FOREIGN KEY (EdukiaID)
        REFERENCES Edukiak(EdukiaID)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- 8. DENBORALDIAK taula
CREATE TABLE Denboraldiak (
    DenboraldiaID INT NOT NULL,
    Zenbakia INT NOT NULL,
    Urtea INT NOT NULL,
    EdukiaID INT NOT NULL,
    CONSTRAINT pk_denboraldiak PRIMARY KEY (DenboraldiaID),
    CONSTRAINT ck_denboraldiak_zenbakia CHECK (Zenbakia >= 1),
    CONSTRAINT fk_denboraldiak_serieak FOREIGN KEY (EdukiaID)
        REFERENCES Serieak(EdukiaID)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- 9. EPISODIOAK taula
CREATE TABLE Episodioak (
    EpisodioaID INT NOT NULL,
    Zenbakia INT NOT NULL,
    Izenburua VARCHAR(150) NOT NULL,
    Iraupena_min INT NOT NULL,
    DenboraldiaID INT NOT NULL,
    CONSTRAINT pk_episodioak PRIMARY KEY (EpisodioaID),
    CONSTRAINT ck_episodioak_iraupena CHECK (Iraupena_min > 0),
    CONSTRAINT fk_episodioak_denboraldiak FOREIGN KEY (DenboraldiaID)
        REFERENCES Denboraldiak(DenboraldiaID)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- 10. BISTARATZEA taula (N:M erlazioa Profila eta Edukiak artean)
CREATE TABLE Bistaratzea (
    ProfilaID INT NOT NULL,
    EdukiaID INT NOT NULL,
    Ikustaldi_data DATETIME NOT NULL,
    Ikusitako_min INT NOT NULL,
    Amaituta BOOLEAN NOT NULL DEFAULT FALSE,
    Balorazioa INT NULL,
    CONSTRAINT pk_bistaratzea PRIMARY KEY (ProfilaID, EdukiaID, Ikustaldi_data),
    CONSTRAINT ck_bistaratzea_min CHECK (Ikusitako_min >= 0),
    CONSTRAINT ck_bistaratzea_balorazioa CHECK (Balorazioa BETWEEN 1 AND 5),
    CONSTRAINT fk_bistaratzea_profila FOREIGN KEY (ProfilaID)
        REFERENCES Profila(ProfilaID)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT fk_bistaratzea_edukiak FOREIGN KEY (EdukiaID)
        REFERENCES Edukiak(EdukiaID)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);
```

![phpMyAdmin Designer - Erronka2_DB eskema](img/db/02_phpmyadmin_designer.png)

---

## 3. Gakoen Zehaztapenak eta Osotasun Erreferentziala (`PK` eta `FK`)

### 3.1. Gako Nagusiak (`PRIMARY KEY`)

* **Gako bakunak**: Taula gehienek identifikatzaile bakarra dute (`PlanaID`, `ErabiltzaileID`, `ProfilaID`, `EdukiaID`, `DenboraldiaID`, `EpisodioaID`).
* **Espezializazio-hierarkia (`ISA`)**: `Pelikulak`, `Dokumentalak` eta `Serieak` taulek `EdukiaID` dute aldi berean `PRIMARY KEY` eta `FOREIGN KEY` gisa (`Edukiak` taulara begira), horrela eduki bakoitza kategoria bakar batean espezializatzen dela bermatuz.
* **Gako konposatua**: `Bistaratzea` taulan `(ProfilaID, EdukiaID, Ikustaldi_data)` gako nagusi konposatua definitu dugu, profil berak eduki bera egun eta ordu desberdinetan ikusi ahal izateko.

### 3.2. Gako Arrotzak (`FOREIGN KEY`) eta Erreferentzia-ekintzak

Taula gurasoetan egiten diren aldaketek (`UPDATE`) edo ezabaketek (`DELETE`) datu umezurtzik sor ez dezaten, politika hauek ezarri ditugu:

| Taula Semea | Gako Arrotza (`FK`) | Taula Gurasoa | `ON UPDATE` | `ON DELETE` | Justifikazioa |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Erabiltzailea` | `PlanaID` | `Plana` | `CASCADE` | `RESTRICT` | Ezin da plan bat ezabatu erabiltzaile aktiboak baditu. |
| `Profila` | `ErabiltzaileID` | `Erabiltzailea` | `CASCADE` | `CASCADE` | Erabiltzaile bat ezabatzean, bere profil guztiak ezabatzen dira. |
| `Pelikulak` | `EdukiaID` | `Edukiak` | `CASCADE` | `CASCADE` | Eduki nagusia ezabatzean, bere espezializazioa ezabatzen da. |
| `Dokumentalak` | `EdukiaID` | `Edukiak` | `CASCADE` | `CASCADE` | Eduki nagusia ezabatzean, dokumentalaren erregistroa ezabatzen da. |
| `Serieak` | `EdukiaID` | `Edukiak` | `CASCADE` | `CASCADE` | Eduki nagusia ezabatzean, seriearen erregistroa ezabatzen da. |
| `Denboraldiak` | `EdukiaID` | `Serieak` | `CASCADE` | `CASCADE` | Serie bat ezabatzean, bere denboraldiak ezabatzen dira. |
| `Episodioak` | `DenboraldiaID` | `Denboraldiak` | `CASCADE` | `CASCADE` | Denboraldi bat ezabatzean, bere episodio guztiak ezabatzen dira. |
| `Bistaratzea` | `ProfilaID` | `Profila` | `CASCADE` | `CASCADE` | Profila ezabatzean, bere ikustaldi-historia ezabatzen da. |
| `Bistaratzea` | `EdukiaID` | `Edukiak` | `CASCADE` | `RESTRICT` | Ikustaldiak dituen eduki bat ezin da zuzenean ezabatu historia galdu gabe. |

---

## 4. Osotasun-arauak (6 Arauak)

Datu-basearen kalitatea eta koherentzia bermatzeko, **6 osotasun-arau mota** aplikatu ditugu DDL kodean:

1. **Entitate-osotasuna (`PRIMARY KEY`)**: Taula guztiek dute gako nagusi bat (`pk_plana`, `pk_erabiltzailea`, `pk_edukiak`, etab.), erregistro bakoitza bakarra dela eta `NULL` baliorik ez duela bermatuz.
2. **Osotasun erreferentziala (`FOREIGN KEY`)**: Taulen arteko lotura guztietan definitu da (`fk_erabiltzailea_plana`, `fk_profila_erabiltzailea`, etab.), existitzen ez diren identifikatzaileei erreferentzia egitea eragotziz.
3. **Derrigorrezkotasuna (`NOT NULL`)**: Funtsezko eremu guztietan ezarri da (izenak, emaila, pasahitza, prezioa, urtea, mota), datu osatugabeak sartzea saihesteko.
4. **Balio lehenetsiak (`DEFAULT`)**: Erabiltzaile berriak sortzean `Aktiboa = TRUE`, profiletan `Hizkuntza = 'Euskara'` eta `Kontrol_gurasoa = FALSE`, eta bistaratzeetan `Amaituta = FALSE` balio lehenetsiak ezarri ditugu.
5. **Bakartasuna (`UNIQUE`)**: Erabiltzaileen posta elektronikoa (`uq_erabiltzailea_emaila`) eta harpidetza-planen izena (`uq_plana_izena`) errepikatzea debekatu dugu.
6. **Domeinu-murrizketak (`CHECK`)**: Balio-tarteak kontrolatzeko erabili ditugu: prezioak positiboak (`Prezioa >= 0`), gailu kopurua 1 eta 10 artekoa, eduki-mota baimenduak (`'Pelikula'`, `'Dokumentala'`, `'Seriea'`), iraupena `> 0` eta balorazioak `1` eta `5` artekoak (`Balorazioa BETWEEN 1 AND 5`).

---

## 5. Datuen Txertaketa eta Eguneraketa (`INSERT`, `ALTER TABLE`, `UPDATE`)

Datu-basearen egitura sortu ondoren, **DML** (*Data Manipulation Language*) eta **DDL** komandoak erabili ditugu datu errealistekin betetzeko eta egitura doitzeko:

* **`INSERT INTO`**: Hasierako karga masiboa egin dugu: **4 harpidetza-plan**, **52 erabiltzaile**, **52 profil**, **52 eduki** (pelikulak, dokumentalak eta serieak, gai sozialetako izenburuekin), denboraldiak, episodioak eta **2.500 bistaratze** erregistro.
* **`ALTER TABLE`**: Datuak kargatu ondoren, `Bistaratzea` taulan zutabe berri bat gehitu edo doitu behar izan genuen (`ALTER TABLE Bistaratzea ADD COLUMN ...` / mota-egokitzapena) ikustaldi-datak eta balorazioak behar bezala kudeatzeko.
* **`UPDATE`**: Proba-datuetan eremu batzuk eguneratu ditugu (adibidez, balorazioak eta ikustaldi-egoerak doitzea) kontsultek emaitza aberatsak eman zitzaten.

![Erregistro kopuruaren egiaztapena (52, 52, 2500)](img/db/03_erregistro_kopurua.png)

![Bistaratzea taula eguneratuta (ikustaldi_data eta balorazioa)](img/db/04_bistaratzea_eguneratuta.png)

---

## 6. Adimen Artifizialari (AA) Emandako PROMPT-ak eta Izandako Arazoak

Datu bolumen handia (`2.500` bistaratze eta `52` eduki/erabiltzaile) modu koherentean sortzeko, Adimen Artifiziala (ChatGPT / Gemini) laguntzaile gisa erabili dugu.

### 6.1. Erabilitako PROMPT nagusiak

1. **Eskema eta DDL sorrera**:
   > *"Sortu MariaDB/MySQL-rako SQL DDL script oso bat streaming plataforma baterako, 10 taula hauekin: Plana, Erabiltzailea, Profila, Edukiak, Pelikulak, Dokumentalak, Serieak, Denboraldiak, Episodioak eta Bistaratzea. Gehitu PRIMARY KEY, FOREIGN KEY (ON UPDATE/DELETE), UNIQUE, NOT NULL, DEFAULT eta CHECK murrizketak."*
2. **Katalogo soziala eta erabiltzaileak (`INSERT`)**:
   > *"Sortu 52 erabiltzaile euskaldun/gaztelaniadun errealista, 52 profil eta 52 eduki (pelikulak, dokumentalak eta serieak). Edukien % 60k gai sozialak landu behar ditu: hezkidetza, bullying-a, sexu-indarkeria, LGTBIQ+ eta giza eskubideak."*
3. **2.500 bistaratze sortzea**:
   > *"Sortu 2.500 INSERT komando Bistaratzea taularako, ProfilaID (1-52) eta EdukiaID (1-52) balioak ausaz konbinatuz, 2024 eta 2025eko datak erabiliz eta 1etik 5erako balorazioekin. Ziurtatu gako nagusi konposatua ez dela errepikatzen."*

### 6.2. Izandako arazoak eta nola konpondu ditugun

* **Gako arrotzen mendekotasun-ordena (`#1452` errorea)**: Hasieran AAk taula semeak gurasoak baino lehen sortzen edo betetzen zituen. Script-a berrantolatu genuen lehenik `Plana` eta `Edukiak` sortuz eta betez.
* **Gako nagusi bikoiztuak `Bistaratzea` taulan (`#1062 Duplicate entry`)**: 2.500 erregistro ausaz sortzean, profil eta eduki berak data bera errepikatzen zuen kasu batzuetan. Konponbidea: `Ikustaldi_data` eremua `DATETIME` motakoa izatea (ordua, minutua eta segundoa bereiziz) eta `INSERT IGNORE` / script bidezko egiaztapena erabiltzea.
* **Karaktere bereziak (tildeak eta `ñ`)**: Hasierako inportazioan kodifikazio arazoak saihesteko, datu-basea `CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci` ezarpenarekin sortu genuen.

---

## 7. Kontsultak (SQL)

Datu-basearen ustiapena egiteko eta plataformaren funtzionamenduari buruzko informazio baliagarria ateratzeko, **21 kontsulta SQL** prestatu ditugu (15 kontsulta orokor eta 6 azpikontsulta/konposatu).

### 1. Kontsulta: Harpidetza-plan aktiboak eta haien prezioak ordenatuta
```sql
SELECT Izena, Prezioa, Kalitatea, Gailu_kopurua
FROM Plana
ORDER BY Prezioa ASC;
```
![1. kontsultaren emaitza](img/db/05_kontsulta_01.png)

### 2. Kontsulta: Erabiltzaile aktiboen zerrenda eta duten plana
```sql
SELECT e.ErabiltzaileID, e.Izena, e.Abizena, e.Emaila, p.Izena AS Plana
FROM Erabiltzailea e
INNER JOIN Plana p ON e.PlanaID = p.PlanaID
WHERE e.Aktiboa = TRUE;
```
![2. kontsultaren emaitza](img/db/06_kontsulta_02.png)

### 3. Kontsulta: Plan bakoitzeko erabiltzaile kopurua
```sql
SELECT p.Izena AS Plana, COUNT(e.ErabiltzaileID) AS Erabiltzaile_Kopurua
FROM Plana p
LEFT JOIN Erabiltzailea e ON p.PlanaID = e.PlanaID
GROUP BY p.PlanaID, p.Izena;
```
![3. kontsultaren emaitza](img/db/07_kontsulta_03.png)

### 4. Kontsulta: Kontrol gurasoa aktibatuta duten profilak
```sql
SELECT pr.ProfilaID, pr.Izena AS Profila, pr.Hizkuntza, e.Izena AS Erabiltzailea
FROM Profila pr
INNER JOIN Erabiltzailea e ON pr.ErabiltzaileID = e.ErabiltzaileID
WHERE pr.Kontrol_gurasoa = TRUE;
```
![4. kontsultaren emaitza](img/db/08_kontsulta_04.png)

### 5. Kontsulta: Euskaraz konfiguratutako profil kopurua hizkuntzaren arabera
```sql
SELECT Hizkuntza, COUNT(*) AS Profil_Kopurua
FROM Profila
GROUP BY Hizkuntza
ORDER BY Profil_Kopurua DESC;
```
![5. kontsultaren emaitza](img/db/09_kontsulta_05.png)

### 6. Kontsulta: Katalogoko eduki guztiak motaren eta urtearen arabera
```sql
SELECT EdukiaID, Izenburua, Mota, Generoa, Urtea, Adin_kalifikazioa
FROM Edukiak
ORDER BY Urtea DESC, Izenburua ASC;
```
![6. kontsultaren emaitza](img/db/10_kontsulta_06.png)

### 7. Kontsulta: 120 minutu baino gehiago irauten duten pelikulak
```sql
SELECT e.Izenburua, e.Urtea, p.Iraupena_min, p.Zuzendaria
FROM Edukiak e
INNER JOIN Pelikulak p ON e.EdukiaID = p.EdukiaID
WHERE p.Iraupena_min > 120
ORDER BY p.Iraupena_min DESC;
```
![7. kontsultaren emaitza](img/db/11_kontsulta_07.png)

### 8. Kontsulta: Gai sozialak (LGTBIQ+, Bullying, Giza Eskubideak) lantzen dituzten dokumentalak
```sql
SELECT e.Izenburua, e.Urtea, d.Gaia, d.Iraupena_min
FROM Edukiak e
INNER JOIN Dokumentalak d ON e.EdukiaID = d.EdukiaID
WHERE d.Gaia LIKE '%LGTBIQ%'
   OR d.Gaia LIKE '%Bullying%'
   OR d.Gaia LIKE '%Giza%';
```
![8. kontsultaren emaitza](img/db/12_kontsulta_08.png)

### 9. Kontsulta: Emisioan dauden telesailak eta haien denboraldi kopurua
```sql
SELECT e.Izenburua, e.Generoa, s.Denboraldi_kop, s.Egoera
FROM Edukiak e
INNER JOIN Serieak s ON e.EdukiaID = s.EdukiaID
WHERE s.Egoera = 'Emisioan';
```
![9. kontsultaren emaitza](img/db/13_kontsulta_09.png)

### 10. Kontsulta: Telesail bakoitzak dituen episodio kopuru totala
```sql
SELECT e.Izenburua AS Seriea, COUNT(ep.EpisodioaID) AS Episodio_Totalak
FROM Edukiak e
INNER JOIN Serieak s ON e.EdukiaID = s.EdukiaID
INNER JOIN Denboraldiak d ON s.EdukiaID = d.EdukiaID
INNER JOIN Episodioak ep ON d.DenboraldiaID = ep.DenboraldiaID
GROUP BY e.EdukiaID, e.Izenburua
ORDER BY Episodio_Totalak DESC;
```
![10. kontsultaren emaitza](img/db/14_kontsulta_10.png)

### 11. Kontsulta: Eduki bakoitzaren batez besteko balorazioa (gutxienez 4 izarrekoak)
```sql
SELECT e.Izenburua, e.Mota, ROUND(AVG(b.Balorazioa), 2) AS Batez_Bestekoa, COUNT(*) AS Botoak
FROM Edukiak e
INNER JOIN Bistaratzea b ON e.EdukiaID = b.EdukiaID
WHERE b.Balorazioa IS NOT NULL
GROUP BY e.EdukiaID, e.Izenburua, e.Mota
HAVING AVG(b.Balorazioa) >= 4.0
ORDER BY Batez_Bestekoa DESC;
```
![11. kontsultaren emaitza](img/db/15_kontsulta_11.png)

### 12. Kontsulta: Ikustaldi gehien izan dituzten 10 edukiak (Top 10)
```sql
SELECT e.Izenburua, e.Mota, COUNT(b.ProfilaID) AS Ikustaldi_Kopurua
FROM Edukiak e
INNER JOIN Bistaratzea b ON e.EdukiaID = b.EdukiaID
GROUP BY e.EdukiaID, e.Izenburua, e.Mota
ORDER BY Ikustaldi_Kopurua DESC
LIMIT 10;
```
![12. kontsultaren emaitza](img/db/16_kontsulta_12.png)

### 13. Kontsulta: Profil bakoitzak guztira zenbat minutu ikusi dituen
```sql
SELECT pr.ProfilaID, pr.Izena, SUM(b.Ikusitako_min) AS Minutu_Totalak
FROM Profila pr
INNER JOIN Bistaratzea b ON pr.ProfilaID = b.ProfilaID
GROUP BY pr.ProfilaID, pr.Izena
ORDER BY Minutu_Totalak DESC;
```
![13. kontsultaren emaitza](img/db/17_kontsulta_13.png)

### 14. Kontsulta: Amaitu gabe utzitako ikustaldiak (`Amaituta = FALSE`)
```sql
SELECT pr.Izena AS Profila, e.Izenburua, b.Ikustaldi_data, b.Ikusitako_min
FROM Bistaratzea b
INNER JOIN Profila pr ON b.ProfilaID = pr.ProfilaID
INNER JOIN Edukiak e ON b.EdukiaID = e.EdukiaID
WHERE b.Amaituta = FALSE
ORDER BY b.Ikustaldi_data DESC;
```
![14. kontsultaren emaitza](img/db/18_kontsulta_14.png)

### 15. Kontsulta: 2025ean egindako ikustaldi kopurua hilabeteka
```sql
SELECT MONTH(Ikustaldi_data) AS Hilabetea, COUNT(*) AS Ikustaldiak
FROM Bistaratzea
WHERE YEAR(Ikustaldi_data) = 2025
GROUP BY MONTH(Ikustaldi_data)
ORDER BY Hilabetea ASC;
```
![15. kontsultaren emaitza](img/db/19_kontsulta_15.png)

---

### 16. Kontsulta Multzoa: Azpikontsultak eta Analisi Aurreratua

#### 16.1. Batez besteko prezioa baino garestiagoak diren planak dituzten erabiltzaileak
```sql
SELECT e.Izena, e.Abizena, p.Izena AS Plana, p.Prezioa
FROM Erabiltzailea e
INNER JOIN Plana p ON e.PlanaID = p.PlanaID
WHERE p.Prezioa > (SELECT AVG(Prezioa) FROM Plana);
```
![16.1 kontsultaren emaitza](img/db/20_kontsulta_16_1.png)

#### 16.2. Oraindik ikustaldirik izan ez duten edukiak (`NOT IN` / `NOT EXISTS`)
```sql
SELECT EdukiaID, Izenburua, Mota
FROM Edukiak
WHERE EdukiaID NOT IN (SELECT DISTINCT EdukiaID FROM Bistaratzea);
```
![16.2 kontsultaren emaitza](img/db/21_kontsulta_16_2.png)

#### 16.3. Batez besteko iraupena baino luzeagoak diren pelikulak
```sql
SELECT e.Izenburua, p.Iraupena_min
FROM Edukiak e
INNER JOIN Pelikulak p ON e.EdukiaID = p.EdukiaID
WHERE p.Iraupena_min > (SELECT AVG(Iraupena_min) FROM Pelikulak);
```
![16.3 kontsultaren emaitza](img/db/22_kontsulta_16_3.png)

#### 16.4. Premium plana duten erabiltzaileen profilen ikustaldi totalak
```sql
SELECT pr.Izena AS Profila, COUNT(b.EdukiaID) AS Ikustaldiak
FROM Profila pr
INNER JOIN Bistaratzea b ON pr.ProfilaID = b.ProfilaID
WHERE pr.ErabiltzaileID IN (
    SELECT e.ErabiltzaileID
    FROM Erabiltzailea e
    INNER JOIN Plana p ON e.PlanaID = p.PlanaID
    WHERE p.Izena = 'Premium'
)
GROUP BY pr.ProfilaID, pr.Izena;
```
![16.4 kontsultaren emaitza](img/db/23_kontsulta_16_4.png)

#### 16.5. Eduki mota bakoitzeko ikustaldi kopurua eta ehunekoa
```sql
SELECT e.Mota,
       COUNT(*) AS Ikustaldiak,
       ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM Bistaratzea), 2) AS Ehunekoa
FROM Edukiak e
INNER JOIN Bistaratzea b ON e.EdukiaID = b.EdukiaID
GROUP BY e.Mota;
```
![16.5 kontsultaren emaitza](img/db/24_kontsulta_16_5.png)

---

## 8. Transakzioak eta Datuen Osotasuna

Datu-basean eragiketa kritikoak (erabiltzaile bat eta bere profila batera sortzea, edo eduki bat eta bere espezializazioa txertatzea) atomikotasunez egiteko **transakzioak** (`START TRANSACTION`, `COMMIT`, `ROLLBACK`) erabili ditugu.

### 8.1. Transakzioa 1 (`COMMIT`): Erabiltzaile berria eta bere profila sortzea
```sql
START TRANSACTION;

INSERT INTO Erabiltzailea (ErabiltzaileID, Izena, Abizena, Emaila, Pasahitza, Harpidetza_data, Aktiboa, PlanaID)
VALUES (52, 'Ane', 'Mendieta', 'ane.mendieta@email.eus', 'hash_segurua_52', CURDATE(), TRUE, 3);

INSERT INTO Profila (ProfilaID, Izena, Hizkuntza, Kontrol_gurasoa, ErabiltzaileID)
VALUES (52, 'Ane_Nagusia', 'Euskara', FALSE, 52);

COMMIT;
```
![Transakzioa 1 - COMMIT emaitza](img/db/25_transakzioa_01.png)

### 8.2. Transakzioa 2 (`COMMIT`): Pelikula berri bat katalogoan gehitzea
```sql
START TRANSACTION;

INSERT INTO Edukiak (EdukiaID, Izenburua, Mota, Generoa, Urtea, Adin_kalifikazioa, Hizkuntza_originala)
VALUES (52, 'Isiltasunaren Ahotsa', 'Pelikula', 'Drama Soziala', 2025, '+12', 'Euskara');

INSERT INTO Pelikulak (EdukiaID, Iraupena_min, Zuzendaria)
VALUES (52, 114, 'Maite Agirre');

COMMIT;
```
![Transakzioa 2 - COMMIT emaitza](img/db/26_transakzioa_02.png)

### 8.3. Transakzioa 3 (`ROLLBACK`): Akats baten aurrean aldaketak desegitea
Transakzio baten barruan erregistro bat sartu ondoren (`54 Proba Rollback`), errore bat simulatu eta `ROLLBACK` exekutatu dugu datu-basea hasierako egoera garbian uzteko:

```sql
START TRANSACTION;

INSERT INTO Erabiltzailea (ErabiltzaileID, Izena, Abizena, Emaila, Pasahitza, Harpidetza_data, Aktiboa, PlanaID)
VALUES (54, 'Proba', 'Rollback', 'proba.rollback@email.eus', '1234', CURDATE(), TRUE, 1);

-- Egiaztapena ROLLBACK aurretik:
SELECT * FROM Erabiltzailea WHERE ErabiltzaileID = 54;

ROLLBACK;

-- Egiaztapena ROLLBACK ondoren (0 erregistro):
SELECT * FROM Erabiltzailea WHERE ErabiltzaileID = 54;
```
![ROLLBACK aurretik - 54 erregistroa ikusgai](img/db/27_rollback_aurretik.png)

![ROLLBACK ondoren - 54 erregistroa deseginda](img/db/28_rollback_ondoren.png)

---

## 9. Integritate Erreferentzialaren Frogak Taula Gurasoetan (`UPDATE` eta `DELETE`)

Definitutako `ON UPDATE` eta `ON DELETE` arauak benetan funtzionatzen dutela egiaztatzeko, hiru proba egin ditugu:

### 9.1. `ON UPDATE CASCADE` froga (`Edukiak` -> `Pelikulak`)
`Edukiak` taula gurasoan `EdukiaID = 52` balioa `99`-ra eguneratzean, `Pelikulak` taula semean ere automatikoki `99`-ra aldatu da:
```sql
UPDATE Edukiak SET EdukiaID = 99 WHERE EdukiaID = 52;
SELECT * FROM Pelikulak WHERE EdukiaID = 99;
```
![ON UPDATE CASCADE froga](img/db/29_update_cascade.png)

### 9.2. `ON DELETE RESTRICT` froga (`Erabiltzailea` -> `Plana` / `Bistaratzea`)
Ikustaldiak edo mendekotasunak dituen erregistro bat ezabatzen saiatzean, MariaDB-k operazioa blokeatzen du `#1451` errorearekin (`Cannot delete or update a parent row: a foreign key constraint fails`):
```sql
DELETE FROM Plana WHERE PlanaID = 3;
```
![ON DELETE RESTRICT - Error #1451](img/db/30_delete_restrict.png)

### 9.3. `ON DELETE CASCADE` froga (`Edukiak` -> `Pelikulak`)
Ikustaldirik ez duen `EdukiaID = 99` erregistroa `Edukiak` taulatik ezabatzean, `Pelikulak` taulako bere erregistroa ere automatikoki ezabatu da (`0 rows`):
```sql
DELETE FROM Edukiak WHERE EdukiaID = 99;
SELECT * FROM Pelikulak WHERE EdukiaID = 99;
```
![ON DELETE CASCADE - 0 rows](img/db/31_delete_cascade.png)

---

## 10. Urruneko Konexioa Bezero-ekipo Batetik

Azkenik, sare lokal bereko (`LAN`) bezero-ekipo batetik zerbitzariko `Erronka2_DB` datu-basera konektatzeko konfigurazioa egin dugu:

1. **Windows Defender Firewall**: Zerbitzarian sarrerako arau berri bat sortu dugu **TCP `3306`** portua irekitzeko (`MySQL 3306` izenarekin).
2. **MariaDB konfigurazioa (`my.ini`)**: Zerbitzariak kanpoko IP helbideetatik konexioak onar ditzan, `bind-address = 0.0.0.0` ezarri dugu.
3. **Erabiltzailearen baimenak (`GRANT`)**: Urruneko konexioetarako baimena duen erabiltzailea sortu dugu (`'Xabi'@'%'`).
4. **Konexio-froga CMD bidez**: Bezero-ekipotik komando hau exekutatu dugu:
   ```bash
   mysql -u Xabi -p -h 192.168.0.6 -P 3306
   ```

![Windows Defender Firewall panela](img/db/32_firewall_panel.png)

![Sarrerako arau berria - TCP 3306 portua](img/db/33_firewall_portua.png)

![Arauaren izena: MySQL 3306](img/db/34_firewall_izena.png)

![my.ini konfigurazioa](img/db/35_my_ini_konfigurazioa.png)

![Urruneko konexioa bezero-ekipoko CMD-tik](img/db/36_urruneko_konexioa_cmd.png)