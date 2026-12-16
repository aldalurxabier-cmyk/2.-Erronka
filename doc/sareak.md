---
layout: page
title: Sareak
---

## Sarrera

Ikasgai honetan gure enpresaren sare-sistema osoa sortu eta martxan jarri behar izan dugu, hasierako ideietatik eta azpisareen kalkulutik hasi eta gailuen konfigurazio eta azken probetaraino. Ez da soilik kableak konektatzea eta IP helbideak jartzea izan; gure helburua enpresako gune eta behar desberdinak ondo antolatzea izan da, komunikazioak modu ordenatuan eta seguruan ibili daitezen. 

## 1. Eman zaizkigun irizpideak
Proiektuari ekin aurretik, abiapuntua argi zehaztu behar izan dugu: lau sare osatu behar izan ditugu guztira, eta hiru router erabili behar izan ditugu, bakoitzak bere sarearekin lan egiteko. Horietatik laugarrena (gelako sarea edo zerbitzariaren aldea) dagoeneko 192.168.0.70/24 helbidearen inguruan kokatuta zegoen (eskeman 192.168.70.0/24 sarearen eta 192.168.0.x arteko loturekin ageri dena). Gainontzeko hiru sareek tamaina desberdineko beharrak zituzten: lehenengo sareak 10 ekipo inguru izan behar zituen (inprimagailuen sare gisa bideratuta), bigarrenak 20 ekipo (bezeroen sare gisa), eta hirugarrenak 100 ekipo (IT sare gisa). Amaitzeko, kontuan hartu behar izan dugu, 3 routerretako bi ez NAT egoeran jarri behar genituela.

## 2. Sareak zehaztu eta kalkuluak egin
Gelako sarea jadanik kalkulatuta genuenez, gure lehen urrats praktikoa gainontzeko hiru sareak zehaztea izan da. Horretarako, kalkuluak egin behar izan ditugu kasu bakoitzean beharrezko ekipo kopuruari bi helbide gehigarri gehituz: sarearen helbidea bera eta broadcast helbidea. Kalkulu horietan ikusi behar izan dugu nola banatzen diren tarteak eta nola geratzen den bakoitzaren sare- eta broadcast-helbidea, 192.168.0.0 oinarritik abiatuta.

*Azpisare bakoitzean ekipo kopuruari +2 gehitu behar izan diogu, ezinbestean erreserbatu behar diren bi helbide berezi daudelako eta ezin zaizkielako gailuei esleitu: sarearen helbidea bera (tarteko lehena, sarea identifikatzeko) eta broadcast helbidea (tarteko azkena, sare horretako gailu guztiei aldi berean mezuak bidaltzeko).*

Sareen kalkulua:

Argazkia (iker sarea kalkula argazkia)

Kalkulu horiek egin ondoren, sareak horrela banatuta eta antolatuta utzi behar izan ditugu gure proiektuan: lehen azpisarea (192.168.0.0/25, 192.168.0.127/25 broadcast-arekin) 10 ekipo / inprimagailuen ingururako; bigarrena (192.168.0.128/27, 192.168.0.159/27 broadcast-arekin) 20 ekipo / bezeroen sarearentzat; eta hirugarrena (192.168.0.160/28, 192.168.0.175/28 broadcast-arekin) 100 ekipo / IT sarearen eskemarako. 

Argazkia (sare eskema paperean)

## 3. Sarearen eskema eta ibilbideak
Sarea paperean diseinatu behar izan dugu, ondo ikusteko nola komunikatzen diren gailuak eta nongo paketeak nora bidali behar diren. Esku artean dugun eskeman ikusten da nola konektatzen den ISARD Server eta ISARD Server Segurtasun kopiak (192.168.70.x+50 eta , 192.168.70.x+75, gw 192.168.70.254) 192.168.70.0/24 sarearekin, eta hortik aurrera nola kateatu behar izan ditugun router-ak. R1 MIKROTIK (NAT), R2 LINKSYS (Ez NAT) eta R3 LINKSYS (Ez NAT) beren WAN eta LAN interfazeekin, baita gelako ekipo eta zerbitzariekin ere (Server: 192.168.0.3, Bezeroa1: 192.168.0.4, Bezeroa2: 192.168.0.5, Mysql: 192.168.0.6). 

*X = Zerrendako zenbakia = 1.*

*NAT (Network Address Translation) router-ak barneko sareko IP helbide pribatuak kanpoko IP publiko edo bakar baten atzean ezkutatzeko sistema da, kanpoko sarearekin konektatzeko baina barneko gailuak kanpotik zuzenean ikusi gabe. Aldiz, Ez-NAT moduan konfiguratzean (gure R2 eta R3 router-etan bezala), router-ak ez du IP helbidearik itzultzen edo ezkutatzen; barneko sareetako ekipoek beren benetako IP helbidearekin nabigatzen dute zuzenean sareen artean, eta horri esker sare guztiek elkar ikusi eta zuzenean komunikatu dezakete ruten bidez.*

Argazkia sare eskema

Sare-diagrama horrekin batera, rutak (ibilbide estatikoak) zehaztu behar izan ditugu router-ek jakin dezaten zein gateway-ra bidali urruneko sareetara doazen paketeak. Adibidez, R1 (Mikrotik) router-ean 192.168.0.128/27 sarerako ibilbidea 192.168.0.2 gateway-arekin eta 192.168.0.160/28 sarerakoa ere 192.168.0.2 gateway-arekin jarri behar izan ditugu; R2 (Linksys) router-ean, berriz, 192.168.0.160/28 sarerako ibilbidea 192.168.0.130 gateway-arekin zehaztu behar izan dugu. 

## 4. Sarea muntatu eta router-ak konfiguratu

### 4.1. Router-ak konfiguratzen
Lanari forma emateko, router-ak hasieratik prestatu behar izan ditugu. Lehenengo erreseteatu egin behar izan ditugu, aurreko konfigurazio arrastorik gabe garbi hasteko, eta ondoren router-era konektatu behar izan gara konfigurazioan sartzeko.

Router-era konexioa:

argazkia

Jarraian IP helbideak konfiguratu behar izan ditugu, bai LAN aldean bai WAN aldean, argi bereiziz zer den bakoitza eta zertarako erabiltzen den: WAN interfazeak kanpoko edo goiko sarearekin lotzeko balio du, eta LAN interfazeak router-ak kudeatzen duen barneko sarera bideratzeko. 

IP helbideen konfigurazioa (LAN eta WAN):

argazkia

Ondoren rutak konfiguratu behar izan ditugu, azalduz zer diren eta zertarako egiten diren (sare ezberdinetan dauden gailuek elkarrekin hitz egin ahal izateko, paketeak gateway egokira bideratuz) eta gure kasuan zein ruta zehatz jarri behar izan ditugun. 

Ruten konfigurazioa:

argazkia

### 4.2. Sarearen muntaketa fisikoa eta loturak
Router-ak konfiguratuta eta sarea muntatuta, gailu bakoitza zer zerekin lotu behar izan dugun zehaztu behar izan dugu —adibidez, 3. router-aren WAN interfazea 2. router-aren LAN interfazearekin konektatuz, eta horrela osotasuna osatuz—. Modu horretan, gure eskema logikoak bere isla fisikoa izan behar izan du sare osoan zehar. 

## 5. Probak
Azkenik, muntatutako eta konfiguratutako guztiak benetan funtzionatzen zuela egiaztatzeko, hainbat proba egin behar izan ditugu, eta kasu bakoitzean gailu bakoitza nora konektatu behar izan dugun azaldu behar izan dugu. Lehenik, R1-etik R2-ra ping proba egin behar izan dugu, eta baita alderantziz (R2-tik R1-era) ere. Ondoren, R1-etik R3-ra ping egin behar izan dugu, eta alderantziz (R3-tik R1-era) ere bai. Azkenik, gelako web serbitzaritik R1, R2 eta R3-ra probak egin behar izan ditugu, eta alderantzizko noranzkoan ere bai.

Ping probak (R1 - R2, R1 - R3 eta Web zerbitzaria):

argazkia
