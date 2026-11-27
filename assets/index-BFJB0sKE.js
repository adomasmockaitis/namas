import{i as e,n as t,r as n,t as r}from"./three-CtBxfU_k.js";import{t as i}from"./meshopt-DDLmvpjg.js";import{B as a,C as o,G as s,I as c,J as l,N as u,Ot as d,P as f,S as p,Tt as m,_ as h,bt as g,f as _,ft as v,ht as y,i as b,it as x,l as S,mt as C,n as w,q as T,r as E,s as D,t as O,u as k,v as A,x as j}from"./bvh-CbxFyaDB.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var M={"app.titel":`3D-Haus-Ansicht`,"app.canvasAria":`3D-Ansicht`,"sprache.label":`Sprache`,"sprache.aria":`Sprache wählen`,"sprache.de":`DE`,"sprache.lt":`LT`,"allgemein.schliessen":`Schließen`,"allgemein.bereich":`Bereich`,"allgemein.stand":`Stand {datum}`,"allgemein.vorteile":`Vorteile`,"allgemein.nachteile":`Nachteile`,"allgemein.linkPruefen":`Link prüfen`,"zugang.titel":`Geschützte 3D-Ansicht`,"zugang.untertitel":`Bitte Passwort eingeben, um das Modell zu öffnen.`,"zugang.passwortLabel":`Passwort`,"zugang.passwortPlatzhalter":`Passwort eingeben`,"zugang.passwortAnzeigen":`Passwort anzeigen`,"zugang.passwortVerbergen":`Passwort verbergen`,"zugang.merken":`Auf diesem Gerät merken`,"zugang.oeffnen":`Öffnen`,"zugang.pruefen":`Schlüssel wird geprüft …`,"zugang.fehlerLeer":`Bitte gib zuerst ein Passwort ein.`,"zugang.fehlerFalsch":`Das Passwort stimmt leider nicht. Bitte erneut versuchen.`,"zugang.fehlerNetz":`Zugangsdaten konnten nicht geladen werden. Bitte Verbindung prüfen.`,"laden.titel":`Ansicht wird geladen`,"laden.titel3d":`3D-Ansicht wird geladen`,"laden.wechsleVariante":`Wechsle zu „{name}“`,"laden.vorbereitung":`Vorbereitung …`,"laden.daten":`Daten werden geladen …`,"laden.szenendaten":`Szenendaten werden geladen …`,"laden.daten3d":`3D-Daten werden geladen …`,"laden.entschluesseln":`Daten werden entschlüsselt …`,"laden.aufbereiten":`Szene wird aufbereitet …`,"laden.fertig":`Fertig`,"laden.fortschrittMb":`{geladen} von {gesamt} MB`,"laden.keineDatenTitel":`Keine Daten gefunden`,"laden.keineDatenText":`Im entschlüsselten Datenpaket wurde kein 3D-Modell gefunden.`,"laden.fehler3d":`Die 3D-Daten konnten nicht geladen werden. Bitte Seite neu laden.`,"nav.dreiD":`3D`,"nav.stil":`Stil`,"nav.einkauf":`Einkauf`,"hud.seitenleisteTitel":`Seitenleiste ein-/ausblenden`,"hud.seitenleisteAria":`Seitenleiste umschalten`,"hud.bereicheAria":`Bereiche`,"hud.seitenAria":`Seiten`,"hud.variantenAria":`Varianten`,"hud.vollbildTitel":`Vollbild`,"hud.vollbildAria":`Vollbild umschalten`,"hud.hilfeTitel":`Hilfe & Tastenkürzel`,"hud.hilfeAria":`Hilfe öffnen`,"hud.einstellungenTitel":`Einstellungen`,"hud.einstellungenAria":`Einstellungen öffnen`,"hud.navigationAria":`Navigation`,"panel.steuerungAria":`Steuerung`,"panel.ansicht":`Ansicht`,"panel.ebenen":`Ebenen`,"panel.bereiche":`Bereiche`,"modus.aussen":`Außen`,"modus.begehen":`Begehen`,"ego.hinweis":`Klicken zum Umsehen · Esc zum Beenden`,"ego.zurueckAussen":`Zurück zur Außenansicht`,"ego.joystickAria":`Bewegungssteuerung`,"ebenen.puppenhaus":`Puppenhaus`,"ebenen.puppenhausAnsicht":`Puppenhaus-Ansicht`,"ebenen.keine":`Keine umschaltbaren Ebenen`,"ebenen.kameras":`Kameras`,"bereiche.keine":`Keine Bereiche hinterlegt`,"variante.vorher":`Vorher (leer)`,"variante.nachher":`Nachher`,"variante.eingerichtet":`Eingerichtet`,"variante.kommtBald":`kommt bald`,"variante.eingerichtetTitel":`Eingerichtete Variante kommt bald`,"licht.titel":`Licht & Zeit`,"licht.uhrzeit":`Uhrzeit`,"licht.datumAria":`Datum`,"licht.jetzt":`Jetzt`,"licht.sonnenzeiten":`Aufgang {aufgang} · Untergang {untergang}`,"licht.tageslaufStart":`Tagesverlauf abspielen`,"licht.tageslaufPause":`Tagesverlauf pausieren`,"licht.tageslaufTitel":`Tagesverlauf abspielen / pausieren`,"licht.modusLabel":`Licht`,"licht.modusAria":`Lichtmodus`,"licht.realistisch":`Realistisch`,"licht.hell":`Hell`,"licht.helligkeit":`Helligkeit`,"licht.helligkeitAria":`Helligkeit in Blenden`,"kompass.titel":`Nach Norden ausrichten`,"kompass.aria":`Kompass: Nach Norden ausrichten`,"kompass.nordBuchstabe":`N`,"kompass.richtungen":`N,NNO,NO,ONO,O,OSO,SO,SSO,S,SSW,SW,WSW,W,WNW,NW,NNW`,"mobil.ebenen":`Ebenen`,"mobil.licht":`Licht`,"mobil.bereiche":`Bereiche`,"mobil.schnitt":`Schnitt`,"mobil.mehr":`Mehr`,"sheet.ebenenTitel":`Ebenen ein-/ausblenden`,"sheet.bereicheTitel":`Bereiche begehen`,"sheet.mehrTitel":`Menü & Optionen`,"sheet.hilfe":`Bedienung & Hilfe`,"sheet.vollbild":`Vollbild umschalten`,"hilfe.titel":`Steuerung & Hilfe`,"hilfe.zeile1Aktion":`Außenansicht drehen`,"hilfe.zeile1Taste":`Linke Maus / 1 Finger`,"hilfe.zeile2Aktion":`Zoomen & Verschieben`,"hilfe.zeile2Taste":`Mausrad / 2 Finger`,"hilfe.zeile3Aktion":`Begehen: Laufen`,"hilfe.zeile3Taste":`WASD / Pfeiltasten / Joystick`,"hilfe.zeile4Aktion":`Begehen: Schneller laufen`,"hilfe.zeile4Taste":`Umschalt (Shift)`,"hilfe.zeile5Aktion":`Begehen: Umsehen`,"hilfe.zeile5Taste":`Klick + Maus / Wischen`,"hilfe.zeile6Aktion":`Mauszeiger freigeben`,"hilfe.zeile6Taste":`Esc`,"hilfe.zeile7Aktion":`Puppenhaus-Ansicht`,"hilfe.zeile7Taste":`P`,"hilfe.zeile8Aktion":`Vollbild umschalten`,"hilfe.zeile8Taste":`F`,"einstellungen.titel":`Einstellungen`,"einstellungen.qualitaetMobil":`Mobil · optimiert`,"einstellungen.qualitaetDesktop":`Desktop · hoch`,"einstellungen.qualitaetKurz":`Qualitätsstufe: Automatisch ({stufe})`,"einstellungen.qualitaetInfoVor":`Darstellungsqualität wird automatisch an das Gerät angepasst (`,"einstellungen.qualitaetInfoNach":`).`,"einstellungen.abmeldenInfo":`Wenn du dich abmeldest, wird der lokal gespeicherte Zugangsschlüssel entfernt und die Seite neu geladen.`,"einstellungen.abmelden":`Abmelden`,"stufe.guenstig":`Günstig`,"stufe.mittel":`Mittel`,"stufe.premium":`Premium`,"stufe.gemischt":`Gemischt`,"stil.titel":`Stilkonzepte`,"stil.laedt":`Stilkonzepte werden geladen …`,"stil.platzhalter":`Die Stilkonzepte kommen nach dem Interview.`,"stil.fehler":`Die Stilkonzepte konnten gerade nicht geladen werden.`,"stil.bildVorschau":`Vorschau`,"stil.bildPlatzhalter":`Bildplatzhalter`,"stil.konzeptOeffnenAria":`{name} öffnen`,"stil.farbpalette":`Farbpalette`,"stil.konzeptAnsehen":`Konzept ansehen`,"stil.alleKonzepte":`Alle Konzepte`,"stil.moodboard":`Moodboard`,"stil.klickenKopieren":`Klicken zum Kopieren`,"stil.farbcodeKopieren":`Farbcode {hex} kopieren`,"stil.farbeFallback":`Farbe`,"stil.kopiert":`Kopiert!`,"stil.materialien":`Materialien`,"stil.beispielmoebel":`Beispielmöbel`,"stil.moebelFallback":`Möbelstück`,"stil.ansehen":`Ansehen`,"stil.einordnung":`Einordnung`,"stil.pflege":`Pflege`,"stil.langlebigkeit":`Langlebigkeit`,"stil.kosten":`Kosten`,"stil.quellen":`Quellen`,"stil.quelleFallback":`Quelle`,"einkauf.titel":`Einkaufsliste`,"einkauf.laedt":`Einkaufsliste wird geladen …`,"einkauf.platzhalter":`Die Einkaufsliste entsteht beim Einrichten.`,"einkauf.fehler":`Die Einkaufsliste konnte gerade nicht geladen werden.`,"einkauf.gesamtsumme":`Gesamtsumme`,"einkauf.auswahl":`Auswahl: {stufe}`,"einkauf.anzahlBereiche.one":`{n} Bereich`,"einkauf.anzahlBereiche.few":`{n} Bereiche`,"einkauf.anzahlBereiche.other":`{n} Bereiche`,"einkauf.anzahlArtikel.one":`{n} Artikel`,"einkauf.anzahlArtikel.few":`{n} Artikel`,"einkauf.anzahlArtikel.other":`{n} Artikel`,"einkauf.hinweisStandard":`Preise sind Schätzungen.`,"einkauf.hinweisStandardMitStand":`Preise sind Schätzungen, Stand {datum}.`,"einkauf.preisstufeWaehlenAria":`Preisstufe wählen`,"einkauf.preisstufeFuerAria":`Preisstufe für {name}`,"einkauf.csvDownload":`Als CSV herunterladen`,"einkauf.csvDateiname":`einkaufsliste_{modus}.csv`,"einkauf.masse":`Maße: {masse}`,"einkauf.artikelFallback":`Artikel`,"einkauf.keineOption":`Keine Option hinterlegt`,"einkauf.zumShop":`Zum Shop`,"einkauf.linkWarnungTitel":`Dieser Link konnte zuletzt nicht automatisch bestätigt werden`,"einkauf.csvRaum":`Raum`,"einkauf.csvKategorie":`Kategorie`,"einkauf.csvBezeichnung":`Bezeichnung`,"einkauf.csvMenge":`Menge`,"einkauf.csvMasse":`Maße`,"einkauf.csvStufe":`Stufe`,"einkauf.csvProdukt":`Produkt`,"einkauf.csvShop":`Shop`,"einkauf.csvEinzelpreis":`Einzelpreis (EUR)`,"einkauf.csvGesamtpreis":`Gesamtpreis (EUR)`,"einkauf.csvLink":`Link`,"einkauf.csvLinkGeprueft":`Link geprüft`,"einkauf.csvGeprueftAm":`Geprüft am`,"kamera.titel":`Kamera`,"kamera.titelMitName":`Kamera: {name}`,"kamera.positionenAria":`Kamerapositionen`,"kamera.vorschauAria":`Kameravorschau`,"kamera.vorschauTitel":`Vorschau: so sieht die Kamera`,"kamera.nachtsicht":`Nachtsicht`,"kamera.anpassen":`Anpassen`,"kamera.zurueck":`Zurück`,"kamera.detailsAria":`Kamera-Details`,"kamera.schliessenAria":`Kamera-Panel schließen`,"kamera.vorschauStarten":`Kamerabild ansehen`,"kamera.vorschauBeenden":`Zurück zur Übersicht`,"kamera.ausrichtungTitel":`Ausrichtung & Sichtkegel`,"kamera.zuruecksetzen":`Zurücksetzen`,"kamera.schwenken":`Schwenken (Gier)`,"kamera.neigen":`Neigen`,"kamera.reichweite":`Sichtkegel-Länge`,"kamera.reichweiteAria":`Sichtkegel-Länge in Metern`,"kamera.modellLabel":`Modell`,"kamera.weitere":`Weitere`,"kamera.vorschlagSuffix":` (Vorschlag)`,"kamera.keinModell":`Kein Modell gewählt.`,"kamera.feldAufloesung":`Auflösung`,"kamera.feldSichtfeld":`Sichtfeld`,"kamera.feldNachtsicht":`Nachtsicht`,"kamera.feldStrom":`Strom`,"kamera.feldSpeicher":`Speicher`,"kamera.feldHomeAssistant":`Home Assistant`,"kamera.feldSchutzklasse":`Schutzklasse`,"kamera.feldPreis":`Preis`,"kamera.shopLink":`Shop-Link`,"kamera.datenblatt":`Datenblatt`,"kamera.alleSumme.one":`Alle Kameras: {n} Stück`,"kamera.alleSumme.few":`Alle Kameras: {n} Stück`,"kamera.alleSumme.other":`Alle Kameras: {n} Stück`,"kamera.caPreis":`ca. {preis}`,"kamera.typTuerklingel":`Türklingel`,"kamera.typWeitwinkel":`Weitwinkel`,"kamera.typBullet":`Bullet`,"kamera.typTurret":`Turret`},N={"app.titel":`3D namo vaizdas`,"app.canvasAria":`3D vaizdas`,"sprache.label":`Kalba`,"sprache.aria":`Pasirinkti kalbą`,"sprache.de":`DE`,"sprache.lt":`LT`,"allgemein.schliessen":`Uždaryti`,"allgemein.bereich":`Patalpa`,"allgemein.stand":`Atnaujinta {datum}`,"allgemein.vorteile":`Privalumai`,"allgemein.nachteile":`Trūkumai`,"allgemein.linkPruefen":`Patikrinti nuorodą`,"zugang.titel":`Prisijungti prie 3D vaizdo`,"zugang.untertitel":`Įveskite slaptažodį, kad atidarytumėte modelį.`,"zugang.passwortLabel":`Slaptažodis`,"zugang.passwortPlatzhalter":`Įveskite slaptažodį`,"zugang.passwortAnzeigen":`Rodyti slaptažodį`,"zugang.passwortVerbergen":`Slėpti slaptažodį`,"zugang.merken":`Įsiminti šiame įrenginyje`,"zugang.oeffnen":`Atidaryti`,"zugang.pruefen":`Tikrinamas raktas …`,"zugang.fehlerLeer":`Pirmiausia įveskite slaptažodį.`,"zugang.fehlerFalsch":`Slaptažodis neteisingas. Bandykite dar kartą.`,"zugang.fehlerNetz":`Nepavyko įkelti prieigos duomenų. Patikrinkite ryšį.`,"laden.titel":`Įkeliamas vaizdas`,"laden.titel3d":`Įkeliamas 3D vaizdas`,"laden.wechsleVariante":`Perjungiama į „{name}“`,"laden.vorbereitung":`Ruošiama …`,"laden.daten":`Įkeliami duomenys …`,"laden.szenendaten":`Įkeliami scenos duomenys …`,"laden.daten3d":`Įkeliami 3D duomenys …`,"laden.entschluesseln":`Iššifruojami duomenys …`,"laden.aufbereiten":`Paruošiama scena …`,"laden.fertig":`Paruošta`,"laden.fortschrittMb":`{geladen} iš {gesamt} MB`,"laden.keineDatenTitel":`Duomenų nerasta`,"laden.keineDatenText":`Iššifruotame duomenų pakete 3D modelis nerastas.`,"laden.fehler3d":`Nepavyko įkelti 3D duomenų. Perkraukite puslapį.`,"nav.dreiD":`3D`,"nav.stil":`Stilius`,"nav.einkauf":`Pirkiniai`,"hud.seitenleisteTitel":`Rodyti arba slėpti šoninį meniu`,"hud.seitenleisteAria":`Perjungti šoninį meniu`,"hud.bereicheAria":`Skiltys`,"hud.seitenAria":`Puslapiai`,"hud.variantenAria":`Variantai`,"hud.vollbildTitel":`Visas ekranas`,"hud.vollbildAria":`Perjungti viso ekrano režimą`,"hud.hilfeTitel":`Pagalba ir spartieji klavišai`,"hud.hilfeAria":`Atidaryti pagalbą`,"hud.einstellungenTitel":`Nustatymai`,"hud.einstellungenAria":`Atidaryti nustatymus`,"hud.navigationAria":`Navigacija`,"panel.steuerungAria":`Valdymas`,"panel.ansicht":`Vaizdas`,"panel.ebenen":`Sluoksniai`,"panel.bereiche":`Patalpos`,"modus.aussen":`Iš lauko`,"modus.begehen":`Vaikščioti`,"ego.hinweis":`Spustelėkite, kad apsidairytumėte · Esc – baigti`,"ego.zurueckAussen":`Grįžti į vaizdą iš lauko`,"ego.joystickAria":`Judėjimo valdymas`,"ebenen.puppenhaus":`Lėlių namelis`,"ebenen.puppenhausAnsicht":`Lėlių namelio vaizdas`,"ebenen.keine":`Nėra perjungiamų sluoksnių`,"ebenen.kameras":`Kameros`,"bereiche.keine":`Patalpų sąrašas tuščias`,"variante.vorher":`Prieš (tuščias)`,"variante.nachher":`Po`,"variante.eingerichtet":`Įrengtas`,"variante.kommtBald":`netrukus`,"variante.eingerichtetTitel":`Įrengtas variantas pasirodys netrukus`,"licht.titel":`Šviesa ir laikas`,"licht.uhrzeit":`Laikas`,"licht.datumAria":`Data`,"licht.jetzt":`Dabar`,"licht.sonnenzeiten":`Saulėtekis {aufgang} · Saulėlydis {untergang}`,"licht.tageslaufStart":`Paleisti paros ciklą`,"licht.tageslaufPause":`Pristabdyti paros ciklą`,"licht.tageslaufTitel":`Paleisti arba pristabdyti paros ciklą`,"licht.modusLabel":`Šviesa`,"licht.modusAria":`Apšvietimo režimas`,"licht.realistisch":`Realistiška`,"licht.hell":`Šviesu`,"licht.helligkeit":`Ryškumas`,"licht.helligkeitAria":`Ryškumas (EV)`,"kompass.titel":`Pasukti į šiaurę`,"kompass.aria":`Kompasas: pasukti į šiaurę`,"kompass.nordBuchstabe":`Š`,"kompass.richtungen":`Š,ŠŠR,ŠR,RŠR,R,RPR,PR,PPR,P,PPV,PV,VPV,V,VŠV,ŠV,ŠŠV`,"mobil.ebenen":`Sluoksniai`,"mobil.licht":`Šviesa`,"mobil.bereiche":`Patalpos`,"mobil.schnitt":`Pjūvis`,"mobil.mehr":`Daugiau`,"sheet.ebenenTitel":`Rodyti / slėpti sluoksnius`,"sheet.bereicheTitel":`Eiti į patalpą`,"sheet.mehrTitel":`Meniu ir parinktys`,"sheet.hilfe":`Valdymas ir pagalba`,"sheet.vollbild":`Visas ekranas`,"hilfe.titel":`Valdymas ir pagalba`,"hilfe.zeile1Aktion":`Pasukti vaizdą iš lauko`,"hilfe.zeile1Taste":`Kairysis pelės kl. / 1 pirštas`,"hilfe.zeile2Aktion":`Priartinti ir slinkti`,"hilfe.zeile2Taste":`Pelės ratukas / 2 pirštai`,"hilfe.zeile3Aktion":`Vaikščiojimas: judėti`,"hilfe.zeile3Taste":`WASD / rodyklės / vairasvirtė`,"hilfe.zeile4Aktion":`Vaikščiojimas: greičiau`,"hilfe.zeile4Taste":`Shift`,"hilfe.zeile5Aktion":`Vaikščiojimas: apsidairyti`,"hilfe.zeile5Taste":`Spustelėti + pelė / braukti`,"hilfe.zeile6Aktion":`Atlaisvinti žymeklį`,"hilfe.zeile6Taste":`Esc`,"hilfe.zeile7Aktion":`Lėlių namelio vaizdas`,"hilfe.zeile7Taste":`P`,"hilfe.zeile8Aktion":`Viso ekrano režimas`,"hilfe.zeile8Taste":`F`,"einstellungen.titel":`Nustatymai`,"einstellungen.qualitaetMobil":`Mobilusis · optimizuota`,"einstellungen.qualitaetDesktop":`Kompiuteris · aukšta`,"einstellungen.qualitaetKurz":`Kokybė: automatinė ({stufe})`,"einstellungen.qualitaetInfoVor":`Vaizdo kokybė automatiškai pritaikoma prie įrenginio (`,"einstellungen.qualitaetInfoNach":`).`,"einstellungen.abmeldenInfo":`Atsijungus bus ištrintas šiame įrenginyje išsaugotas prieigos raktas ir puslapis bus įkeltas iš naujo.`,"einstellungen.abmelden":`Atsijungti`,"stufe.guenstig":`Ekonomiškas`,"stufe.mittel":`Vidutinis`,"stufe.premium":`Aukščiausias`,"stufe.gemischt":`Mišrus`,"stil.titel":`Stiliaus koncepcijos`,"stil.laedt":`Įkeliamos stiliaus koncepcijos …`,"stil.platzhalter":`Stiliaus koncepcijos atsiras po pokalbio.`,"stil.fehler":`Šiuo metu nepavyko įkelti stiliaus koncepcijų.`,"stil.bildVorschau":`Peržiūra`,"stil.bildPlatzhalter":`Paveikslėlio vieta`,"stil.konzeptOeffnenAria":`Atidaryti „{name}“`,"stil.farbpalette":`Spalvų paletė`,"stil.konzeptAnsehen":`Peržiūrėti koncepciją`,"stil.alleKonzepte":`Visos koncepcijos`,"stil.moodboard":`Nuotaikų lenta`,"stil.klickenKopieren":`Spustelėkite, kad nukopijuotumėte`,"stil.farbcodeKopieren":`Kopijuoti spalvos kodą {hex}`,"stil.farbeFallback":`Spalva`,"stil.kopiert":`Nukopijuota!`,"stil.materialien":`Medžiagos`,"stil.beispielmoebel":`Baldų pavyzdžiai`,"stil.moebelFallback":`Baldas`,"stil.ansehen":`Peržiūrėti`,"stil.einordnung":`Įvertinimas`,"stil.pflege":`Priežiūra`,"stil.langlebigkeit":`Ilgaamžiškumas`,"stil.kosten":`Kainų lygis`,"stil.quellen":`Šaltiniai`,"stil.quelleFallback":`Šaltinis`,"einkauf.titel":`Pirkinių sąrašas`,"einkauf.laedt":`Įkeliamas pirkinių sąrašas …`,"einkauf.platzhalter":`Pirkinių sąrašas bus sukurtas planuojant įrengimą.`,"einkauf.fehler":`Šiuo metu nepavyko įkelti pirkinių sąrašo.`,"einkauf.gesamtsumme":`Bendra suma`,"einkauf.auswahl":`Pasirinkimas: {stufe}`,"einkauf.anzahlBereiche.one":`{n} patalpa`,"einkauf.anzahlBereiche.few":`{n} patalpos`,"einkauf.anzahlBereiche.other":`{n} patalpų`,"einkauf.anzahlArtikel.one":`{n} prekė`,"einkauf.anzahlArtikel.few":`{n} prekės`,"einkauf.anzahlArtikel.other":`{n} prekių`,"einkauf.hinweisStandard":`Kainos yra orientacinės.`,"einkauf.hinweisStandardMitStand":`Kainos yra orientacinės, atnaujinta {datum}.`,"einkauf.preisstufeWaehlenAria":`Pasirinkti kainų lygį`,"einkauf.preisstufeFuerAria":`Kainų lygis: {name}`,"einkauf.csvDownload":`Atsisiųsti CSV`,"einkauf.csvDateiname":`pirkiniu_sarasas_{modus}.csv`,"einkauf.masse":`Matmenys: {masse}`,"einkauf.artikelFallback":`Prekė`,"einkauf.keineOption":`Variantas nenurodytas`,"einkauf.zumShop":`Į parduotuvę`,"einkauf.linkWarnungTitel":`Šios nuorodos paskutinį kartą nepavyko automatiškai patvirtinti`,"einkauf.csvRaum":`Patalpa`,"einkauf.csvKategorie":`Kategorija`,"einkauf.csvBezeichnung":`Pavadinimas`,"einkauf.csvMenge":`Kiekis`,"einkauf.csvMasse":`Matmenys`,"einkauf.csvStufe":`Kainų lygis`,"einkauf.csvProdukt":`Produktas`,"einkauf.csvShop":`Parduotuvė`,"einkauf.csvEinzelpreis":`Vieneto kaina (EUR)`,"einkauf.csvGesamtpreis":`Bendra kaina (EUR)`,"einkauf.csvLink":`Nuoroda`,"einkauf.csvLinkGeprueft":`Nuorodos būsena`,"einkauf.csvGeprueftAm":`Tikrinta`,"kamera.titel":`Kamera`,"kamera.titelMitName":`Kamera: {name}`,"kamera.positionenAria":`Kamerų vietos`,"kamera.vorschauAria":`Kameros peržiūra`,"kamera.vorschauTitel":`Peržiūra: taip mato kamera`,"kamera.nachtsicht":`Naktinis matymas`,"kamera.anpassen":`Derinti`,"kamera.zurueck":`Atgal`,"kamera.detailsAria":`Kameros informacija`,"kamera.schliessenAria":`Uždaryti kameros skydelį`,"kamera.vorschauStarten":`Žiūrėti kameros vaizdą`,"kamera.vorschauBeenden":`Grįžti į apžvalgą`,"kamera.ausrichtungTitel":`Kryptis ir matymo laukas`,"kamera.zuruecksetzen":`Atstatyti`,"kamera.schwenken":`Pasukimas`,"kamera.neigen":`Pakreipimas`,"kamera.reichweite":`Matymo nuotolis`,"kamera.reichweiteAria":`Matymo nuotolis metrais`,"kamera.modellLabel":`Modelis`,"kamera.weitere":`Kiti`,"kamera.vorschlagSuffix":` (rekomendacija)`,"kamera.keinModell":`Modelis nepasirinktas.`,"kamera.feldAufloesung":`Raiška`,"kamera.feldSichtfeld":`Matymo laukas`,"kamera.feldNachtsicht":`Naktinis matymas`,"kamera.feldStrom":`Maitinimas`,"kamera.feldSpeicher":`Atmintis`,"kamera.feldHomeAssistant":`Home Assistant`,"kamera.feldSchutzklasse":`Apsaugos klasė`,"kamera.feldPreis":`Kaina`,"kamera.shopLink":`Parduotuvė`,"kamera.datenblatt":`Specifikacija`,"kamera.alleSumme.one":`Visos kameros: {n} kamera`,"kamera.alleSumme.few":`Visos kameros: {n} kameros`,"kamera.alleSumme.other":`Visos kameros: {n} kamerų`,"kamera.caPreis":`apie {preis}`,"kamera.typTuerklingel":`Vaizdo domofonas`,"kamera.typWeitwinkel":`Plačiakampė`,"kamera.typBullet":`Bullet`,"kamera.typTurret":`Turret`},P=`uz_sprache`,F={de:M,lt:N},I={de:`de-DE`,lt:`lt-LT`},ee={de:new Intl.PluralRules(`de`),lt:new Intl.PluralRules(`lt`)},L=ne(),te=null;function ne(){try{let e=localStorage.getItem(P);if(e===`de`||e===`lt`)return e}catch{}try{let e=Array.isArray(navigator?.languages)&&navigator.languages.length?navigator.languages:[navigator?.language||``];if(String(e[0]||``).toLowerCase().startsWith(`lt`))return`lt`}catch{}return`de`}function re(){if(typeof document>`u`)return;document.documentElement.lang=L,document.title=R(`app.titel`);let e=document.getElementById(`canvas-container`);e&&e.setAttribute(`aria-label`,R(`app.canvasAria`))}function ie(){return L}function ae(){return I[L]||`de-DE`}function oe(e){let t=e===`lt`?`lt`:`de`;if(t!==L){L=t;try{localStorage.setItem(P,t)}catch{}re(),typeof window<`u`&&window.dispatchEvent(new CustomEvent(`sprachwechsel`,{detail:{sprache:t}}))}}function R(e,t){let n=F[L]||M,r=Object.prototype.hasOwnProperty.call(n,e)?n[e]:Object.prototype.hasOwnProperty.call(M,e)?M[e]:e;return t&&typeof t==`object`&&(r=r.replace(/\{(\w+)\}/g,(e,n)=>t[n]!==void 0&&t[n]!==null?String(t[n]):e)),r}function se(e,t,n={}){let r=Number(t)||0,i=(ee[L]||ee.de).select(r),a=F[L]||M,o=`${e}.${i}`;return R(Object.prototype.hasOwnProperty.call(a,o)?o:`${e}.other`,{n:B(r),...n})}function z(e,t){if(e&&typeof e==`object`){if(L===`lt`&&e._lt&&typeof e._lt==`object`){let n=e._lt[t];if(n!=null)return n}return e[t]}}function B(e,t){let n=Number(e);return Number.isFinite(n)?new Intl.NumberFormat(ae(),t).format(n):`—`}function ce(e,t){if(e==null||e===``)return``;let n,r=!1;if(e instanceof Date)n=e;else if(typeof e==`string`){let t=e.trim();if(!t)return``;let i=t.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(i?(n=new Date(Date.UTC(Number(i[1]),Number(i[2])-1,Number(i[3]))),r=!0):n=new Date(t),Number.isNaN(n.getTime()))return t}else if(n=new Date(e),Number.isNaN(n.getTime()))return String(e);let i=t?r&&!t.timeZone?{timeZone:`UTC`,...t}:t:{year:`numeric`,month:`2-digit`,day:`2-digit`,...r?{timeZone:`UTC`}:{}};return new Intl.DateTimeFormat(ae(),i).format(n)}function le(e){te=e&&typeof e==`object`?e:null,L!==`de`&&typeof window<`u`&&window.dispatchEvent(new CustomEvent(`sprachwechsel`,{detail:{sprache:L}}))}function ue(e){if(!e)return R(`allgemein.bereich`);if(typeof e==`string`)return e;if(L!==`de`){let t=e.kuerzel,n=t?te?.[L]?.raeume?.[t]:null;if(n)return n}return e.name||e.kuerzel||R(`allgemein.bereich`)}function de(e,t=``){if(L!==`de`&&e){let t=te?.[L]?.gruppen?.[e];if(t)return t}return t||e||``}function fe(e=``){let t=L;return`
    <div class="${e?`sprach-segment ${e}`:`sprach-segment`}" role="radiogroup" aria-label="${R(`sprache.aria`)}">
      <button type="button" class="sprach-btn${t===`de`?` aktiv`:``}" data-sprache-wahl="de" role="radio" aria-checked="${String(t===`de`)}">${R(`sprache.de`)}</button>
      <button type="button" class="sprach-btn${t===`lt`?` aktiv`:``}" data-sprache-wahl="lt" role="radio" aria-checked="${String(t===`lt`)}">${R(`sprache.lt`)}</button>
    </div>
  `}function pe(e){if(e)for(let t of e.querySelectorAll(`[data-sprache-wahl]`))t.addEventListener(`click`,()=>{let e=t.dataset.spracheWahl;e&&oe(e)})}re();var me=`uz-schluessel-v1`,V=null,H=null,he=null;async function ge(){return he||=await(await fetch(`zugang.json`,{cache:`no-cache`})).json(),he}function _e(e){return btoa(String.fromCharCode(...new Uint8Array(e)))}function ve(e){return Uint8Array.from(atob(e),e=>e.charCodeAt(0))}async function ye(e){let t=new Uint8Array(e);if(t[0]!==85||t[1]!==90||t[2]!==69||t[3]!==49)throw Error(`Unbekanntes Dateiformat`);return crypto.subtle.decrypt({name:`AES-GCM`,iv:t.slice(4,16)},V,t.slice(16))}async function be(){let e=await ge(),t=await(await fetch(e.index,{cache:`no-cache`})).arrayBuffer();H=JSON.parse(new TextDecoder().decode(await ye(t)))}async function xe(e,t=!1){let n=await ge(),r=await crypto.subtle.importKey(`raw`,new TextEncoder().encode(e),`PBKDF2`,!1,[`deriveKey`]);V=await crypto.subtle.deriveKey({name:`PBKDF2`,hash:`SHA-256`,salt:ve(n.salt),iterations:n.runden},r,{name:`AES-GCM`,length:256},!0,[`decrypt`]);try{await be()}catch{return V=null,!1}if(t)try{let e=await crypto.subtle.exportKey(`raw`,V);localStorage.setItem(me,JSON.stringify({salt:n.salt,k:_e(e)}))}catch{}return!0}async function Se(){let e;try{e=JSON.parse(localStorage.getItem(me)||`null`)}catch{e=null}if(!e)return!1;let t=await ge();if(e.salt!==t.salt)return Ce(),!1;V=await crypto.subtle.importKey(`raw`,ve(e.k),`AES-GCM`,!1,[`decrypt`]);try{return await be(),!0}catch{return Ce(),!1}}function Ce(){V=null,H=null;try{localStorage.removeItem(me)}catch{}}function we(){return H?Object.keys(H.dateien):[]}async function Te(e,t){if(!H)throw Error(`Nicht angemeldet`);let n=H.dateien[e];if(!n)throw Error(`Datei fehlt: ${e}`);let r=await fetch(`d/${n.id}.bin`),i=Number(r.headers.get(`content-length`))||n.bytes;if(!r.body||!t)return ye(await r.arrayBuffer());let a=r.body.getReader(),o=[],s=0;for(;;){let{done:e,value:n}=await a.read();if(e)break;o.push(n),s+=n.length,t(s,i)}let c=new Uint8Array(s),l=0;for(let e of o)c.set(e,l),l+=e.length;return ye(c.buffer)}async function Ee(e,t=`application/octet-stream`,n){return URL.createObjectURL(new Blob([await Te(e,n)],{type:t}))}async function De(e){return JSON.parse(new TextDecoder().decode(await Te(e)))}function Oe(e){return H?.dateien[e]?.bytes??0}var ke=new Map;function Ae(e){let t=String(e||``).toLowerCase();return t.endsWith(`.webp`)?`image/webp`:t.endsWith(`.jpg`)||t.endsWith(`.jpeg`)?`image/jpeg`:t.endsWith(`.png`)?`image/png`:t.endsWith(`.avif`)?`image/avif`:`application/octet-stream`}async function je(e){let t=`daten/${e}`;return we().includes(t)?De(t):null}async function Me(e){if(!e||typeof e!=`string`)return null;if(ke.has(e))return ke.get(e);if(!we().includes(e))return ke.set(e,null),null;let t=await Ee(e,Ae(e));return ke.set(e,t),t}function U(e,t=20,n=`0 0 24 24`){return`<svg width="${t}" height="${t}" viewBox="${n}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}var W={haus:(e=22)=>U(`<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/>`,e),auge:(e=18)=>U(`<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>`,e),augeZu:(e=18)=>U(`<path d="M3 3l18 18"/><path d="M10.6 10.6a2.5 2.5 0 0 0 3.4 3.4"/><path d="M9.5 5.6A10.7 10.7 0 0 1 12 5.5c6.2 0 10 6.5 10 6.5a17.5 17.5 0 0 1-3.3 4.1"/><path d="M6.3 6.3C3.7 8.1 2 12 2 12s3.8 6.5 10 6.5c1.3 0 2.5-.3 3.6-.7"/>`,e),schloss:(e=22)=>U(`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>`,e),aussen:(e=18)=>U(`<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>`,e),gehen:(e=18)=>U(`<circle cx="13" cy="4.5" r="2"/><path d="M10.5 21l1.8-6.5L9 12l2.3-4.2a1.7 1.7 0 0 1 2.4-.6l2.5 1.7 2.8.4"/><path d="M14.5 15l3 6"/><path d="M7.5 16.5L5.5 21"/>`,e),ebenen:(e=18)=>U(`<path d="M12 3L2 8l10 5 10-5-10-5Z"/><path d="M2 13l10 5 10-5"/><path d="M2 18l10 5 10-5"/>`,e),puppenhaus:(e=18)=>U(`<path d="M4 9l8-4 8 4v9l-8 4-8-4V9Z"/><path d="M12 5v17"/><path d="M4 9l8 4 8-4"/>`,e),zimmer:(e=18)=>U(`<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 11h10"/><path d="M13 4v16"/><path d="M13 13h8"/>`,e),vollbild:(e=19)=>U(`<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>`,e),vollbildAus:(e=19)=>U(`<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>`,e),hilfe:(e=19)=>U(`<circle cx="12" cy="12" r="9.5"/><path d="M9.5 9.2a2.7 2.7 0 0 1 5.1 1c0 1.8-2.6 2.2-2.6 3.8"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>`,e),einstellungen:(e=19)=>U(`<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>`,e),menue:(e=19)=>U(`<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h12"/>`,e),schliessen:(e=19)=>U(`<path d="M6 6l12 12"/><path d="M18 6L6 18"/>`,e),zurueck:(e=18)=>U(`<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>`,e),abmelden:(e=18)=>U(`<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>`,e),sonne:(e=19)=>U(`<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2"/><path d="M12 19.3v2.2"/><path d="M4.9 4.9l1.6 1.6"/><path d="M17.5 17.5l1.6 1.6"/><path d="M2.5 12h2.2"/><path d="M19.3 12h2.2"/><path d="M4.9 19.1l1.6-1.6"/><path d="M17.5 6.5l1.6-1.6"/>`,e),abspielen:(e=15)=>U(`<polygon points="7,5 19,12 7,19" fill="currentColor" stroke="none"/>`,e),pause:(e=15)=>U(`<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>`,e),wuerfel:(e=18)=>U(`<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/><path d="M12 12L4 7.5"/>`,e),palette:(e=18)=>U(`<path d="M12 3a9 9 0 1 0 0 18h1.2a2.3 2.3 0 0 0 1.6-3.9 2.2 2.2 0 0 1 1.6-3.7H18a3 3 0 0 0 3-3A7.5 7.5 0 0 0 12 3Z"/><circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="10.5" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="7.5" r="1" fill="currentColor" stroke="none"/>`,e),einkauf:(e=18)=>U(`<path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/>`,e),extern:(e=15)=>U(`<path d="M14 4h6v6"/><path d="M10 14L20 4"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>`,e),kopieren:(e=14)=>U(`<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`,e),haken:(e=14)=>U(`<path d="M5 12.5l4.5 4.5L19 7.5"/>`,e),download:(e=16)=>U(`<path d="M12 4v11"/><path d="M7.5 11.5L12 16l4.5-4.5"/><path d="M4 20h16"/>`,e),pfeilUnten:(e=18)=>U(`<path d="M6 9l6 6 6-6"/>`,e),bild:(e=24)=>U(`<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-4.5L5 20"/>`,e),warnung:(e=14)=>U(`<path d="M12 3.5L21 19H3L12 3.5Z"/><path d="M12 10v4"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/>`,e),kamera:(e=18)=>U(`<rect x="2.5" y="7" width="13.5" height="10" rx="2"/><path d="M16 10.2l5-2.7v9l-5-2.7"/><circle cx="9.2" cy="12" r="2.2"/>`,e),zuruecksetzen:(e=15)=>U(`<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3.5V8h4.5"/>`,e),kompassNadel:(e=`N`)=>`
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <polygon points="20,5 24,20 20,17.5 16,20" fill="#b24b3f"/>
      <polygon points="20,35 24,20 20,22.5 16,20" fill="#8b918c" opacity="0.55"/>
      <circle cx="20" cy="20" r="2.2" fill="#232624"/>
      <text x="20" y="12.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#ffffff" font-family="sans-serif">${e}</text>
    </svg>
  `};function G(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}function K(e){if(typeof e!=`string`)return null;let t=e.trim();if(!t)return null;try{let e=new URL(t);return e.protocol===`https:`?e.href:null}catch{return null}}function Ne(e){if(typeof e!=`string`)return null;let t=e.trim();return/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(t)?t:null}function q(e){let t=Number(e);if(!Number.isFinite(t))return`—`;let n=Math.round(t*100)/100,r=Math.abs(n-Math.round(n))>.001;return new Intl.NumberFormat(ae(),{style:`currency`,currency:`EUR`,minimumFractionDigits:r?2:0,maximumFractionDigits:r?2:0}).format(n)}function Pe(e){return ce(e)}function Fe(e,t=null){let n=Array.from(e.querySelectorAll(`[data-lazy-bild]`));if(!n.length)return()=>{};let r=!1,i=async e=>{if(e.dataset.lazyStatus===`laedt`||e.dataset.lazyStatus===`fertig`)return;e.dataset.lazyStatus=`laedt`;let t=e.dataset.lazyBild,n=e.dataset.lazyAlt||``;if(!t)e.classList.add(`bild-fehlt`),e.dataset.lazyStatus=`fertig`;else try{let i=await Me(t);if(r)return;if(!i){e.classList.add(`bild-fehlt`),e.dataset.lazyStatus=`fertig`;return}let a=document.createElement(`img`);a.className=`lazy-img`,a.alt=n,a.decoding=`async`,a.addEventListener(`load`,()=>{r||e.classList.add(`bild-geladen`)}),a.addEventListener(`error`,()=>{r||(a.remove(),e.classList.add(`bild-fehlt`))}),a.src=i,e.appendChild(a),e.dataset.lazyStatus=`fertig`}catch{r||(e.classList.add(`bild-fehlt`),e.dataset.lazyStatus=`fertig`)}};if(typeof IntersectionObserver!=`function`){for(let e of n)i(e);return()=>{r=!0}}let a=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(a.unobserve(t.target),i(t.target))},{root:t,rootMargin:`220px 0px`});for(let e of n)a.observe(e);return()=>{r=!0,a.disconnect()}}var Ie=`uz_einkauf_auswahl_v1`,Le=new Set([`guenstig`,`mittel`,`premium`,`gemischt`]);function Re(){try{let e=JSON.parse(localStorage.getItem(Ie)||`null`);if(e&&typeof e==`object`)return{modus:typeof e.modus==`string`?e.modus:`mittel`,einzeln:e.einzeln&&typeof e.einzeln==`object`?{...e.einzeln}:{}}}catch{}return{modus:`mittel`,einzeln:{}}}function ze(e){try{localStorage.setItem(Ie,JSON.stringify(e))}catch{}}function Be(e){return Le.has(e)?R(`stufe.${e}`):e}function Ve(e,t){return e?.kuerzel||e?.name||`r_${t}`}function He(e){let t=z(e,`name`);return e?._lt?.name&&t?t:e?.kuerzel?ue(e):t||R(`allgemein.bereich`)}function Ue(e,t,n){return`${e}::${t}::${n?.bezeichnung||``}`}function We(e){let t=String(e??``);return/^[=+\-@\t\r]/.test(t)&&(t=`'${t}`),/[;"\r\n]/.test(t)?`"${t.replaceAll(`"`,`""`)}"`:t}function Ge(e){let t=null,n=!1,r=!1,i=!1,a=!1,o=Re(),s=o.modus===`gemischt`?`mittel`:o.modus,c=new Set,l=!1;function u(){return Array.isArray(t?.stufen)&&t.stufen.length?t.stufen:[`guenstig`,`mittel`,`premium`]}function d(e,t,n){let r=n?.optionen&&typeof n.optionen==`object`?n.optionen:{},i=u(),a=Ue(e,t,n),c=o.modus===`gemischt`?o.einzeln[a]||s:o.modus;return r[c]||(c=i.find(e=>!!r[e])||Object.keys(r)[0]||``),{schluessel:a,stufe:c,option:c?r[c]:null}}function f(e,t){let n=Math.max(1,Number(e?.menge)||1),r=Number(t?.preis_eur);return Number.isFinite(r)?r*n:0}function p(){let e=Array.isArray(t?.raeume)?t.raeume:[],n=[[R(`einkauf.csvRaum`),R(`einkauf.csvKategorie`),R(`einkauf.csvBezeichnung`),R(`einkauf.csvMenge`),R(`einkauf.csvMasse`),R(`einkauf.csvStufe`),R(`einkauf.csvProdukt`),R(`einkauf.csvShop`),R(`einkauf.csvEinzelpreis`),R(`einkauf.csvGesamtpreis`),R(`einkauf.csvLink`),R(`einkauf.csvLinkGeprueft`),R(`einkauf.csvGeprueftAm`)]],r=0;e.forEach((e,t)=>{let i=Ve(e,t),a=He(e);(Array.isArray(e?.artikel)?e.artikel:[]).forEach((e,t)=>{let o=Math.max(1,Number(e?.menge)||1),{stufe:s,option:c}=d(i,t,e),l=Number(c?.preis_eur),u=Number.isFinite(l)?l*o:0;r+=u;let f=K(c?.link)||``,p=c?.link_ok===!1?R(`allgemein.linkPruefen`):f?`OK`:``;n.push([a,z(e,`kategorie`)||``,z(e,`bezeichnung`)||``,String(o),z(e,`masse`)||``,Be(s),z(c,`produkt`)||``,z(c,`shop`)||``,Number.isFinite(l)?l.toFixed(2).replace(`.`,`,`):``,Number.isFinite(l)?u.toFixed(2).replace(`.`,`,`):``,f,p,c?.geprueft_am||``])})}),n.push([R(`einkauf.gesamtsumme`),``,``,``,``,Be(o.modus),``,``,``,r.toFixed(2).replace(`.`,`,`),``,``,t?.stand||``]);let i=`﻿`+n.map(e=>e.map(We).join(`;`)).join(`\r
`),a=new Blob([i],{type:`text/csv;charset=utf-8`}),s=URL.createObjectURL(a),c=document.createElement(`a`);c.href=s,c.download=R(`einkauf.csvDateiname`,{modus:o.modus}),document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3)}function m(){e.innerHTML=`
      <div class="seite-zustand">
        <div class="seite-zustand-karte glass">
          <div class="spinner dunkel" aria-hidden="true"></div>
          <p class="seite-zustand-text">${G(R(`einkauf.laedt`))}</p>
        </div>
      </div>
    `}function h(t=R(`einkauf.platzhalter`)){e.innerHTML=`
      <div class="seite-zustand">
        <div class="seite-zustand-karte glass">
          <div class="seite-zustand-icon">${W.einkauf(26)}</div>
          <h1 class="seite-zustand-titel">${G(R(`einkauf.titel`))}</h1>
          <p class="seite-zustand-text">${G(t)}</p>
        </div>
      </div>
    `}function g(){let n=Array.isArray(t?.raeume)?t.raeume:[];if(!n.length){h();return}let r=u();o.modus!==`gemischt`&&!r.includes(o.modus)&&(o.modus=r.includes(`mittel`)?`mittel`:r[0],s=o.modus),l||=(n.forEach((e,t)=>c.add(Ve(e,t))),!0);let i=0,a=0,m=n.map((e,t)=>{let n=Ve(e,t),s=He(e),l=Array.isArray(e?.artikel)?e.artikel:[],u=c.has(n),p=0,m=l.map((e,t)=>{let i=Math.max(1,Number(e?.menge)||1),{schluessel:s,stufe:c,option:l}=d(n,t,e),u=f(e,l);p+=u,a+=1;let m=z(e,`kategorie`),h=z(e,`bezeichnung`)||R(`einkauf.artikelFallback`),g=z(e,`masse`),_=z(l,`produkt`)||R(`einkauf.keineOption`),v=z(l,`shop`),y=K(l?.link),b=l?.link_ok===!1,x=i>1&&Number.isFinite(Number(l?.preis_eur))?`${i} × ${q(l.preis_eur)}`:``,S=Pe(l?.geprueft_am),C=o.modus===`gemischt`?`
            <div class="artikel-stufen-waehler" role="radiogroup" aria-label="${G(R(`einkauf.preisstufeFuerAria`,{name:h}))}">
              ${r.map(t=>{let n=!!e?.optionen?.[t],r=t===c;return`
                  <button
                    type="button"
                    class="mini-stufe-btn${r?` aktiv`:``}"
                    data-artikel-schluessel="${G(s)}"
                    data-artikel-stufe="${G(t)}"
                    role="radio"
                    aria-checked="${String(r)}"
                    ${n?``:`disabled`}
                  >${G(Be(t))}</button>
                `}).join(``)}
            </div>
          `:``;return`
          <div class="einkauf-artikel">
            <div class="artikel-haupt">
              <div class="artikel-kopf">
                ${m?`<span class="kategorie-chip">${G(m)}</span>`:``}
                <h3 class="artikel-titel">
                  ${G(h)}
                  ${i>1?`<span class="artikel-menge">× ${i}</span>`:``}
                </h3>
              </div>
              ${g?`<div class="artikel-masse">${G(R(`einkauf.masse`,{masse:g}))}</div>`:``}
              ${C}
            </div>

            <div class="artikel-produkt">
              <div class="produkt-name">${G(_)}</div>
              <div class="produkt-meta">
                ${v?`<span>${G(v)}</span>`:``}
                ${S?`<span class="produkt-geprueft">${G(R(`allgemein.stand`,{datum:S}))}</span>`:``}
              </div>
            </div>

            <div class="artikel-preis-aktion">
              <div class="preis-block">
                <span class="preis-summe">${l?.preis_eur==null?`—`:G(q(u))}</span>
                ${x?`<span class="preis-einzel">${G(x)}</span>`:``}
              </div>
              <div class="link-block">
                ${y?`
                  <a class="link-pill${b?` warnung`:``}" href="${G(y)}" target="_blank" rel="noopener noreferrer">
                    <span>${G(R(`einkauf.zumShop`))}</span>
                    ${W.extern(14)}
                  </a>
                `:`<span class="kein-link">—</span>`}
                ${b?`
                  <span class="link-pruefen-hinweis" title="${G(R(`einkauf.linkWarnungTitel`))}">
                    ${W.warnung(13)}
                    <span>${G(R(`allgemein.linkPruefen`))}</span>
                  </span>
                `:``}
              </div>
            </div>
          </div>
        `}).join(``);return i+=p,`
        <section class="einkauf-raum glass${u?` offen`:``}" data-raum-accordion="${G(n)}">
          <button type="button" class="raum-accordion-kopf" data-raum-toggle="${G(n)}" aria-expanded="${String(u)}">
            <span class="raum-accordion-links">
              <span class="raum-accordion-pfeil" aria-hidden="true">${W.pfeilUnten(18)}</span>
              <span class="raum-accordion-name">${G(s)}</span>
              <span class="raum-accordion-anzahl">${G(se(`einkauf.anzahlArtikel`,l.length))}</span>
            </span>
            <span class="raum-accordion-summe">${G(q(p))}</span>
          </button>
          <div class="raum-accordion-inhalt${u?``:` hidden`}">
            ${m}
          </div>
        </section>
      `}).join(``),_=Pe(t?.stand),v=z(t,`hinweis`),y=v?`${v}${_?` (${R(`allgemein.stand`,{datum:_})})`:``}`:_?R(`einkauf.hinweisStandardMitStand`,{datum:_}):R(`einkauf.hinweisStandard`),b=[se(`einkauf.anzahlBereiche`,n.length),se(`einkauf.anzahlArtikel`,a),R(`einkauf.auswahl`,{stufe:Be(o.modus)})],x=[...r,`gemischt`];e.innerHTML=`
      <div class="seite-innen">
        <header class="einkauf-kopf glass">
          <div class="einkauf-kopf-oben">
            <div>
              <h1 class="seite-titel">${G(R(`einkauf.titel`))}</h1>
              <p class="einkauf-meta">${G(b.join(` · `))}</p>
            </div>
            <div class="gesamtsumme-box">
              <span class="gesamtsumme-label">${G(R(`einkauf.gesamtsumme`))}</span>
              <span class="gesamtsumme-wert">${G(q(i))}</span>
            </div>
          </div>

          <div class="einkauf-hinweis" role="note">
            <span>${G(y)}</span>
          </div>

          <div class="einkauf-steuerung">
            <div class="segment-control einkauf-filter" role="tablist" aria-label="${G(R(`einkauf.preisstufeWaehlenAria`))}">
              ${x.map(e=>{let t=o.modus===e;return`
                  <button
                    type="button"
                    class="segment-btn${t?` aktiv`:``}"
                    data-filter-modus="${G(e)}"
                    role="tab"
                    aria-selected="${String(t)}"
                  >${G(Be(e))}</button>
                `}).join(``)}
            </div>

            <button type="button" class="pill-btn csv-btn" data-aktion="csv-export">
              ${W.download(16)}
              <span>${G(R(`einkauf.csvDownload`))}</span>
            </button>
          </div>
        </header>

        <div class="einkauf-raeume">
          ${m}
        </div>
      </div>
    `;for(let t of e.querySelectorAll(`[data-filter-modus]`))t.addEventListener(`click`,()=>{let e=t.dataset.filterModus;e&&e!==o.modus&&(e!==`gemischt`&&(s=e),o={...o,modus:e},ze(o),g())});for(let t of e.querySelectorAll(`[data-artikel-schluessel]`))t.addEventListener(`click`,()=>{let e=t.dataset.artikelSchluessel,n=t.dataset.artikelStufe;e&&n&&(o={modus:`gemischt`,einzeln:{...o.einzeln,[e]:n}},ze(o),g())});for(let t of e.querySelectorAll(`[data-raum-toggle]`))t.addEventListener(`click`,()=>{let e=t.dataset.raumToggle;c.has(e)?c.delete(e):c.add(e);let n=t.closest(`[data-raum-accordion]`),r=n?.querySelector(`.raum-accordion-inhalt`),i=c.has(e);n?.classList.toggle(`offen`,i),t.setAttribute(`aria-expanded`,String(i)),r?.classList.toggle(`hidden`,!i)});e.querySelector(`[data-aktion="csv-export"]`)?.addEventListener(`click`,p)}function _(){r?m():i?h(R(`einkauf.fehler`)):!t||!Array.isArray(t.raeume)||!t.raeume.length?h():g()}return window.addEventListener(`sprachwechsel`,()=>{a&&_()}),{async oeffnen(){if(a=!0,!n&&!r){r=!0,i=!1,m();try{t=await je(`einkaufsliste.json`),n=!0}catch(e){console.error(`Shopping list load failed:`,e),i=!0}finally{r=!1}}a&&_()},schliessen(){a=!1}}}var Ke=[`quer`,`hoch`,`mittel`,`weit`];async function qe(e){if(navigator.clipboard?.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.opacity=`0`,document.body.appendChild(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}function Je(e,t,n=``,r=null){let i=r?` style="--platzhalter-ton:${r};"`:``;return`
    <div class="lazy-bild-slot ${n}" data-lazy-bild="${G(e||``)}" data-lazy-alt="${G(t||``)}"${i}>
      <div class="lazy-bild-platzhalter" aria-hidden="true">
        ${W.bild(26)}
        <span>${G(R(t?`stil.bildVorschau`:`stil.bildPlatzhalter`))}</span>
      </div>
    </div>
  `}function Ye(e,t){let n=null,r=!1,i=!1,a=!1,o=!1,s=null,c=()=>{};function l(){c(),c=()=>{}}function u(){t&&(t.scrollTop=0)}function d(){l(),e.innerHTML=`
      <div class="seite-zustand">
        <div class="seite-zustand-karte glass">
          <div class="spinner dunkel" aria-hidden="true"></div>
          <p class="seite-zustand-text">${G(R(`stil.laedt`))}</p>
        </div>
      </div>
    `}function f(t=R(`stil.platzhalter`)){l(),e.innerHTML=`
      <div class="seite-zustand">
        <div class="seite-zustand-karte glass">
          <div class="seite-zustand-icon">${W.palette(26)}</div>
          <h1 class="seite-zustand-titel">${G(R(`stil.titel`))}</h1>
          <p class="seite-zustand-text">${G(t)}</p>
        </div>
      </div>
    `}function p(){l();let r=Array.isArray(n?.konzepte)?n.konzepte:[];if(!r.length){f();return}let i=Pe(n?.stand),a=z(n,`einleitung`),o=r.map(e=>{let t=z(e,`name`)||``,n=z(e,`untertitel`),r=z(e,`kosten`),i=Array.isArray(e.bilder)?e.bilder[0]:null,a=i?z(i,`beschreibung`):``,o=Array.isArray(e.farben)?e.farben:[],s=o.map(e=>Ne(e?.hex)).find(Boolean)||null,c=o.map(e=>{let t=Ne(e?.hex);return t?`<span class="stil-farbsegment" style="background:${t};" title="${G(z(e,`name`)||t)}"></span>`:``}).join(``);return`
        <article class="stil-karte glass" data-konzept-id="${G(e.id)}" tabindex="0" role="button" aria-label="${G(R(`stil.konzeptOeffnenAria`,{name:t}))}">
          <div class="stil-karte-bild">
            ${Je(i?.datei,a||t,`format-karte`,s)}
            ${r?`<span class="stil-kosten-pill">${G(r)}</span>`:``}
          </div>
          ${c?`<div class="stil-farbleiste" aria-label="${G(R(`stil.farbpalette`))}">${c}</div>`:``}
          <div class="stil-karte-koerper">
            <h2 class="stil-karte-name">${G(t)}</h2>
            ${n?`<p class="stil-karte-untertitel">${G(n)}</p>`:``}
            <span class="stil-karte-link">${G(R(`stil.konzeptAnsehen`))}</span>
          </div>
        </article>
      `}).join(``);e.innerHTML=`
      <div class="seite-innen">
        <header class="seite-kopf">
          <div class="seite-kopf-zeile">
            <h1 class="seite-titel">${G(R(`stil.titel`))}</h1>
            ${i?`<span class="stand-pill">${G(R(`allgemein.stand`,{datum:i}))}</span>`:``}
          </div>
          ${a?`<p class="seite-einleitung">${G(a)}</p>`:``}
        </header>
        <div class="stil-grid">
          ${o}
        </div>
      </div>
    `;for(let t of e.querySelectorAll(`[data-konzept-id]`)){let e=()=>{s=t.dataset.konzeptId,m(),u()};t.addEventListener(`click`,e),t.addEventListener(`keydown`,t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),e())})}c=Fe(e,t)}function m(){l();let r=(Array.isArray(n?.konzepte)?n.konzepte:[]).find(e=>String(e.id)===String(s));if(!r){s=null,p();return}let i=z(r,`name`)||``,a=z(r,`untertitel`),o=z(r,`warum_passend`),d=z(r,`pflege`),f=z(r,`langlebigkeit`),m=z(r,`kosten`),h=Array.isArray(r.bilder)?r.bilder:[],g=Array.isArray(r.farben)?r.farben:[],_=z(r,`materialien`),v=Array.isArray(_)?_:[],y=Array.isArray(r.beispielmoebel)?r.beispielmoebel:[],b=z(r,`vorteile`),x=z(r,`nachteile`),S=Array.isArray(b)?b:[],C=Array.isArray(x)?x:[],w=Array.isArray(r.quellen)?r.quellen:[],T=g.map(e=>Ne(e?.hex)).find(Boolean)||null,E=h.length?`
        <section class="stil-abschnitt">
          <h2 class="abschnitt-titel">${G(R(`stil.moodboard`))}</h2>
          <div class="moodboard-masonry">
            ${h.map((e,t)=>{let n=Ke[t%Ke.length],r=z(e,`beschreibung`),a=[z(e,`quelle`),z(e,`lizenz`)].filter(Boolean).map(G);return`
                <figure class="moodboard-eintrag glass">
                  ${Je(e?.datei,r||i,`format-${n}`,T)}
                  ${r||a.length?`
                    <figcaption class="moodboard-caption">
                      ${r?`<span class="moodboard-beschreibung">${G(r)}</span>`:``}
                      ${a.length?`<span class="moodboard-meta">${a.join(` · `)}</span>`:``}
                    </figcaption>
                  `:``}
                </figure>
              `}).join(``)}
          </div>
        </section>
      `:``,D=g.length?`
        <section class="stil-abschnitt">
          <div class="abschnitt-kopf">
            <h2 class="abschnitt-titel">${G(R(`stil.farbpalette`))}</h2>
            <span class="abschnitt-hinweis">${G(R(`stil.klickenKopieren`))}</span>
          </div>
          <div class="farben-grid">
            ${g.map(e=>{let t=Ne(e?.hex)||`#E6E2DA`,n=(Ne(e?.hex)||String(e?.hex||``)).toUpperCase(),r=z(e,`name`)||R(`stil.farbeFallback`),i=z(e,`rolle`);return`
                <button type="button" class="farbfeld-karte glass" data-kopier-hex="${G(n)}" title="${G(R(`stil.farbcodeKopieren`,{hex:n}))}">
                  <span class="farbfeld-vorschau" style="background:${t};"></span>
                  <span class="farbfeld-info">
                    <span class="farbfeld-name">${G(r)}</span>
                    ${i?`<span class="farbfeld-rolle">${G(i)}</span>`:``}
                    <span class="farbfeld-hex">
                      <span data-hex-text>${G(n)}</span>
                      <span class="farbfeld-kopier-icon" data-hex-icon>${W.kopieren(13)}</span>
                    </span>
                  </span>
                </button>
              `}).join(``)}
          </div>
        </section>
      `:``,O=v.length?`
        <section class="stil-abschnitt">
          <h2 class="abschnitt-titel">${G(R(`stil.materialien`))}</h2>
          <div class="material-chips">
            ${v.map(e=>`<span class="material-chip">${G(e)}</span>`).join(``)}
          </div>
        </section>
      `:``,k=y.length?`
        <section class="stil-abschnitt">
          <h2 class="abschnitt-titel">${G(R(`stil.beispielmoebel`))}</h2>
          <div class="moebel-grid">
            ${y.map(e=>{let t=K(e?.link),n=z(e,`name`)||R(`stil.moebelFallback`);return`
                <article class="moebel-karte glass">
                  <div class="moebel-bild">
                    ${Je(e?.bild,n||R(`stil.beispielmoebel`),`format-moebel`,T)}
                  </div>
                  <div class="moebel-koerper">
                    <h3 class="moebel-name">${G(n)}</h3>
                    <div class="moebel-fuss">
                      <span class="moebel-preis">${e?.preis_eur==null?`—`:G(q(e.preis_eur))}</span>
                      ${t?`
                        <a class="link-pill" href="${G(t)}" target="_blank" rel="noopener noreferrer">
                          <span>${G(R(`stil.ansehen`))}</span>
                          ${W.extern(14)}
                        </a>
                      `:``}
                    </div>
                  </div>
                </article>
              `}).join(``)}
          </div>
        </section>
      `:``,A=S.length||C.length?`
        <section class="stil-abschnitt">
          <h2 class="abschnitt-titel">${G(R(`stil.einordnung`))}</h2>
          <div class="pro-contra-grid">
            <div class="pro-contra-karte glass pro">
              <h3 class="pro-contra-titel">${G(R(`allgemein.vorteile`))}</h3>
              <ul class="pro-contra-liste">
                ${S.map(e=>`<li>${G(e)}</li>`).join(``)}
              </ul>
            </div>
            <div class="pro-contra-karte glass contra">
              <h3 class="pro-contra-titel">${G(R(`allgemein.nachteile`))}</h3>
              <ul class="pro-contra-liste">
                ${C.map(e=>`<li>${G(e)}</li>`).join(``)}
              </ul>
            </div>
          </div>
        </section>
      `:``,j=[{titel:R(`stil.pflege`),wert:d},{titel:R(`stil.langlebigkeit`),wert:f},{titel:R(`stil.kosten`),wert:m}].filter(e=>e.wert),M=j.length?`
        <section class="stil-abschnitt">
          <div class="info-kacheln-grid">
            ${j.map(e=>`
              <div class="info-kachel glass">
                <span class="info-kachel-label">${G(e.titel)}</span>
                <p class="info-kachel-wert">${G(e.wert)}</p>
              </div>
            `).join(``)}
          </div>
        </section>
      `:``,N=w.length?`
        <footer class="stil-quellen">
          <h2 class="quellen-titel">${G(R(`stil.quellen`))}</h2>
          <ul class="quellen-liste">
            ${w.map(e=>{let t=K(e?.url),n=G(z(e,`titel`)||e?.url||R(`stil.quelleFallback`));return t?`<li><a href="${G(t)}" target="_blank" rel="noopener noreferrer">${n} ${W.extern(12)}</a></li>`:`<li><span>${n}</span></li>`}).join(``)}
          </ul>
        </footer>
      `:``;e.innerHTML=`
      <div class="seite-innen">
        <div class="detail-navi">
          <button type="button" class="pill-btn glass" data-aktion="konzept-zurueck">
            ${W.zurueck(17)}
            <span>${G(R(`stil.alleKonzepte`))}</span>
          </button>
        </div>

        <header class="detail-kopf glass">
          <div class="seite-kopf-zeile">
            <h1 class="seite-titel">${G(i)}</h1>
            ${m?`<span class="stand-pill">${G(m)}</span>`:``}
          </div>
          ${a?`<p class="detail-untertitel">${G(a)}</p>`:``}
          ${o?`<p class="detail-warum">${G(o)}</p>`:``}
        </header>

        ${E}
        ${D}
        ${O}
        ${k}
        ${A}
        ${M}
        ${N}
      </div>
    `,e.querySelector(`[data-aktion="konzept-zurueck"]`)?.addEventListener(`click`,()=>{s=null,p(),u()});for(let t of e.querySelectorAll(`[data-kopier-hex]`)){let e=null;t.addEventListener(`click`,async()=>{let n=t.dataset.kopierHex;if(!n||!await qe(n))return;let r=t.querySelector(`[data-hex-text]`),i=t.querySelector(`[data-hex-icon]`);t.classList.add(`kopiert`),r&&(r.textContent=R(`stil.kopiert`)),i&&(i.innerHTML=W.haken(13)),clearTimeout(e),e=setTimeout(()=>{t.classList.remove(`kopiert`),r&&(r.textContent=n),i&&(i.innerHTML=W.kopieren(13))},1500)})}c=Fe(e,t)}function h(){i?d():a?f(R(`stil.fehler`)):!n||!Array.isArray(n.konzepte)||!n.konzepte.length?f():s?m():p()}return window.addEventListener(`sprachwechsel`,()=>{o&&h()}),{async oeffnen(){if(o=!0,!r&&!i){i=!0,a=!1,d();try{n=await je(`konzepte.json`),r=!0}catch(e){console.error(`Style concepts load failed:`,e),a=!0}finally{i=!1}}o&&h()},schliessen(){o=!1,l()},hatDetailOffen(){return!!s},zurueckZurUebersicht(){return s?(s=null,p(),u(),!0):!1}}}function Xe(e){if(!e||typeof e!=`object`)return[];let t=e.raeume;return Array.isArray(t)?t:[]}function Ze(){if(typeof window>`u`)return!1;let e=window.matchMedia?.(`(pointer: coarse)`)?.matches??!1,t=window.innerWidth<=820,n=`ontouchstart`in window||navigator.maxTouchPoints>0;return e||n&&t}function Qe(e,t=null){let n=e,r={gruppe:``,lightmap:``,kollision:!1,begehbar:!1},i=!1,a=!1,o=!1,s=!1;for(;n;){let e=n.userData;if(e&&typeof e==`object`&&(!i&&typeof e.gruppe==`string`&&e.gruppe&&(r.gruppe=e.gruppe,i=!0),!a&&typeof e.lightmap==`string`&&e.lightmap&&(r.lightmap=e.lightmap,a=!0),!o&&typeof e.kollision==`boolean`&&(r.kollision=e.kollision,o=!0),!s&&typeof e.begehbar==`boolean`&&(r.begehbar=e.begehbar,s=!0)),n===t)break;n=n.parent}return r}function $e(e,t,n){if(!Array.isArray(n)||n.length<3)return!1;let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a];if(!Array.isArray(o)||!Array.isArray(s))continue;let c=Number(o[0]),l=Number(o[1]),u=Number(s[0]),d=Number(s[1]);l>t!=d>t&&e<(u-c)*(t-l)/(d-l||1e-9)+c&&(r=!r)}return r}function et(e,t,n){if(!Array.isArray(n))return null;for(let r of n)if($e(e,t,r?.umriss_three_xz))return r;return null}function tt(e){if(!Array.isArray(e)||e.length===0)return null;let t=0,n=0,r=0;for(let i of e)Array.isArray(i)&&i.length>=2&&(t+=Number(i[0])||0,n+=Number(i[1])||0,r++);return r?[t/r,n/r]:null}function nt(e){let t=Number(e);return!Number.isFinite(t)||t<=0?``:`${B(t,{minimumFractionDigits:1,maximumFractionDigits:1})} m²`}function rt(e){return B(Math.max(0,Number(e)||0)/1048576,{minimumFractionDigits:1,maximumFractionDigits:1})}function it(e){return e===`vorher`?R(`variante.vorher`):e===`nachher`?R(`variante.nachher`):String(e).split(/[_-]+/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(` `)}function at(e){let t=document.createElement(`div`);t.className=`lade-backdrop hidden`,t.innerHTML=`
    <div class="lade-karte" role="status" aria-live="polite">
      <div class="lade-pulser">${W.haus(26)}</div>
      <h2 class="lade-titel">${R(`laden.titel`)}</h2>
      <p class="lade-status">${R(`laden.vorbereitung`)}</p>
      <div class="lade-balken-spur">
        <div class="lade-balken-fuellung"></div>
      </div>
      <div class="lade-meta">
        <span class="lade-bytes"></span>
        <span class="lade-prozent">0 %</span>
      </div>
    </div>
  `,e.appendChild(t);let n=t.querySelector(`.lade-titel`),r=t.querySelector(`.lade-status`),i=t.querySelector(`.lade-balken-fuellung`),a=t.querySelector(`.lade-bytes`),o=t.querySelector(`.lade-prozent`),s=null;function c(e,t){return R(`laden.fortschrittMb`,{geladen:rt(e),gesamt:rt(t)})}return a.textContent=c(0,0),{zeigen(e=R(`laden.titel`)){clearTimeout(s),n.textContent=e,r.textContent=R(`laden.vorbereitung`),r.style.color=``,i.style.width=`0%`,a.textContent=c(0,0),o.textContent=`${B(0)} %`,t.classList.remove(`hidden`,`ausblenden`)},aktualisieren({geladen:e=0,gesamt:t=1,status:n=R(`laden.daten`)}){let s=Math.min(1,Math.max(0,e/Math.max(1,t))),l=Math.round(s*100);i.style.width=`${l}%`,o.textContent=`${B(l)} %`,t>1024?a.textContent=c(e,t):a.textContent=``,n&&(r.textContent=n)},verbergen(){t.classList.add(`ausblenden`),clearTimeout(s),s=setTimeout(()=>{t.classList.add(`hidden`)},460)},zeigeFehler(e){r.textContent=e,r.style.color=`var(--danger)`}}}var J=Math.PI/180,ot=180/Math.PI,st=new Map;function ct(e){let t=e||`UTC`;if(st.has(t))return st.get(t);let n;try{n=new Intl.DateTimeFormat(`en-CA`,{timeZone:t,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`})}catch{n=new Intl.DateTimeFormat(`en-CA`,{timeZone:`UTC`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`})}return st.set(t,n),n}function lt(e,t){let n=ct(t).formatToParts(new Date(e)),r={};for(let e of n)e.type!==`literal`&&(r[e.type]=Number(e.value));return{jahr:r.year,monat:r.month,tag:r.day,stunde:(r.hour||0)%24,minute:r.minute||0,sekunde:r.second||0}}function ut(e,t){let n=lt(e,t);return Date.UTC(n.jahr,n.monat-1,n.tag,n.stunde,n.minute,n.sekunde)-Math.floor(e/1e3)*1e3}function dt(e,t,n){let r=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||``)),i=new Date,a=r?Number(r[1]):i.getUTCFullYear(),o=r?Number(r[2]):i.getUTCMonth()+1,s=r?Number(r[3]):i.getUTCDate(),c=Math.max(0,Math.min(1440,Number(t)||0)),l=Math.round(c*60),u=Math.floor(l/3600),d=Math.floor(l%3600/60),f=l%60,p=Date.UTC(a,o-1,s,u,d,f),m=ut(p-ut(p,n),n);return new Date(p-m)}function ft(e){let t=lt(Date.now(),e);return{datumStr:`${String(t.jahr).padStart(4,`0`)}-${String(t.monat).padStart(2,`0`)}-${String(t.tag).padStart(2,`0`)}`,minuten:t.stunde*60+t.minute}}function pt(e){return ft(e).datumStr}function mt(e){let t=Math.max(0,Math.min(1440,Math.round(Number(e)||0))),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function ht(e){let t=((e instanceof Date?e.getTime():Number(e))/864e5+2440587.5-2451545)/36525,n=((280.46646+t*(36000.76983+3032e-7*t))%360+360)%360,r=(357.52911+t*(35999.05029-1537e-7*t))*J,i=.016708634-t*(42037e-9+1.267e-7*t),a=n+(Math.sin(r)*(1.914602-t*(.004817+14e-6*t))+Math.sin(2*r)*(.019993-101e-6*t)+Math.sin(3*r)*289e-6),o=125.04-1934.136*t,s=a-.00569-.00478*Math.sin(o*J),c=(23+(26+(21.448-t*(46.815+t*(59e-5-t*.001813)))/60)/60+.00256*Math.cos(o*J))*J,l=Math.sin(c)*Math.sin(s*J),u=Math.asin(Math.max(-1,Math.min(1,l))),d=Math.tan(c/2),f=d*d,p=n*J;return{dec:u,zeitgleichung:4*ot*(f*Math.sin(2*p)-2*i*Math.sin(r)+4*i*f*Math.sin(r)*Math.cos(2*p)-.5*f*f*Math.sin(4*p)-1.25*i*i*Math.sin(2*r))}}function gt(e,t,n){let r=e instanceof Date?e:new Date(e),{dec:i,zeitgleichung:a}=ht(r),o=(((r.getUTCHours()*60+r.getUTCMinutes()+r.getUTCSeconds()/60+r.getUTCMilliseconds()/6e4+a+4*n)%1440+1440)%1440/4-180)*J,s=t*J,c=Math.sin(s),l=Math.cos(s),u=Math.sin(i),d=Math.cos(i),f=Math.cos(o),p=Math.sin(o),m=Math.max(-1,Math.min(1,c*u+l*d*f)),h=90-Math.acos(m)*ot,g=l*u-c*d*f,_=-d*p;return{azimutGrad:(Math.atan2(_,g)*ot+360)%360,hoeheGrad:h}}function _t(e,t,n,r){let i=dt(e,720,r),a=t*J,o=Math.cos(90.833*J);function s(e){let t=i,s=null;for(let r=0;r<2;r++){let{dec:r,zeitgleichung:c}=ht(t),l=(o-Math.sin(a)*Math.sin(r))/(Math.cos(a)*Math.cos(r));if(!Number.isFinite(l)||l>1||l<-1)return null;let u=Math.acos(l)*ot,d=720-4*n-c+(e?-4*u:4*u);s=Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())+d*6e4,t=new Date(s)}let c=lt(s,r);return mt(c.stunde*60+c.minute)}return{aufgang:s(!0),untergang:s(!1)}}function vt(e,t,n=null){let r=Array.isArray(n?.nord)?n.nord:[0,0,1],i=Array.isArray(n?.ost)?n.ost:[-1,0,0],a=Math.hypot(Number(r[0])||0,Number(r[1])||0,Number(r[2])||0)||1,o=Math.hypot(Number(i[0])||0,Number(i[1])||0,Number(i[2])||0)||1,s=(Number(r[0])||0)/a,c=(Number(r[1])||0)/a,l=(Number(r[2])||0)/a,u=(Number(i[0])||0)/o,d=(Number(i[1])||0)/o,f=(Number(i[2])||0)/o,p=e*J,m=t*J,h=Math.cos(m),g=Math.sin(m),_=Math.cos(p),v=Math.sin(p),y=h*(_*s+v*u),b=h*(_*c+v*d)+g,x=h*(_*l+v*f),S=Math.hypot(y,b,x)||1;return[y/S,b/S,x/S]}function yt(e,t){let n=document.createElement(`div`);n.className=`joystick-zone hidden`,n.setAttribute(`aria-label`,R(`ego.joystickAria`));let r=()=>{n.setAttribute(`aria-label`,R(`ego.joystickAria`))};window.addEventListener(`sprachwechsel`,r);let i=document.createElement(`div`);i.className=`joystick-knopf`,n.appendChild(i),e.appendChild(n);let a=null,o=0,s=0;function c(e,n){let r=e-o,a=n-s,c=Math.hypot(r,a);if(c>36){let e=36/c;r*=e,a*=e}i.style.transform=`translate3d(${r}px, ${a}px, 0)`,t(r/36,-a/36)}function l(){a=null,i.style.transform=`translate3d(0, 0, 0)`,t(0,0)}n.addEventListener(`pointerdown`,e=>{if(a!==null)return;e.preventDefault(),e.stopPropagation(),a=e.pointerId,n.setPointerCapture?.(e.pointerId);let t=n.getBoundingClientRect();o=t.left+t.width/2,s=t.top+t.height/2,c(e.clientX,e.clientY)}),n.addEventListener(`pointermove`,e=>{e.pointerId===a&&(e.preventDefault(),e.stopPropagation(),c(e.clientX,e.clientY))});let u=e=>{e.pointerId===a&&(e.preventDefault(),e.stopPropagation(),l())};return n.addEventListener(`pointerup`,u),n.addEventListener(`pointercancel`,u),{setzeSichtbar(e){n.classList.toggle(`hidden`,!e),e||l()},entfernen(){window.removeEventListener(`sprachwechsel`,r),l(),n.remove()}}}var bt=[`guenstig`,`mittel`,`premium`];function xt(e,t){let n=R(`kompass.richtungen`).split(`,`),r=(Math.round(Number(e)||0)%360+360)%360,i=Math.round(r/22.5)%16,a=St(r-(Number(t)||0)),o=a===0?``:` (${a>0?`+`:`−`}${Math.abs(a)}°)`;return`${r}° ${n[i]||``}${o}`}function St(e){let t=((Math.round(Number(e)||0)+180)%360+360)%360-180;return t===-180&&e>0&&(t=180),t}function Ct(e){let t=Math.round(Number(e)||0);return t===0?`0°`:`${t>0?`+`:`−`}${Math.abs(t)}°`}function wt(e){return e?e===`Tuerklingel`?R(`kamera.typTuerklingel`):e===`Weitwinkel`?R(`kamera.typWeitwinkel`):e===`Bullet`?R(`kamera.typBullet`):e===`Turret`?R(`kamera.typTurret`):String(e):``}function Tt(e){if(!e)return`—`;let t=Number(e.hfov_grad),n=Number(e.vfov_grad),r=e.dfov_grad==null?NaN:Number(e.dfov_grad),i=[];Number.isFinite(t)&&i.push(`${B(t)}° H`),Number.isFinite(n)&&i.push(`${B(n)}° V`);let a=i.join(` × `)||`—`;return Number.isFinite(r)&&(a+=` (${B(r)}° D)`),a}function Et(e,t={}){let n=null,r=!1,i=null,a=null,o=null,s=new Map,c=document.createElement(`div`);c.className=`kamera-marker-ebene hidden`,c.setAttribute(`aria-label`,R(`kamera.positionenAria`));let l=document.createElement(`div`);l.className=`kamera-vorschau-overlay hidden`,l.innerHTML=`
    <div class="kamera-rahmen-ebene" aria-hidden="true">
      <div class="kamera-rahmen-box">
        <span class="kamera-rahmen-ecke ol"></span>
        <span class="kamera-rahmen-ecke or"></span>
        <span class="kamera-rahmen-ecke ul"></span>
        <span class="kamera-rahmen-ecke ur"></span>
        <div class="kamera-rahmen-meta" data-element="vorschau-rahmen-meta">16:9</div>
      </div>
    </div>
    <div class="kamera-vorschau-banner glass" role="region" data-element="vorschau-banner" aria-label="${G(R(`kamera.vorschauAria`))}">
      <div class="kamera-vorschau-text">
        <div class="kamera-vorschau-titel-zeile">
          <span class="kamera-vorschau-punkt" aria-hidden="true"></span>
          <strong class="kamera-vorschau-titel" data-element="vorschau-titel">${G(R(`kamera.vorschauTitel`))}</strong>
          <span class="kamera-nachtsicht-badge hidden" data-element="nachtsicht-badge">${G(R(`kamera.nachtsicht`))}</span>
        </div>
        <div class="kamera-vorschau-sub" data-element="vorschau-sub"></div>
      </div>
      <div class="kamera-vorschau-aktionen">
        <button type="button" class="pill-btn glass kamera-vorschau-anpassen" data-aktion="vorschau-anpassen">
          ${W.kamera(16)}<span data-element="vorschau-anpassen-text">${G(R(`kamera.anpassen`))}</span>
        </button>
        <button type="button" class="pill-btn akzent" data-aktion="vorschau-zurueck">
          ${W.zurueck(17)}<span data-element="vorschau-zurueck-text">${G(R(`kamera.zurueck`))}</span>
        </button>
      </div>
    </div>
  `;let u=document.createElement(`div`);u.className=`kamera-panel-backdrop hidden`;let d=document.createElement(`aside`);d.className=`kamera-panel glass geschlossen`,d.setAttribute(`aria-label`,R(`kamera.detailsAria`)),d.setAttribute(`aria-hidden`,`true`),d.innerHTML=`
    <div class="sheet-griff kamera-sheet-griff"></div>
    <div class="kamera-panel-kopf">
      <div class="kamera-panel-titel-gruppe">
        <h2 class="kamera-panel-titel" data-element="panel-titel">${G(R(`kamera.titel`))}</h2>
        <span class="kamera-typ-badge hidden" data-element="panel-typ"></span>
      </div>
      <button type="button" class="icon-btn" data-aktion="panel-schliessen" aria-label="${G(R(`kamera.schliessenAria`))}">
        ${W.schliessen(19)}
      </button>
    </div>
    <div class="kamera-panel-inhalt" data-element="panel-inhalt"></div>
    <footer class="kamera-panel-fuss" data-element="panel-fuss"></footer>
  `;let f=e.firstChild;e.insertBefore(c,f),e.appendChild(l),e.appendChild(u),e.appendChild(d);let p={vorschauBanner:l.querySelector(`[data-element="vorschau-banner"]`),vorschauTitel:l.querySelector(`[data-element="vorschau-titel"]`),vorschauAnpassenText:l.querySelector(`[data-element="vorschau-anpassen-text"]`),vorschauZurueckText:l.querySelector(`[data-element="vorschau-zurueck-text"]`),vorschauSub:l.querySelector(`[data-element="vorschau-sub"]`),vorschauRahmenMeta:l.querySelector(`[data-element="vorschau-rahmen-meta"]`),nachtsichtBadge:l.querySelector(`[data-element="nachtsicht-badge"]`),panelSchliessenBtn:d.querySelector(`[data-aktion="panel-schliessen"]`),panelTitel:d.querySelector(`[data-element="panel-titel"]`),panelTyp:d.querySelector(`[data-element="panel-typ"]`),panelInhalt:d.querySelector(`[data-element="panel-inhalt"]`),panelFuss:d.querySelector(`[data-element="panel-fuss"]`)};for(let e of[d,l])for(let t of[`mousedown`,`pointerdown`,`touchstart`])e.addEventListener(t,e=>e.stopPropagation(),{passive:!0});p.panelSchliessenBtn?.addEventListener(`click`,()=>{t.onPanelSchliessen?.()}),u.addEventListener(`click`,()=>{t.onPanelSchliessen?.()}),l.querySelector(`[data-aktion="vorschau-zurueck"]`)?.addEventListener(`click`,()=>{t.onVorschauBeenden?.()}),l.querySelector(`[data-aktion="vorschau-anpassen"]`)?.addEventListener(`click`,()=>{n?.vorschauId&&(n.ausgewaehlteId===n.vorschauId?t.onPanelSchliessen?.():t.onKameraWaehlen?.(n.vorschauId))});function m(){let e=n?.positionen||[],r=new Set(e.map(e=>e.id));for(let[e,t]of s.entries())r.has(e)||(t.remove(),s.delete(e));for(let n of e){let e=z(n,`name`)||n.name||``,r=R(`kamera.titelMitName`,{name:e}),i=s.get(n.id);if(i){i.setAttribute(`aria-label`,r),i.title=r;let t=i.querySelector(`.kamera-marker-label`);t&&(t.textContent=e)}else{i=document.createElement(`button`),i.type=`button`,i.className=`kamera-marker hidden`,i.dataset.kameraId=n.id,i.setAttribute(`aria-label`,r),i.title=r,i.innerHTML=`
          <span class="kamera-marker-kreis">${W.kamera(18)}</span>
          <span class="kamera-marker-label">${G(e)}</span>
        `;for(let e of[`mousedown`,`pointerdown`,`touchstart`])i.addEventListener(e,e=>{e.stopPropagation()},{passive:!0});i.addEventListener(`click`,e=>{e.stopPropagation(),t.onKameraWaehlen?.(n.id)}),c.appendChild(i),s.set(n.id,i)}}}function h(e,t,n){let r=[],i=new Set;for(let t of bt){i.add(t);let n=e.filter(e=>e.stufe===t);n.length&&r.push({titel:R(`stufe.${t}`),modelle:n})}let a=e.filter(e=>!i.has(e.stufe));return a.length&&r.push({titel:R(`kamera.weitere`),modelle:a}),r.map(e=>{let r=e.modelle.map(e=>{let r=e.id===n?R(`kamera.vorschlagSuffix`):``,i=Number.isFinite(Number(e.preis_eur))?` · ${q(e.preis_eur)}`:``,a=e.id===t?` selected`:``,o=z(e,`name`)||e.name||``;return`<option value="${G(e.id)}"${a}>${G(o)}${G(i)}${G(r)}</option>`}).join(``);return`<optgroup label="${G(e.titel)}">${r}</optgroup>`}).join(``)}function g(e){if(!e)return`<p class="leer-hinweis">${G(R(`kamera.keinModell`))}</p>`;let t=K(e.link),n=K(e.datenblatt_url),r=e.link_ok===!1,i=z(e,`vorteile`),a=z(e,`nachteile`),o=Array.isArray(i)?i:[],s=Array.isArray(a)?a:[],c=z(e,`shop`);return`
      <dl class="kamera-datenblatt">
        ${[[R(`kamera.feldAufloesung`),z(e,`aufloesung`)],[R(`kamera.feldSichtfeld`),Tt(e)],[R(`kamera.feldNachtsicht`),z(e,`nachtsicht`)],[R(`kamera.feldStrom`),z(e,`strom`)],[R(`kamera.feldSpeicher`),z(e,`speicher`)],[R(`kamera.feldHomeAssistant`),z(e,`home_assistant`)],[R(`kamera.feldSchutzklasse`),z(e,`schutzklasse`)],[R(`kamera.feldPreis`),`${q(e.preis_eur)}${c?` (${c})`:``}`]].map(([e,t])=>`
          <div class="kamera-daten-zeile">
            <dt>${G(e)}</dt>
            <dd>${G(t||`—`)}</dd>
          </div>
        `).join(``)}
      </dl>

      ${t||n?`
        <div class="kamera-links">
          ${t?`
            <div class="kamera-link-gruppe">
              <a
                class="link-pill${r?` warnung`:``}"
                href="${G(t)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>${G(R(`kamera.shopLink`))}</span>${W.extern(14)}
              </a>
              ${r?`<span class="link-pruefen-hinweis">${W.warnung(13)}<span>${G(R(`allgemein.linkPruefen`))}</span></span>`:``}
            </div>
          `:``}
          ${n?`
            <a
              class="link-pill"
              href="${G(n)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${G(R(`kamera.datenblatt`))}</span>${W.extern(14)}
            </a>
          `:``}
        </div>
      `:``}

      ${o.length||s.length?`
        <div class="kamera-pro-contra">
          ${o.length?`
            <div class="kamera-pc-block pro">
              <h4>${G(R(`allgemein.vorteile`))}</h4>
              <ul>${o.map(e=>`<li>${G(e)}</li>`).join(``)}</ul>
            </div>
          `:``}
          ${s.length?`
            <div class="kamera-pc-block contra">
              <h4>${G(R(`allgemein.nachteile`))}</h4>
              <ul>${s.map(e=>`<li>${G(e)}</li>`).join(``)}</ul>
            </div>
          `:``}
        </div>
      `:``}
    `}function _(){!n||!n.hatDaten?p.panelFuss.textContent=``:p.panelFuss.innerHTML=`
      <span class="kamera-summe-label">${G(se(`kamera.alleSumme`,n.gesamtAnzahl))}</span>
      <strong class="kamera-summe-wert">${G(R(`kamera.caPreis`,{preis:q(n.gesamtPreisEur)}))}</strong>
    `}function v(){let t=!!n?.vorschauId;if(l.classList.toggle(`hidden`,!t),e.classList.toggle(`kamera-vorschau-aktiv`,t),!t)return;let i=n.positionen.find(e=>e.id===n.vorschauId),a=i?.modell;if(i){let e=[z(i,`name`)||i.name],t=a?z(a,`name`)||a.name:``;t&&e.push(t),a&&e.push(Tt(a)),p.vorschauSub.textContent=e.join(` · `);let n=a?z(a,`aufloesung`):``;p.vorschauRahmenMeta.textContent=n?`16:9 · ${n}`:`16:9`}p.nachtsichtBadge.classList.toggle(`hidden`,!r)}function y(e){let t=St(e.gierGrad-e.gier_grad),r=p.panelInhalt.querySelector(`[data-kamera-gier-wert]`),i=p.panelInhalt.querySelector(`[data-kamera-gier]`),a=p.panelInhalt.querySelector(`[data-kamera-neigung-wert]`),o=p.panelInhalt.querySelector(`[data-kamera-neigung]`),s=p.panelInhalt.querySelector(`[data-kamera-reichweite-wert]`),c=p.panelInhalt.querySelector(`[data-kamera-reichweite]`);r&&(r.textContent=xt(e.gierGrad,e.gier_grad)),i&&Number(i.value)!==t&&(i.value=String(t));let l=Math.round(e.neigungGrad);a&&(a.textContent=Ct(l)),o&&Number(o.value)!==l&&(o.value=String(l));let u=Math.round(n.reichweiteM);s&&(s.textContent=`${u} m`),c&&Number(c.value)!==u&&(c.value=String(u))}function b(e){let r=St(e.gierGrad-e.gier_grad),i=Math.round(e.neigungGrad),a=Math.round(n.reichweiteM),o=n.vorschauId===e.id,s=n.stand?Pe(n.stand):``,c=s?R(`allgemein.stand`,{datum:s}):``,l=z(e,`name`)||e.name||``,u=z(e,`warum`)||``,d=z(n.daten,`hinweis`)??n.hinweis??``;p.panelTitel.textContent=R(`kamera.titelMitName`,{name:l});let f=wt(e.modell_vorschlag_typ);f?(p.panelTyp.textContent=f,p.panelTyp.classList.remove(`hidden`)):p.panelTyp.classList.add(`hidden`),p.panelInhalt.innerHTML=`
      <div class="kamera-panel-sektion">
        <button type="button" class="primaer-btn kamera-vorschau-btn" data-kamera-aktion="vorschau">
          ${o?W.zurueck(18):W.auge(18)}
          <span>${G(R(o?`kamera.vorschauBeenden`:`kamera.vorschauStarten`))}</span>
        </button>
      </div>

      ${u?`
        <div class="kamera-panel-sektion">
          <p class="kamera-warum">${G(u)}</p>
        </div>
      `:``}

      <div class="kamera-panel-sektion">
        <div class="kamera-sektion-kopf">
          <h3 class="kamera-sektion-titel">${G(R(`kamera.ausrichtungTitel`))}</h3>
          <button type="button" class="kamera-reset-btn" data-kamera-aktion="zuruecksetzen">
            ${W.zuruecksetzen(14)}<span>${G(R(`kamera.zuruecksetzen`))}</span>
          </button>
        </div>

        <div class="kamera-regler-gruppe">
          <div class="licht-zeit-kopf">
            <span>${G(R(`kamera.schwenken`))}</span>
            <span class="licht-zeit-anzeige" data-kamera-gier-wert>${G(xt(e.gierGrad,e.gier_grad))}</span>
          </div>
          <input
            type="range"
            class="zeit-regler"
            min="-180"
            max="180"
            step="1"
            value="${r}"
            aria-label="${G(R(`kamera.schwenken`))}"
            data-kamera-gier
          >
        </div>

        <div class="kamera-regler-gruppe">
          <div class="licht-zeit-kopf">
            <span>${G(R(`kamera.neigen`))}</span>
            <span class="licht-zeit-anzeige" data-kamera-neigung-wert>${G(Ct(i))}</span>
          </div>
          <input
            type="range"
            class="zeit-regler"
            min="-60"
            max="10"
            step="1"
            value="${i}"
            aria-label="${G(R(`kamera.neigen`))}"
            data-kamera-neigung
          >
        </div>

        <div class="kamera-regler-gruppe">
          <div class="licht-zeit-kopf">
            <span>${G(R(`kamera.reichweite`))}</span>
            <span class="licht-zeit-anzeige" data-kamera-reichweite-wert>${a} m</span>
          </div>
          <input
            type="range"
            class="zeit-regler"
            min="4"
            max="25"
            step="1"
            value="${a}"
            aria-label="${G(R(`kamera.reichweiteAria`))}"
            data-kamera-reichweite
          >
        </div>
      </div>

      <div class="kamera-panel-sektion">
        <label class="kamera-sektion-titel" for="kamera-modell-select">${G(R(`kamera.modellLabel`))}</label>
        <select id="kamera-modell-select" class="kamera-select" data-kamera-modell>
          ${h(n.modelle,e.modellId,e.vorschlagModellId)}
        </select>
        ${g(e.modell)}
      </div>

      ${d||c?`
        <p class="kamera-meta-hinweis">
          ${c?`<strong>${G(c)}:</strong> `:``}${G(d)}
        </p>
      `:``}
    `,p.panelInhalt.querySelector(`[data-kamera-aktion="vorschau"]`)?.addEventListener(`click`,()=>{n?.vorschauId===e.id?t.onVorschauBeenden?.():t.onVorschauStarten?.(e.id)}),p.panelInhalt.querySelector(`[data-kamera-aktion="zuruecksetzen"]`)?.addEventListener(`click`,()=>{t.onZuruecksetzen?.(e.id)}),p.panelInhalt.querySelector(`[data-kamera-gier]`)?.addEventListener(`input`,n=>{let r=Number(n.target.value)||0,i=((e.gier_grad+r)%360+360)%360;t.onAusrichtungChange?.(e.id,i,void 0)}),p.panelInhalt.querySelector(`[data-kamera-neigung]`)?.addEventListener(`input`,n=>{t.onAusrichtungChange?.(e.id,void 0,Number(n.target.value))}),p.panelInhalt.querySelector(`[data-kamera-reichweite]`)?.addEventListener(`input`,e=>{t.onReichweiteChange?.(Number(e.target.value))}),p.panelInhalt.querySelector(`[data-kamera-modell]`)?.addEventListener(`change`,n=>{t.onModellChange?.(e.id,n.target.value)})}return{setzeZustand(e){n=e;let t=!!n?.hatDaten,r=t&&!!n.sichtbar&&!n.vorschauId;c.classList.toggle(`hidden`,!r),m(),v(),_();let s=t&&n.sichtbar&&n.ausgewaehlteId&&n.positionen.find(e=>e.id===n.ausgewaehlteId)||null;s?(d.classList.remove(`geschlossen`),d.setAttribute(`aria-hidden`,`false`),u.classList.remove(`hidden`),i!==s.id||a!==s.modellId||o!==n.vorschauId?(b(s),i!==s.id&&(p.panelInhalt.scrollTop=0),i=s.id,a=s.modellId,o=n.vorschauId):y(s)):(d.classList.add(`geschlossen`),d.setAttribute(`aria-hidden`,`true`),u.classList.add(`hidden`),i=null,a=null,o=null)},aktualisiereSprache(){if(c.setAttribute(`aria-label`,R(`kamera.positionenAria`)),p.vorschauBanner?.setAttribute(`aria-label`,R(`kamera.vorschauAria`)),p.vorschauTitel&&(p.vorschauTitel.textContent=R(`kamera.vorschauTitel`)),p.nachtsichtBadge&&(p.nachtsichtBadge.textContent=R(`kamera.nachtsicht`)),p.vorschauAnpassenText&&(p.vorschauAnpassenText.textContent=R(`kamera.anpassen`)),p.vorschauZurueckText&&(p.vorschauZurueckText.textContent=R(`kamera.zurueck`)),d.setAttribute(`aria-label`,R(`kamera.detailsAria`)),p.panelSchliessenBtn?.setAttribute(`aria-label`,R(`kamera.schliessenAria`)),m(),v(),_(),n?.hatDaten&&n.sichtbar&&n.ausgewaehlteId){let e=n.positionen.find(e=>e.id===n.ausgewaehlteId);e&&b(e)}else p.panelTitel&&(p.panelTitel.textContent=R(`kamera.titel`))},setzeNachtsichtAktiv(e){let t=!!e;t!==r&&(r=t,p.nachtsichtBadge.classList.toggle(`hidden`,!r))},aktualisiereMarkerPositionen(e){if(!e||!e.length)for(let e of s.values())e.classList.add(`hidden`);else for(let t of e){let e=s.get(t.id);e&&(t.sichtbar?(e.classList.remove(`hidden`),e.classList.toggle(`aktiv`,!!t.aktiv),e.style.transform=`translate3d(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px, 0) translate(-50%, -50%)`):e.classList.add(`hidden`))}},istPanelOffen(){return!d.classList.contains(`geschlossen`)},istVorschauAktiv(){return!!n?.vorschauId}}}function Dt(e){return e?String(e.kuerzel||e.name||``):``}function Ot(e,t){let n=Ze(),r=`3d`,i=`aussen`,a=!1,o=!0,s=null,c=null,l=null,u={},d={gruppen:{},puppenhaus:!1},f={datumStr:``,uhrzeitMin:900,tageslaufAktiv:!1,lichtModus:`realistisch`,helligkeitBlenden:0,hatHausOffen:!0,aufgang:null,untergang:null},p=[],m=[],h=``,g=!1,_=!1;e.innerHTML=`
    <main class="seiten-ansicht hidden" data-element="seiten-ansicht" aria-live="polite">
      <div class="seiten-inhalt" data-element="seiten-inhalt"></div>
    </main>

    <header class="hud-oben">
      <div class="hud-oben-links">
        <button type="button" class="icon-btn glass desktop-nur" data-aktion="panel-toggle" data-i18n-title="hud.seitenleisteTitel" data-i18n-aria="hud.seitenleisteAria">
          ${W.menue(19)}
        </button>
        <nav class="segment-control glass ansicht-nav desktop-nur" data-element="ansicht-nav" role="tablist" data-i18n-aria="hud.bereicheAria">
          <button type="button" class="segment-btn aktiv" data-ansicht-ziel="3d" role="tab" aria-selected="true">
            ${W.wuerfel(15)}<span data-i18n="nav.dreiD"></span>
          </button>
          <button type="button" class="segment-btn" data-ansicht-ziel="stil" role="tab" aria-selected="false">
            ${W.palette(15)}<span data-i18n="nav.stil"></span>
          </button>
          <button type="button" class="segment-btn" data-ansicht-ziel="einkauf" role="tab" aria-selected="false">
            ${W.einkauf(15)}<span data-i18n="nav.einkauf"></span>
          </button>
        </nav>
        <div class="segment-control glass" data-element="varianten" role="tablist" data-i18n-aria="hud.variantenAria"></div>
      </div>

      <div class="hud-oben-mitte">
        <div class="raum-anzeige glass hidden" data-element="raum-anzeige" aria-live="polite">
          <span class="raum-anzeige-punkt"></span>
          <span data-element="raum-anzeige-name"></span>
          <span class="raum-anzeige-flaeche" data-element="raum-anzeige-flaeche"></span>
        </div>
        <div class="ego-hinweis hidden" data-element="ego-hinweis" data-i18n="ego.hinweis"></div>
      </div>

      <div class="hud-oben-rechts">
        <div class="segment-control glass mobil-nur mobil-seiten-nav" role="navigation" data-i18n-aria="hud.seitenAria">
          <button type="button" class="segment-btn" data-ansicht-ziel="stil">
            ${W.palette(15)}<span data-i18n="nav.stil"></span>
          </button>
          <button type="button" class="segment-btn" data-ansicht-ziel="einkauf">
            ${W.einkauf(15)}<span data-i18n="nav.einkauf"></span>
          </button>
        </div>
        <button type="button" class="pill-btn akzent glass hidden" data-aktion="zurueck-aussen">
          ${W.zurueck(17)}
          <span data-i18n="ego.zurueckAussen"></span>
        </button>
        <button type="button" class="icon-btn glass desktop-nur" data-aktion="vollbild" data-i18n-title="hud.vollbildTitel" data-i18n-aria="hud.vollbildAria">
          ${W.vollbild(19)}
        </button>
        <button type="button" class="icon-btn glass desktop-nur" data-aktion="hilfe" data-i18n-title="hud.hilfeTitel" data-i18n-aria="hud.hilfeAria">
          ${W.hilfe(19)}
        </button>
        <button type="button" class="icon-btn glass desktop-nur" data-aktion="einstellungen" data-i18n-title="hud.einstellungenTitel" data-i18n-aria="hud.einstellungenAria">
          ${W.einstellungen(19)}
        </button>
      </div>
    </header>

    <div class="fadenkreuz hidden" data-element="fadenkreuz"></div>

    <aside class="seitenpanel glass" data-element="seitenpanel" data-i18n-aria="panel.steuerungAria">
      <section class="panel-abschnitt">
        <h2 class="panel-ueberschrift" data-i18n="panel.ansicht"></h2>
        <div class="modus-schalter">
          <button type="button" class="modus-btn aktiv" data-aktion="modus-aussen">
            ${W.aussen(17)}<span data-i18n="modus.aussen"></span>
          </button>
          <button type="button" class="modus-btn" data-aktion="modus-ego">
            ${W.gehen(17)}<span data-i18n="modus.begehen"></span>
          </button>
        </div>
      </section>

      <section class="panel-abschnitt" data-element="desktop-ebenen-abschnitt">
        <h2 class="panel-ueberschrift" data-i18n="panel.ebenen"></h2>
        <div class="ebenen-liste" data-element="desktop-ebenen"></div>
        <button type="button" class="puppenhaus-btn" data-aktion="puppenhaus">
          ${W.puppenhaus(17)}<span data-i18n="ebenen.puppenhaus"></span>
        </button>
      </section>

      <section class="panel-abschnitt" data-element="desktop-licht-abschnitt">
        <h2 class="panel-ueberschrift">
          <span data-i18n="licht.titel"></span>
          <span class="licht-zeit-anzeige" data-licht-zeit>15:00</span>
        </h2>
        <div data-element="desktop-licht"></div>
      </section>

      <section class="panel-abschnitt dehnbar">
        <h2 class="panel-ueberschrift">
          <span data-i18n="panel.bereiche"></span>
          <span data-element="zimmer-anzahl"></span>
        </h2>
        <div class="raum-liste" data-element="desktop-zimmer"></div>
      </section>
    </aside>

    <button type="button" class="kompass glass" data-aktion="kompass" data-i18n-title="kompass.titel" data-i18n-aria="kompass.aria">
      <div class="kompass-rose" data-element="kompass-rose">${W.kompassNadel(R(`kompass.nordBuchstabe`))}</div>
    </button>

    <nav class="mobil-leiste glass" data-i18n-aria="hud.navigationAria">
      <button type="button" class="mobil-tab mobil-3d-tab aktiv" data-aktion="mobil-modus">
        <span data-element="mobil-modus-icon">${W.gehen(19)}</span>
        <span data-element="mobil-modus-label"></span>
      </button>
      <button type="button" class="mobil-tab mobil-3d-tab" data-aktion="sheet-ebenen">
        ${W.ebenen(19)}<span data-i18n="mobil.ebenen"></span>
      </button>
      <button type="button" class="mobil-tab mobil-3d-tab" data-aktion="sheet-licht">
        ${W.sonne(19)}<span data-i18n="mobil.licht"></span>
      </button>
      <button type="button" class="mobil-tab mobil-3d-tab" data-aktion="sheet-zimmer">
        ${W.zimmer(19)}<span data-i18n="mobil.bereiche"></span>
      </button>
      <button type="button" class="mobil-tab mobil-3d-tab" data-aktion="puppenhaus">
        ${W.puppenhaus(19)}<span data-i18n="mobil.schnitt"></span>
      </button>
      <button type="button" class="mobil-tab mobil-seite-tab" data-ansicht-ziel="3d">
        ${W.wuerfel(19)}<span data-i18n="nav.dreiD"></span>
      </button>
      <button type="button" class="mobil-tab mobil-seite-tab" data-ansicht-ziel="stil">
        ${W.palette(19)}<span data-i18n="nav.stil"></span>
      </button>
      <button type="button" class="mobil-tab mobil-seite-tab" data-ansicht-ziel="einkauf">
        ${W.einkauf(19)}<span data-i18n="nav.einkauf"></span>
      </button>
      <button type="button" class="mobil-tab" data-aktion="sheet-mehr">
        ${W.einstellungen(19)}<span data-i18n="mobil.mehr"></span>
      </button>
    </nav>

    <div class="bottom-sheet-backdrop hidden" data-element="sheet-backdrop"></div>
    <section class="bottom-sheet geschlossen" data-element="bottom-sheet" aria-hidden="true">
      <div class="sheet-griff"></div>
      <div class="sheet-kopf">
        <h2 class="sheet-titel" data-element="sheet-titel"></h2>
        <button type="button" class="icon-btn" data-aktion="sheet-schliessen" data-i18n-aria="allgemein.schliessen">
          ${W.schliessen(19)}
        </button>
      </div>
      <div class="sheet-inhalt" data-element="sheet-inhalt"></div>
    </section>

    <div class="modal-backdrop hidden" data-element="modal-backdrop">
      <div class="modal-karte" role="dialog" aria-modal="true" data-element="modal-karte"></div>
    </div>
  `;let v={seitenAnsicht:e.querySelector(`[data-element="seiten-ansicht"]`),seitenInhalt:e.querySelector(`[data-element="seiten-inhalt"]`),varianten:e.querySelector(`[data-element="varianten"]`),raumAnzeige:e.querySelector(`[data-element="raum-anzeige"]`),raumAnzeigeName:e.querySelector(`[data-element="raum-anzeige-name"]`),raumAnzeigeFlaeche:e.querySelector(`[data-element="raum-anzeige-flaeche"]`),egoHinweis:e.querySelector(`[data-element="ego-hinweis"]`),fadenkreuz:e.querySelector(`[data-element="fadenkreuz"]`),zurueckBtn:e.querySelector(`[data-aktion="zurueck-aussen"]`),vollbildBtn:e.querySelector(`[data-aktion="vollbild"]`),seitenpanel:e.querySelector(`[data-element="seitenpanel"]`),modusAussenBtn:e.querySelector(`[data-aktion="modus-aussen"]`),modusEgoBtn:e.querySelector(`[data-aktion="modus-ego"]`),desktopEbenenAbschnitt:e.querySelector(`[data-element="desktop-ebenen-abschnitt"]`),desktopEbenen:e.querySelector(`[data-element="desktop-ebenen"]`),desktopLicht:e.querySelector(`[data-element="desktop-licht"]`),desktopZimmer:e.querySelector(`[data-element="desktop-zimmer"]`),zimmerAnzahl:e.querySelector(`[data-element="zimmer-anzahl"]`),kompassRose:e.querySelector(`[data-element="kompass-rose"]`),mobilModusBtn:e.querySelector(`[data-aktion="mobil-modus"]`),mobilModusIcon:e.querySelector(`[data-element="mobil-modus-icon"]`),mobilModusLabel:e.querySelector(`[data-element="mobil-modus-label"]`),sheetBackdrop:e.querySelector(`[data-element="sheet-backdrop"]`),bottomSheet:e.querySelector(`[data-element="bottom-sheet"]`),sheetTitel:e.querySelector(`[data-element="sheet-titel"]`),sheetInhalt:e.querySelector(`[data-element="sheet-inhalt"]`),modalBackdrop:e.querySelector(`[data-element="modal-backdrop"]`),modalKarte:e.querySelector(`[data-element="modal-karte"]`)};function y(){for(let t of e.querySelectorAll(`[data-i18n]`))t.textContent=R(t.dataset.i18n);for(let t of e.querySelectorAll(`[data-i18n-aria]`))t.setAttribute(`aria-label`,R(t.dataset.i18nAria));for(let t of e.querySelectorAll(`[data-i18n-title]`))t.setAttribute(`title`,R(t.dataset.i18nTitle))}y();let b=yt(e,(e,n)=>{t.onJoystick?.(e,n)}),x=Et(e,{onKameraWaehlen:e=>t.onKameraWaehlen?.(e),onPanelSchliessen:()=>t.onKameraPanelSchliessen?.(),onModellChange:(e,n)=>t.onKameraModellChange?.(e,n),onAusrichtungChange:(e,n,r)=>t.onKameraAusrichtungChange?.(e,n,r),onReichweiteChange:e=>t.onKameraReichweiteChange?.(e),onZuruecksetzen:e=>t.onKameraZuruecksetzen?.(e),onVorschauStarten:e=>t.onKameraVorschauStarten?.(e),onVorschauBeenden:()=>t.onKameraVorschauBeenden?.()});function S(){v.varianten.innerHTML=``;for(let e of m){let n=document.createElement(`button`);n.type=`button`,n.className=`segment-btn${e===h?` aktiv`:``}`,n.setAttribute(`role`,`tab`),n.setAttribute(`aria-selected`,String(e===h)),n.textContent=it(e),n.addEventListener(`click`,()=>{e!==h&&t.onVarianteWaehlen?.(e)}),v.varianten.appendChild(n)}if(m.length<=1){let e=document.createElement(`button`);e.type=`button`,e.className=`segment-btn`,e.disabled=!0,e.title=R(`variante.eingerichtetTitel`),e.innerHTML=`<span>${Y(R(`variante.eingerichtet`))}</span><span class="segment-badge">${Y(R(`variante.kommtBald`))}</span>`,v.varianten.appendChild(e)}}function C(e){e.innerHTML=``;let n=Object.entries(u||{});if(!n.length&&!g)e.innerHTML=`<div class="leer-hinweis">${Y(R(`ebenen.keine`))}</div>`;else{for(let[r,i]of n){let n=d.gruppen[r]!==!1,a=de(r,i),o=document.createElement(`button`);o.type=`button`,o.className=`ebene-zeile`,o.setAttribute(`aria-pressed`,String(n)),o.innerHTML=`<span>${Y(a)}</span><span class="schalter-spur" aria-hidden="true"></span>`,o.addEventListener(`click`,()=>{let e=d.gruppen[r]!==!1;t.onGruppeSchalten?.(r,!e)}),e.appendChild(o)}if(g){let n=document.createElement(`button`);n.type=`button`,n.className=`ebene-zeile`,n.setAttribute(`aria-pressed`,String(_)),n.innerHTML=`<span class="ebene-zeile-label">${W.kamera(16)}<span>${Y(R(`ebenen.kameras`))}</span></span><span class="schalter-spur" aria-hidden="true"></span>`,n.addEventListener(`click`,()=>{t.onKamerasSchalten?.(!_)}),e.appendChild(n)}}}function w(e,n=!1){if(e.innerHTML=``,!p.length){e.innerHTML=`<div class="leer-hinweis">${Y(R(`bereiche.keine`))}</div>`;return}let r=Dt(l);for(let i of p){let a=ue(i),o=nt(i?.flaeche_m2),s=!!r&&Dt(i)===r,c=document.createElement(`button`);c.type=`button`,c.className=`raum-eintrag${s?` aktiv`:``}`,c.innerHTML=`
        <span class="raum-eintrag-name">${Y(a)}</span>
        <span class="raum-eintrag-flaeche">${Y(o)}</span>
      `,c.addEventListener(`click`,()=>{t.onRaumWaehlen?.(i),n&&P()}),e.appendChild(c)}}function T(){let t=Object.keys(u||{}).length>0||g;v.desktopEbenenAbschnitt.classList.toggle(`hidden`,!t),C(v.desktopEbenen);let n=e.querySelectorAll(`[data-aktion="puppenhaus"]`);for(let e of n)e.classList.toggle(`aktiv`,!!d.puppenhaus);s===`ebenen`&&M(`ebenen`)}function E(){v.zimmerAnzahl.textContent=p.length?String(p.length):``,w(v.desktopZimmer,!1),s===`zimmer`&&M(`zimmer`)}function D(){if(i===`ego`&&l){v.raumAnzeigeName.textContent=ue(l);let e=nt(l.flaeche_m2);v.raumAnzeigeFlaeche.textContent=e?`· ${e}`:``,v.raumAnzeige.classList.remove(`hidden`)}else v.raumAnzeige.classList.add(`hidden`)}function O(e,n=!1){e.innerHTML=`
      <div class="licht-steuerung">
        ${n?`
          <div class="licht-zeit-kopf">
            <span>${Y(R(`licht.uhrzeit`))}</span>
            <span class="licht-zeit-anzeige" data-licht-zeit>15:00</span>
          </div>
        `:``}
        <input
          type="range"
          class="zeit-regler"
          min="0"
          max="1440"
          step="5"
          value="900"
          aria-label="${Y(R(`licht.uhrzeit`))}"
          data-licht-regler
        >
        <div class="sonnen-info" data-licht-sonnenzeiten>${Y(R(`licht.sonnenzeiten`,{aufgang:`—`,untergang:`—`}))}</div>
        <div class="licht-zeile">
          <input type="date" class="datum-eingabe" aria-label="${Y(R(`licht.datumAria`))}" data-licht-datum>
          <button type="button" class="licht-btn" data-licht-jetzt>${Y(R(`licht.jetzt`))}</button>
          <button
            type="button"
            class="licht-btn licht-play-btn"
            data-licht-play
            aria-label="${Y(R(`licht.tageslaufStart`))}"
            title="${Y(R(`licht.tageslaufTitel`))}"
          >${W.abspielen(15)}</button>
        </div>
        <div class="licht-modus-zeile">
          <span class="licht-label">${Y(R(`licht.modusLabel`))}</span>
          <div class="licht-segment" role="radiogroup" aria-label="${Y(R(`licht.modusAria`))}">
            <button type="button" class="licht-segment-btn aktiv" data-licht-modus="realistisch" role="radio" aria-checked="true">${Y(R(`licht.realistisch`))}</button>
            <button type="button" class="licht-segment-btn" data-licht-modus="hell" role="radio" aria-checked="false">${Y(R(`licht.hell`))}</button>
          </div>
        </div>
        <div class="licht-helligkeit">
          <div class="licht-zeit-kopf">
            <span>${Y(R(`licht.helligkeit`))}</span>
            <span class="licht-zeit-anzeige" data-licht-helligkeit-wert>${Y(k(0))}</span>
          </div>
          <input
            type="range"
            class="zeit-regler"
            min="-2"
            max="2"
            step="0.1"
            value="0"
            aria-label="${Y(R(`licht.helligkeitAria`))}"
            data-licht-helligkeit
          >
        </div>
      </div>
    `;let r=e.querySelector(`[data-licht-regler]`),i=e.querySelector(`[data-licht-datum]`),a=e.querySelector(`[data-licht-jetzt]`),o=e.querySelector(`[data-licht-play]`),s=e.querySelectorAll(`[data-licht-modus]`),c=e.querySelector(`[data-licht-helligkeit]`);r.addEventListener(`input`,e=>{t.onUhrzeitChange?.(Number(e.target.value),!1)}),r.addEventListener(`change`,e=>{t.onUhrzeitChange?.(Number(e.target.value),!0)}),i.addEventListener(`change`,e=>{e.target.value&&t.onDatumChange?.(e.target.value)}),a.addEventListener(`click`,()=>t.onJetztKlick?.()),o.addEventListener(`click`,()=>t.onTageslaufToggle?.());for(let e of s)e.addEventListener(`click`,()=>{t.onLichtModusChange?.(e.dataset.lichtModus)});c.addEventListener(`input`,e=>{t.onHelligkeitChange?.(Number(e.target.value))})}function k(e){let t=Math.round((Number(e)||0)*10)/10,n=B(Math.abs(t),{minimumFractionDigits:1,maximumFractionDigits:1});return Math.abs(t)<.05?`${n} EV`:`${t>0?`+`:`−`}${n} EV`}function A(){let t=f,n=mt(t.uhrzeitMin),r=String(Math.round(Math.max(0,Math.min(1440,t.uhrzeitMin))/5)*5),i=R(`licht.sonnenzeiten`,{aufgang:t.aufgang||`—`,untergang:t.untergang||`—`}),a=t.lichtModus===`hell`?`hell`:`realistisch`,o=String(Math.round((Number(t.helligkeitBlenden)||0)*10)/10),s=k(t.helligkeitBlenden);for(let t of e.querySelectorAll(`[data-licht-zeit]`))t.textContent=n;for(let t of e.querySelectorAll(`[data-licht-regler]`))t.value!==r&&(t.value=r);for(let t of e.querySelectorAll(`[data-licht-sonnenzeiten]`))t.textContent=i;for(let n of e.querySelectorAll(`[data-licht-datum]`))t.datumStr&&n.value!==t.datumStr&&(n.value=t.datumStr);for(let n of e.querySelectorAll(`[data-licht-play]`)){let e=!!t.tageslaufAktiv;n.classList.toggle(`aktiv`,e),n.setAttribute(`aria-pressed`,String(e)),n.setAttribute(`aria-label`,R(e?`licht.tageslaufPause`:`licht.tageslaufStart`)),n.innerHTML=e?W.pause(15):W.abspielen(15)}for(let t of e.querySelectorAll(`[data-licht-modus]`)){let e=t.dataset.lichtModus===a;t.classList.toggle(`aktiv`,e),t.setAttribute(`aria-checked`,String(e))}for(let t of e.querySelectorAll(`[data-licht-helligkeit]`))t.value!==o&&(t.value=o);for(let t of e.querySelectorAll(`[data-licht-helligkeit-wert]`))t.textContent=s}O(v.desktopLicht,!1),A();function j(){let e=i===`ego`;v.modusAussenBtn.classList.toggle(`aktiv`,!e),v.modusEgoBtn.classList.toggle(`aktiv`,e),v.zurueckBtn.classList.toggle(`hidden`,!e),v.egoHinweis.classList.toggle(`hidden`,!e||n||a),v.fadenkreuz.classList.toggle(`hidden`,!e||!a),b.setzeSichtbar(e&&n),e||v.raumAnzeige.classList.add(`hidden`),v.mobilModusBtn.classList.toggle(`aktiv`,e),v.mobilModusIcon.innerHTML=e?W.aussen(19):W.gehen(19),v.mobilModusLabel.textContent=R(e?`modus.aussen`:`modus.begehen`)}j();function M(e){if(v.sheetInhalt.innerHTML=``,e===`ebenen`){v.sheetTitel.textContent=R(`sheet.ebenenTitel`);let e=document.createElement(`div`);e.className=`ebenen-liste`,C(e),v.sheetInhalt.appendChild(e);let n=document.createElement(`button`);n.type=`button`,n.className=`puppenhaus-btn${d.puppenhaus?` aktiv`:``}`,n.innerHTML=`${W.puppenhaus(17)}<span>${Y(R(`ebenen.puppenhausAnsicht`))}</span>`,n.addEventListener(`click`,()=>{t.onPuppenhaus?.(),P()}),v.sheetInhalt.appendChild(n)}else if(e===`licht`){v.sheetTitel.textContent=R(`licht.titel`);let e=document.createElement(`div`);O(e,!0),v.sheetInhalt.appendChild(e),A()}else if(e===`zimmer`){v.sheetTitel.textContent=R(`sheet.bereicheTitel`);let e=document.createElement(`div`);e.className=`raum-liste`,w(e,!0),v.sheetInhalt.appendChild(e)}else if(e===`mehr`){let e=R(n?`einstellungen.qualitaetMobil`:`einstellungen.qualitaetDesktop`);v.sheetTitel.textContent=R(`sheet.mehrTitel`),v.sheetInhalt.innerHTML=`
        <div class="ebenen-liste" style="gap: 8px;">
          <div class="sheet-ansichten-grid">
            <button type="button" class="puppenhaus-btn${r===`3d`?` aktiv`:``}" style="margin-top:0;" data-sheet-ansicht="3d">
              ${W.wuerfel(17)}<span>${Y(R(`nav.dreiD`))}</span>
            </button>
            <button type="button" class="puppenhaus-btn${r===`stil`?` aktiv`:``}" style="margin-top:0;" data-sheet-ansicht="stil">
              ${W.palette(17)}<span>${Y(R(`nav.stil`))}</span>
            </button>
            <button type="button" class="puppenhaus-btn${r===`einkauf`?` aktiv`:``}" style="margin-top:0;" data-sheet-ansicht="einkauf">
              ${W.einkauf(17)}<span>${Y(R(`nav.einkauf`))}</span>
            </button>
          </div>
          <div class="sprach-zeile">
            <span class="sprach-zeile-label">${Y(R(`sprache.label`))}</span>
            ${fe()}
          </div>
          <button type="button" class="puppenhaus-btn" style="margin-top:4px;" data-sheet-aktion="hilfe">
            ${W.hilfe(18)}<span>${Y(R(`sheet.hilfe`))}</span>
          </button>
          <button type="button" class="puppenhaus-btn" style="margin-top:0;" data-sheet-aktion="vollbild">
            ${W.vollbild(18)}<span>${Y(R(`sheet.vollbild`))}</span>
          </button>
          <p class="einstellung-info" style="margin: 8px 2px 4px;">
            ${Y(R(`einstellungen.qualitaetKurz`,{stufe:e}))}
          </p>
          <button type="button" class="gefahr-btn" data-sheet-aktion="abmelden">
            ${W.abmelden(18)}<span>${Y(R(`einstellungen.abmelden`))}</span>
          </button>
        </div>
      `,pe(v.sheetInhalt);for(let e of v.sheetInhalt.querySelectorAll(`[data-sheet-ansicht]`))e.addEventListener(`click`,()=>{let t=e.dataset.sheetAnsicht;P(),t&&re(t)});v.sheetInhalt.querySelector(`[data-sheet-aktion="hilfe"]`)?.addEventListener(`click`,()=>{P(),I()}),v.sheetInhalt.querySelector(`[data-sheet-aktion="vollbild"]`)?.addEventListener(`click`,()=>{P(),L()}),v.sheetInhalt.querySelector(`[data-sheet-aktion="abmelden"]`)?.addEventListener(`click`,()=>{t.onAbmelden?.()})}}function N(e){s===e?P():(x.istPanelOffen()&&t.onKameraPanelSchliessen?.(),s=e,M(e),v.sheetBackdrop.classList.remove(`hidden`),v.bottomSheet.classList.remove(`geschlossen`),v.bottomSheet.setAttribute(`aria-hidden`,`false`))}function P(){s=null,v.sheetBackdrop.classList.add(`hidden`),v.bottomSheet.classList.add(`geschlossen`),v.bottomSheet.setAttribute(`aria-hidden`,`true`)}function F(){c=null,v.modalBackdrop.classList.add(`hidden`),v.modalKarte.innerHTML=``}function I(){c=`hilfe`;let e=[1,2,3,4,5,6,7,8];v.modalKarte.innerHTML=`
      <div class="modal-kopf">
        <h2 class="modal-titel">${Y(R(`hilfe.titel`))}</h2>
        <button type="button" class="icon-btn" data-modal-schliessen aria-label="${Y(R(`allgemein.schliessen`))}">${W.schliessen(19)}</button>
      </div>
      <div class="hilfe-liste">
        ${e.map(e=>`
          <div class="hilfe-zeile">
            <span>${Y(R(`hilfe.zeile${e}Aktion`))}</span>
            <span class="taste">${Y(R(`hilfe.zeile${e}Taste`))}</span>
          </div>
        `).join(``)}
      </div>
    `,v.modalKarte.querySelector(`[data-modal-schliessen]`)?.addEventListener(`click`,F),v.modalBackdrop.classList.remove(`hidden`)}function ee(){c=`einstellungen`;let e=R(n?`einstellungen.qualitaetMobil`:`einstellungen.qualitaetDesktop`);v.modalKarte.innerHTML=`
      <div class="modal-kopf">
        <h2 class="modal-titel">${Y(R(`einstellungen.titel`))}</h2>
        <button type="button" class="icon-btn" data-modal-schliessen aria-label="${Y(R(`allgemein.schliessen`))}">${W.schliessen(19)}</button>
      </div>
      <div class="sprach-zeile modal-sprach-zeile">
        <span class="sprach-zeile-label">${Y(R(`sprache.label`))}</span>
        ${fe()}
      </div>
      <p class="einstellung-info">
        ${Y(R(`einstellungen.qualitaetInfoVor`))}<strong>${Y(e)}</strong>${Y(R(`einstellungen.qualitaetInfoNach`))}
      </p>
      <p class="einstellung-info">
        ${Y(R(`einstellungen.abmeldenInfo`))}
      </p>
      <button type="button" class="gefahr-btn" data-modal-abmelden>
        ${W.abmelden(18)}<span>${Y(R(`einstellungen.abmelden`))}</span>
      </button>
    `,pe(v.modalKarte),v.modalKarte.querySelector(`[data-modal-schliessen]`)?.addEventListener(`click`,F),v.modalKarte.querySelector(`[data-modal-abmelden]`)?.addEventListener(`click`,()=>{t.onAbmelden?.()}),v.modalBackdrop.classList.remove(`hidden`)}function L(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}function te(){let e=!!document.fullscreenElement;v.vollbildBtn.innerHTML=e?W.vollbildAus(19):W.vollbild(19)}function ne(){let t=r!==`3d`;e.classList.toggle(`ansicht-seite`,t),v.seitenAnsicht.classList.toggle(`hidden`,!t);for(let t of e.querySelectorAll(`[data-ansicht-ziel]`)){let e=t.dataset.ansichtZiel===r;t.classList.toggle(`aktiv`,e),t.getAttribute(`role`)===`tab`?t.setAttribute(`aria-selected`,String(e)):t.setAttribute(`aria-current`,e?`page`:`false`)}t?b.setzeSichtbar(!1):j()}function re(e){if(![`3d`,`stil`,`einkauf`].includes(e))return;P();let n=e!==r;r=e,n&&(v.seitenAnsicht.scrollTop=0),ne(),t.onAnsichtChange?.(r,{erneutGeklickt:!n})}window.addEventListener(`sprachwechsel`,()=>{y(),v.kompassRose.innerHTML=W.kompassNadel(R(`kompass.nordBuchstabe`)),S(),T(),O(v.desktopLicht,!1),A(),D(),E(),j(),s&&M(s),c===`hilfe`?I():c===`einstellungen`&&ee(),x.aktualisiereSprache()});for(let t of e.querySelectorAll(`[data-ansicht-ziel]`))t.addEventListener(`click`,()=>{re(t.dataset.ansichtZiel)});return e.querySelector(`[data-aktion="panel-toggle"]`)?.addEventListener(`click`,()=>{o=!o,v.seitenpanel.classList.toggle(`eingeklappt`,!o)}),v.modusAussenBtn.addEventListener(`click`,()=>t.onZurueckAussen?.()),v.modusEgoBtn.addEventListener(`click`,()=>t.onStarteEgo?.()),v.zurueckBtn.addEventListener(`click`,()=>t.onZurueckAussen?.()),v.vollbildBtn.addEventListener(`click`,L),e.querySelector(`[data-aktion="hilfe"]`)?.addEventListener(`click`,I),e.querySelector(`[data-aktion="einstellungen"]`)?.addEventListener(`click`,ee),e.querySelector(`[data-aktion="kompass"]`)?.addEventListener(`click`,()=>t.onKompassKlick?.()),e.querySelectorAll(`[data-aktion="puppenhaus"]`).forEach(e=>{e.addEventListener(`click`,()=>t.onPuppenhaus?.())}),v.mobilModusBtn.addEventListener(`click`,()=>{P(),i===`ego`?t.onZurueckAussen?.():t.onStarteEgo?.()}),e.querySelector(`[data-aktion="sheet-ebenen"]`)?.addEventListener(`click`,()=>N(`ebenen`)),e.querySelector(`[data-aktion="sheet-licht"]`)?.addEventListener(`click`,()=>N(`licht`)),e.querySelector(`[data-aktion="sheet-zimmer"]`)?.addEventListener(`click`,()=>N(`zimmer`)),e.querySelector(`[data-aktion="sheet-mehr"]`)?.addEventListener(`click`,()=>N(`mehr`)),e.querySelector(`[data-aktion="sheet-schliessen"]`)?.addEventListener(`click`,P),v.sheetBackdrop.addEventListener(`click`,P),v.modalBackdrop.addEventListener(`click`,e=>{e.target===v.modalBackdrop&&F()}),document.addEventListener(`fullscreenchange`,te),window.addEventListener(`keydown`,e=>{if(!(e.target&&[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.target.tagName))){if(e.key===`Escape`){if(!v.modalBackdrop.classList.contains(`hidden`)){F();return}if(r!==`3d`){t.onSeiteEscape?.();return}if(x.istVorschauAktiv()){t.onKameraVorschauBeenden?.();return}if(x.istPanelOffen()){t.onKameraPanelSchliessen?.();return}}a||(e.code===`KeyP`&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&r===`3d`?t.onPuppenhaus?.():e.code===`KeyF`&&!e.ctrlKey&&!e.metaKey&&!e.altKey?L():e.key!==`?`&&e.code!==`KeyH`||e.ctrlKey||e.metaKey||(v.modalBackdrop.classList.contains(`hidden`)?I():F()))}}),{holeSeitenContainer(){return{inhalt:v.seitenInhalt,scrollRoot:v.seitenAnsicht}},setzeAnsicht(e){re(e)},setzeDaten(e,t,n,r){m=e||[],h=t||``,u=n?.gruppen_umschaltbar||{},d=r||{gruppen:{},puppenhaus:!1},p=Xe(n),S(),T(),E(),j()},setzeGruppenZustand(e){d=e||{gruppen:{},puppenhaus:!1},T()},setzeLichtZustand(e){e&&(f={...f,...e},A())},setzeModus(e){i=e,i!==`ego`&&(l=null,a=!1),j(),E()},setzePointerLock(e){a=!!e,j()},setzeAktuellenRaum(e){l=e||null,D(),E()},setzeKompassWinkel(e){v.kompassRose.style.transform=`rotate(${e.toFixed(1)}deg)`},setzeKameraZustand(e){let t=!!e?.hatDaten,n=!!e?.sichtbar,r=t!==g||n!==_;g=t,_=n,r&&T(),e?.ausgewaehlteId&&s&&P(),x.setzeZustand(e)},aktualisiereKameraMarker(e){x.aktualisiereMarkerPositionen(e)},setzeKameraNachtsicht(e){x.setzeNachtsichtAktiv(e)}}}function Y(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function kt(e,t){let n=document.createElement(`div`);n.className=`zugang-backdrop`,n.innerHTML=`
    <div class="zugang-karte" role="dialog" aria-labelledby="zugang-titel">
      <div class="zugang-kopf">
        <div class="zugang-marke">${W.haus(24)}</div>
        <div class="zugang-sprache" data-element="zugang-sprache">${fe(`klein`)}</div>
      </div>
      <h1 id="zugang-titel" class="zugang-titel">${R(`zugang.titel`)}</h1>
      <p class="zugang-untertitel">${R(`zugang.untertitel`)}</p>
      <form class="zugang-form" novalidate>
        <div class="feld-gruppe">
          <label class="feld-label" for="zugang-passwort">${R(`zugang.passwortLabel`)}</label>
          <div class="passwort-zeile">
            <input
              id="zugang-passwort"
              class="feld-eingabe"
              type="password"
              autocomplete="current-password"
              placeholder="${R(`zugang.passwortPlatzhalter`)}"
              required
            >
            <button type="button" class="passwort-toggle" aria-label="${R(`zugang.passwortAnzeigen`)}">
              ${W.auge(18)}
            </button>
          </div>
        </div>
        <label class="checkbox-zeile">
          <input id="zugang-merken" type="checkbox" checked>
          <span data-element="zugang-merken-text">${R(`zugang.merken`)}</span>
        </label>
        <p class="fehler-hinweis" role="alert" aria-live="polite"></p>
        <button type="submit" class="primaer-btn">
          <span class="btn-text">${R(`zugang.oeffnen`)}</span>
        </button>
      </form>
    </div>
  `,e.appendChild(n);let r=n.querySelector(`.zugang-karte`),i=n.querySelector(`[data-element="zugang-sprache"]`),a=n.querySelector(`#zugang-titel`),o=n.querySelector(`.zugang-untertitel`),s=n.querySelector(`.feld-label`),c=n.querySelector(`[data-element="zugang-merken-text"]`),l=n.querySelector(`.zugang-form`),u=n.querySelector(`#zugang-passwort`),d=n.querySelector(`#zugang-merken`),f=n.querySelector(`.passwort-toggle`),p=n.querySelector(`.fehler-hinweis`),m=n.querySelector(`.primaer-btn`),h=!1,g=!1,_=null;function v(){let e=ie(),t=i.querySelector(`.sprach-segment`);t&&t.setAttribute(`aria-label`,R(`sprache.aria`));for(let t of i.querySelectorAll(`[data-sprache-wahl]`)){let n=t.dataset.spracheWahl===e;t.classList.toggle(`aktiv`,n),t.setAttribute(`aria-checked`,String(n))}}function y(){v(),a.textContent=R(`zugang.titel`),o.textContent=R(`zugang.untertitel`),s.textContent=R(`zugang.passwortLabel`),u.placeholder=R(`zugang.passwortPlatzhalter`),f.setAttribute(`aria-label`,R(h?`zugang.passwortVerbergen`:`zugang.passwortAnzeigen`)),c.textContent=R(`zugang.merken`),m.innerHTML=g?`<span class="spinner" aria-hidden="true"></span><span>${R(`zugang.pruefen`)}</span>`:`<span class="btn-text">${R(`zugang.oeffnen`)}</span>`,_&&(p.textContent=R(_))}pe(i);let b=()=>y();window.addEventListener(`sprachwechsel`,b);function x(){window.removeEventListener(`sprachwechsel`,b),n.remove()}f.addEventListener(`click`,()=>{h=!h,u.type=h?`text`:`password`,f.innerHTML=h?W.augeZu(18):W.auge(18),f.setAttribute(`aria-label`,R(h?`zugang.passwortVerbergen`:`zugang.passwortAnzeigen`))}),u.addEventListener(`input`,()=>{u.classList.remove(`fehler`),_=null,p.textContent=``});function S(e){_=e,p.textContent=R(e),u.classList.add(`fehler`),r.classList.remove(`schuetteln`),r.offsetWidth,r.classList.add(`schuetteln`),u.focus(),u.select()}function C(e){g=e,m.disabled=e,u.disabled=e,d.disabled=e,m.innerHTML=e?`<span class="spinner" aria-hidden="true"></span><span>${R(`zugang.pruefen`)}</span>`:`<span class="btn-text">${R(`zugang.oeffnen`)}</span>`}return l.addEventListener(`submit`,async e=>{if(e.preventDefault(),g)return;let r=u.value;if(!r)S(`zugang.fehlerLeer`);else{_=null,p.textContent=``,C(!0),await new Promise(e=>requestAnimationFrame(e));try{await xe(r,d.checked)?(n.classList.add(`ausblenden`),setTimeout(()=>x(),420),t()):(C(!1),S(`zugang.fehlerFalsch`))}catch{C(!1),S(`zugang.fehlerNetz`)}}}),setTimeout(()=>u.focus(),60),{entfernen(){x()}}}var At=.012,jt=.9,Mt=50,Nt=3,Pt=new _(16774890),Ft=new _(16764832),It=new _(16745528),Lt=new _,Rt=16185599,zt=14208962,Bt=.45,Vt=.8;function Ht(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}var Ut={value:new _(1,.96,.9)},Wt=new _(1,.96,.9),Gt=new _(.55,.68,1),Kt=.08,qt=new _(9414911),Jt=new _(3160138),Yt=.035;function Xt(e){return Ht(-6,10,e)}function Zt(e){return(Kt+.92*e)*(1+.4*e)}function Qt(e){Ut.value.copy(Gt).lerp(Wt,s.clamp(e*1.5,0,1))}function $t(e){let t=new h(16774890,Nt);t.position.set(0,Mt,0),t.target.position.set(0,0,0),t.castShadow=!0;let n=e?2048:4096;return t.shadow.mapSize.set(n,n),t.shadow.camera.left=-13,t.shadow.camera.right=13,t.shadow.camera.top=13,t.shadow.camera.bottom=-13,t.shadow.camera.near=25,t.shadow.camera.far=80,t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-15e-5,t.shadow.normalBias=e?.025:.015,t.shadow.radius=e?1.8:2.5,t}function en(e,t,n){if(!e||!t)return;let r=Nt*Ht(-2,8,n);e.intensity=r,e.visible=r>.001;let i=Math.max(.015,t[1]),a=Math.hypot(t[0],i,t[2])||1;e.position.set(t[0]/a*Mt,i/a*Mt,t[2]/a*Mt),e.target.position.set(0,0,0);let o=Ht(0,12,n),s=Ht(10,30,n);Lt.copy(It).lerp(Ft,o).lerp(Pt,s),e.color.copy(Lt)}function tn(e,t){let n=e.material.uniforms;n.turbidity.value=2.6,n.rayleigh.value=1.8,n.mieCoefficient.value=.005,n.mieDirectionalG.value=.8,n.cloudCoverage.value=.35,n.cloudDensity.value=.35,n.cloudElevation.value=.5,n.showSunDisc.value=+!!t}var nn=class{constructor(e,n){this.scene=e,this.renderer=n,this.sky=new t,this.sky.scale.setScalar(1e4),this.sky.frustumCulled=!1,this.sky.renderOrder=999,tn(this.sky,!0),this.scene.background=null,this.scene.add(this.sky),this._envSzene=new y,this._envSky=new t,this._envSky.scale.setScalar(10),this._envSky.frustumCulled=!1,tn(this._envSky,!1),this._envSzene.add(this._envSky),this._pmrem=new w(n),this._envRT=null,this._letzteEnvMs=0,this._envTimer=null,this._onEnvMap=null}holeEnvTex(){return this._envRT?this._envRT.texture:null}setzeSonnenRichtung(e,{sofort:t=!1,onEnvMap:n=null}={}){if(!e)return;n&&(this._onEnvMap=n);let r=e[0]*45e4,i=e[1]*45e4,a=e[2]*45e4;this.sky.material.uniforms.sunPosition.value.set(r,i,a),this._envSky.material.uniforms.sunPosition.value.set(r,i,a);let o=performance.now();if(t||!this._envRT||o-this._letzteEnvMs>=200)this._envTimer&&=(clearTimeout(this._envTimer),null),this._berechneEnvMap();else if(!this._envTimer){let e=Math.max(16,200-(o-this._letzteEnvMs));this._envTimer=setTimeout(()=>{this._envTimer=null,this._berechneEnvMap()},e)}}_berechneEnvMap(){this._letzteEnvMs=performance.now();let e=this._envRT,t=this._pmrem.fromScene(this._envSzene,0,.1,100);this._envRT=t,this.scene.environment=t.texture,this.scene.environmentIntensity=jt,this.scene.environmentRotation.set(0,0,0),this._onEnvMap&&this._onEnvMap(t.texture),e&&e.dispose()}zerstoeren(){this._envTimer&&=(clearTimeout(this._envTimer),null),this._envRT&&=(this._envRT.dispose(),null),this.scene.remove(this.sky),this.sky.geometry.dispose(),this.sky.material.dispose(),this._envSky.geometry.dispose(),this._envSky.material.dispose(),this._pmrem.dispose()}};function rn(e){return e?!!(e.isMeshPhysicalMaterial&&e.transmission>.05||e.transparent&&e.opacity<.85):!1}function an(e,t,n){!t&&!n?(e.onBeforeCompile=()=>{},e.customProgramCacheKey=()=>`lm-dir-lin`):(e.onBeforeCompile=e=>{t&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_begin>`,`#undef RE_Direct
#include <lights_fragment_begin>`)),n&&(e.uniforms.lmToenung=Ut,e.fragmentShader=`uniform vec3 lmToenung;
`+e.fragmentShader.replace(`#include <lights_fragment_maps>`,E.lights_fragment_maps.replace(`lightMapTexel.rgb * lightMapIntensity`,`pow( lightMapTexel.rgb, vec3( 4.0 ) ) * lmToenung * lightMapIntensity`)))},e.customProgramCacheKey=()=>`lm-${t?`nodir`:`dir`}-${n?`pow4`:`lin`}`)}function on(e,t,n,r,i=null){let a=new Set,o=new Map,s=new Map,c=[],l=new Set,u=new Set(Object.keys(n?.gruppen_umschaltbar||{})),d=n?.lightmaps||{},f=n?.sonne_in_lightmap!==!1;function p(e,n,p,m){if(!e)return e;let h=!!(n&&t[n]&&p),g=!!(e.isMeshPhysicalMaterial&&e.transmission>.05),_=r&&g,v=u.has(m),y=`${e.uuid}|${h?n:`none`}|${_?`mg`:`fg`}|${v?m:``}`;if(o.has(y))return o.get(y);let b=h||_||v,x=b?e.clone():e;if(b&&a.add(x),h){let e=t[n],r=Number(d?.[n]?.intensitaet),i=(Number.isFinite(r)?r:1)*Math.PI,a=d?.[n]?.kodierung===`pow4`;x.lightMap=e,x.lightMapIntensity=i,an(x,f,a),c.push({mat:x,lmTyp:n,aktiverTyp:n,ohneDirektlicht:f,pow4:a,basisIntensitaet:i})}return`envMap`in x&&(i&&(x.envMap=i),x.envMapRotation?.set(0,0,0),x.envMapIntensity=h?At:jt,l.add(x)),_&&(x.transmission=0,x.transparent=!0,x.opacity=.25,x.depthWrite=!1,`roughness`in x&&(x.roughness=Math.min(x.roughness??.1,.15))),v&&(x.userData._origTransparent=!!x.transparent,x.userData._origOpacity=x.opacity??1,x.userData._origDepthWrite=x.depthWrite??!0,s.has(m)||s.set(m,new Set),s.get(m).add(x)),x.needsUpdate=!0,o.set(y,x),x}return e.traverse(n=>{if(!n.isMesh)return;let r=Qe(n,e),i=!!n.geometry?.attributes?.uv1,a=!!(r.lightmap&&t[r.lightmap]&&i);n.material=Array.isArray(n.material)?n.material.map(e=>p(e,r.lightmap,i,r.gruppe)):p(n.material,r.lightmap,i,r.gruppe);let o=Array.isArray(n.material)?n.material:[n.material],s=o.length>0&&o.every(e=>rn(e));f&&a?(n.castShadow=!1,n.receiveShadow=!1):(n.castShadow=!s,n.receiveShadow=!0)}),{geklonteMaterialien:a,gruppenMaterialien:s,lightmapMaterialien:c,umgebungsMaterialien:l}}function sn(e,t){if(e&&t)for(let n of e){let e=!n.envMap;n.envMap=t,e&&(n.needsUpdate=!0)}}function cn(e,t,n,r,i){if(!e||!e.length)return;let a=n?.lightmaps||{},o=Zt(r);Qt(r);let s=!!t?.haus_offen;for(let n of e){let e=n.lmTyp===`haus`&&i&&s?`haus_offen`:n.lmTyp;if(e!==n.aktiverTyp&&t[e]){let r=a?.[e],i=Number(r?.intensitaet),o=r?.kodierung===`pow4`;n.mat.lightMap=t[e],n.basisIntensitaet=(Number.isFinite(i)?i:1)*Math.PI,n.aktiverTyp=e,o!==n.pow4&&(n.pow4=o,an(n.mat,n.ohneDirektlicht,o),n.mat.needsUpdate=!0)}n.mat.lightMapIntensity=n.basisIntensitaet*o}}function ln(){return new o(Rt,zt,0)}function un(e,t,n=1){if(!e)return;let r=s.clamp(n,0,1);t?(e.color.set(Rt),e.groundColor.set(zt),e.intensity=s.lerp(Vt,Bt,r)):(e.color.copy(qt),e.groundColor.copy(Jt),e.intensity=Yt*(1-Ht(0,.4,r)))}function dn(e){return e?(e.channel=1,e.flipY=!1,e.colorSpace=e.isDataTexture?a:``,e.needsUpdate=!0,e):null}function fn(){let e=we(),t=[],n=new Set;for(let r of e)if(r.endsWith(`/haus.glb`)){let e=r.slice(0,-9);e&&!n.has(e)&&(n.add(e),t.push(e))}return t}function pn(e){return we().includes(e)}async function mn(t,r){let a=(e,t,n)=>{typeof r==`function`&&r({geladen:e,gesamt:t,status:n})},o=`${t}/szene.json`,s=`${t}/haus.glb`,c={};pn(o)&&(a(0,Oe(s)||1,R(`laden.szenendaten`)),c=await De(o));let l=[];if(pn(s))l.push({typ:`glb`,schluessel:`haus`,pfad:s,mime:`model/gltf-binary`});else throw Error(`3D model not found for variant: ${t}`);let u=c?.hdri?.datei;if(u){let e=`${t}/${u}`;pn(e)&&l.push({typ:`hdri`,schluessel:`umgebung`,pfad:e,mime:`application/octet-stream`})}let d=c?.lightmaps||{};for(let[e,n]of Object.entries(d)){let r=n?.datei;if(!r)continue;let i=`${t}/${r}`;pn(i)&&l.push({typ:`lightmap`,schluessel:e,pfad:i,mime:i.endsWith(`.webp`)?`image/webp`:`application/octet-stream`})}let f=l.reduce((e,t)=>e+(Oe(t.pfad)||0),0)||1,h=new Map,g=(e=R(`laden.daten3d`))=>{let t=0;for(let e of h.values())t+=e;a(Math.min(t,f),f,e)};g(R(`laden.entschluesseln`));let _=new e;_.setMeshoptDecoder(i);let v=new n;v.setDataType(p);let y=null,b=null,x={};return await Promise.all(l.map(async e=>{let t=Oe(e.pfad)||0,n=await Ee(e.pfad,e.mime,(n,r)=>{h.set(e.pfad,Math.min(n,r||t||n)),g(R(`laden.daten`))});h.set(e.pfad,t||h.get(e.pfad)||0),g(R(`laden.aufbereiten`));try{if(e.typ===`glb`)y=await _.loadAsync(n);else if(e.typ===`hdri`)b=await v.loadAsync(n);else if(e.typ===`lightmap`){let t=e.pfad.endsWith(`.webp`)?await new m().loadAsync(n):await v.loadAsync(n);x[e.schluessel]=dn(t)}}finally{URL.revokeObjectURL(n)}})),a(f,f,R(`laden.fertig`)),{variante:t,szeneDaten:c,modell:y.scene,umgebungTex:b,lightmaps:x}}var hn=.25,gn=.3,_n=2.4,vn=4.3,yn=15,bn=4;function xn(e){if(!e.length)return null;let t=0;for(let n of e){let e=n.geometry,r=e?.attributes?.position;if(!r)continue;let i=e.index?e.index.count:r.count;t+=Math.floor(i/3)}if(t===0)return null;let n=new Float32Array(t*9),r=new d,i=0;for(let t of e){let e=t.geometry,a=e?.attributes?.position;if(!a)continue;let o=e.index,s=t.matrixWorld,c=Math.floor((o?o.count:a.count)/3)*3;for(let e=0;e<c;e++){let t=o?o.getX(e):e;r.set(a.getX(t),a.getY(t),a.getZ(t)).applyMatrix4(s),n[i++]=r.x,n[i++]=r.y,n[i++]=r.z}}let a=new k;return a.setAttribute(`position`,new S(n.subarray(0,i),3)),a}var Sn=class{constructor(e,t,n={}){this.camera=e,this.domElement=t,this.istMobil=!!n.istMobil,this.onPointerLockChange=n.onPointerLockChange||null,this.aktiv=!1,this.pointerGesperrt=!1,this.augenhoehe=1.65,this.fussPos=new d(0,0,0),this.vertikalGeschw=0,this.yaw=0,this.pitch=0,this.tasten=new Set,this.joystickX=0,this.joystickY=0,this._mausZiehen=!1,this._letzteMausX=0,this._letzteMausY=0,this._blickTouchId=null,this._letzteTouchX=0,this._letzteTouchY=0,this.kollisionsGeom=null,this.kollisionsBvh=null,this.begehbarGeom=null,this.begehbarBvh=null,this.ueberdachtGeom=null,this.ueberdachtBvh=null,this._vorne=new d,this._rechts=new d,this._bewegung=new d,this._euler=new A(0,0,0,`YXZ`),this._kapselBox=new D,this._kapselSegment=new u,this._triPunkt=new d,this._kapselPunkt=new d,this._delta=new d,this._ray=new v,this._ereignisseBinden()}setzeWelt(e,t){this.bereinigen();let n=Number(t?.augenhoehe_m);if(this.augenhoehe=Number.isFinite(n)&&n>.5?n:1.65,!e)return;e.updateMatrixWorld(!0);let r=[],i=[],a=[];e.traverse(t=>{if(!t.isMesh||!t.geometry?.attributes?.position)return;let n=Qe(t,e);n.kollision&&n.gruppe!==`EG_Decken`&&n.gruppe!==`Dach`&&r.push(t),n.begehbar&&i.push(t),(n.gruppe===`EG_Decken`||n.gruppe===`Dach`||n.gruppe===`DG`)&&a.push(t)}),this.kollisionsGeom=xn(r),this.kollisionsGeom&&(this.kollisionsBvh=new O(this.kollisionsGeom)),this.begehbarGeom=xn(i),this.begehbarGeom&&(this.begehbarBvh=new O(this.begehbarGeom)),this.ueberdachtGeom=xn(a),this.ueberdachtGeom&&(this.ueberdachtBvh=new O(this.ueberdachtGeom))}setzeStart(e,t=null){this.fussPos.copy(e),this.vertikalGeschw=0;let n=this._ermittleBodenHoehe(this.fussPos.x,this.fussPos.z,this.fussPos.y+1.2,4);n!==null&&(this.fussPos.y=n);let r=t?.umriss_three_xz?this._raumUeberblick(this.fussPos,t.umriss_three_xz):null;r&&(this.fussPos.x=r.x,this.fussPos.z=r.z);let i=r?.richtung||this._berechneBesteBlickrichtung(this.fussPos,t);this.yaw=Math.atan2(-i.x,-i.z),this.pitch=0,this._wendeKameraAn()}uebernehmeKamera(){this.fussPos.set(this.camera.position.x,this.camera.position.y-this.augenhoehe,this.camera.position.z),this._euler.setFromQuaternion(this.camera.quaternion,`YXZ`),this.yaw=this._euler.y,this.pitch=s.clamp(this._euler.x,-Math.PI*.46,Math.PI*.46),this.vertikalGeschw=0}aktivieren(){this.aktiv=!0,this.tasten.clear(),this.joystickX=0,this.joystickY=0,this._wendeKameraAn()}deaktivieren(){this.aktiv=!1,this.tasten.clear(),this.joystickX=0,this.joystickY=0,this._mausZiehen=!1,this._blickTouchId=null,document.pointerLockElement===this.domElement&&document.exitPointerLock?.()}setzeJoystick(e,t){this.joystickX=s.clamp(e,-1,1),this.joystickY=s.clamp(t,-1,1)}istUeberdacht(){return this.ueberdachtBvh?(this._ray.origin.set(this.fussPos.x,this.fussPos.y+this.augenhoehe,this.fussPos.z),this._ray.direction.set(0,1,0),this.ueberdachtBvh.raycastFirst(this._ray,2,.05,8)!==null):!1}_abstandZumRand(e,t,n,r,i){let a=1/0;for(let o=0;o<i.length-1;o++){let[s,c]=i[o],[l,u]=i[o+1],d=l-s,f=u-c,p=n*f-r*d;if(Math.abs(p)<1e-9)continue;let m=((s-e)*f-(c-t)*d)/p,h=((s-e)*r-(c-t)*n)/p;m>1e-4&&h>=0&&h<=1&&(a=Math.min(a,m))}return a}_raumUeberblick(e,t){if(!Array.isArray(t)||t.length<4)return null;let n=null;for(let r=0;r<32;r++){let i=r/32*Math.PI*2,a=Math.sin(i),o=Math.cos(i),s=this._abstandZumRand(e.x,e.z,a,o,t),c=this._abstandZumRand(e.x,e.z,-a,-o,t);if(!Number.isFinite(s)||!Number.isFinite(c))continue;let l=Math.max(0,Math.min(1.5,c-.6)),u=s+l;(!n||u>n.sicht)&&(n={sicht:u,dx:a,dz:o,schritt:l})}return n?{x:e.x-n.dx*n.schritt,z:e.z-n.dz*n.schritt,richtung:new d(n.dx,0,n.dz)}:null}_berechneBesteBlickrichtung(e,t){let n=e.y+this.augenhoehe,r=new d(0,0,-1),i=tt(t?.umriss_three_xz);if(i){let t=i[0]-e.x,a=i[1]-e.z,o=Math.hypot(t,a);if(o>.6){if(r.set(t/o,0,a/o),!this.kollisionsBvh)return r;this._ray.origin.set(e.x,n,e.z),this._ray.direction.copy(r);let i=this.kollisionsBvh.raycastFirst(this._ray,2,.1,o+.5);if(!i||i.distance>Math.min(o*.9,1.5))return r}}if(!this.kollisionsBvh)return r;let a=-1,o=0;for(let t=0;t<16;t++){let r=t/16*Math.PI*2,i=Math.sin(r),s=Math.cos(r);this._ray.origin.set(e.x,n,e.z),this._ray.direction.set(i,0,s);let c=this.kollisionsBvh.raycastFirst(this._ray,2,.1,25),l=c?c.distance:25;l>a&&(a=l,o=r)}return r.set(Math.sin(o),0,Math.cos(o)),r}_ermittleBodenHoehe(e,t,n,r=6){if(!this.begehbarBvh)return null;this._ray.origin.set(e,n,t),this._ray.direction.set(0,-1,0);let i=this.begehbarBvh.raycastFirst(this._ray,2,0,r);return i?i.point.y:null}_loeseKapselKollision(){if(!this.kollisionsBvh)return;let e=this.fussPos.y+gn+.04+hn,t=this.fussPos.y+this.augenhoehe+.06-hn;this._kapselSegment.start.set(this.fussPos.x,e,this.fussPos.z),this._kapselSegment.end.set(this.fussPos.x,Math.max(e+.1,t),this.fussPos.z),this._kapselBox.makeEmpty(),this._kapselBox.expandByPoint(this._kapselSegment.start),this._kapselBox.expandByPoint(this._kapselSegment.end),this._kapselBox.min.addScalar(-.25),this._kapselBox.max.addScalar(hn);let n=this._triPunkt,r=this._kapselPunkt,i=this._delta,a=this._kapselSegment,o=this._kapselBox;this.kollisionsBvh.shapecast({intersectsBounds:e=>e.intersectsBox(o),intersectsTriangle:e=>{let t=e.closestPointToSegment(a,n,r);if(t<hn){i.subVectors(r,n),i.y=0;let e=i.length();if(e>1e-6){let n=hn-t;i.multiplyScalar(n/e),a.start.add(i),a.end.add(i),o.min.add(i),o.max.add(i)}}return!1}}),this.fussPos.x=a.start.x,this.fussPos.z=a.start.z}aktualisieren(e){if(!this.aktiv)return;let t=this.joystickY,n=this.joystickX;(this.tasten.has(`KeyW`)||this.tasten.has(`ArrowUp`))&&(t+=1),(this.tasten.has(`KeyS`)||this.tasten.has(`ArrowDown`))&&--t,(this.tasten.has(`KeyD`)||this.tasten.has(`ArrowRight`))&&(n+=1),(this.tasten.has(`KeyA`)||this.tasten.has(`ArrowLeft`))&&--n;let r=this.tasten.has(`ShiftLeft`)||this.tasten.has(`ShiftRight`)?vn:_n;this._vorne.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this._rechts.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),this._bewegung.set(0,0,0),this._bewegung.addScaledVector(this._vorne,t),this._bewegung.addScaledVector(this._rechts,n);let i=this._bewegung.length();i>1&&this._bewegung.divideScalar(i);let a=e/bn;for(let e=0;e<bn;e++)i>.001&&this.fussPos.addScaledVector(this._bewegung,r*a),this._loeseKapselKollision();let o=this._ermittleBodenHoehe(this.fussPos.x,this.fussPos.z,this.fussPos.y+gn+.05,6);if(o!==null){let t=o-this.fussPos.y;if(t>=-.05&&t<=.35){let t=1-Math.exp(-18*e);this.fussPos.y=s.lerp(this.fussPos.y,o,t),this.vertikalGeschw=0}else t<-.05&&(this.vertikalGeschw-=yn*e,this.fussPos.y+=this.vertikalGeschw*e,this.fussPos.y<=o&&(this.fussPos.y=o,this.vertikalGeschw=0))}this._wendeKameraAn()}_wendeKameraAn(){this.camera.position.set(this.fussPos.x,this.fussPos.y+this.augenhoehe,this.fussPos.z),this._euler.set(this.pitch,this.yaw,0,`YXZ`),this.camera.quaternion.setFromEuler(this._euler)}_dreheBlick(e,t,n){this.yaw-=e*n,this.pitch=s.clamp(this.pitch-t*n,-Math.PI*.45,Math.PI*.45)}_ereignisseBinden(){this._onKeyDown=e=>{this.aktiv&&(e.target&&[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.target.tagName)||[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ShiftLeft`,`ShiftRight`].includes(e.code)&&(this.tasten.add(e.code),e.code.startsWith(`Arrow`)&&e.preventDefault()))},this._onKeyUp=e=>{this.tasten.delete(e.code)},this._onBlur=()=>{this.tasten.clear(),this._mausZiehen=!1},this._onPointerLockChange=()=>{this.pointerGesperrt=document.pointerLockElement===this.domElement,this.onPointerLockChange?.(this.pointerGesperrt)},this._onMouseDown=e=>{if(this.aktiv&&!this.istMobil&&e.button===0){if(!this.pointerGesperrt&&this.domElement.requestPointerLock)try{let e=this.domElement.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}this._mausZiehen=!0,this._letzteMausX=e.clientX,this._letzteMausY=e.clientY}},this._onMouseMove=e=>{if(this.aktiv&&!this.istMobil){if(this.pointerGesperrt)this._dreheBlick(e.movementX||0,e.movementY||0,.0022);else if(this._mausZiehen){let t=e.clientX-this._letzteMausX,n=e.clientY-this._letzteMausY;this._letzteMausX=e.clientX,this._letzteMausY=e.clientY,this._dreheBlick(t,n,.0032)}}},this._onMouseUp=()=>{this._mausZiehen=!1},this._onTouchStart=e=>{if(!this.aktiv||this._blickTouchId!==null)return;let t=e.changedTouches[0];t&&(this._blickTouchId=t.identifier,this._letzteTouchX=t.clientX,this._letzteTouchY=t.clientY)},this._onTouchMove=e=>{if(this.aktiv&&this._blickTouchId!==null){for(let t of e.changedTouches)if(t.identifier===this._blickTouchId){e.preventDefault();let n=t.clientX-this._letzteTouchX,r=t.clientY-this._letzteTouchY;this._letzteTouchX=t.clientX,this._letzteTouchY=t.clientY,this._dreheBlick(n,r,.0042);break}}},this._onTouchEnd=e=>{if(this._blickTouchId!==null){for(let t of e.changedTouches)if(t.identifier===this._blickTouchId){this._blickTouchId=null;break}}},window.addEventListener(`keydown`,this._onKeyDown),window.addEventListener(`keyup`,this._onKeyUp),window.addEventListener(`blur`,this._onBlur),window.addEventListener(`mousemove`,this._onMouseMove),window.addEventListener(`mouseup`,this._onMouseUp),document.addEventListener(`pointerlockchange`,this._onPointerLockChange),this.domElement.addEventListener(`mousedown`,this._onMouseDown),this.domElement.addEventListener(`touchstart`,this._onTouchStart,{passive:!0}),this.domElement.addEventListener(`touchmove`,this._onTouchMove,{passive:!1}),this.domElement.addEventListener(`touchend`,this._onTouchEnd,{passive:!0}),this.domElement.addEventListener(`touchcancel`,this._onTouchEnd,{passive:!0})}bereinigen(){this.kollisionsGeom?.dispose?.(),this.kollisionsGeom=null,this.kollisionsBvh=null,this.begehbarGeom?.dispose?.(),this.begehbarGeom=null,this.begehbarBvh=null,this.ueberdachtGeom?.dispose?.(),this.ueberdachtGeom=null,this.ueberdachtBvh=null}zerstoeren(){this.deaktivieren(),window.removeEventListener(`keydown`,this._onKeyDown),window.removeEventListener(`keyup`,this._onKeyUp),window.removeEventListener(`blur`,this._onBlur),window.removeEventListener(`mousemove`,this._onMouseMove),window.removeEventListener(`mouseup`,this._onMouseUp),document.removeEventListener(`pointerlockchange`,this._onPointerLockChange),this.domElement.removeEventListener(`mousedown`,this._onMouseDown),this.domElement.removeEventListener(`touchstart`,this._onTouchStart),this.domElement.removeEventListener(`touchmove`,this._onTouchMove),this.domElement.removeEventListener(`touchend`,this._onTouchEnd),this.domElement.removeEventListener(`touchcancel`,this._onTouchEnd),this.bereinigen()}},Cn=Math.PI/180,wn=`uz_kamera_planung_v1`,Tn=12,En=4,Dn=25,On=-60,kn=10,An=24,jn=12,Mn=.25;function Nn(e){return Math.abs(e)<1e-12?0:e}function Pn(e){let t=Number(e);return Number.isFinite(t)?(t%360+360)%360:0}function Fn(e){let t=Number(e);return Number.isFinite(t)?Math.max(On,Math.min(kn,t)):-15}function In(e){let t=Number(e);return Number.isFinite(t)?Math.max(En,Math.min(Dn,Math.round(t))):Tn}function Ln(e,t=0,n=null){let r=(Number(e)||0)*Cn,i=(Number(t)||0)*Cn,a=Math.cos(i),o=Math.sin(i),s=Math.cos(r),c=Math.sin(r),l=0,u=1,d=-1,f=0;if(n&&Array.isArray(n.nord)&&n.nord.length>=3){let e=Number(n.nord[0])||0,t=Number(n.nord[2])||0,r=Math.hypot(e,t);if(r>1e-6&&(l=e/r,u=t/r,d=-u,f=l),Array.isArray(n.ost)&&n.ost.length>=3){let e=Number(n.ost[0])||0,t=Number(n.ost[2])||0,r=Math.hypot(e,t);r>1e-6&&(d=e/r,f=t/r)}}return{x:Nn(a*(s*l+c*d)),y:Nn(o),z:Nn(a*(s*u+c*f))}}function Rn(e){if(!e)return null;e.updateMatrixWorld(!0);let t=[];if(e.traverse(e=>{if(!e.isMesh||!e.geometry?.attributes?.position)return;let n=Array.isArray(e.material)?e.material:[e.material];n.length>0&&n.every(e=>e&&((Number(e.transmission)||0)>.2||e.transparent&&(Number(e.opacity)||1)<.65))||t.push(e)}),!t.length)return null;let n=0;for(let e of t){let t=e.geometry,r=t.attributes.position,i=t.index?t.index.count:r.count;n+=Math.floor(i/3)}if(n===0)return null;let r=new Float32Array(n*9),i=new d,a=0;for(let e of t){let t=e.geometry,n=t.attributes.position,o=t.index,s=e.matrixWorld,c=Math.floor((o?o.count:n.count)/3)*3;for(let e=0;e<c;e++){let t=o?o.getX(e):e;i.set(n.getX(t),n.getY(t),n.getZ(t)).applyMatrix4(s),r[a++]=i.x,r[a++]=i.y,r[a++]=i.z}}let o=new k;return o.setAttribute(`position`,new S(r.subarray(0,a),3)),o}function zn(e,t,n,r,i,a,o,c){let l=An,u=jn,f=s.clamp(Number(r)||90,15,180)*Cn,p=s.clamp(Number(i)||55,15,140)*Cn,m=In(a),h=Ln(t,n,c),g=new d(h.x,h.y,h.z).normalize(),_=new d(0,1,0),y=new d().crossVectors(g,_);y.lengthSq()<1e-6?y.set(1,0,0):y.normalize();let b=new d().crossVectors(y,g).normalize(),x=new v(e.clone(),new d),C=new d,w=new Float32Array(975);for(let t=0;t<=u;t++){let n=(t/u*2-1)*(p*.5),r=Math.cos(n),i=Math.sin(n);for(let n=0;n<=l;n++){let a=(n/l*2-1)*(f*.5),s=Math.cos(a),c=Math.sin(a);C.set(0,0,0).addScaledVector(g,r*s).addScaledVector(y,r*c).addScaledVector(b,i).normalize();let u=m;if(o){x.direction.copy(C);let e=o.raycastFirst(x,2,Mn,m);e&&e.distance<u&&(u=Math.max(Mn,e.distance))}let d=(t*25+n)*3;w[d]=e.x+C.x*u,w[d+1]=e.y+C.y*u,w[d+2]=e.z+C.z*u}}let T=new Float32Array(5832),E=0,D=(e,t,n,r,i,a,o,s,c)=>{T[E++]=e,T[E++]=t,T[E++]=n,T[E++]=r,T[E++]=i,T[E++]=a,T[E++]=o,T[E++]=s,T[E++]=c},O=(e,t)=>(e*25+t)*3,A=e.x,j=e.y,M=e.z;for(let e=0;e<l;e++){let t=O(0,e),n=O(0,e+1);D(A,j,M,w[t],w[t+1],w[t+2],w[n],w[n+1],w[n+2])}for(let e=0;e<u;e++){let t=O(e,l),n=O(e+1,l);D(A,j,M,w[t],w[t+1],w[t+2],w[n],w[n+1],w[n+2])}for(let e=l;e>0;e--){let t=O(u,e),n=O(u,e-1);D(A,j,M,w[t],w[t+1],w[t+2],w[n],w[n+1],w[n+2])}for(let e=u;e>0;e--){let t=O(e,0),n=O(e-1,0);D(A,j,M,w[t],w[t+1],w[t+2],w[n],w[n+1],w[n+2])}for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=O(e,t),r=O(e,t+1),i=O(e+1,t+1),a=O(e+1,t);D(w[n],w[n+1],w[n+2],w[r],w[r+1],w[r+2],w[i],w[i+1],w[i+2]),D(w[n],w[n+1],w[n+2],w[i],w[i+1],w[i+2],w[a],w[a+1],w[a+2])}let N=new k;N.setAttribute(`position`,new S(T,3));let P=new Float32Array(456),F=0,I=(e,t,n,r,i,a)=>{P[F++]=e,P[F++]=t,P[F++]=n,P[F++]=r,P[F++]=i,P[F++]=a},ee=[O(0,0),O(0,l),O(u,l),O(u,0)];for(let e of ee)I(A,j,M,w[e],w[e+1],w[e+2]);for(let e=0;e<l;e++){let t=O(0,e),n=O(0,e+1);I(w[t],w[t+1],w[t+2],w[n],w[n+1],w[n+2]);let r=O(u,e),i=O(u,e+1);I(w[r],w[r+1],w[r+2],w[i],w[i+1],w[i+2])}for(let e=0;e<u;e++){let t=O(e,0),n=O(e+1,0);I(w[t],w[t+1],w[t+2],w[n],w[n+1],w[n+2]);let r=O(e,l),i=O(e+1,l);I(w[r],w[r+1],w[r+2],w[i],w[i+1],w[i+2])}let L=new k;return L.setAttribute(`position`,new S(P,3)),{flaechenGeom:N,kantenGeom:L}}function Bn(){try{if(typeof localStorage>`u`)return null;let e=localStorage.getItem(wn);if(!e)return null;let t=JSON.parse(e);return t&&typeof t==`object`?t:null}catch{return null}}function Vn(e){try{if(typeof localStorage>`u`)return;localStorage.setItem(wn,JSON.stringify(e))}catch{}}var Hn=class{constructor(e,t={}){this.scene=e,this.callbacks=t,this.daten=null,this.positionen=[],this.modelle=[],this.modelleMap=new Map,this.vorschlag={},this.himmelsrichtung=null,this.sichtbar=!1,this.reichweiteM=Tn,this.ausgewaehlteId=null,this.vorschauId=null,this.kameraZustaende=new Map,this.gruppe=new j,this.gruppe.name=`KameraPlanung`,this.gruppe.visible=!1,this.scene.add(this.gruppe),this.eintraege=new Map,this.hindernisGeom=null,this.hindernisBvh=null,this.matKegelNormal=new l({color:5402720,transparent:!0,opacity:.18,depthWrite:!1,side:2}),this.matKegelAktiv=new l({color:4025171,transparent:!0,opacity:.27,depthWrite:!1,side:2}),this.matKantenNormal=new f({color:3889481,transparent:!0,opacity:.55,depthWrite:!1}),this.matKantenAktiv=new f({color:2507829,transparent:!0,opacity:.9,depthWrite:!1}),this.punktGeom=new g(.085,12,10),this.matPunktNormal=new l({color:3095605}),this.matPunktAktiv=new l({color:5402720}),this._projVec=new d}hatDaten(){return this.positionen.length>0&&this.modelle.length>0}istSichtbar(){return this.sichtbar&&this.hatDaten()}setzeDaten(e){if(this._bereinigeEintraege(),!e||!Array.isArray(e.positionen)||!e.positionen.length||!Array.isArray(e.modelle)||!e.modelle.length){this.daten=null,this.positionen=[],this.modelle=[],this.modelleMap.clear(),this.vorschlag={},this.kameraZustaende.clear(),this.sichtbar=!1,this.ausgewaehlteId=null,this.vorschauId=null,this.gruppe.visible=!1,this._meldeAenderung();return}this.daten=e,this.positionen=e.positionen.filter(e=>e&&typeof e.id==`string`&&Array.isArray(e.position)&&e.position.length>=3),this.modelle=e.modelle.filter(e=>e&&typeof e.id==`string`),this.modelleMap=new Map(this.modelle.map(e=>[e.id,e])),this.vorschlag=e.vorschlag&&typeof e.vorschlag==`object`?e.vorschlag:{};let t=Bn();this.sichtbar=!!t?.sichtbar,this.reichweiteM=In(t?.reichweiteM??Tn);let n=this.modelle[0]?.id||``,r=t?.kameras&&typeof t.kameras==`object`?t.kameras:{};this.kameraZustaende.clear();for(let e of this.positionen){let t=this.modelleMap.has(this.vorschlag[e.id])?this.vorschlag[e.id]:n,i=r[e.id],a=i&&this.modelleMap.has(i.modellId)?i.modellId:t,o=i&&Number.isFinite(Number(i.gierGrad))?Pn(i.gierGrad):Pn(e.gier_grad),s=i&&Number.isFinite(Number(i.neigungGrad))?Fn(i.neigungGrad):Fn(e.neigung_grad);this.kameraZustaende.set(e.id,{modellId:a,gierGrad:o,neigungGrad:s}),this._erstelleEintrag(e)}this._aktualisiereSichtbarkeit(),this.sichtbar&&this._baueAlleKegelNeu(),this._meldeAenderung()}setzeWelt(e,t){this.bereinigeWelt(),this.himmelsrichtung=t?.himmelsrichtung_three||null,e&&(this.hindernisGeom=Rn(e),this.hindernisGeom&&(this.hindernisBvh=new O(this.hindernisGeom))),this.hatDaten()&&this.sichtbar&&this._baueAlleKegelNeu()}bereinigeWelt(){this.hindernisGeom?.dispose?.(),this.hindernisGeom=null,this.hindernisBvh=null}setzeSichtbar(e){if(!this.hatDaten())return;let t=!!e;t!==this.sichtbar&&(this.sichtbar=t,t?this._baueAlleKegelNeu():(this.ausgewaehlteId=null,this.vorschauId=null),this._aktualisiereSichtbarkeit(),this._speichern(),this._meldeAenderung())}waehleKamera(e){this.ausgewaehlteId=!e||!this.eintraege.has(e)?null:e,this._aktualisiereMaterialien(),this._meldeAenderung()}setzeVorschauId(e){this.vorschauId=e&&this.eintraege.has(e)?e:null,this._aktualisiereSichtbarkeit(),this._meldeAenderung()}setzeModell(e,t){if(!this.kameraZustaende.has(e)||!this.modelleMap.has(t))return;let n=this.kameraZustaende.get(e);n.modellId!==t&&(n.modellId=t,this._baueKegelNeu(e),this._speichern(),this._meldeAenderung())}setzeAusrichtung(e,t,n){if(!this.kameraZustaende.has(e))return;let r=this.kameraZustaende.get(e);t!=null&&(r.gierGrad=Pn(t)),n!=null&&(r.neigungGrad=Fn(n)),this._baueKegelNeu(e),this._speichern(),this._meldeAenderung()}setzeReichweite(e){let t=In(e);t!==this.reichweiteM&&(this.reichweiteM=t,this._baueAlleKegelNeu(),this._speichern(),this._meldeAenderung())}zuruecksetzen(e){let t=this.positionen.find(t=>t.id===e);if(!t||!this.kameraZustaende.has(e))return;let n=this.modelle[0]?.id||``,r=this.modelleMap.has(this.vorschlag[e])?this.vorschlag[e]:n;this.kameraZustaende.set(e,{modellId:r,gierGrad:Pn(t.gier_grad),neigungGrad:Fn(t.neigung_grad)}),this._baueKegelNeu(e),this._speichern(),this._meldeAenderung()}holeKameraKonfig(e){let t=this.positionen.find(t=>t.id===e),n=this.kameraZustaende.get(e);if(!t||!n)return null;let r=this.modelleMap.get(n.modellId)||this.modelle[0]||null,i=Ln(n.gierGrad,n.neigungGrad,this.himmelsrichtung);return{id:t.id,name:t.name,position:t.position,gierGrad:n.gierGrad,neigungGrad:n.neigungGrad,modell:r,reichweiteM:this.reichweiteM,richtung:i}}holeZustand(){let e=0,t=this.positionen.map(t=>{let n=this.kameraZustaende.get(t.id),r=n&&this.modelleMap.get(n.modellId)||this.modelle[0]||null,i=Number(r?.preis_eur);return Number.isFinite(i)&&(e+=i),{...t,modellId:r?.id||``,modell:r,vorschlagModellId:this.vorschlag[t.id]||``,gierGrad:n?n.gierGrad:Pn(t.gier_grad),neigungGrad:n?n.neigungGrad:Fn(t.neigung_grad)}});return{hatDaten:this.hatDaten(),sichtbar:this.sichtbar,ausgewaehlteId:this.ausgewaehlteId,vorschauId:this.vorschauId,reichweiteM:this.reichweiteM,stand:this.daten?.stand||``,hinweis:this.daten?.hinweis||``,daten:this.daten,positionen:t,modelle:this.modelle,vorschlag:this.vorschlag,gesamtAnzahl:t.length,gesamtPreisEur:e}}projiziereMarker(e,t,n){let r=[];if(!this.istSichtbar()||this.vorschauId)return r;let i=this._projVec;for(let a of this.positionen){let o=this.eintraege.get(a.id);if(!o)continue;i.copy(o.posVec).project(e);let s=i.z>=-1&&i.z<=1&&i.x>=-1.15&&i.x<=1.15&&i.y>=-1.15&&i.y<=1.15;r.push({id:a.id,name:a.name,x:(i.x*.5+.5)*t,y:(-i.y*.5+.5)*n,sichtbar:s,aktiv:a.id===this.ausgewaehlteId})}return r}_erstelleEintrag(e){let t=new d(Number(e.position[0])||0,Number(e.position[1])||0,Number(e.position[2])||0),n=new j;n.name=`Kamera_${e.id}`;let r=new T(this.punktGeom,this.matPunktNormal);r.position.copy(t),n.add(r);let i=new T(new k,this.matKegelNormal);i.renderOrder=2,i.frustumCulled=!1,n.add(i);let a=new c(new k,this.matKantenNormal);a.renderOrder=3,a.frustumCulled=!1,n.add(a),this.gruppe.add(n),this.eintraege.set(e.id,{gruppe:n,kegelMesh:i,kantenLinien:a,punktMesh:r,posVec:t})}_baueKegelNeu(e){let t=this.eintraege.get(e),n=this.kameraZustaende.get(e);if(!t||!n)return;let r=this.modelleMap.get(n.modellId)||this.modelle[0];if(!r)return;let{flaechenGeom:i,kantenGeom:a}=zn(t.posVec,n.gierGrad,n.neigungGrad,r.hfov_grad,r.vfov_grad,this.reichweiteM,this.hindernisBvh,this.himmelsrichtung);t.kegelMesh.geometry.dispose(),t.kegelMesh.geometry=i,t.kantenLinien.geometry.dispose(),t.kantenLinien.geometry=a}_baueAlleKegelNeu(){for(let e of this.positionen)this._baueKegelNeu(e.id);this._aktualisiereMaterialien()}_aktualisiereMaterialien(){for(let[e,t]of this.eintraege.entries()){let n=e===this.ausgewaehlteId;t.kegelMesh.material=n?this.matKegelAktiv:this.matKegelNormal,t.kantenLinien.material=n?this.matKantenAktiv:this.matKantenNormal,t.punktMesh.material=n?this.matPunktAktiv:this.matPunktNormal}}_aktualisiereSichtbarkeit(){this.gruppe.visible=this.istSichtbar()&&!this.vorschauId}_speichern(){let e={};for(let[t,n]of this.kameraZustaende.entries())e[t]={modellId:n.modellId,gierGrad:Math.round(n.gierGrad*10)/10,neigungGrad:Math.round(n.neigungGrad*10)/10};Vn({sichtbar:this.sichtbar,reichweiteM:this.reichweiteM,kameras:e})}_meldeAenderung(){this.callbacks.onChange?.(this.holeZustand())}_bereinigeEintraege(){for(let e of this.eintraege.values())e.kegelMesh.geometry?.dispose?.(),e.kantenLinien.geometry?.dispose?.(),this.gruppe.remove(e.gruppe);this.eintraege.clear()}zerstoeren(){this._bereinigeEintraege(),this.bereinigeWelt(),this.scene.remove(this.gruppe),this.punktGeom.dispose(),this.matKegelNormal.dispose(),this.matKegelAktiv.dispose(),this.matKantenNormal.dispose(),this.matKantenAktiv.dispose(),this.matPunktNormal.dispose(),this.matPunktAktiv.dispose()}},Un=1,Wn=1.3,Gn=2,Kn=1.15,qn=900,Jn=30,Yn=.8,Xn=-2,Zn=2,Qn=`uz_licht_modus`,$n=`uz_helligkeit_blenden`;function er(){try{return localStorage.getItem(Qn)===`hell`?`hell`:`realistisch`}catch{return`realistisch`}}function tr(e){try{localStorage.setItem(Qn,e)}catch{}}function nr(){try{let e=localStorage.getItem($n);if(e===null)return 0;let t=Number(e);return Number.isFinite(t)?s.clamp(t,Xn,Zn):0}catch{return 0}}function rr(e){try{localStorage.setItem($n,String(e))}catch{}}var ir=class{constructor(e,t={}){this.container=e,this.callbacks=t,this.istMobil=Ze(),this.renderer=new b({antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.istMobil?1.5:2)),this.renderer.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight),this.renderer.toneMapping=6,this.renderer.toneMappingExposure=Un,this.renderer.outputColorSpace=C,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,e.appendChild(this.renderer.domElement),this.scene=new y,this.himmel=new nn(this.scene,this.renderer),this.aufhellLicht=ln(),this.scene.add(this.aufhellLicht),this._basisFov=this.istMobil?56:48,this.camera=new x(this._basisFov,(e.clientWidth||window.innerWidth)/Math.max(1,e.clientHeight||window.innerHeight),.08,250),this.orbit=new r(this.camera,this.renderer.domElement),this.orbit.enableDamping=!0,this.orbit.dampingFactor=.065,this.orbit.minDistance=5,this.orbit.maxDistance=60,this.orbit.maxPolarAngle=s.degToRad(85),this.orbit.minPolarAngle=s.degToRad(6),this.orbit.screenSpacePanning=!1,this.modus=`aussen`,this.szeneDaten=null,this.zimmerListe=[],this.modell=null,this.sonne=null,this.lightmaps={},this.geklonteMaterialien=new Set,this.gruppenMeshes=new Map,this.gruppenMaterialien=new Map,this.lightmapMaterialien=[],this.umgebungsMaterialien=new Set,this.gruppenSichtbar=new Map,this.gruppenOpacity=new Map,this.puppenhausAktiv=!1,this.datumStr=null,this.uhrzeitMin=qn,this.tageslaufAktiv=!1,this.lichtModus=er(),this.helligkeitBlenden=nr(),this._tageslichtFaktor=1,this._sonnenzeiten={aufgang:null,untergang:null},this._letzteUiZeitMin=-1,this.kameraFlug=null,this.ego=new Sn(this.camera,this.renderer.domElement,{istMobil:this.istMobil,onPointerLockChange:e=>this.callbacks.onPointerLockChange?.(e)}),this.kameras=new Hn(this.scene,{onChange:e=>this.callbacks.onKameraChange?.(e)}),this._kameraVorschauVorher=null,this._nachtsichtAktiv=!1,this._camFwd=new d,this._nordVektor=new d(0,0,1),this._aktuellerRaumName=null,this._letzterKompassWinkel=null,this._autoBelichtung=Un,this._zielBelichtung=Un,this.renderer.toneMappingExposure=this._autoBelichtung*2**this.helligkeitBlenden,this._letzteZeit=performance.now(),this._rafId=0,this._pausiert=!1,this._onOrbitStart=()=>{this.modus===`aussen`&&(this.kameraFlug=null)},this.orbit.addEventListener(`start`,this._onOrbitStart),this._onResize=()=>this.groesseAnpassen(),window.addEventListener(`resize`,this._onResize),this._schleife()}setzeVariante(e,t=!1){let n=this.camera.position.clone(),r=this.camera.quaternion.clone(),i=this.orbit.target.clone(),a=this.modus,o=new Map(this.gruppenSichtbar),s=this.puppenhausAktiv;this._bereinigeAktuelleSzene(),e.umgebungTex?.dispose?.(),this.szeneDaten=e.szeneDaten||{},this.zimmerListe=Xe(this.szeneDaten),this.modell=e.modell,this.lightmaps=e.lightmaps||{};let c=this.szeneDaten?.himmelsrichtung_three?.nord;Array.isArray(c)&&c.length>=3?(this._nordVektor.set(Number(c[0])||0,0,Number(c[2])||0),this._nordVektor.lengthSq()<1e-5?this._nordVektor.set(0,0,1):this._nordVektor.normalize()):this._nordVektor.set(0,0,1);let l=this._holeZeitzone();t&&this.datumStr||(this.datumStr=pt(l),this.uhrzeitMin=qn,this.tageslaufAktiv=!1),this.sonne=$t(this.istMobil),this.scene.add(this.sonne),this.scene.add(this.sonne.target);let{geklonteMaterialien:u,gruppenMaterialien:d,lightmapMaterialien:f,umgebungsMaterialien:p}=on(this.modell,this.lightmaps,this.szeneDaten,this.istMobil,this.himmel.holeEnvTex());this.geklonteMaterialien=u,this.gruppenMaterialien=d,this.lightmapMaterialien=f,this.umgebungsMaterialien=p,this.gruppenMeshes.clear(),this.modell.traverse(e=>{if(!e.isMesh)return;let t=Qe(e,this.modell);t.gruppe&&(this.gruppenMeshes.has(t.gruppe)||this.gruppenMeshes.set(t.gruppe,[]),this.gruppenMeshes.get(t.gruppe).push(e))}),this.scene.add(this.modell),this.modell.updateMatrixWorld(!0),this.ego.setzeWelt(this.modell,this.szeneDaten),this.kameras.setzeWelt(this.modell,this.szeneDaten),this.gruppenSichtbar.clear(),this.gruppenOpacity.clear();let m=this.szeneDaten?.gruppen_umschaltbar||{};for(let e of Object.keys(m)){let n=t&&o.has(e)?o.get(e):!0;this.gruppenSichtbar.set(e,n),this.gruppenOpacity.set(e,+!!n),this._wendeGruppenOpacityAn(e,+!!n)}this.puppenhausAktiv=t?s:!1,this._aktualisiereSonnenzeiten(),this._aktualisiereLichtNachZeit(!0),this._meldeLichtZustand(),t?(this.camera.position.copy(n),this.camera.quaternion.copy(r),this.orbit.target.copy(i),a===`ego`?(this.modus=`ego`,this.orbit.enabled=!1,this.ego.uebernehmeKamera(),this.ego.aktivieren()):a===`kamera_vorschau`&&this.kameras.vorschauId?(this.modus=`kamera_vorschau`,this.orbit.enabled=!1,this._wendeKameraVorschauAn(this.kameras.vorschauId)):(this.modus=`aussen`,this.orbit.enabled=!0,this.orbit.update())):this._setzeStartAussen(!1),this._aktuellerRaumName=null,this._letzterKompassWinkel=null}_holeStandort(){let e=this.szeneDaten?.standort||{};return{breite:Number.isFinite(Number(e.breite))?Number(e.breite):0,laenge:Number.isFinite(Number(e.laenge))?Number(e.laenge):0,zeitzone:typeof e.zeitzone==`string`&&e.zeitzone?e.zeitzone:`Europe/Berlin`}}_holeZeitzone(){return this._holeStandort().zeitzone}_aktualisiereSonnenzeiten(){if(!this.datumStr)return;let{breite:e,laenge:t,zeitzone:n}=this._holeStandort();this._sonnenzeiten=_t(this.datumStr,e,t,n)}_aktualisiereLichtNachZeit(e=!1){if(!this.datumStr)return;let{breite:t,laenge:n,zeitzone:r}=this._holeStandort(),{azimutGrad:i,hoeheGrad:a}=gt(dt(this.datumStr,this.uhrzeitMin,r),t,n),o=vt(i,a,this.szeneDaten?.himmelsrichtung_three);en(this.sonne,o,a),this.himmel.setzeSonnenRichtung(o,{sofort:e,onEnvMap:e=>sn(this.umgebungsMaterialien,e)}),this._tageslichtFaktor=Xt(a),this._wendeLichtModusAn(),this._aktualisiereKameraNachtsicht()}_istHellModus(){return this.lichtModus===`hell`}_effektiverTageslichtFaktor(){return this._istHellModus()?Math.max(Yn,this._tageslichtFaktor):this._tageslichtFaktor}_istGeoeffnet(){return[`Dach`,`EG_Decken`].some(e=>this.gruppenSichtbar?.has(e)&&!this.gruppenSichtbar.get(e))}_wendeLichtModusAn(){let e=this._istHellModus(),t=this._effektiverTageslichtFaktor();cn(this.lightmapMaterialien,this.lightmaps,this.szeneDaten,t,e||this._istGeoeffnet()),un(this.aufhellLicht,e,this._tageslichtFaktor)}_meldeLichtZustand(){this._letzteUiZeitMin=Math.round(this.uhrzeitMin),this.callbacks.onLichtChange?.(this.holeLichtZustand())}holeLichtZustand(){return{datumStr:this.datumStr||pt(this._holeZeitzone()),uhrzeitMin:this.uhrzeitMin,tageslaufAktiv:this.tageslaufAktiv,lichtModus:this.lichtModus,helligkeitBlenden:this.helligkeitBlenden,hatHausOffen:!!this.lightmaps?.haus_offen,aufgang:this._sonnenzeiten.aufgang,untergang:this._sonnenzeiten.untergang}}setzeDatum(e){/^\d{4}-\d{2}-\d{2}$/.test(String(e||``))&&(this.datumStr=e,this._aktualisiereSonnenzeiten(),this._aktualisiereLichtNachZeit(!0),this._meldeLichtZustand())}setzeUhrzeit(e,t=!1){this.uhrzeitMin=s.clamp(Number(e)||0,0,1440),this._aktualisiereLichtNachZeit(t),this._meldeLichtZustand()}setzeJetzt(){let{datumStr:e,minuten:t}=ft(this._holeZeitzone());this.tageslaufAktiv=!1,this.datumStr=e,this.uhrzeitMin=t,this._aktualisiereSonnenzeiten(),this._aktualisiereLichtNachZeit(!0),this._meldeLichtZustand()}schalteTageslauf(){this.tageslaufAktiv=!this.tageslaufAktiv,this.tageslaufAktiv||this._aktualisiereLichtNachZeit(!0),this._meldeLichtZustand()}setzeLichtModus(e){let t=e===`hell`?`hell`:`realistisch`;t!==this.lichtModus&&(this.lichtModus=t,tr(t),this._wendeLichtModusAn(),this._meldeLichtZustand())}setzeHelligkeit(e){let t=Number(e);if(!Number.isFinite(t))return;let n=Math.round(s.clamp(t,Xn,Zn)*10)/10;this.helligkeitBlenden=n,rr(n),this.renderer.toneMappingExposure=this._autoBelichtung*2**this.helligkeitBlenden,this._meldeLichtZustand()}_setzeStartAussen(e=!0){let t=this.szeneDaten?.start_aussen||{},n=Array.isArray(t.position)?t.position:[-14,10,20],r=Array.isArray(t.ziel)?t.ziel:[0,1,0],i=new d(Number(n[0])||-14,Number(n[1])||10,Number(n[2])||20),a=new d(Number(r[0])||0,Number(r[1])||1,Number(r[2])||0);e?this.fliegeZuOrbit(i,a,.85):(this.kameraFlug=null,this.camera.position.copy(i),this.orbit.target.copy(a),this.orbit.update())}setzeGruppeSichtbar(e,t){this.gruppenSichtbar.has(e)&&(this.gruppenSichtbar.set(e,!!t),this._pruefePuppenhausStatus(),this._wendeLichtModusAn(),this.callbacks.onGruppenChange?.(this.holeGruppenZustand()))}schaltePuppenhaus(){let e=Object.keys(this.szeneDaten?.gruppen_umschaltbar||{});if(!e.length)return;let t=!this.puppenhausAktiv;this.puppenhausAktiv=t;for(let n of e)this.gruppenSichtbar.set(n,!t);t?(this.modus===`kamera_vorschau`&&this.beendeKameraVorschau(!1),this.modus===`ego`&&this.zurueckZurAussenansicht(!1),this.fliegeZuOrbit(new d(-10,16.5,13.5),new d(0,.8,0),.9)):this.modus===`aussen`&&this._setzeStartAussen(!0),this.callbacks.onGruppenChange?.(this.holeGruppenZustand())}_pruefePuppenhausStatus(){let e=Object.keys(this.szeneDaten?.gruppen_umschaltbar||{});this.puppenhausAktiv=e.length?e.every(e=>this.gruppenSichtbar.get(e)===!1):!1}holeGruppenZustand(){let e={};for(let[t,n]of this.gruppenSichtbar.entries())e[t]=n;return{gruppen:e,puppenhaus:this.puppenhausAktiv}}starteEgo(e=null){this.modus===`kamera_vorschau`&&this.beendeKameraVorschau(!1);let t=e;!t&&this.zimmerListe.length>0&&(t=this.zimmerListe[0]);let n;n=t&&Array.isArray(t.start)&&t.start.length>=3?new d(Number(t.start[0])||0,Number(t.start[1])||0,Number(t.start[2])||0):new d(0,0,0),this.kameraFlug=null,this.modus=`ego`,this.orbit.enabled=!1,this.ego.setzeStart(n,t),this.ego.aktivieren(),this._aktuellerRaumName=null,this.callbacks.onModusChange?.(`ego`)}zurueckZurAussenansicht(e=!0){this.modus===`kamera_vorschau`&&this.beendeKameraVorschau(!1);let t=this.modus===`ego`,n=t?this.camera.position.clone().add(this.camera.getWorldDirection(new d).multiplyScalar(4)):null;t&&this.ego.deaktivieren(),this.modus=`aussen`,this.orbit.enabled=!0,this._aktuellerRaumName=null,this.callbacks.onRaumChange?.(null),this.callbacks.onModusChange?.(`aussen`),e&&(n&&this.orbit.target.copy(n),this._setzeStartAussen(!0))}richteNachNordenAus(){if(this.modus!==`aussen`)return;let e=this.camera.position.distanceTo(this.orbit.target),t=Math.max(4,this.camera.position.y-this.orbit.target.y),n=Math.sqrt(Math.max(1,e*e-t*t)),r=this.orbit.target.clone().addScaledVector(this._nordVektor,-n);r.y=this.orbit.target.y+t,this.fliegeZuOrbit(r,this.orbit.target.clone(),.65)}fliegeZuOrbit(e,t,n=.8){let r=this.modus===`aussen`?this.orbit.target.clone():this.camera.position.clone().add(this.camera.getWorldDirection(new d).multiplyScalar(4));this.kameraFlug={startPos:this.camera.position.clone(),zielPos:e.clone(),startZiel:r,zielZiel:t.clone(),verstrichen:0,dauer:Math.max(.1,n)}}setzeJoystick(e,t){this.ego.setzeJoystick(e,t)}setzeKameraDaten(e){this.kameras.setzeDaten(e)}holeKameraZustand(){return this.kameras.holeZustand()}setzeKamerasSichtbar(e){!e&&this.modus===`kamera_vorschau`&&this.beendeKameraVorschau(!0),this.kameras.setzeSichtbar(e),this.kameras.istSichtbar()||this.callbacks.onKameraMarker?.([])}waehleKamera(e){this.kameras.waehleKamera(e)}setzeKameraModell(e,t){this.kameras.setzeModell(e,t),this.modus===`kamera_vorschau`&&this.kameras.vorschauId===e&&this._wendeKameraVorschauAn(e)}setzeKameraAusrichtung(e,t,n){this.kameras.setzeAusrichtung(e,t,n),this.modus===`kamera_vorschau`&&this.kameras.vorschauId===e&&this._wendeKameraVorschauAn(e)}setzeKameraReichweite(e){this.kameras.setzeReichweite(e)}zuruecksetzeKamera(e){this.kameras.zuruecksetzen(e),this.modus===`kamera_vorschau`&&this.kameras.vorschauId===e&&this._wendeKameraVorschauAn(e)}starteKameraVorschau(e){this.kameras.holeKameraKonfig(e)&&(this.modus!==`kamera_vorschau`&&(this._kameraVorschauVorher={modus:this.modus,pos:this.camera.position.clone(),quat:this.camera.quaternion.clone(),ziel:this.orbit.target.clone(),fov:this.camera.fov,egoFussPos:this.ego.fussPos.clone(),egoYaw:this.ego.yaw,egoPitch:this.ego.pitch},this.modus===`ego`&&this.ego.deaktivieren(),this.modus=`kamera_vorschau`,this.orbit.enabled=!1,this.kameraFlug=null),this.kameras.waehleKamera(null),this.kameras.setzeVorschauId(e),this.callbacks.onKameraMarker?.([]),this._wendeKameraVorschauAn(e))}_wendeKameraVorschauAn(e){let t=this.kameras.holeKameraKonfig(e);if(!t)return;let[n,r,i]=t.position,a=t.richtung,o=s.clamp(Number(t.modell?.vfov_grad)||55,20,120);this.camera.position.set(Number(n)||0,Number(r)||0,Number(i)||0),this.camera.up.set(0,1,0),this.camera.lookAt((Number(n)||0)+a.x,(Number(r)||0)+a.y,(Number(i)||0)+a.z),this.camera.fov=o,this.camera.updateProjectionMatrix(),this._aktualisiereKameraNachtsicht()}beendeKameraVorschau(e=!0){if(this.modus!==`kamera_vorschau`&&!this.kameras.vorschauId)return;let t=this._kameraVorschauVorher;this._kameraVorschauVorher=null,this.kameras.setzeVorschauId(null),this._setzeNachtsicht(!1),this.camera.fov=t?.fov||this._basisFov,this.camera.updateProjectionMatrix(),e?t?.modus===`ego`?(this.modus=`ego`,this.orbit.enabled=!1,this.ego.fussPos.copy(t.egoFussPos),this.ego.yaw=t.egoYaw,this.ego.pitch=t.egoPitch,this.ego.aktivieren(),this.callbacks.onModusChange?.(`ego`)):(this.modus=`aussen`,this.orbit.enabled=!0,t&&(this.camera.position.copy(t.pos),this.camera.quaternion.copy(t.quat),this.orbit.target.copy(t.ziel),this.orbit.update()),this.callbacks.onModusChange?.(`aussen`)):(this.modus=`aussen`,this.orbit.enabled=!0)}_aktualisiereKameraNachtsicht(){let e=this.modus===`kamera_vorschau`&&this._tageslichtFaktor<.25;this._setzeNachtsicht(e)}_setzeNachtsicht(e){let t=!!e;t!==this._nachtsichtAktiv&&(this._nachtsichtAktiv=t,this.container.classList.toggle(`kamera-nachtsicht`,t),this.callbacks.onKameraNachtsichtChange?.(t))}groesseAnpassen(){if(this._pausiert)return;let e=this.container.clientWidth||window.innerWidth,t=Math.max(1,this.container.clientHeight||window.innerHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}setzePausiert(e){let t=!!e;t!==this._pausiert&&(this._pausiert=t,t?(this._rafId&&=(cancelAnimationFrame(this._rafId),0),document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock?.()):(this._letzteZeit=performance.now(),this.groesseAnpassen(),this._schleife()))}_wendeGruppenOpacityAn(e,t){let n=this.gruppenMeshes.get(e);if(n){let e=t>.01;for(let t of n)t.visible=e}let r=this.gruppenMaterialien.get(e);if(r){let e=t>=.995;for(let n of r){let r=n.userData._origOpacity??1,i=!!n.userData._origTransparent,a=n.userData._origDepthWrite??!0;e?(n.opacity=r,n.transparent=i,n.depthWrite=a):(n.transparent=!0,n.opacity=r*t,n.depthWrite=!1)}}}_aktualisiereGruppenBlenden(e){for(let[t,n]of this.gruppenSichtbar.entries()){let r=this.gruppenOpacity.get(t)??1,i=+!!n;if(Math.abs(r-i)<.002)continue;let a=s.clamp(r+Math.sign(i-r)*e*6,0,1);this.gruppenOpacity.set(t,a),this._wendeGruppenOpacityAn(t,a)}}_aktualisiereKameraFlug(e){if(!this.kameraFlug)return;this.kameraFlug.verstrichen+=e;let t=Math.min(1,this.kameraFlug.verstrichen/this.kameraFlug.dauer),n=t<.5?4*t*t*t:1-(-2*t+2)**3/2;this.camera.position.lerpVectors(this.kameraFlug.startPos,this.kameraFlug.zielPos,n),this.orbit.target.lerpVectors(this.kameraFlug.startZiel,this.kameraFlug.zielZiel,n),this.orbit.update(),t>=1&&(this.kameraFlug=null)}_aktualisiereBelichtung(e,t){let n=s.lerp(1.55,1,this._effektiverTageslichtFaktor());if(this.modus===`ego`){let e=!!t||this.ego.istUeberdacht();this._zielBelichtung=e?Gn:Kn*n}else if(this.modus===`kamera_vorschau`)this._zielBelichtung=this._nachtsichtAktiv?1.85:Un*n;else{let e=this.puppenhausAktiv?Wn:Un;this._zielBelichtung=e*n}let r=1-Math.exp(-3.5*e);this._autoBelichtung=s.lerp(this._autoBelichtung,this._zielBelichtung,r),this.renderer.toneMappingExposure=this._autoBelichtung*2**this.helligkeitBlenden}_aktualisiereKompass(){this.camera.getWorldDirection(this._camFwd);let e=this._camFwd.x,t=this._camFwd.z,n=Math.hypot(e,t);if(n<1e-4)return;e/=n,t/=n;let r=this._nordVektor.x,i=this._nordVektor.z,a=r*e+i*t,o=r*-t+i*e,c=Math.atan2(o,a)*s.RAD2DEG;(this._letzterKompassWinkel===null||Math.abs(c-this._letzterKompassWinkel)>.25)&&(this._letzterKompassWinkel=c,this.callbacks.onKompassChange?.(c))}_schleife(){if(this._pausiert)return;this._rafId=requestAnimationFrame(()=>this._schleife());let e=performance.now(),t=Math.min(.05,Math.max(.001,(e-this._letzteZeit)/1e3));this._letzteZeit=e,this.tageslaufAktiv&&this.datumStr&&(this.uhrzeitMin=(this.uhrzeitMin+t*Jn)%1440,this._aktualisiereLichtNachZeit(!1),Math.round(this.uhrzeitMin)!==this._letzteUiZeitMin&&this._meldeLichtZustand()),this._aktualisiereGruppenBlenden(t);let n=null;if(this.modus===`ego`){this.ego.aktualisieren(t),n=et(this.camera.position.x,this.camera.position.z,this.zimmerListe);let e=n?.name||null;e!==this._aktuellerRaumName&&(this._aktuellerRaumName=e,this.callbacks.onRaumChange?.(n))}else this.modus!==`kamera_vorschau`&&(this.kameraFlug?this._aktualisiereKameraFlug(t):this.orbit.update());if(this._aktualisiereBelichtung(t,n),this._aktualisiereKompass(),this.renderer.render(this.scene,this.camera),this.kameras.istSichtbar()&&!this.kameras.vorschauId){let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.callbacks.onKameraMarker?.(this.kameras.projiziereMarker(this.camera,e,t))}}_bereinigeAktuelleSzene(){for(let e of this.umgebungsMaterialien)e.envMap=null;this.umgebungsMaterialien.clear();for(let e of this.lightmapMaterialien)e.mat.lightMap=null;if(this.lightmapMaterialien=[],this.modell){this.scene.remove(this.modell);let e=new Set;this.modell.traverse(t=>{if(!t.isMesh)return;t.geometry?.dispose?.();let n=Array.isArray(t.material)?t.material:[t.material];for(let t of n)if(t&&!e.has(t)){e.add(t);for(let e of Object.values(t))e&&e.isTexture&&!e.isPMREMTexture&&e.dispose();t.dispose()}}),this.modell=null}for(let e of this.geklonteMaterialien)e.dispose?.();this.geklonteMaterialien.clear();for(let e of Object.values(this.lightmaps))e?.dispose?.();this.lightmaps={},this.sonne&&=(this.scene.remove(this.sonne),this.scene.remove(this.sonne.target),this.sonne.shadow?.dispose?.(),null),this.ego.bereinigen(),this.kameras.bereinigeWelt()}zerstoeren(){cancelAnimationFrame(this._rafId),window.removeEventListener(`resize`,this._onResize),this.orbit.removeEventListener(`start`,this._onOrbitStart),this._setzeNachtsicht(!1),this.kameras.zerstoeren(),this.ego.zerstoeren(),this.orbit.dispose(),this._bereinigeAktuelleSzene(),this.aufhellLicht&&=(this.scene.remove(this.aufhellLicht),null),this.himmel.zerstoeren(),this.renderer.dispose(),this.renderer.domElement?.remove()}},ar=document.getElementById(`canvas-container`),or=document.getElementById(`ui-root`),sr=document.getElementById(`overlay-root`),X=at(sr),Z=null,Q=null,$=null,cr=null,lr=`3d`,ur=[],dr=``,fr=!1;function pr(){if(Q)return;Q=Ot(or,{onAnsichtChange:(e,t)=>mr(e,t),onSeiteEscape:()=>{lr===`stil`&&$?.zurueckZurUebersicht()},onVarianteWaehlen:e=>gr(e),onGruppeSchalten:(e,t)=>Z?.setzeGruppeSichtbar(e,t),onPuppenhaus:()=>Z?.schaltePuppenhaus(),onDatumChange:e=>Z?.setzeDatum(e),onUhrzeitChange:(e,t)=>Z?.setzeUhrzeit(e,t),onJetztKlick:()=>Z?.setzeJetzt(),onTageslaufToggle:()=>Z?.schalteTageslauf(),onLichtModusChange:e=>Z?.setzeLichtModus(e),onHelligkeitChange:e=>Z?.setzeHelligkeit(e),onRaumWaehlen:e=>Z?.starteEgo(e),onStarteEgo:()=>Z?.starteEgo(null),onZurueckAussen:()=>Z?.zurueckZurAussenansicht(!0),onKompassKlick:()=>Z?.richteNachNordenAus(),onJoystick:(e,t)=>Z?.setzeJoystick(e,t),onKamerasSchalten:e=>Z?.setzeKamerasSichtbar(e),onKameraWaehlen:e=>Z?.waehleKamera(e),onKameraPanelSchliessen:()=>Z?.waehleKamera(null),onKameraModellChange:(e,t)=>Z?.setzeKameraModell(e,t),onKameraAusrichtungChange:(e,t,n)=>Z?.setzeKameraAusrichtung(e,t,n),onKameraReichweiteChange:e=>Z?.setzeKameraReichweite(e),onKameraZuruecksetzen:e=>Z?.zuruecksetzeKamera(e),onKameraVorschauStarten:e=>Z?.starteKameraVorschau(e),onKameraVorschauBeenden:()=>Z?.beendeKameraVorschau(!0),onAbmelden:()=>{Ce(),window.location.reload()}});let{inhalt:e,scrollRoot:t}=Q.holeSeitenContainer();$=Ye(e,t),cr=Ge(e)}function mr(e,{erneutGeklickt:t=!1}={}){lr=e,Z?.setzePausiert(e!==`3d`),e===`3d`?($?.schliessen(),cr?.schliessen()):e===`stil`?(cr?.schliessen(),t&&$?.hatDetailOffen()?$.zurueckZurUebersicht():$?.oeffnen()):e===`einkauf`&&($?.schliessen(),cr?.oeffnen())}async function hr(){if(ur=fn(),!ur.length){X.zeigen(R(`laden.keineDatenTitel`)),X.zeigeFehler(R(`laden.keineDatenText`));return}dr=ur.includes(`vorher`)?`vorher`:ur[0],pr(),Z=new ir(ar,{onModusChange:e=>Q?.setzeModus(e),onPointerLockChange:e=>Q?.setzePointerLock(e),onRaumChange:e=>Q?.setzeAktuellenRaum(e),onGruppenChange:e=>Q?.setzeGruppenZustand(e),onLichtChange:e=>Q?.setzeLichtZustand(e),onKompassChange:e=>Q?.setzeKompassWinkel(e),onKameraChange:e=>Q?.setzeKameraZustand(e),onKameraMarker:e=>Q?.aktualisiereKameraMarker(e),onKameraNachtsichtChange:e=>Q?.setzeKameraNachtsicht(e)});let e=je(`uebersetzungen.json`).then(e=>le(e)).catch(()=>null),t=je(`kameras.json`).catch(()=>null);await gr(dr,!1),await e;let n=await t;Z.setzeKameraDaten(n),lr!==`3d`&&Z.setzePausiert(!0)}async function gr(e,t=!0){if(fr||!Z)return;fr=!0;let n=t?R(`laden.wechsleVariante`,{name:it(e)}):R(`laden.titel3d`);X.zeigen(n);try{let n=await mn(e,e=>{X.aktualisieren(e)});dr=e,Z.setzeVariante(n,t),Q.setzeDaten(ur,dr,n.szeneDaten,Z.holeGruppenZustand()),Q.setzeLichtZustand(Z.holeLichtZustand()),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),X.verbergen()}catch(e){console.error(`Variant load failed:`,e),X.zeigeFehler(R(`laden.fehler3d`))}finally{fr=!1}}async function _r(){let e=!1;try{e=await Se()}catch{e=!1}e?await hr():kt(sr,()=>{hr()})}_r();