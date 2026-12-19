# Saundimetsä – Yläviisto-3D & Suomisaundi-pikseligrafiikka (prototyyppi)

Kansiossa on viisi erää Saundimetsän yläviistosta kuvattua pikseligrafiikkaa (`01`–`55`). Kehityshaara `codex/ylaviisto-3d` käyttää kuvia pelissä. Tiedostojen numerointi vastaa `js/pixel.js`-luetteloa.

## Tyylireferenssi ja väripaletti

- **Suomisaundi-estetiikka (`suomisaundi.fi` & kotimainen skeneperinne):** Toisin kuin kliininen avaruus-/fraktaalipsytrance, kotimainen suomisaundi ammentaa boreaalisesta metsästä, kotikutoisesta huumorista, sarjakuvamaisesta surrealismista ja yöllisen metsäreivin UV-valoloistosta.
- **Paletti:** Syvä yöindigo (`#140d28`), havumetsän sammal ja punamulta sekä sähköiset UV-korostukset (happolime `#7dff6a`, UV-magenta `#ff5fa8`, sähkönsyaani `#4fc3ff`, lämmin meripihka `#ffd84a`). Kaikki elementit käyttävät yhtenäistä tummaa `#140d28`-ääriviivaa ja luoteesta (ylävasemmalta) tulevaa valoa.
- **Tarinan ja sääntöjen kunnioitus:** Kaikki logot ja kyltit ovat fiktiivisiä ja originaaleja – ei oikeiden artistien, bändien, festivaalien tai tuotemerkkien nimiä.

## Erä 1 (`01`–`10`) – rakennukset, luonto, pelaaja, käyttöliittymä ja logo

| Tiedosto | Koko (RGBA) | Rooli pelissä | Toteutustapa |
|---|---:|---|---|
| `01_koti_studio.png` | 248×245 | Koti & kotistudio kartalla | GPT · Punamultamökki, kattoantenni, valaistu studioikkuna ja halkokatos |
| `02_sauna.png` | 247×239 | Rantasauna kartalla | AG · Hirsisauna, savupiippu, kiulu ja halkopino |
| `03_bileaukio_lava.png` | 264×247 | Bileaukion metsälava | AG · Puulava, UV-kankaat, DJ-pöytä ja kaiutintornit |
| `04_siwa2000.png` | 264×174 | Kyläkauppa Siwa2000 | AG · Sinivalkoinen kauppa, kattokyltti, ostoskärryt ja polkupyörät |
| `05_kantabaari.png` | 262×227 | Kyläpubi Kantabaari | AG · Puinen kuisti, valokyltti ja tynnyri |
| `06_sienimetsa_puut.png` | 160×96 | Luonto- & sienitiilisetti | **Mukautettu CC0-assetista:** `assets/tiles/forest_tiles.png` (surt, OpenGameArt) sävytettynä pohjoiseen hämärään + käsin pikselöidyt hehkuvat sienirykelmät & sammaloituneet kivet |
| `07_pelaaja_hahmo.png` | 264×120 | Pelaajahahmo 4 suunnassa | Uusi 3/4-isometrinen hahmoarkki (1×4 rivi: etuvasen, etuoikea, takavasen, takaoikea; pipo, kuulokkeet, huppari) |
| `08_ui_paneeli_9slice.png` | 328×236 | Valikko- ja dialogipaneeli | Uusi 9-slice-kehys (`#140d28` sisusta, kaiverrettu puu/sammalreuna, UV-sisäviiva ja kulmasienet) |
| `09_ui_napit_ja_hud.png` | 392×186 | Painikkeet, mittarit & HUD | Uusi UI-arkki: 3 nappitilaa (normaali / UV-hover / painettu), 3 mittaria (energia, inspiraatio, hype), 6 HUD-ikonia |
| `10_logo_saundimetsa.gif` | 640×360 (30 ruutua) | Päävalikon animoitu otsikkobanneri (musta chromakey/`screen`-tausta) | Käyttäjän toimittama 30 ruudun animoitu GIF (`10 fps`, 3 s jatkuva silmukka, musta `#000000`-ulkotausta pelin `mix-blend-mode: screen` / chromakey -käyttöä varten) |
| `10_logo_saundimetsa.png` | 640×360 | Päävalikon staattinen varakuva (musta tausta) | Staattinen PNG-versio (`reduceFx` / varakuva; aiempi läpinäkyvä alfa-versio tallessa nimellä `10_logo_saundimetsa_alpha.png`) |
| `10c_banneri_graffiti_ref.png` | 640×360 | Pääbannerin aiempi luonnos (referenssi) | Ohjelmallinen graffitiversio `Saundimetsä`-tekstistä |
| `10a_banneri_kasinpiirretty.png` | 640×360 | Pääbannerin vaihtoehto A (käsin piirretty) | Elävä käsin tussattu & sivellinmaalattu "SAUNDIMETSÄ"-teksti viistoviivoitetulla varjolla saman yötaivaan, revontulien, PA-tornien ja laserien edessä |
| `10b_banneri_spraymaalaus.png` | 640×360 | Pääbannerin vaihtoehto B (spraymaalaus) | Metsäreivigraffiti-henkinen "SAUNDIMETSÄ"-teksti aerosolihunnulla, rakeisella sumuliulla, maalivalumilla ja fat-cap-kiilloilla |
| `10_banneri_vertailu.png` | 680×888 | Aiempien tekstityylien vertailulevy | Vaihtoehdot `10a` ja `10b` päällekkäin natiivikoossa vertailua varten |

*(Lisäksi `00_showcase.png` näyttää erän 1 assetit `01`–`10` ja `00_showcase_osa2.png` erän 2 assetit `11`–`22` tummalla metsätaustalla.)*

## Erä 2 (`11`–`22`): loput kartan maamerkit, erikoiskohteet ja 4 vuodenajan maastotiilet

| Tiedosto | Koko (RGBA) | Rooli pelissä | Toteutustapa |
|---|---:|---|---|
| `11_laitekauppa.png` | 264×244 | Laitekauppa (`BSPR.shop`) | AG · Violetti LAITEKAUPPA-kyltti, raidallinen markiisi ja syntikat näyteikkunassa |
| `12_levyyhtio.png` | 249×264 | Levy-yhtiö (`BSPR.label`) | Petroolinsinivihreä rakennus, katolla iso vinyylilevy kultakeskiöllä, pinkki `LEVYT`-kyltti, kultalevyt seinällä, punainen matto ja postilaatikko |
| `13_varasto.png` | 264×233 | Varasto / päivätyö (`BSPR.job`) | AG · Aaltopeltihalli, rullaovi, värivalot ja kaiuttimet |
| `14_matkat_pysakki.png` | 260×194 | Matkat & pysäkki (`BSPR.matka`) | Kermanvaalea matkatoimisto kultareunaisella `MATKAT`-kyltillä ja matkalaukulla + viereinen lasiseinäinen bussipysäkki aikataulutaululla ja pysäkkimerkillä |
| `15_mohikaanin_mokki.png` | 228×210 | Mohikaanin mökki (`BSPR.mohi`) | Tumma pyöröhirsimökki nurkkasalvoksilla, kivipiippu, päätykolmion kultainen unenpyydystin höyhenineen, pihasulat ja kanto |
| `16_joron_tila.png` | 284×236 | Jörön tila (`BSPR.joro`) | Viikinkihenkinen hirsipitkätalo kukkivalla turvekatolla, lohikäärmeenpäät harjalla, kivipiippu, punaiset luukut, tammitynnyrit + viereinen studioaitta sinisellä DAW-näyttöhehkulla |
| `17_kirkko.png` | 232×244 | Kirkko (`BSPR.kirkko`) | Vaalea rapattu kivikirkko, korkea kellotorni pronssikellolla ja kultaisella ristillä, kaari-ikkunat, pariovi kiviportaineen |
| `18_jooga_hengitystila.png` | 244×208 | Joogapaikka Hengitystila (`BSPR.jooga`) | Vaalea puutalo sammalkatolla, 7-värinen rukouslippuviiri räystäällä, vaaleanpunavalkoinen lootusmerkki ja valoisa ikkuna viherkasveineen |
| `19_metsalampi.png` | 234×148 | Metsälampi (`BSPR.lampi`) | Yläviisto-3D metsälampi sammalrannalla, lumpeet, kaislikko, puulaituri, onkivapa punavalkoisella koholla ja nuotiokehä |
| `20_sillanpaan_tori.png` | 224×150 | Sillanpään Tori (`BSPR.spuge`) | Sorainen/kivetty lähiöaukio sammalreunuksella, puu kivialustalla, puistonpenkki tölkkeineen, valkoinen terassipöytä tuoleineen ja ilmoitustaulu |
| `21_metsan_erikoiskohteet.png` | 444×176 | Metsän erikoiskohteet | Neljän kohteen arkki: kivikehä (`kivikeha`), laulava kanto nuotteineen (`woPStump`), metsäpolun laavu + viitta (`woPLaavu`) ja lintutorni (`woPTower`) |
| `22_maastotiilet_4_vuodenaikaa.png` | 360×144 | 4 vuodenajan maastolaatat | Kahdeksan 2:1 isometristä laattaa (`72×48` reunoineen): kevät, kesä, syksy, talvi, hiekkapolku, pitkospuut, järvivesi ja avanto |

## Erä 3 (`23`–`34`) – hahmot ja dialogimuotokuvat

Kuvakulman ja mittakaavan mallina on `07_pelaaja_hahmo.png`. Hahmot renderöidään suoraan lopulliseen pikselikokoon (1×). Kamera katsoo 34° alaviistoon, suunnat ovat ±36° ja ±144°. Etukuvissa hahmot nostavat katsettaan, jotta ilmeet ja silmälasit erottuvat.

- Arkeissa `23`–`33` on neljä 66 × 120 px:n ruutua vierekkäin. Ruutujen vasemmat reunat ovat x = 0, 66, 132 ja 198. Tavallisen aikuisen hahmo on noin 44 × 110 px. Vaatteet, päähineet ja esineet vaikuttavat mittoihin.
- Arkkien `23`–`28` järjestys on etuvasen, etuoikea, takavasen ja takaoikea. Arkilla `29` ovat Pena edestä ja takaa, sitten Tomi Maybach edestä ja takaa. Arkkien `30`–`33` hahmot ovat taulukon mukaisessa järjestyksessä vasemmalta oikealle. Eemeli ja Mirri jakavat yhden ruudun.
- Arkilla `34` on neljä saraketta ja kolme riviä. Kehystetyn muotokuvan koko on 64 × 64 px. Ensimmäisen vasen yläkulma on (20, 22), sarakeväli 78 px ja riviväli 74 px vasemmasta yläkulmasta mitattuna.
- [Koontikuva](00_showcase_osa3_hahmot.png) näyttää hahmot kaksinkertaisina ja muotokuvat alkuperäiskoossa. Renderöijä `build_pixel_batch3_chars.py` tuottaa lisäksi vertailukuvan `scratch/compare_07_vs_batch3.png` pelaajasta, Liekki Latesta, Jöröstä ja Mullet Mohikaanista.

| Tiedosto | Koko (RGBA) | Hahmo(t) | Keskeiset tunnusmerkit |
|---|---:|---|---|
| `23_liekki_late.png` | 264×120 | Liekki Late (4 suuntaa) | Nainen: tulenpunainen-oranssi irokeesi, punaiset huulet, korvarenkaat, käsivarsitatuointi, oranssinkeltainen takki |
| `24_joro.png` | 264×120 | Jörö (4 suuntaa) | Roteva suomiviikinki: punottu parta soljilla, vihreä kuvioitu villapipo, pohjoismaisneule ja punakat posket |
| `25_mullet_mohikaani.png` | 264×120 | Mullet Mohikaani (4 suuntaa) | Ruskea mullet-harja ja niskatukka, pystyssä kulta-punainen sulka, kasvomaali, puuhelmet ja savenpunainen paita |
| `26_riekko.png` | 264×120 | Riekko (4 suuntaa) | Pitkä tukka ja parta, punakeltainen otsapanta, oranssit pyöreät lasit, oliivinvihreä anarkisti-`A`-takki |
| `27_pahlav_fart.png` | 264×120 | Pahlav Fart (4 suuntaa) | Roteva: musta huppu ja lippis, aurinkolasit, kultaketju ja kamera kädessä |
| `28_dimmu_porokiri.png` | 264×120 | Dimmu Porokiri (4 suuntaa) | Tuuhea harmaa parta, ruskea karvalakki korvaläpillä ja turkiskauluksinen takki |
| `29_california_homosapiens.png` | 264×120 | Pena & Tomi Maybach (etu/taka) | Pena (irokeesi, aurinkolasit, poskiarpi) + Tomi Maybach (kultaiset pyöreät lasit, kultakuulokkeet & ketju) |
| `30_skenen_legendat.png` | 264×120 | O.L.I.O., Faija, Suorat Budit, Rämeen Ritu | Velhonhattu & valkoparta; harmaat viikset; pyöreät lasit & C-kasetti; vihreätukkainen haltijapantainen Ritu |
| `31_kylan_vakivaki_1.png` | 264×120 | Tuija, Jörön vaimo, Linnea, Löyly-Jussi | Rastat & baaripyyhe; vaalea nuttura & punainen neule; papin liperi; saunahattu & valkoinen pyyhe |
| `32_kylan_vakivaki_2.png` | 264×120 | Marjatta, Kasimir, Zine-Sanna, Eemeli + Mirri | Matkat-virkailija; musta puku & punainen kravatti; pinkki polkkatukka; poika ja Mirri-kissa |
| `33_ulkomaiden_hahmot.png` | 264×120 | Nimrod, Klubin omistaja, Dolma, Mahesh | Aavikkobilejärjestäjä telttamatolla; kultaketju & taskulaskin; turkoosi huivi; valkoinen topi-lakki & chai-lasi |
| `34_dialogimuotokuvat_pixel.png` | 340×260 | 12 kehystettyä 64×64 pikselimuotokuvaa | Pelaaja, Liekki Late, Jörö, Mullet Mohikaani, Riekko, Pahlav Fart, Dimmu Porokiri, Pena, Tomi Maybach, O.L.I.O., Tuija, Mirri |

## Erä 4 (`35`–`43`) – Intia, Israel ja Turkki

[Matkakohteiden koontikuva](00_showcase_osa4_matkat.png) näyttää kunkin maan omalla rivillään. Jokainen kohde on oma läpinäkyvä 320 × 256 px:n PNG-kuvansa. Ne on suunniteltu kartan kohdekuviksi ja matkavalikon kuvitukseksi. Pelin 800 × 520 px:n matkakohtauksia ei ole vaihdettu.

| Tiedosto | Aihe | Yksityiskohdat |
|---|---|---|
| [`35_intia_goa_chai.png`](35_intia_goa_chai.png) | Goan chai-koju | Palmut, raidallinen katos, teepannu ja rantavesi |
| [`36_intia_rauniolava.png`](36_intia_rauniolava.png) | Salaisen rannan rauniolava | Potku-, virveli- ja bassopylväs sekä köynnösten peittämä kivilava |
| [`37_intia_himalaja.png`](37_intia_himalaja.png) | Mohikaanin vuorimökki | Lumihuiput, rukousliput, mäntyjä ja nuotio |
| [`38_israel_kattoterassi.png`](38_israel_kattoterassi.png) | Tel Avivin kattoklubi | Klubiterassi, äänentoisto ja neonvalot |
| [`39_israel_negev.png`](39_israel_negev.png) | Negevin aavikkobileet | Kuutamo, kangaskatos, matot ja soittopöytä |
| [`40_israel_kangastus.png`](40_israel_kangastus.png) | Kangastus dyyneillä | Vesipullo, kesken loppuvat jäljet ja kuumana väreilevä ilma |
| [`41_turkki_kaiku.png`](41_turkki_kaiku.png) | Kaiku vuoristotiellä | Kermanvärinen matkailuauto ja tienvarren männyt |
| [`42_turkki_vuohipolku.png`](42_turkki_vuohipolku.png) | Vuohipolku | Kukkaketo, kallionkieleke ja vuohet |
| [`43_turkki_kolmiolava.png`](43_turkki_kolmiolava.png) | Kolmio-kollektiivin lava | UV-kolmiot ja tähtitaivas vuorten yllä |

## Erä 5 (`44`–`55`) – studiolaitteet ja matkalöydöt

[Studion koontikuvassa](00_showcase_osa5_studio.png) on 12 läpinäkyvää 320 × 208 px:n PNG-kuvaa. Kuvat esittävät laitteita ja matkoilta saatuja esineitä. Säätimet ja näyttöjen arvot ovat kuvitusta. Rikkinäisen laitteen (`52`) ja Jörön mallintaman efektin (`53`) kuvat on erotettu toisistaan, jotta ne voi näyttää tarinan eri vaiheissa.

| Tiedosto | Aihe | Yksityiskohdat |
|---|---|---|
| [`44_studio_syntikka.png`](44_studio_syntikka.png) | Syntikka | Puupäädyt, koskettimisto ja oskillaattorit |
| [`45_studio_muuk_313.png`](45_studio_muuk_313.png) | Muuk 313 | Musta syntikkamoduuli ja suodinkäyrä |
| [`46_studio_rumpukone.png`](46_studio_rumpukone.png) | Vanha rumpukone | Goan löytö, 16 askelta ja haalistunut California Homosapienss -tarra |
| [`47_studio_sampler.png`](47_studio_sampler.png) | Sampleri | 16 värillistä soittotyynyä ja aaltomuotonäyttö |
| [`48_studio_mikseri.png`](48_studio_mikseri.png) | Studiomikseri | Kahdeksan kanavaa, liu’ut ja tasomittarit |
| [`49_studio_dekit.png`](49_studio_dekit.png) | Levysoittimet ja mikseri | Kaksi vinyylisoitinta ja ristiliuku |
| [`50_studio_monitorit.png`](50_studio_monitorit.png) | Studiomonitorit | Kaiutinpari yhteisessä kuvassa |
| [`51_studio_efektilaatikko.png`](51_studio_efektilaatikko.png) | Efektilaatikko | Kolme efektiosiota, kytkimet ja välijohdot |
| [`52_studio_akasha_ae7.png`](52_studio_akasha_ae7.png) | AKASHA AE-7 | Rikkinäinen kaikulaite, näyttö ja merkkivalot pimeinä |
| [`53_studio_emas_akasha.png`](53_studio_emas_akasha.png) | Emäs Akasha | Jörön mallintaman efektin käyttöliittymä |
| [`54_studio_ehon.png`](54_studio_ehon.png) | EHON | Liinaan kääritty, kaiverrettu bassokaikupaketti |
| [`55_studio_kangastus.png`](55_studio_kangastus.png) | Kangastus | Lasiputki, jonka sisällä väreilee kuumuus |

### Erien 4 ja 5 käyttö

Molemmat erät on piirretty ohjelmallisesti. Matkakohteiden pikseliruudukko on 160 × 128 ja studiolaitteiden 160 × 104. Kuvat on suurennettu kaksinkertaisiksi lähimmän naapurin menetelmällä. Näytä ne kokonaisina tai puolikoossa ilman pehmennystä. Koontikuvat on tarkoitettu esikatseluun.

Generaattori on artifaktikansion tiedostossa `scratch/build_pixel_batch45.py`. Se tarvitsee Pythonin, Pillow-kirjaston ja koontikuviin Windowsin Segoe UI -fontit. Komento `python scratch/build_pixel_batch45.py pixel-proto` tuottaa kuvat ja koonnit artifaktikansiossa. Generaattori ei muuta pelin koodia tai README:tä. Erien avaamisehdot säilyvät pelin omassa logiikassa.

## Tutkitut ilmaiset (CC0) nettiassetit ja niiden soveltuvuus

1. **surt – Forest Tiles (OpenGameArt, CC0):** Jo pelin `assets/tiles/forest_tiles.png`-tiedostossa oleva erinomainen kuusi-, lehtipuu-, kanto- ja kivisetti. Hämäräsävytettynä ja bioluminoivilla sienillä jatkettuna toimii suoraan (`06_sienimetsa_puut.png`).
2. **Kenney – Isometric Blocks / RPG / UI Pack / Fantasy UI Borders (kenney.nl, CC0):** Puhdas ja modulaarinen geometria (erityisesti isometriset perusmuodot ja UI-rakenteet), mutta tyyliltään hyvin pelkistettyä — vaatii uudelleenvärityksen ja sammal-/UV-yksityiskohtien lisäämisen istuakseen Suomisaundi-tunnelmaan.
3. **Kipperfalcon – 2D Isometric Forest Pixel Art (itch.io, CC0 1.0):** 32×32 isometriset maalaatat, puut ja kivet; hyvä pohjalaatoitus (ruoho, suo, polku) mahdolliselle varsinaiselle isometriselle tiilikartalle.
4. **PtDesigns – Seasonal Nature & Town Packs (itch.io, CC0):** Modulaarisia mökkejä, puita ja kausielementtejä (kevät/kesä/syksy/talvi), mikä sopisi hyvin Saundimetsän neljään vuodenaikaan.
5. **Pocket Panels (Oak & Cream) / Classic Dark Fantasy RPG UI Kit (itch.io, CC0):** Hyviä teknisiä 9-slice-malleja valikoihin ja inventaarioihin.

*Huomio lisensseistä:* Muita suoraan suomalaisiin lähikauppoihin (Siwa2000), DJ-metsälavoihin tai suomisaundi-kulttuuriin osuvia valmiita CC0-rakennuksia ei ole valmiina olemassa, joten keskeiset maamerkit ja käyttöliittymän ydin on kustannustehokkainta ja tyylillisesti yhtenäisintä tuottaa mittatilaustyönä ja yhdistää CC0-luontolaatoitukseen.
