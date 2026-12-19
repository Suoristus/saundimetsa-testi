// Sama kuvaluettelo pelille ja offline-välimuistille. Numerot vastaavat piirrosarkkeja.
const PX_FILES=['',
 '01_koti_studio.png', '02_sauna.png', '03_bileaukio_lava.png',
 '04_siwa2000.png', '05_kantabaari.png', '06_sienimetsa_puut.png',
 '07_pelaaja_hahmo.png', '08_ui_paneeli_9slice.png', '09_ui_napit_ja_hud.png',
 '10_logo_saundimetsa.png', '11_laitekauppa.png', '12_levyyhtio.png',
 '13_varasto.png', '14_matkat_pysakki.png', '15_mohikaanin_mokki.png',
 '16_joron_tila.png', '17_kirkko.png', '18_jooga_hengitystila.png',
 '19_metsalampi.png', '20_sillanpaan_tori.png', '21_metsan_erikoiskohteet.png',
 '22_maastotiilet_4_vuodenaikaa.png', '23_liekki_late.png', '24_joro.png',
 '25_mullet_mohikaani.png', '26_riekko.png', '27_pahlav_fart.png',
 '28_dimmu_porokiri.png', '29_california_homosapiens.png', '30_skenen_legendat.png',
 '31_kylan_vakivaki_1.png', '32_kylan_vakivaki_2.png', '33_ulkomaiden_hahmot.png',
 '34_dialogimuotokuvat_pixel.png', '35_intia_goa_chai.png', '36_intia_rauniolava.png',
 '37_intia_himalaja.png', '38_israel_kattoterassi.png', '39_israel_negev.png',
 '40_israel_kangastus.png', '41_turkki_kaiku.png', '42_turkki_vuohipolku.png',
 '43_turkki_kolmiolava.png', '44_studio_syntikka.png', '45_studio_muuk_313.png',
 '46_studio_rumpukone.png', '47_studio_sampler.png', '48_studio_mikseri.png',
 '49_studio_dekit.png', '50_studio_monitorit.png', '51_studio_efektilaatikko.png',
 '52_studio_akasha_ae7.png', '53_studio_emas_akasha.png', '54_studio_ehon.png',
 '55_studio_kangastus.png',
 // K46: ison järven vesi/jää ja kylän kuvaproput (AG-kuvat + uudelleenpiirrot)
 '56_jarvi_vesi.png', '57_jarvi_jaa.png', '58_traktori.png', '59_keikkapaku.png', '60_kiertuebussi.png',
 '61_lato.png', '62_joulukuusi.png', '63_lumiukot.png', '64_laulava_kanto.png', '65_sadonkorjuu.png',
 '66_kaapelikela.png', '67_jarvilaituri.png', '68_kokko.png',
 '69_avanto.png', '70_postilaatikko.png',
 // K57: koko järvi yhtenä kuvana (ylhäältä, maailman tasoon)
 '71_jarvi.png'
].map(f=>f?'assets/pixel-proto/'+f:'');
function pxUrl(n){return PX_FILES[n]||''}
function pxImg(n){return asImg('px'+n)}
// Vain käytössä olevat Stadin kuvat kuuluvat verkkopakettiin.
const PX_STADI=['kommuuni','levykauppa','ratikkapysakki',
 'sisa_siwa2000','sisa_kantabaari','sisa_kirkko','sisa_jooga',
 'sisa_mohikaani','sisa_joro_labra','sisa_otakko_toisen','sisa_matkatoimisto',
 'dj_bg_beach','dj_bg_club','dj_bg_desert','dj_bg_jforest','dj_bg_livingroom','dj_bg_mountain',
 'kommuuni_olohuone_levyhylly','kommuuni_keittio','kommuuni_kellaristudio','kommuuni_pelaajan_huone','kommuuni_parveke','kommuuni_kattoterassi',
 'por_simeoni','por_marjaana','por_archie_jacobson','por_sirke','por_tino_hartikainen','por_retu_pekko','por_pirista_pitaja','por_fani_fiia','por_toimittaja_kaisu','por_kerjalainen','por_klubin_omistaja',
 'ulk_goa_rantalava','ulk_goa_basaari','ulk_himalaja_lippupolku','ulk_israel_aavikkoteltta','ulk_israel_rantakahvila','ulk_japani_onsen','ulk_tallinna_terminaali','ulk_tallinna_vanhakaupunki','ulk_turkki_rauniolava','ulk_turkki_kivitalo',
 'kiertue_tallinnan_lautta','kiertue_yojuna'].map(n=>'assets/pixel-proto/stadi/'+n+'.png');
