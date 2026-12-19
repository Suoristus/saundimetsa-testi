# Stadi – piirto-ohje Geminille

Tee Saundimetsään alkuperäistä suomalaista kaupunkipikseligrafiikkaa. Tallenna vain tähän kansioon. Älä muuta aiempia kuvia tai pelikoodia.

- Katso ensin viereisen kansion kuvat [05](../05_kantabaari.png), [11](../11_laitekauppa.png), [07](../07_pelaaja_hahmo.png) ja [23](../23_liekki_late.png).
- Kiinteä 3/4-yläviisto, pohjan linjat 2 pikseliä sivulle ja 1 alas tai ylös, pystyt suoraan. Valo ylävasemmalta, tumma #140d28 ääriviiva. Tiiltä, rappausta, lämmintä ikkunavaloa ja pieniä UV-värisiä yksityiskohtia. Ei oikeita brändejä tai artisteja.
- PNG RGBA, läpinäkyvä tausta, natiivikoko 1×. Ei silotusta, kuvan sisään piirrettyä ruudukkoa, maalaattaa tai laajaa heittovarjoa. Yksi kohde per tiedosto. Pienet kirjaimet ja alaviivat, ei numerointia vielä.
- Ehdotetut koot: tavallinen rakennus noin 264 × 240 px, kerrostalo noin 320 × 360 px, katukaluste 32–96 px leveä. Säilytä oven ja ikkunoiden mittakaava. Merkitse oven kynnyksen keskipiste (x,y) erilliseen tekstitiedostoon. Sisätilan kalusteet erilleen lattiasta.
- Hahmot täsmälleen 264 × 120 px. Neljä 66 × 120 px ruutua yhdellä rivillä järjestyksessä etuvasen, etuoikea, takavasen, takaoikea. Hahmo noin 42 × 110 px, jalat kohdassa (33,110) ruudun sisällä. Käytä 07:n kameraa ja 23:n keskitystä.

Aloita yhdestä talosta `kommuuni.png`. Vanha kivitalo, kellaristudion ikkuna, sisäpihan portti, pari pyörää ja omin käsin maalattu sienimosaiikki. Jätä sisäänkäynti selvästi näkyviin. Tee seuraavaksi erillisinä kohteina levykauppa, ratikkapysäkki ja sisäpihan kalusteet.

## K63 – käveltävät sisätilat

Antigravityn 1× RGBA -taustat kansiosta `laajennus_v2/sisatilat`. Kuvat luetellaan `PX_STADI`-taulukossa. Lattia, kohteet, valot ja kylttien peitteet ovat tiedostossa `js/sisatila.js`. Käytä pelissä aina peitteiden kanssa.

- `sisa_siwa2000`, `sisa_kantabaari`, `sisa_kirkko`, `sisa_jooga` – vanhat toiminnot ja varanäkymä tiedostoissa `sisa.js` ja `henki.js`.
- `sisa_mohikaani`, `sisa_joro_labra`, `sisa_otakko_toisen`, `sisa_matkatoimisto` – paluu Käkiahoon tai Tallinnaan. Ilman kuvaa käytetään suoraa paikkavalikkoa.

## K64 – DJ, kommuuni, kasvot ja matkat

Näkyviin teksteihin ei löytynyt luettavia nimiä. Lista koskee pelin piirtoa. Alkuperäisten PNG-tiedostojen pikseleitä ei muutettu.

### DJ-taustat

`dj_bg_beach.png`, `dj_bg_club.png`, `dj_bg_desert.png`, `dj_bg_jforest.png`, `dj_bg_livingroom.png`, `dj_bg_mountain.png`. Ei luettavaa tekstiä. Kuvioita, soitinten näyttöjä, lippuja ja metsälavan om-symboli.

### Kommuunin huoneet

`kommuuni_olohuone_levyhylly.png`, `kommuuni_keittio.png`, `kommuuni_kellaristudio.png`, `kommuuni_pelaajan_huone.png`, `kommuuni_parveke.png`, `kommuuni_kattoterassi.png`. Ei luettavaa tekstiä. Parvekkeen kyltti ja kellaristudion seinätaulu peitetään piirrossa. Muissa huoneissa kuvia, lippuja, kirjan- ja levynselkiä sekä magneetteja.

### Muotokuvat

`por_simeoni.png`, `por_marjaana.png`, `por_archie_jacobson.png`, `por_sirke.png`, `por_tino_hartikainen.png`, `por_retu_pekko.png`, `por_pirista_pitaja.png`, `por_fani_fiia.png`, `por_toimittaja_kaisu.png`, `por_kerjalainen.png`, `por_klubin_omistaja.png`. Ei luettavaa tekstiä.

### Matkakohteet

`ulk_goa_rantalava.png`, `ulk_goa_basaari.png`, `ulk_himalaja_lippupolku.png`, `ulk_israel_aavikkoteltta.png`, `ulk_israel_rantakahvila.png`, `ulk_japani_onsen.png`, `ulk_tallinna_terminaali.png`, `ulk_tallinna_vanhakaupunki.png`, `ulk_turkki_rauniolava.png`, `ulk_turkki_kivitalo.png`. Ei luettavaa tekstiä. Japanin kylpylän kangasmerkki ja pikkudetaljit käsiteltiin symboleina.

### Matkakuvat

`kiertue_tallinnan_lautta.png`, `kiertue_yojuna.png`. Ei luettavaa tekstiä. Laivan ja junan väriraidat ja pienet merkinnät jäävät kuvioiksi.

Kommuunin yleispohja ja erillinen koristearkki jäivät prototyypin aineistoksi. Huonevalikko käyttää kuutta kokonaista huonetta. Muotokuvia `por_pursunen`, `por_nimrod` ja `por_marjatta` ei liitetty.
