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
[Argazkia]

* Konfigurazioa: Ireki Windows Server Backup kontsola eta hautatu Backup Schedule (Kopien Programazioa) abiarazteko.
[Argazkia]

* Pertsonalizazioa: Aukeratu Custom (Pertsonalizatua) modua, eta bertan markatu guk zehaztutako diskoak kopiatzeko: C: diskoa (sistema) eta E: diskoa (fitxategiak eta web orria).
[Argazkia]

* Maiztasuna eta euskarria: Zehaztu kopiak egunero ordu jakin batean egiteko (gure kasuan, gauean, bulegoa ixtean) eta esleitu helmuga gisa, gure kasuan, zerbitzaritik kanpo dagoen beste ekipo bat.
[Argazkia]

* Exekuzioa: Behin konfiguratuta, sistema eragileak berak automatikoki egingo ditu kopiak egunero, eta informatikariak eguneroko erregistroak (log-ak) edo emaitzak soilik egiaztatu beharko ditu, segurtasun kopiak ondo egin direla ziurtatzeko.
[Argazkia]

* Proba: Segurtasun kopia ondo abiarazten dela ikusteko, proba bat exekutatu dugu, abiarazte orduaren zain egon gabe. Horrela ikusi dugu kopia ondo egin duela, inolako arazorik gabe. Kopiak sortzen dituen artxiboak ere modu egokian gorde direla ikusi dugu, aurretik ezarri dugun bolumenean.
[Argazkia]

Segurtasun kopia beste ordenagailu batean gordeko dugula aipatu dugu. Hau egitea egokia da, zeren egunen batean zerbitzariak arazoak izaten baditu eta kopia lokalean bakarrik gordetzen badugu, arazoak izan ditzakegu hura berreskuratzeko. Hori dela eta, beste ordenagailuko bolumen bat partekatu dugu web zerbitzariarekin eta bertan egin ditugu segurtasun kopiak.

Argazkia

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



