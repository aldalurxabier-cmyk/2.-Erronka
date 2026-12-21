---
layout: page
title: Sistemak
---

## Sarrera

Lan honetan gure enpresaren azpiegitura eta zerbitzari-sistema eraiki behar izan dugu, bai ISARD ingurunean bai VirtualBox-en, geroko domeinu, fitxategi, segurtasun eta kudeaketa lan guztientzat oinarri sendoa sortzeko. Hasierako prestaketa eta oinarrizko konfigurazioak garrantzia handia izan du, gero langileen karpetak, GPO-ak, domeinua, RAID 5 bolumena, babeskopiak, monitorizazioa eta gainerako zerbitzuak ondo bideratu ahal izateko. 

## 1. Eman zaizkigun irizpideak

Proiektuari ekin aurretik, abiapuntua argi zehaztu behar izan dugu zein gailu eta ingurune behar ditugun gure enpresarako. Alde batetik, bi zerbitzari prestatu behar izan ditugu: bat ISARDen kokatutako web zerbitzaria izateko, eta bestea VirtualBox-en sortuko den enpresako zerbitzaria, non aurrerago domeinua, erabiltzaileak, taldeak, karpetak, GPO-ak eta antzekoak landu behar ditugun. 

Zerbitzari horiez gain, hiru bezero ere egin behar izan ditugu VirtualBox-en, gure enpresako zerbitzariari lotuta eta bertan sortutako domeinuan sartuta egoteko; hiru bezero horietako bat MySQL datu-baseak zerbitzariarekin lotzeko erabili behar izan dugu. Hala ere, ISARDen sortutako web zerbitzariaren makinara sarbide fisikorik ez dugunez, web zerbitzariari segurtasun kopiak egiteko eta kopia horiek zerbitzariaren makina bertan ez egiteko, eskatutako bezeroez gain beste bezero bat gehiago sortu behar izan dugu ISARDen, elkar ikusi ahal izan daitezen. 

![Mi foto](img/Sistemak/1.png)

## 2. Web Zerbitzaria

Lehenik, ISARDen makina sortu behar izan dugu web zerbitzariaren funtzioa betetzeko. Makina sortu ondoren, makinari izena jarri behar izan diogu: 3T-2ErronkaWeb.

Jarraian, IP finkoa jarri behar izan diogu (192.168.70.51), eguneraketak egin behar izan ditugu (Windows eguneratu) eta beharrezko rolak aktibatu behar izan ditugu, zehazki web zerbitzaria eta segurtasun kopiak.


![Mi foto](img/Sistemak/4.png)

![Mi foto](img/Sistemak/3.png)

![Mi foto](img/Sistemak/2.png)


### 2.1 Web zerbitzaria konfiguratu:

Lehenbizi, gure web orriko html, css eta js fitxategi guztiak prestatu eta disko gogorrera kopiatu ditugu, Web orria gordetzeko sortu dugun WebServer karpetara hain zuzen.

![Mi foto](img/Sistemak/5.png)

Amaitzeko, sarean dauden kanpoko erabiltzaileei web orria ikusteko aukera emateko, IUSR erabiltzaileei karpeta ikusteko eta irakurtzeko baimena eman behar izan diogu. Bestela, administratzaileak bakarrik ikusi ahal zezakeen eta web orria.

![Mi foto](img/Sistemak/9.png)

![Mi foto](img/Sistemak/6.png)


### 2.2 Web zerbitzaria martxan jarri

Web zerbitzaria martxan jartzeko pauso hauek jarraitu ditugu.

- **Administrador de Internet Information Service** sartu.
- Eskuineko klik + agregar sitio web.
- Izena jarri
- Ruta sartu (Web orriko fitxategiak kopiatu ditugun karpeta)
- IP-a eta portua ezarri (Gure kasuan, 192.168.70.51:80)

![Mi foto](img/Sistemak/8.png)

![Mi foto](img/Sistemak/7.png)

### 2.3 Segurtasun kopiak
Web zerbitzariaren konfigurazioarekin amaitzeko, zerbitzari honen segurtasun kopiak ere konfiguratu ditugu. Honi esker, egunen batean zerbitzariarekin arazorik izaten badugu, erraz berreskuratu ahalko dugu galdutako informazio guztia; beraz, oso tresna garrantzitsua da segurtasun kopiak egitea.

Segurtasun kopiak martxan jartzeko honako pauso hauek jarraitu ditugu:

* Aktibazioa: Lehenik eta behin, zerbitzarian segurtasun kopien rola aktibatu dugu.

* Konfigurazioa: Ireki Windows Server Backup kontsola eta hautatu Backup Schedule (Kopien Programazioa) abiarazteko.

* Pertsonalizazioa: Aukeratu Custom (Pertsonalizatua) modua, eta bertan markatu guk zehaztutako diskoak kopiatzeko: C: diskoa (sistema) eta E: diskoa (fitxategiak eta web orria).

* Maiztasuna eta euskarria: Zehaztu kopiak egunero ordu jakin batean egiteko (gure kasuan, gauean, bulegoa ixtean) eta esleitu helmuga gisa, gure kasuan, zerbitzaritik kanpo dagoen beste ekipo bat.

* Exekuzioa: Behin konfiguratuta, sistema eragileak berak automatikoki egingo ditu kopiak egunero, eta informatikariak eguneroko erregistroak (log-ak) edo emaitzak soilik egiaztatu beharko ditu, segurtasun kopiak ondo egin direla ziurtatzeko.

* Proba: Segurtasun kopia ondo abiarazten dela ikusteko, proba bat exekutatu dugu, abiarazte orduaren zain egon gabe. Horrela ikusi dugu kopia ondo egin duela, inolako arazorik gabe. Kopiak sortzen dituen artxiboak ere modu egokian gorde direla ikusi dugu, aurretik ezarri dugun bolumenean.

Segurtasun kopia beste ordenagailu batean gordeko dugula aipatu dugu. Hau egitea egokia da, zeren egunen batean zerbitzariak arazoak izaten baditu eta kopia lokalean bakarrik gordetzen badugu, arazoak izan ditzakegu hura berreskuratzeko. Hori dela eta, beste ordenagailuko bolumen bat partekatu dugu web zerbitzariarekin eta bertan egin ditugu segurtasun kopiak.

Argazkiak:

![Mi foto](img/Sistemak/13.png)

![Mi foto](img/Sistemak/14.png)

![Mi foto](img/Sistemak/15.png)

Atal hauekin, gure web zerbitzaria guztiz martxan gelditu da eta funtzionamendu egokiarekin aritu da.

## 3. Bezeroak diren ekipoen hasierako konfigurazioa

Web zerbitzariaren oinarria jarrita, guztira lau bezero sortu behar izan ditugu: bat ISARDen segurtasun kopiak egiteko, eta hiru VirtualBox-en, VirtualBox-eko zerbitzarira konektatzeko. Bezero horietan guztietan Windows instalatu behar izan dugu, eta hasierako konfigurazioak egin behar izan dizkiegu, hala nola IP finkoak jarri, izenak aldatu eta antzeko egokitzapenak. 

![Mi foto](img/Sistemak/11.png)

![Mi foto](img/Sistemak/12.png)

Gainera, MySQL bezeroari beharrezko softwarearen instalazioak egin behar izan dizkiogu, baita XAMPP softwarea instalatu ere. Bezero hauek domeinuan sartzea eta domeinuari lotutako gainontzeko egokitzapenak aurrerago egin behar izan ditugu.

XAMPP kode irekiko software-pakete bat da, web zerbitzari bat (Apache) eta datu-baseen kudeaketa-sistema bat (MariaDB/MySQL) barne hartzen dituena, phpMyAdmin bezalako kudeaketa-tresnekin batera.

Gure proiektuan, XAMPP datu-baseak sortzeko, egituratzeko eta horien gainean kontsultak egiteko erabiltzen dugu. Tresna honi esker, datu-baseak modu erraz eta bisualean kudea ditzakegu, taulak definituz eta informazioa eskuratzeko edo aldatzeko beharrezkoak diren kontsultak (query-ak) exekutatuz, baita aplikazioetatik datu-base horietarako konexioak eta probak eginez ere.

XAMPP Programaren argazkia:

![Mi foto](img/Sistemak/27.png)

Kontsolaren Argazkia:

![Mi foto](img/Sistemak/28.png)

Datu Baseak ikusi eta kontsultak egiteko erabiltzen dugun interfaze grafikoa:

![Mi foto](img/Sistemak/29.png)

Mysql-ra beste ekipo batetik konektatzeko sarbidearen konfigurazioa datu baseetako atalean azalduta.

## 4. VirtualBox-eko enpresako zerbitzariaren hasierako konfigurazioa

VirtualBox-en sortu behar izan dugun enpresako zerbitzarian Windows instalatu behar izan dugu, ekipoaren izena jarri behar izan diogu eta IP finkoa esleitu behar izan diogu. Ondoren, lau disko gehitu behar izan dizkiogu makinari: horietatik hirurekin RAID 5 bat osatu dugu, gure enpresako fitxategiek erabiliko duten bolumena izango dena, eta laugarren diskoa segurtasun kopiak egiteko utzi dugu. 

![Mi foto](img/Sistemak/96.png)

![Mi foto](img/Sistemak/95.png)

![Mi foto](img/Sistemak/108.png)

### 4.1 Zerbitzariaren diskoak eta RAID 5 konfigurazioa:

RAID 5 sistemak datuak eta paritate-informazioa (akatsak zuzentzeko datuak) banatzen ditu matrizea osatzen duten disko guztien artean. Disko batek huts eginez gero, paritateari esker galdutako datuak berreraiki daitezke.

Paritatea akatsak zuzentzeko edo datuak berreskuratzeko erabiltzen den matematika-kalkulu bidezko informazio gehigarri bat da. Disko batek huts eginez gero, sistema gai da galdutako datuak eta geratzen diren diskoetako datuak nahiz paritatea konbinatuz informazio osoa berreraikitzeko.

**Abantailak:**

- Errendimendu ona irakurketa eta idazketan.
- Biltegiratze-eraginkortasun hobea ematen du (espazioaren gehiengoa datuetarako aprobetxatzen da RAID 1ekin alderatuta).
- Tolerantzia akatsen aurrean, disko baten hutsegitea jasaten du.

**Desabantailak:**

- Disko bat hondatzen denean, berreraikitze prozesuak gailuaren baliabideak eta denbora asko eskatzen ditu.


RAID 5en abantaila nagusietako bat erabilgarri gelditzen den biltegiratze-kapazitatea da: hiru disko erabilita, bi diskoren memorien batura (% 66 inguru) datuetarako aprobetxatzen da, RAID 1en bezala erdia baino gehiago galdu gabe. Hala ere, errendimendu eta biltegiratze eraginkor hori lortzeko, hirugarren disko bat behar da bai ala bai, paritate-informazioa gorde eta edozein diskoren hutsegitearen aurrean datuak babestuta egotea bermatzeko.

Windows Server-en RAID 5 egiteko honako pausu hauek jarraitu behar dira: (Gutxieneko disko kopurua: 3 disko)

- Ireki Administrador de discos.

![Mi foto](img/Sistemak/19.png)

- Egin klik eskuineko botoiaz diskoetako baten gune ez-esleituaren gainean eta hautatu Nuevo volumen RAID-5 (New RAID-5 Volume).

![Mi foto](img/Sistemak/20.png)

- Gehitu gutxienez hiru disko hautatutako diskoen zerrendara.

![Mi foto](img/Sistemak/16.png)

- Esleitu unitate-letra bat eta aukeratu fitxategi-sistema (NTFS).

![Mi foto](img/Sistemak/21.png)

- Emaitza:

![Mi foto](img/Sistemak/18.png)

### 4.2	RAID 5-aren hutsegitea simulazioa

Aurretik aipatu dugun bezala, **RAID 5** sistemaren abantaila nagusietako bat disko baten hutsegitearen aurrean ez gaituela daturik gabe eta salduta uzten da. **Paritateari** esker, bolumenak lanean jarraitu ahal izango du, eta disko berria zaharragatik aldatutakoan berriro egoera normalera itzuli ahal izango dugu. Hau benetan horrela dela egiaztatzeko, beste makina birtual batean RAID 5eko disko bat deskonektatu eta hutsegite-proba egin behar izan dugu.

Hauek dira jarraitu behar izan ditugun pausoak eta lortutako emaitzak:

- **Disko bat deskonektatu:** Administrador de discos tresnan sartu eta RAID 5eko diskoetako bat gelditu behar izan dugu (Sin conexión egoeran jarriz). Une horretan bertan, RAID 5 bolumenak Error de redundancia egoera erakusten duela ikusi dugu.

**RAID 5 bolumena erredundantzia-errorearekin:**

![Mi foto](img/Sistemak/22.png)

- **Bolumenaren funtzionamendua egiaztatu:** Disko bat erorita egon arren, bolumenak eta bertako datuek martxan eta eskuragarri jarraitzen zutela egiaztatu behar izan dugu.

**Bolumenak lanean jarraitzen duela egiaztatzen:**

![Mi foto](img/Sistemak/26.png)

- **Diskoa berriro konektatu eta bolumena berraktibatu:** Ondoren, diskoa berriro konektatu behar izan dugu (En línea jarriz) eta Reactivar volumen aukera sakatu behar izan dugu bolumena berriro sinkronizatzen hasteko.

**Diskoa berriro konektatuta eta bolumena berraktibatuta:**

![Mi foto](img/Sistemak/18.png)

![Mi foto](img/Sistemak/26.png)

- **Emaitza egiaztatu:** Azkenik, berreraikitze-prozesua amaitu arte itxaron behar izan dugu, eta guztia hasieran zegoen bezala —egoera normalean eta daturik galdu gabe— gelditu dela ikusi dugu.

### 4.3 Urruneko Mahaigaina (Escritorio Remoto)

Hasierako konfigurazioarekin amaitzeko, Urruneko Mahaigaina (Escritorio Remoto) izeneko tresna ere gaitu eta prestatu dugu zerbitzariarentzako.

Urruneko Mahaigaina urruneko ordenagailu edo zerbitzari baten mahaigainera eta saiora sare bidez konektatzeko aukera ematen duen tresna da, ekipoa fisikoki ukitu beharrik gabe bertan lan egin eta administratu ahal izateko. 

Gure kasuan, aktibatzeko Konfigurazioan (Configuración) sartu behar izan gara eta Escritorio Remoto aktibatu behar izan dugu. Ondoren, bezerotik zerbitzariaren IPa idatzi behar izan dugu, eta zerbitzariko erabiltzaile-kontuaren izena eta pasahitza sartuta konektatu gara.

- Windows Server-en urreneko mahaigaina aktibatzen:

![Mi foto](img/Sistemak/25.png)

- Bezerotik urruneko mahaigainera konektatzen:

![Mi foto](img/Sistemak/23.png)

- Bezerotik urruneko mahaigainera konektatuta:

![Mi foto](img/Sistemak/24.png)

Urruneko Mahaigaina oso tresna erabilgarria da, zerbitzaria edo beste ekipo bat beste leku batean edo makina birtual batean dagoenean zuzenean eta azkar kudeatzeko aukera ematen duelako, denbora aurreztuz eta eguneroko administrazioko lanak asko erraztuz.

## 5. Makinen taula

Hasierako konfigurazioaren ondoren, hauek dira gure ekipoek momentu hauetan dituzten ezaugarriak:

![Mi foto](img/Sistemak/10.png)

## 6. Domeinua sortu eta bezeroak diren ekipoak bertara batu

Domeinua sare batean dauden ordenagailuak, erabiltzaileak eta baliabideak zentralizatutako sistema baten bidez kudeatzeko erabiltzen den sistema da. Windows Server-en, Active Directory erabiltzen da erabiltzaileak, taldeak, ordenagailuak eta baimenak administratzeko.

### 6.1 Beharrezko rolak instalatzea
Lehenik, Windows Server-en Administrador del servidor ireki dugu. Ondoren, Administrar - Agregar roles y características aukeratu dugu. Instalazio motan Instalación basada en características o en roles hautatu egin dugu, eta hurrengo pantailan gure zerbitzaria aukeratu dugu.

### 6.2 Active Directory instalatzea

Zerbitzariaren rolak aukeratzeko pantailan, Servicios de dominio de Active Directory markatu dugu. Agertzen den leihoan Agregar características sakatu egin dugu. Ondoren, Siguiente sakatu eta azkenik Instalar botoiari eman dugu. Horrela, Active Directory instalatu dugu.

![Mi foto](img/Sistemak/34.png)

### 6.3 Zerbitzaria domeinu-kontrolatzaile bihurtzea

Instalazioa amaitutakoan, Administrador del servidor barruan bandera horia agertzen zaigu. Bertan klik egin eta Promover este servidor a controlador de dominio aukeratu dugu. Horrela, domeinu berri bat sortzeko konfigurazioa lortzen dugu.

### 6.4 Domeinu berria sortzea

Irekitzen den leihoan Agregar un nuevo bosque aukerari eman diogu. Ondoren, sortu nahi dugun domeinuaren izena idatzi dugu **2Erronka3T.lan**.

![Mi foto](img/Sistemak/35.png)

### 6.5 Domeinua konfiguratzea

Basoa berria sortzerakoan eta domeinuari izena jarri ondoren,domeinuari pasahitza jarri diogu:**A1234@**.
Pasahitza ipintzerakoan Instalar botoiari eman diogu eta domeinua sortu dugu.

![Mi foto](img/Sistemak/36.png)

### 6.6 Bezeroa domeinura sartzea

Domeinua sortu ondoren, domeinuan bertan bezeroak sortu ditugu: **ortega.iker**, **ortuzar.oier**, **aldalur.xabier** eta **martinez.jokin**.

Ekipoa domeinuan sartu aurretik, sarearen konfigurazioa egin dugu. Ekipoaren IP helbidea domeinuan ezarritako rangoan jarri dugu, eta DNSan zerbitzariaren IP helbidea jarri dugu.

Urrats guztiak egin ondoren, Configuración - Sistema - Dominio o grupo de trabajo atalean sartu gara, eta dominio ipintzen duen atalean guk sortutako domeinuaren izena jarri dugu.

Horrela, ekipoa domeinuan sartu dugu.

![Mi foto](img/Sistemak/32.png)

![Mi foto](img/Sistemak/37.png)

## 7. Erabiltzaileak eta Taldeak
Domeinua sortu ondoren, enpresako kideek erabiliko dituzten erabiltzaileak eta taldeak sortu behar izan ditugu. Hau egitea ezinbestekoa dugu, lankide bakoitzak bere lanera ondo egokitutako sarbideak eta baimenak eduki ditzan. Hori guztia domeinu batean ondo antolatzeko, AUak (Antolakuntza Unitateak; gaztelaniaz, UO) sortu ditugu gure domeinuan.

Antolakuntza Unitate (AU) bat domeinu baten barruko objektuak (erabiltzaileak, taldeak eta ekipoak) hierarkikoki antolatzeko eta horiei politika zehatzak aplikatzeko erabiltzen den edukiontzia da. Horri esker, domeinuko lantaldeak, ekipoak eta erabiltzaileak modu antolatuan geratzen dira.

2Erronka3T.lan domeinua sortu ondoren, ZineStream AU nagusia sortu dugu, eta haren barruan egitura hau prestatu dugu: 

* Ekipoak: domeinuko ordenagailuak/zerbitzariak biltzeko.
* Erabiltzaileak: lan sail ezberdinetan banatuta, honako azpi-AU hauekin:
    - Giza Baliabideak
    - Kontabilitatea
    - Zuzendaritza
* Taldeak: baimenak eta sarbideak kudeatzeko taldeak biltzeko.

Hauek dira sortu ditugun AUak:

![Mi foto](img/Sistemak/126.png)

AUak sortu ondoren, domeinura batu ditugun ekipo guztiak Computers edukiontzitik Ekipoak AUra pasatu ditugu: 2ERRONKAMYSQL, 3T-2ERRONKABEZ1 eta 3T-2ERRONKABEZ2.

![Mi foto](img/Sistemak/127.png)

Jarraian, erabiltzaileak sortu ditugu. Hauek Erabiltzaileak AUaren barruan sartu ditugu, bakoitza dagokion taldeko AUan. Horrez gain, AU horietan erabiltzaile mota bakoitzerako txantiloi gisa erabiliko dugun erabiltzaile bat sortu dugu; desgaituta edukiko dugu, inork erabili ez dezan. Erabiltzaile berri bat sortzerakoan, txantiloi bat prest izateak denbora asko aurrezten lagundu dezake, erabiltzaileei ezaugarri komun batzuk banaka jarri ordez, txantiloitik hartuko bailituzke.

Sortutako erabiltzaileak hauek dira:
* Ortuzar.Oier
* Ortega.Iker
* Aldalur.Xabier
* Martinez.Jokin

Argazkiak (erabiltzaileak + txantilloiak)
![Mi foto](img/Sistemak/128.png)
![Mi foto](img/Sistemak/129.png)
![Mi foto](img/Sistemak/130.png)

Erabiltzaileak eta txantiloiak sortzen adibidea:
![Mi foto](img/Sistemak/77.png)
![Mi foto](img/Sistemak/78.png)
![Mi foto](img/Sistemak/79.png)

Amaitzeko, bi motatako taldeak sortu ditugu. Alde batetik, talde globalak, kide bakoitza zein sailetakoa den definitzen dutenak; eta bestetik, talde lokalak, bata "taldearen izena irakurri" izenarekin eta bestea "taldearen izena irakurri + idatzi" izenarekin. Talde lokal horietako kide (Miembro de) gisa talde globala jarri dugu. Talde lokalak horrela antolatzeak asko errazten du baimenak emateko lana, ez baitago erabiltzaile guztiei banaka baimenak ematen jardun beharrik.

Talde hauek sortu dira:
* Zuzendaritza: Ortuzar.Oier eta Ortega.Iker
* Giza baliabideak: Aldalur.Xabier
* Kontabilitatea: Martinez.Jokin

![Mi foto](img/Sistemak/76.png)
![Mi foto](img/Sistemak/82.png)
![Mi foto](img/Sistemak/83.png)
![Mi foto](img/Sistemak/84.png)
![Mi foto](img/Sistemak/85.png)
![Mi foto](img/Sistemak/86.png)
![Mi foto](img/Sistemak/87.png)
![Mi foto](img/Sistemak/88.png)

*Beste talde eta erabiltzaileak modu berean antolatuta*

Honekin, gure lan-eremua eta eman beharreko baimenak modu egokian prestatzen hasteko moduan gaude.

## 8. Fitxategiak / baimenak
Lehenik eta behin, Windows Server-en karpeta egitura bat sortu dugu. Horretarako,  Este equipo atalean sartu eta RAID5 (D:) unitatean ZineStreamSL izeneko karpeta nagusia sortu dugu. Karpeta horren barruan, enpresa antolatzeko lau azpikarpeta sortu ditugu: Orokorra, Kontabilitatea, Giza Baliabideak eta Zuzendaritza.

![Mi foto](img/Sistemak/54.png)

Karpeta-egitura sortu ondoren, erabiltzaile taldeak dagozkien karpetekin lotu ditugu eta bakoitzari beharrezko baimenak esleitu dizkiogu. Baimen horiek enpresa baten funtzionamendua kontuan hartuta konfiguratu ditugu, sail bakoitzak bere lanerako behar duen informazioa soilik eskuratu ahal izateko. Hau egiteko gutxieneko pribilegioen printzipioa jarraitu dugu, erabiltzaile bakoitzari behar dituen baimenak emanez eta AGDLP irizpidea ere jarraitu ditugu. 

Lehenik, ZineStreamSL karpeta nagusia partekatu dugu, Uso compartido avanzado-n. Bertan,Usuarios autentificados taldea gehitu eta Control total baimena eman diogu. Horrela, domeinuan autentifikatutako erabiltzaileek karpeta partekatura sartzeko aukera dute.

![Mi foto](img/Sistemak/59.png)

Ondoren, azpikarpeta bakoitzean sartu eta Seguridad atalean baimenak konfiguratu ditugu. Adibidez, Orokorra karpetan, Giza Baliabideak_Irakurri eta Kontabilitatea_Irakurri taldeek irakurtzeko baimena dute. Zuzendaritza_Irakurri_Idatzi taldeak, berriz, irakurtzeko eta idazteko baimena du. Gainerako karpetetan ere antzeko prozedura jarraitu dugu, sail bakoitzari dagozkion baimenak emanez.

![Mi foto](img/Sistemak/55.png)

![Mi foto](img/Sistemak/56.png)

![Mi foto](img/Sistemak/57.png)

Gainera, azpikarpeta guztietan herentzia desgaitu dugu. Horrela, karpeta nagusiko baimenak ez dira automatikoki azpikarpetetara jartzen, eta bakoitzean baimen desberdinak konfiguratzeko aukera dugu. SYSTEM eta CREATOR OWNER taldeak ere mantendu ditugu.

![Mi foto](img/Sistemak/58.png)

Baimen guztiak konfiguratu ondoren, baimen-taula osatu dugu, karpeta bakoitzean zein taldek dituen irakurtzeko edo idazteko baimenak ikusteko. Azkenik, bezerotik probak egin ditugu, konfigurazioa behar bezala funtzionatzen duela egiaztatzeko.

![Mi foto](img/Sistemak/135.png)

Adibidez, ortuzar.oier erabiltzailearekin saioa hasi dugu. Erabiltzaile hori Zuzendaritza taldekoa denez, karpeta-egitura osoa ikusteko aukera du. Baimenak kontuan hartuta, Giza Baliabideak eta Kontabilitatea karpetetan fitxategiak irakurri besterik ezin ditu egin. Zuzendaritza eta Orokorra karpetetan fitxategiak irakurri eta aldatu ditzake.

![Mi foto](img/Sistemak/89.png)

![Mi foto](img/Sistemak/90.png)

![Mi foto](img/Sistemak/94.png)

![Mi foto](img/Sistemak/92.png)

![Mi foto](img/Sistemak/91.png)

### 8.1 Karpeten Automatizazioa
Karpetak sortu eta baimenak esleitu ondoren, karpeten automatizazioa konfiguratu dugu, erabiltzaile bakoitzak bere karpetetarako sarbide zuzenak escritorio-an izan ditzan.

Horretarako, Administración de directivas de grupo ireki dugu eta domeinuan Acceso Directo izeneko GPO bat sortu dugu. Ondoren, Editar → Configuración de usuario → Preferencias → Configuración de Windows → Accesos directos atalean sartu eta bertan lau karpeten sarbide zuzenak konfiguratu ditugu. Izenean karpetaren izena, ubicación escritorio eta ruta de destino-n dagokion karpetaren sareko ibilbidea jarri dugu.

![Mi foto](img/Sistemak/43.png)

![Mi foto](img/Sistemak/41.png)

![Mi foto](img/Sistemak/42.png)

Konfigurazioa amaitu ondoren, aldaketak aplikatzeko, gpupdate /force komandoa exekutatu dugu Windows Server-en eta bezeroan.

Azkenik, konfigurazioa behar bezala aplikatu dela egiaztatzeko, erabiltzaile batekin saioa hasi dugu. Horrela erabiltzaile bakoitzari dagozkion karpeten sarbide zuzenak escritorio-an  agertzen direla eta jarritako baimenak behar bezala funtzionatzen dutela egiaztatu dugu.

![Mi foto](img/Sistemak/93.png)

## 9. Segurtasun Kopiak
Segurtasun-kopiak (backup-ak) egitea ezinbesteko neurria da edozein enpresatan. Gaur egun, informazioa da erakunde baten aktibo garrantzitsuenetako bat. Zibereraso baten aurrean (adibidez, ransomware-a), giza akats baten ondorioz, sistema-hutsegite bategatik edo hondamendi natural bategatik datuak galtzeak ondorio kritikoak izan ditzake (lan-geldialdiak, galerak ekonomikoak edo enpresaren izen onaren kaltea). Segurtasun-kopiak egitearen helburu nagusia negozioaren jarraitutasuna bermatzea da, edozein intzidentzia gertatuta ere datuak berreskuratu ahal izateko.

### 9.1 RAID teknologia eta Segurtasun Kopiak
Nahiz eta RAID konfigurazio bat izateak gure zerbitzarian datuak ez galtzeko hardware-mailako segurtasuna eta erredundantzia eman, RAID bat ez da segurtasun-kopia bat.

RAID-ak fitxategi-sistema edo disko fisiko baten akatsen aurrean babesten gaitu (adibidez, disko bat hondatzen bada, martxan jarraitzea ahalbidetzen du), baina ez gaitu babesten ustekabeko ezabaketen, fitxategi korruptuen, malware/ransomware bidezko enkriptazioen edo hondamendi fisikoen aurrean. RAID batean fitxategi bat ezabatzen bada, berehala ezabatzen da disko guztietan. Horregatik, RAID-a izanda ere, segurtasun-kopiak egitea guztiz beharrezkoa da.

### 9.2 RPO (Recovery Point Objective) zer da?
RPO (Recovery Point Objective) edo Berreskuratze puntua dugu. Honekin enpresak bere jardueran onartu dezakeen gehienezko datu-galera denbora neurtzen dugu. Adibidez, azken kopia egin zenetik sistema erori den unera arte igarotako denbora adierazten du.

Gure enpresaren kasuan: Gure enpresak RPO = 24 ordu ezarri du, hau da, egunero egingo ditugu segurtasun-kopiak. Modu honetan, intzidentzia bat gertatuz gero, gehienez ere egun bakarreko lana galduko litzateke.

### 9.3 Segurtasun-kopia motak eta ezberdintasunak
Segurtasun-kopiak egiteko hiru estrategia nagusi daude:

* Osoa (Full): Aukeratutako fitxategi eta sistema guztien kopia oso bat egiten da, lehenago kopiatuta dauden kontuan hartu gabe.
* Kopia egiteko denbora: Oso altua (fitxategi guztiak kopiatzen direlako).
* Berreskuratzeko denbora: Oso azkarra (kopia bakarra atzitu eta berreskuratu behar delako).
* Inkrementala (Incremental): Azken segurtasun-kopiatik (osoa edo inkrementala) aldatu edo sortu diren datuak bakarrik kopiatzen dira.
* Kopia egiteko denbora: Oso azkarra eta leku gutxi hartzen du.
* Berreskuratzeko denbora: Motela. Berreskuratzeko azken kopia osoa LEHENIK eta ondoren egindako kopia inkremental GUZTIAK segida ordenatuan kargatu behar dira.
* Diferentziala (Differential): Azken kopia OSOAZ geroztik aldatu diren fitxategi guztiak kopiatzen dira.
* Kopia egiteko denbora: Tartekoa (egunak aurrera egin ahala kopiaren tamaina handituz doa).
* Berreskuratzeko denbora: Tartekoa/Azkarra (azken kopia osoa + azken kopia diferentziala bakarrik behar dira).

Gure enpresaren estrategia: Gure enpresak hasieran kopia oso bat (Full) egingo du, eta hortik aurrera egunero kopia inkrementala egingo du. Horrela, biltegiratze-lekua eta kopia egiteko denbora optimizatzen ditugu eguneroko datuak gal ez daitezen.

### 9.4 Zergatik aukeratu dugu Inkrementala eta ez Diferentziala?
* Zerbitzarian segurtasun-kopietarako bideratutako bolumena 100 GB-koa da. Kopia diferentzial bat egitean, azken kopia osoaz geroztik aldatutako DENA berriro kopiatzen dira egunero; beraz, ostiraleko kopia diferentziala astelehenekoa baino askoz handiagoa izaten da. Kopia Inkrementalarekin, aldiz, egun horretan bertan aldatutakoa soilik kopiatzen denez, diskoko espazioa gutxien kargatzen duen metodoa da.
* Eguneroko kopiak egiteko denbora ahalik eta laburrena izatea lortzen dugu. Lan-jarduna ez da moteltzen eta kopiak azkar eta arin burutzen dira.
* RPO (24 ordu) betetzea: Gure helburua eguneroko datuak ez galtzea denez eta kopia inkrementalak azkarrak direnez, gauero atzera pausorik gabe kopiak osotasunean egingo direla ziurtatzen digu.

Berreskuratze-denbora zertxobait luzeagoa izan daitekeen arren (kopia osoa + inkremental guztiak kargatu behar direlako), gure enpresaren lehentasuna eguneroko biltegiratze-lekua ez saturatzea eta kopia azkarrak egitea da. Horregatik hautatu dugu metodo hau.

### 9.5 3-2-1 Araua
Datuen segurtasun osoa bermatze aldera, industrian estandarra den 3-2-1 segurtasun-araua aplikatuko dugu:

* 3 kopia gutxienez: Datuen 3 kopia izatea (1 jatorrizkoa/produkziokoa + 2 babes-kopia).
* 2 euskarri ezberdinetan: Kopiak gutxienez bi gailu edo euskarri mota ezberdinetan gorde behar dira (adibidez, zerbitzariaren barne-bolumenean eta kanpoko disko gogorretan).
* 1 kopia enpresatik kanpo (Offsite): Kopia gutxienez leku fisiko ezberdin baten gorde behar da.
Nola aplikatuko dugu gure kasuan?
* Kopia bat zerbitzarian bertan gordeko da (laster berreskuratzeko).
* Beste bi kopiak kanpoko bi disko gogor ateragarri desberdinetan (HDD extraible) gordeko dira.
* Kanpoko disko gogor hauetako bat enpresan bertan gordeko da, zerbitzaria bera hondatuko balitz adibidez, arazori ez izateko babes kopia hartzerako garaian. Bestea berriz, enpresatik kanpora eramango da (zuzendarietako baten etxean gordeko da). Hau egiteko arrazoia honako hau dugu: Enpresan intzidentzia larri bat gertatzen bada (adibidez, sute bat, uholde bat edo lapurreta bat), enpresako gailu fisiko guztiak suntsituta ere, kanpoan dagoen kopiaren bidez datu guztiak berreskuratu ahal izango dira.

### 9.6 Gure enpresaren ezarpena (Konfigurazio zehatza)
Gure sisteman segurtasun-kopien plana honela geratuko da ezarrita:

* Zerbitzariko bolumena: 50 GB-ko bolumen finko bat erabiliko da zerbitzarian segurtasun-kopiak gordetzeko.
![Mi foto](img/Sistemak/131.png)
* Kopiatuko diren elementuak:
- C: Diskoa (Zerbitzariaren sistema eragilea eta konfigurazioak).
- D: Diskoa (Enpresako fitxategi guztiak gordetzen diren bolumena).
* Maiztasuna: Kopiak egunero egingo dira automatikoki. Goizeko 03:00 tan egingo dira kopiak, enpresako langileak lanean ari diren bitartean egitea baino egokiagoa da ordu hauetan egitea, zerbitzariaren errendimenduan eragina izan dezakeelako segurtasun kopia egiteak (kopia egiten ari den bitartean makalago ibili ahal da zerbitzaria).
* Mantentze-lana: Informatikariak egunero errebisatu eta egiaztatuko du kopiak zuzen eta egitura egokiarekin egin direla.

### 9.7 Nola automatizatu segurtasun kopiak
Windows Server-en segurtasun-kopiak automatizatzeko, sistemak berak dakarren jatorrizko tresna erabiliko dugu: Windows Server Backup.

Segurtasun kopiak nola automatizatu?
* Instalazioa: Server Manager (Zerbitzuen Kudeatzailea) atalean sartu eta Add roles and features aukeratik Windows Server Backup instalatu.

* Konfigurazioa: Ireki Windows Server Backup kontsola eta hautatu Backup Schedule (Kopien Programazioa) abiarazteko.

* Pertsonalizazioa: Aukeratu Custom (Pertsonalizatua) modua, eta bertan markatu guk zehaztutako diskoak kopiatzeko: C: diskoa (sistema) eta D: diskoa (enpresako fitxategiak).´

![Mi foto](img/Sistemak/50.png)

* Maiztasuna eta Euskarria: Zehaztu kopiak egunero ordu jakin batean egiteko (Gure kasuan gauean, bulegoa itxitakoan) eta esleitu helmuga gisa gure 50 GB-ko bolumen finkoa eta kanpoko disko gogorrak (HDD extraible).
![Mi foto](img/Sistemak/49.png)
* Exekuzioa: Behin konfiguratuta, sistema eragileak berak automatikoki egingo ditu kopiak egunero, eta informatikariak soilik eguneroko log-ak edo emaitzak egiaztatu beharko ditu, segurtasun kopiak ondo egin direla egiaztatzeko.
![Mi foto](img/Sistemak/51.png)
* Proba: Segurtasun kopia ondo abiarazten dela ikusteko, proba bat exekutatu dugu, abiarazte orduaren zain egon gabe. Horrela ikusi dugu kopia ondo egin duela, inolako arazorik gabe. Kopiak sortzen dituen artxiboak ere modu egokian gorde direla ikusi dugu, aurretik ezarri dugun bolumenean. Amaitzeko, berreskuratze bat egin dugu, ordenagailuak modu egokian berreskuratzen dituela fitxategian ikusiz
![Mi foto](img/Sistemak/52.png)
![Mi foto](img/Sistemak/53.png)

## 10 GPO-ak

Hainbat GPO (Group Policy Object) sortu eta aplikatu ditugu domeinuko erabiltzaile eta ordenagailuen konfigurazioak eta baimenak zentralizatzeko.

### 10.1 Segurtasun Politika 
Aplikatu dugun lehenengo GPOa segurtasun politikari dagokiona izan da. Horretarako, Administración de directivas de grupo ireki dugu, domeinua zabaldu eta Default Domain Policy hautatu dugu. Politika hau domeinuko erabiltzaile guztiei aplikatuko zaie. 

Konfigurazioa egiteko, Default Domain Policy aukeran Editar → Configuración del equipo → Directivas → Configuración de Windows → Configuración de seguridad → Directivas de cuenta. Bertan, Longitud mínima de la contraseña 7 karaktere jarri diogu eta la contraseña debe cumplir los requisitos de complejidad aktibatu dugu. Ondoren, Directiva de bloqueo de cuenta atalean, Duración del bloqueo de cuenta 5 minutu eta Umbral de bloqueo de cuenta 5 saiakera oker jarri diogu.

![Mi foto](img/Sistemak/44.png)

![Mi foto](img/Sistemak/45.png)

![Mi foto](img/Sistemak/122.png)

### 10.2 Fondo Pantalla 
Bigarren GPOa fondo de pantalla konfiguratzeko sortu dugu. Horretarako, argazki bat deskargatu eta escritorian gorde dugu. Ondoren, Administración de directivas de grupo ireki dugu, domeinua eta ZineStream OU-a zabaldu eta Erabiltzaileak OU-an GPO-a sortu dugu, Fondo Pantalla izenarekin. Horrela, GPO hau Giza Baliabideak, Kontabilitatea eta Zuzendaritza OU-etako erabiltzaileei aplikatuko zaie.

Konfigurazioa egiteko, GPOan Editar → Configuración de usuario → Directivas → Plantillas administrativas → Active Desktop → Active Desktop atalera joan gara. Bertan, Tapiz del escritorio ireki, Habilitada aktibatu eta Nombre del papel tapiz atalean aurretik gordetako argazkiaren ruta jarri dugu.

![Mi foto](img/Sistemak/46.png)

![Mi foto](img/Sistemak/97.png)

![Mi foto](img/Sistemak/123.png)

### 10.3 Panel de Control 
Azken GPOa Panel de Controlera sarbidea mugatzeko sortu dugu. Horretarako, Administración de directivas de grupo ireki dugu, domeinua eta ZineStream OU-a zabaldu eta Erabiltzaileak → Zuzendaritza OU-an GPO berri bat sortu dugu, Panel de Control izenarekin. 

Konfigurazioa egiteko, GPOan Editar → Configuración de usuario → Directivas → Plantillas administrativas → Panel de control atalean Prohibir el acceso al Panel de control y a Configuración de PC aukera ireki eta Habilitada aktibatu dugu. Horrela, Zuzendaritzako erabiltzaileek ezin izango dute Panel de control edo konfigurazioa ireki.

![Mi foto](img/Sistemak/98.png)

![Mi foto](img/Sistemak/125.png)

Konfigurazioak amaitu ondoren, aldaketak aplikatzeko, gpupdate /force komandoa exekutatu dugu zerbitzarian baita bezeroan.

Azkenik, konfigurazioak behar bezala aplikatu direla egiaztatzeko, domeinuan sartuta dagoen bezero batera joan gara eta probak egin ditugu gpresult / komandoa erabilita baita proba erreala eginez.

![Mi foto](img/Sistemak/124.png)

## 11 Monitorizazioa eta Muga Alertak:
Lehenik eta behin, Monitor de rendimiento ireki dugu. Bertan sistemaren errendimendua kontrolatzeko monitorizazioak eta muga-alertak konfiguratu ditugu, CPU, RAM memoriaren, diskoaren eta sarearen erabilera kontrolatzeko.

Horretarako, Nuevo conjunto de recopiladores de datos sortu dugu, eta ondoren, Definidos por el usuario atalean sartu gara. Sortutako multzoan, Agregar eta  kontrolatu nahi ditugun baliabideak eta haien mugak konfiguratu ditugu:

* Diskoa:15etik beherakoa
* Sarea: 500etik gorakoa
* RAM: 10.000.000 byte baino gehiago
* Prozesadorea (CPU): 80tik gorakoa

![Mi foto](img/Sistemak/99.png)

![Mi foto](img/Sistemak/102.png)

![Mi foto](img/Sistemak/103.png)

![Mi foto](img/Sistemak/104.png)

![Mi foto](img/Sistemak/105.png)

Monitorizazio guztietan, 5 segundoko intervalo de muestra ezarri dugu. Gainera, Acción de alerta atalean, Registrar una entrada en el registro de eventos de aplicación aukera hautatu dugu.

![Mi foto](img/Sistemak/106.png)

Ondoren, Monitor de rendimiento tresnan, Agregar contadores aukera erabili dugu, konfiguratutako baliabideen erabilera grafiko batean ikusteko.

![Mi foto](img/Sistemak/101.png)

Azkenik, proba bat egin dugu Chrome-n hainbat pestaña irekiz, RAM memoriaren erabilera handitzeko. Ondoren, Visor de eventos-en egiaztatu dugu alerta aktibatu dela eta dagokion gertaera aplikazioen erregistroan agertu dela.

![Mi foto](img/Sistemak/100.png)

## 12 Urruneko kudeaketa (Active Directory, Windows Admin Center)
Atal honetan, oso erabilgarria izan daitekeen tresna bat jarri dugu martxan. Windows 11 bezeroetan, Windows Admin Center softwarea instalatu dugu. Honi esker, gure zerbitzariko Active Directory-a bezeroa den ekipo batetik administratu dezakegu. Honek zerbitzariraino joan gabe gure Active Directory-a beste ekipo batetik kontrolatzeko aukera ematen digu, eta hori oso praktikoa da.

Hau aktibatzeko, honako pauso hauek jarraitu ditugu:
* Hasteko, ekipo bezeroan Windows 11k dituen ezaugarri batzuk aktibatu ditugu (ezaugarri hauek ezin dira aktibatu Windows Home edizioan; Pro bertsioa izan behar da). Aktibatu diren ezaugarriak «RSAT» (Remote Server Administration Tools): Active Directory Domain Services eta Group Policy Management dira. 

![Mi foto](img/Sistemak/115.png)

* Jarraian, zerbitzarian domeinuko administratzaile kontu bat sortu dugu, Kudeaketa izenarekin, eta Administratzaileak eta Domeinuko administratzaileak taldeetan sartu dugu. 

![Mi foto](img/Sistemak/132.png)
![Mi foto](img/Sistemak/133.png)

* Honen ondoren, ekipo bezeroan Windows Admin Center instalatu dugu. Instalatzerako garaian, gure zerbitzariaren izena eta domeinua jarri dizkiogu; izan ere, hori izango da urrunetik kontrolatu nahi den Active Directory-a.

![Mi foto](img/Sistemak/136.png)
![Mi foto](img/Sistemak/137.png)
![Mi foto](img/Sistemak/116.png)

* Amaitzeko, Windows Admin Center exekutatu dugu, eta web-nabigatzailean aurretik sortu dugun Kudeaketa erabiltzailea eta bere pasahitza sartu ditugu. 

![Mi foto](img/Sistemak/138.png)

Azkenik, zerbitzariko Active Directory-a ikustera eta honen urruneko kontrola izatera iritsi gara.

## 13 Windows Update Services (WSUS)

Oraingo honetan, gure domeinuan dauden ekipoen eguneraketak kudeatzeko zerbitzu bat aktibatu dugu: Windows Update Services, hain zuzen. Honi esker, ekipo guztiak modu zentralizatuan eguneratu ahal izango ditugu. Honek eguneroko lanean arazo asko ekiditea ekar dezake; izan ere, eguneraketak lan-orduetatik kanpo egiteko programatu ditzakegu, adibidez.

Hauek dira jarraitu ditugun urratsak:
* Windows Update Services rola aktibatu dugu.

* Jarraian, instalazioko laguntzailea exekutatu dugu. 

![Mi foto](img/Sistemak/117.png)

* Eguneraketak egiteko behar diren fitxategiak gorde eta kudeatzeko karpeta bat sortu dugu gure zerbitzarian (D:\WSUS), eta Windows Update-rekin lotu dugu. 

![Mi foto](img/Sistemak/134.png)

* Eguneraketetarako nahi ditugun hizkuntzak, ezaugarriak eta bestelakoak hautatu ditugu. 

![Mi foto](img/Sistemak/118.png)
![Mi foto](img/Sistemak/119.png)
![Mi foto](img/Sistemak/120.png)

* Eguneraketak egiteko ordua hautatu dugu. Goizeko 5:00ak jarri ditugu, segurtasun-kopien ondoren egiteko eta, horrela, arazoak ekiditeko. 

(Argazkia)

* Laguntzailearekin amaitu, eta WSUS exekutatu dugu.
Amaitzeko, WSUS barruan gure sarean eguneraketak aplikatu nahi dizkiegun bezeroak gehitu eta sinkronizatzen utzi ditugu, eta hauen eguneraketak exekutatzen direla probatu dugu, zerbitzua ondo konfiguratu dugula egiaztatzeko. 

![Mi foto](img/Sistemak/121.png)

(Argazkiak)

Honekin, WSUS zerbitzua egoki konfiguratzea eta martxan jartzea lortu dugu.

## 14 WDS (Windows Deployment Services) bidezko inplementazioa VirtualBox-en
WDS Windows Server-eko rol bat da, eta sare bidez (PXE) sistema eragileak makina bezeroetan urrunetik instalatzeko aukera ematen du. Horrela, ez da beharrezkoa bezero bakoitzean USB edo euskarri fisiko bat eskuz kudeatzea; makina saretik abiatzen da eta zerbitzariko irudiak erabiltzen ditu.

ISO fitxategia nola sartu sare isolatu batean
Sare isolatu batean (Barne sarea / Internal Network) kanpoko sarerik ez egoteak ez du WDS eragozten:
1.	Ostalarian (host): Windows 10/11-eko ISO fitxategia deskargatu.
2.	Zerbitzariaren makina birtualean (VirtualBox): Joan Configuración → Almacenamiento → Controlador IDE / Unidad óptica atalera eta hautatu Seleccionar un archivo de disco (ISO fitxategia).
3.	Fitxategiak ateratzea: Zerbitzariaren barruan, ISO muntatutako unitatetik sources\boot.wim eta sources\install.wim fitxategiak hartuko ditu WDS (Hauek aurretik kopiatu ditugu karpetara copiatu ditugu). Oharra: WDS-k install.wim behar du; ISOak install.esd badu, aurretik .wim formatura bihurtu beharko da (Horretarako erabili dugun Powershell komandoa: dism /export-image /SourceImageFile:D:\sources\install.esd /SourceIndex:1 /DestinationImageFile:C:\install.wim /Compress:max /CheckIntegrity).
4.	Sareko isolamendua mantentzea: Bi makina birtualek sare-egokitzaile bera erabili behar dute Barne sarea (Internal Network) moduan (izen bera jarrita, adibidez intnet).

### 14.1 Aurrebaldintzak
* Active Directory (AD DS) eta DNS martxan (2Erronka3T.lan domeinua).
* DHCP zerbitzaria sare berean (bezeroari IP helbidea esleitzeko).
* Biltegiratze-espazioa: WDS-ren RemoteInstall biltegirako NTFS partizio edo disko bat (Gure kasuan: D:/WSD).
* Sare-konfigurazioa: Server eta Bezeroa VirtualBox-eko Barne sarea berean konektatuta.

### 14.2 Inplementazio-prozesua pausoz pauso

* WDS rola instalatu zerbitzarian.

Ireki Administrador del servidor → Agregar roles y características eta hautatu Servicios de implementación de Windows (Deployment Server eta Transport Server markatuta).

* WDS konfiguratu: AD integrazioa eta PXE.

Ireki Servicios de implementación de Windows, egin eskuin-klik zerbitzarian → Configurar servidor, aukeratu Integrado con Active Directory eta zehaztu RemoteInstall karpeta (D:/WDS). DHCP zerbitzari berean badago, markatu DHCP atxikitzea saihesteko/konfiguratzeko aukerak; PXE erantzunean, aukeratu Responder a todos los equipos cliente (conocidos y desconocidos).

Egiaztapena: Morroiak akatsik gabe amaitzen du eta zerbitzariaren zuhaitza sortzen da.

* Boot eta Install irudiak gehitu: ISO muntatutik.

Muntatutako ISOtik, gehitu Imágenes de arranque atalean sources\boot.wim eta Imágenes de instalación atalean (talde bat sortuta, adib. Windows10 edo Windows11) sources\install.wim.

Egiaztapena: Bi irudi-zerrendetan agertzen dira egoera aktiboarekin.

* Zerbitzua abiarazi:WDS egoera.

Egin eskuin-klik zerbitzarian → Todas las tareas → Iniciar.
Egiaztapena: Zerbitzariaren ikonoak egoera aktiboa/berdea erakusten du.

* Bezeroa prestatu eta PXE bidez abiarazi: VirtualBox bezeroa.

Sortu makina birtual berri bat disko hutsarekin (ISOrik gabe), esleitu Barne sarea bera, gaitu sareko abiaraztea (Sistema → Orden de arranque → Red markatuta) eta piztu. DHCPtik IPa jasotzean, sakatu F12 (edo dagokion tekla) WDS instalatzailean sartzeko.

Argazkiak:

![Mi foto](img/Sistemak/139.png)
![Mi foto](img/Sistemak/140.png)
![Mi foto](img/Sistemak/141.png)
![Mi foto](img/Sistemak/142.png)
![Mi foto](img/Sistemak/143.png)
![Mi foto](img/Sistemak/144.png)
![Mi foto](img/Sistemak/145.png)
![Mi foto](img/Sistemak/146.png)
![Mi foto](img/Sistemak/147.png)