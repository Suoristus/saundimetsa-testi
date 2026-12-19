# Saundimetsä 3D – Visio, promptikooste ja assettikartta (siirtodokumentti)

Tämä dokumentti kokoaa yhteen kaiken käyttäjän antaman vision, tyyliohjeet, tarinalliset yksityiskohdat, pelimekaniikat ja muutospalautteet Saundimetsän 3D-pikseligrafiikkauudistuksesta ja uusista lokaatioista, jotta työ voidaan siirtää saumattomasti seuraavalle tekoälylle, pelimoottorille tai kehitysvaiheelle.

---

## 1. Ydinväite & visuaalinen visio

- **Pelin muodonmuutos:** Saundimetsän pelimaailma muutetaan tyylikkääksi **yläviistosta kuvatuksi 3D-pikseligrafiikaksi** (kiinteä 3/4-yläviisto, 2:1-isometria: pohjan linjat 2 px sivulle ja 1 px ylös/alas, pystyt suoraan).
- **Tyylireferenssit & tunnelma:**
  - Inspiraatio: `suomisaundi.fi`-sivuston artistilistausten estetiikka ja suomisaundi-artistilogot.
  - Sävy: lämmin, vinksahtanut, yhteisöllinen ja sarjakuvamainen; tiiltä, rappausta, lämmintä ikkunavaloa ja pieniä UV-värisiä psykedeelisiä yksityiskohtia.
  - Valo ylävasemmalta, tumma `#140d28` pikselin levyinen ulkoääriviiva.
  - **Kovat kiellot:** Ei oikeiden artistien, oikeiden festivaalien tai oikeiden kaupallisten brändien nimiä. (Pelin omat fiktiiviset/parodisoidut nimet kuten `SIWA 2000`, `Iltakoulu`, `Batman`, `Astrafestivaali`, `Piristä ja Korista` ovat sallittuja.)
- **Tekniset speksit (GPT:n piirto-ohje):**
  - `PNG RGBA`, läpinäkyvä tausta, **1× natiivikoko**, ei silotusta, ei ruudukkoa, ei laajaa heittovarjoa, 1 kohde per tiedosto.
  - Pienet kirjaimet ja alaviivat (`stadi/`-kansiossa ei numerointia).
  - Ovien kynnysten keskipisteet `(x, y)` kirjattu tiedostoon `kynnykset.txt`.
  - **Hahmoarkit:** aina yläviistosta kuvattuja, täsmälleen `264 × 120` px (`4 × 66×120` ruutua yhdellä rivillä: etuvasen, etuoikea, takavasen, takaoikea; jalat ruudun kohdassa `(33, 110)`).
- **Pääbanneri & Siwa 2000:**
  - Pääbanneri: käsin piirretty / spraymaalattu suomisaundi-logo, yläosassa yötaivas, kuunsirppi ja revontulet, alaosassa isot kaiuttimet ja yläviistoon kameraa kohti ampuvat laserit. Käyttäjä toimitti oman animoidun GIF-/mustataustaisen chromakey-version, jotta pelin koodi voi piirtää mustan taustan paikalle taivaan/efektejä.
  - Kauppa: edelleen **SIWA 2000**, vanhan suomalaisen Siwan sinivalkoisissa väreissä, selkeällä valkoisella tekstillä.

---

## 2. Kaikki lokaatiot, sisätilat & ympäristöt (käyttäjän prompteista koottu)

### A. Alkuperäinen kylä & matkakohteet (`assets/pixel-proto/`)
- **Kylän rakennukset:** Kotistudio, sauna, bileaukion lava, Siwa 2000, Kantabaari, Laitekauppa, Levy-yhtiö, Varasto, Matkat-pysäkki, Mullet Mohikaanin mökki, Jörön tila, kirkko, jooga-/hengitystila, metsälampi, Sillanpään Tori, sienimetsän puut.
- **Ulkomaat:** Intia (Goa chai, rauniolava, Himalaja), Israel (kattoterassi, Negev, Kangastus), Turkki (Kaiku, vuohipolku, Kolmiolava).
- **Studiolaitteet:** Syntikka, Muuk 313, rumpukone, sampler, mikseri, dekit, monitorit, efektilaatikko, Akasha AE-7, Emäs Akasha, EHON, Kangastus.
- **Käyttäjän toive:** Myös näistä alkuperäisistä jo käytössä olevista asseteista tehdään Nano Bananalla parannetut versiot (UI:hin, showcase-kuviin ja käyttäjän valitsemiin bannereihin ei kosketa).

### B. Stadi – Kommuuni, Kallio, Kurvi & Karitori (`assets/pixel-proto/stadi/`)
- **Kommuuni:** Vanha kivitalo, kellaristudion ikkuna, sisäpihan portti, pyöriä, omin käsin maalattu sienimosaiikki, selkeä sisäänkäynti. Lisäksi levykauppa, ratikkapysäkki ja sisäpihan kalusteet (penkki, pöytä, pyöräteline, roskakatos).
- **Kallio:** Vanhempaa tyyliä olevat kerrostalot, Kallion metroasema, **Kallion kirkko**, **Kallion kirkolle johtavat graniittiportaat**, välitasanteet, tukimuuri, puistolyhty ja penkki-istutus.
- **Kurvi & Karitori (Vaasanpuistikko):**
  - Kaareva kalliotyylinen kivitalo Kurvin kaarteeseen.
  - **Iltakoulu-pubi**, **Batman-pubi** ja **Karitorin Siwa 2000** — **kaikki kolme sijaitsevat monikerroksisten (5-kerroksisten) kalliotyylisten kerrostalojen alaosassa!**
  - Karitorin patsas (Vaasanpuistikon värikäs pylväsveistos).
  - **Nakkikoju:** pieni peräkärrykoju (renkaat, V-vetoaisa, avattu luukku, `GRILLI`-kyltti).
  - Katu-, jalkakäytävä- ja raitiolinja-assetit **sekä suorina että kaarevina** (Kurvin ja Karitorin kaarteisiin), suojatie, katulamput, liikennevalot, Kallion puistopuut, raitiovaunu, bussi, metrojuna, lippakioski, katuroskis/julistepylväs, pubiterassi.
- **Alppipuisto:** Laakson pohja, jonka ympärillä kumpuja (maastopalat, lampi, kesälava).
- **Helsingin keskusta:** Presidentinlinna, Havis Amanda -patsas, Esplanadin puistopala, Kauppatorin koju, keskustan empire-arvorakennus.

### C. Pasila & vallatun toimistorakennuksen sisätila (`assets/pixel-proto/stadi/`)
- Korkeita Pasilan kerrostaloja, iso moderni kauppakeskus, Pasilan metroasema, vanha hippien/skenetyyppien valtaama toimistorakennus.
- **Vallatun toimiston kuljettavat sisätilat** (`toimisto_pohja.png`, kalusteet erillään lattiasta):
  - Yksi suuri skenetyyppien hallussa oleva toimisto, jossa pelaaja voi liikkua.
  - Huoneet: **keittiö**, **olohuone (yhdistetty kahdesta huoneesta murtamalla niiden väliseinään iso reikä!)**, **tupakointi- ja pihkahuone**, **studiohuone**, **pari makuuhuonetta jossa patjat lattialla**, sekä **vessa**.

### D. Lähialueet & muut Suomen kaupungit (`assets/pixel-proto/stadi/`)
- **Itäkeskus:** Kauppakeskus, metroasema, 80-luvun maamerkkitorni.
- **Kontula:** 70-luvun betoninen 2-tasoinen ostari.
- **Porvoo:** Vanhan Porvoon punamultaiset rantamakasiinit, puutalo, mukulakivikatu.
- **Masala (Espoo–Kirkkonummi):** Selvitetty oikea liikenneyhteys — **ei metroa**, vaan **lähijuna-asema** (Rantarata), liityntäbussipysäkki ja uudempi liikekeskus.
- **Tampere & Pispala:** Tammerkosken punatiilitehdas, Tampereen keskustan liiketalo, Tammerkosken kivisilta, Pispalan rinnepuutalot (korkea kivijalka) ja jyrkät puuportaat.
- **Oulu:** Toripolliisi-patsas, kaupunginkirjasto, kaupunginteatteri, Torinrannan punamultamakasiinit, iso SAS-hotellin kaltainen rantahotelli, Torinrannan laituri, vedenpinta-assetit, jokisuiston erisuuntaiset sillat (U & V), Ainolanpuisto & kasvihuone, Oulun tuomiokirkko, Rotuaari & Rotuaarin pallo, torikoju, Oulun pyörätie.

### E. Viro & Japani (`assets/pixel-proto/stadi/`)
- **Viro:** Archien pieni pubi/ravintola **"Otakko toisen"** + matkustajalautan laituri/terminaali.
- **Japani:** Yhden assetin cinemaattinen diorama **Japanin lentokentän ulko-ovien ympäristöstä** (`japani_lentokentta_ovet.png`). Sisältää vain ympäristön; käyttäjä kirjoittaa varsinaisen kohtauksen tarinasisällön myöhemmin.

### F. Piristä ja Korista -festarikoju & Telttasauna (`assets/pixel-proto/stadi/`)
- **Piristä ja Korista:** Perus nakkikojua isompi festarikoju täynnä vaatehengareita ja psykedeelisiä kankaita. Logossa **kori ja yksisarvinen**.
  - **Pelimekaniikka:** Kojua pitävä ryhmä saapuu parhaisiin bileisiin. Pelaaja voi hakea kojusta tyylikästä vaatetusta **lainaksi bileiden ajaksi** tai **ostaa vaatteita halvalla itselleen**.
  - **Erikoisvaatteet (5 kpl):** UV-sieniviitta, psyke-kimono, festariturkistakki, retro-avaruushaalarit, sienihattu.
- **Suuri vihreä telttasauna:** Armeijanvihreä telttasauna savupiipulla, halkopinolla ja kiululla (liittyy Tino Hartikaiseen).

### G. Astrafestivaali – Suomen suurimmat metsäpsykefestarit (`assets/pixel-proto/stadi/`)
- Valtava metsässä sijaitseva monen lavan festivaali (referenssikuvana käyttäjän lähettämä suomalaisen metsäfestarin valokuva: venytetyt UV-lycra-kattodekot mäntyjen välissä, keskipylväs, jättimäiset mandalat ja liekkidekot).
- **Massiiviset lavat** (jokaisessa molemmin puolin **lavan katon korkeudelle yltävät kaiutinstackit** + **lavan alaosissa jäätävät rivit subbareita**):
  1. **Pyörre-lava** (päälava — todella iso!)
  2. **Suomisaundilava** (dedikoitu suomisaundilava, jonka edessä on **vanha savuava puukiuas**)
  3. **Sirkuslava** (avoin raidallinen psykedeelinen sirkuslava)
  4. **Chillilava** (iso rento paviljonki lyhtyineen, mattoineen ja tyynyineen)
- **Kattodeko:** Keskipylväs mustavalkokuvioinnilla + säteittäin levittäytyvät venytetyt UV-lycra-purjeet ja riippuvat timanttilyhdyt.
- **Alue, tekniikka, basaari & aktiviteetit:**
  - Isot **heavy duty -aggregaatit** voimavirtakaapelein, **festaribaari**, **hengailupaikat** (riippumatot, matot, tyynyt), **basaarialue** (chai/ruoka-, koru- ja UV-taidekojut), **graffitiseinä**, **skeittiparkki** (puinen halfpipe/miniramppi), **kauniit dekoraatiokäytävät**, **korkeat peitetyt aitaukset** (suora & kulma), **lipunmyyntikoju**, metsäportti, bajamajat, vesipiste, ensiapu/EA, opasteviitta, infotaulu.
- **Maasto & metsä:** Festarimaasto, polut, hiekkatiet, **puiset käytävät (pitkospuut)**, **puusilta**, korkeat suomalaiset **männyt**, **koivut**, kannot/sienet, kaatunut puu.
- **Leirintä, artistileirintä & järvenranta:**
  - Yleinen leirintä: teltat (kupoliteltta, telttaryhmä), autot, asuntoautot.
  - **Artistileirintä:** **nuotiot ovat sallittuja artistileirinnässä**, **kiinteä vanha hirsisauna artistileirinnässä**, **artistileirinnän toimistorakennus**, **artistien ruokateltta**.
  - **Alueen ulkopuolinen järven ranta:** hiekkaranta, laituri, kaislikko + **kärrysauna** järvenrannalla.

---

## 3. Hahmovisio (käyttäjän tarkat kuvaukset ja korjaukset)

1. **Simeoni** (`simeoni.png`): Pasilan skenemestan haltija. Korjattu käyttäjän palautteella: **klassiset Nigel Mansell / Valtteri Bottas -tyyppiset vaaleammat viikset** (ei liian valtavat) ja **pitkät saman sävyiset hiukset**.
2. **Marjaana** (`marjaana.png`): Simeonin tyttöystävä.
3. **Archie Jacobson / "a-datsun"** (`archie_jacobson.png`): Amerikkalainen yyberhakkeri, joka asuu nykyään Virossa, pitää siellä "Otakko toisen" -pubia ja tekee suomisaundia nimellä `a-datsun`. Asunut suurimman osan elämästään Japanissa ja puhuu erittäin hyvin japania. Korjattu käyttäjän palautteella: **värikäs baseball-lippis**, **mustasankaiset silmälasit (ei aurinkolasit)**, **erittäin ohuet mustat viikset**, mustat vaatteet, pyöreä maha jonka alaosa paljaana kun paita ei yllä pidemmälle, tiukat pillifarkut.
4. **Sirke** (`sirke.png`): Archien pitkä, kaunis virolainen tyttöystävä.
5. **Piristä ja Korista -kojun pitäjä** (`pirista_pitaja.png`): Pitkä, hoikka punatukkainen nainen, pitkät hiukset, silmälasit, pisamia, hienot erikoiset psykedeeliset vaatteet.
6. **Tino Hartikainen** (`tino_hartikainen.png`): Vanha lasipiipuntekijä ja telttasaunamestari. Vanha mies, pitkä vaaleanharmaa tukka, pitkät vaaleanharmaat Väinämöis-tyyliset viikset ja parta, päällään oldschool happopaita.
7. **Retu-Pekko "Selvä-R" Touhula** (`retu_pekko_touhula.png`): Pitkähiuksinen spugedeelinen legendahahmo (pitkät ruskeat hiukset, rento parta, oranssit pyöreät psykelasit, spugedeelinen paita/takki).
8. **Karitorin juopot** (`karitori_juoppo_1.png`, `karitori_juoppo_2.png`): Karitorin katuympäristön hahmoja.

---

## 4. Tehdyt assetit, sijainnit & tilanne

### Kansiopolut
1. **Uudet Stadi-, kaupunki-, hahmo- & Astrafestivaali-assetit:**
   `C:\Users\ville\Documents\ChatGPT\Saundimetsä\Saundimetsa-3D\assets\pixel-proto\stadi\`
   - **156 PNG-assettia** + `kynnykset.txt` + `README.md` + `STADI_GPT_TIETOPAKETTI.txt` + `SAUNDIMETSA_3D_VISIO_JA_PROMPTIT.md`.
   - **Nano Bananalla jo valmiit (18 kpl):**
     - Alkuperäinen 12 kpl erä: `kommuuni`, `levykauppa`, `ratikkapysakki`, `sisapiha_penkki`, `sisapiha_poyta`, `sisapiha_pyorateline`, `sisapiha_roskakatos`, `pasila_kerrostalo_1`, `pasila_kerrostalo_2`, `pasila_kauppakeskus`, `pasila_metroasema`, `pasila_vallattu_toimisto`.
     - Uusin 6 kpl Tier 1 -erä: `astra_pyorre_lava`, `astra_suomisaundi_lava`, `astra_kattodeko`, `astra_sirkuslava`, `astra_chillilava`, `presidentinlinna`.
   - **2:1-isometrisellä pikseligeneraattorilla / Char3D:llä valmiit & Nano Banana -jonossa (138 kpl):**
     - Kaikki Kallion, Kurvin, Karitorin, Alppipuiston, Keskustan, Itäkeskuksen, Kontulan, Porvoon, Masalan, Tampereen, Pispalan, Oulun, Viron, Japanin, Piristä ja Koristan, telttasaunan ja Astrafestivaalin loput assetit + 9 hahmoarkkia (`264×120` px).
2. **Alkuperäiset jo käytössä olevat pelin assetit:**
   `C:\Users\ville\Documents\ChatGPT\Saundimetsä\Saundimetsa-3D\assets\pixel-proto\`
   - **65 PNG-tiedostoa** (kylän rakennukset `01`–`20`, hahmoarkit `07` & `23`–`33`, ulkomaat `35`–`43`, studiolaitteet `44`–`55`, UI & showcase-kuvat).
   - Kaikki 65 varmuuskopioitu kansioon `scratch\orig_pixel_proto_backup\`, ja 36 tärkeintä (rakennukset, matkakohteet, studiolaitteet) lisätty Nano Banana -parannusjonoon (`TIER 1B`, `TIER 2B`, `TIER 3B`).
3. **Työskriptit, jonot & jälkikäsittely:**
   `C:\Users\ville\.gemini\antigravity\brain\6fb2aef4-75af-4d9e-8711-9d93c48b97c7\scratch\`
   - `nanobanana_upgrade_queue.md` — priorisoitu päivitysjono, referenssit ja valmiit promptit.
   - `process_nb_upgrade.py` — automaattinen chromakey-poisto (sisäreiät + reunavuodon poisto), 1× skaalaus ja `#140d28`-ääriviiva.
   - `stadi_iso.py` ja kaikki `build_*.py` -generaattorit.
   - **Pelikoodiin** (`c:\Users\ville\Claude stuff\Saundimetsa\js\`) ei ole koskettu näissä grafiikkavaiheissa.
