/**
 * Interface language: German by default, English on request.
 *
 * t('key', { name: value }) looks a string up in the current language and
 * fills in its {name} placeholders; {n|Baum|Bäume} picks the singular when
 * n is 1. Static text in index.html carries a
 * data-i18n (text), data-i18n-html (markup), data-i18n-placeholder or
 * data-i18n-title attribute naming its key and is filled in by applyStatic().
 * The choice comes from ?lang=, else what this browser chose last, else
 * German. Names from the datasets (a market, a street) stay as published.
 */

export type Lang = 'de' | 'en';

const de = {
  'page.title': 'Berlin — Das Spiel',
  'boot.sub': 'aus offenen Geodaten gebaut',
  'boot.start': 'starte…',
  'boot.manifest': 'lese Manifest…',
  'boot.textures': 'Bodentexturen',
  'boot.sky': 'Himmelslicht',
  'boot.tile': 'lade Kachel {k}',
  'boot.ready': 'bereit',
  'boot.failed': 'Laden fehlgeschlagen: {e}',

  'keys.help': '<kbd>W A S D</kbd> bewegen · <kbd>Q</kbd> <kbd>E</kbd> drehen · <kbd>R</kbd> <kbd>F</kbd> neigen<br>'
    + '<kbd>Shift</kbd> rennen · <kbd>Leertaste</kbd> springen<br>'
    + 'nach oben schauen und vorwärts laufen zum Fliegen · in den Boden fliegen zum Landen<br>'
    + '<kbd>1</kbd> zu Fuß · <kbd>2</kbd> Rad · <kbd>3</kbd> Scooter · <kbd>4</kbd> Auto · <kbd>5</kbd> Boot<br>'
    + '<kbd>H</kbd> fliegen · <kbd>C</kbd> Kamera · <kbd>N</kbd> Nacht · <kbd>T</kbd> Beschriftung<br>'
    + '<kbd>G</kbd> Schatten · <kbd>M</kbd> Kartenzoom · <kbd>X</kbd> zum Start<br>'
    + '<kbd>L</kbd> Datenebenen · <kbd>/</kbd> Suche · <kbd>Esc</kbd> Maus freigeben<br>'
    + '<kbd>P</kbd> Spielmodi',
  'layers.title': 'Datenebenen',
  'layers.add': '+ GeoJSON oder CSV hinzufügen (oder Datei hineinziehen)',
  'layers.addWfs': '+ WFS-Dienst laden',
  'layers.note': 'Dateien werden nur in diesem Browser gelesen und nirgendwohin hochgeladen. Punkte brauchen lat/lon oder EPSG:25833.',
  'layers.data': 'Datensätze',
  'osm.streets': 'Straßennamen',
  'osm.refresh': 'Erfrischung', 'osm.food': 'Essen & Trinken', 'osm.shop': 'Läden',
  'osm.culture': 'Kultur', 'osm.transit': 'Nahverkehr', 'osm.green': 'Parks',
  'imp.title': 'Daten importieren',
  'imp.rows': '{n} {n|Zeile|Zeilen}',
  'imp.name': 'Name der Ebene',
  'imp.where': 'Raumbezug',
  'imp.geom': 'aus der Geometrie der Features',
  'imp.x': 'Länge / X (Rechtswert)', 'imp.y': 'Breite / Y (Hochwert)',
  'imp.label': 'Beschriftung',
  'imp.attrs': 'Zusatzinformationen am Punkt',
  'imp.ok': 'Importieren', 'imp.cancel': 'Abbrechen',
  'wfs.title': 'WFS-Dienst laden',
  'wfs.help': 'Adresse eines WFS, z. B. von daten.berlin.de (Ressource „WFS“). Der Dienst muss Browserzugriff erlauben; gdi.berlin.de tut das.',
  'wfs.query': 'Abfragen', 'wfs.load': 'Laden', 'wfs.loading': 'frage den Dienst …',
  'wfs.badUrl': 'keine gültige Adresse',
  'wfs.noTypes': 'der Dienst nennt keine Feature-Typen',
  'wfs.unreachable': 'Dienst nicht erreichbar, oder er erlaubt keinen Zugriff aus dem Browser (CORS)',
  'wfs.noJson': 'der Dienst liefert diesen Typ nicht als GeoJSON',
  'wfs.capped': 'die ersten {n} von {total}',
  'layers.none': 'noch keine',
  'layers.remove': 'Ebene entfernen',
  'layers.added': '{name}: {n} Punkte',
  'layers.inArea': '{n} im gebauten Gebiet',
  'layers.outside': '{n} außerhalb Berlins ausgelassen',
  'layer.toiletten': 'Öffentliche Toiletten',
  'layer.schulen': 'Schulen',
  'err.noPoints': 'keine verwendbaren Punkte',
  'err.farAway': 'keiner der {n} Punkte liegt bei Berlin – bitte die Koordinatenspalten prüfen',
  'err.json': 'kein gültiges JSON – erwartet wird GeoJSON oder eine .csv-Datei',
  'err.noFeatures': 'keine Features – erwartet wird eine GeoJSON-FeatureCollection',
  'err.crs': 'Koordinaten wie {x}, {y} passen zu keinem lesbaren System (WGS84, EPSG:25833, Web Mercator)',
  'err.csvEmpty': 'die CSV hat keine Datenzeilen',
  'err.csvCols': 'keine Koordinatenspalten: lat/lon (WGS84) oder x/y (EPSG:25833) nötig',
  'search.placeholder': 'Adresse oder Ort…',
  'search.link': 'Link',
  'search.linkTitle': 'Link zu diesem Ort kopieren',
  'search.looking': 'suche „{q}“…',
  'search.failed': 'Suche fehlgeschlagen: {e}',
  'search.busy': 'die letzte Suche läuft noch',
  'search.none': 'kein Treffer für „{q}“',
  'search.outside': '{name} liegt außerhalb der geladenen Kacheln (~{d} m entfernt)',
  'credits': 'Gebäude, Straßen © OpenStreetMap-Mitwirkende (ODbL), modelliert mit OSM2World · '
    + 'Gelände: ALS Berlin · Luftbilder: TrueDOP 2024 · Bäume: Baumbestand Berlin (dl-de/zero-2.0)',

  'credits.short': '© OpenStreetMap-Mitwirkende (ODbL) · Geodaten Berlin (dl-de/zero-2.0)',
  'hud.fps': 'fps', 'hud.draws': 'Draws', 'hud.tris': 'Mio. Dreiecke',
  'hud.buildings': 'Gebäude', 'hud.trees': 'Bäume', 'hud.tiles': 'Kacheln',
  'hud.zoom': 'M — {n} M',
  'move.foot': 'zu Fuß', 'move.bike': 'auf dem Rad', 'move.scooter': 'auf dem E-Scooter',
  'move.car': 'am Steuer', 'move.boat': 'im Motorboot', 'move.flying': 'im Flug',

  'hint.foot': 'zu Fuß',
  'hint.bike': 'auf dem Rad – Shift tritt kräftiger',
  'hint.scooter': 'auf dem E-Scooter',
  'hint.car': 'im Auto – W/S Gas, A/D lenken',
  'hint.boat': 'im Motorboot – W/S Gas, A/D Ruder, nur auf dem Wasser',
  'hint.noWater': 'kein Wasser in der Nähe – das Boot braucht Spree, Kanal oder See',
  'hint.cam0': 'Verfolgerkamera', 'hint.cam1': 'nah dran', 'hint.cam2': 'Ego-Perspektive',
  'hint.night': 'Nacht', 'hint.day': 'Tag',
  'hint.flyOn': 'Flug – Shift für Boost, Leertaste/Strg hoch und runter',
  'hint.flyOff': 'wieder am Boden',
  'hint.airborne': 'in der Luft – nach unten schauen und in den Boden fliegen zum Landen',
  'hint.landed': 'gelandet',
  'hint.labelsOn': 'Beschriftung an', 'hint.labelsOff': 'Beschriftung aus',
  'hint.layersOn': 'Datenebenen eingeblendet', 'hint.layersOff': 'Datenebenen ausgeblendet',
  'hint.respawn': 'zurück am Start',
  'hint.shadowsOn': 'Schatten an', 'hint.shadowsOff': 'Schatten aus',
  'hint.linkCopied': 'Link zu diesem Ort kopiert',
  'hint.free': 'Freies Erkunden · klicken zum Umsehen · P für Spielmodi',
  'load.play': 'Los geht’s', 'load.back': 'Zurück zum Menü (Esc)',
  'load.ready': 'Alles bereit – Enter oder Leertaste startet', 'load.readyTouch': 'Alles bereit',
  'load.keys.heat': 'W A S D=laufen|Shift=rennen – heizt dich auf|1 2 3=zu Fuß, Rad, Scooter|mouse=umsehen|=Im Schatten bleiben, an Brunnen und Badestellen abkühlen',
  'load.keys.giessen': 'W A S D=laufen|Shift=rennen|1 2 3=zu Fuß, Rad, Scooter|mouse=umsehen|=An der Pumpe stehen bleiben füllt auf, am 💧-Baum gießt',
  'load.keys.toilets': 'W A S D=laufen|Shift=rennen|1 2 3 4 5=zu Fuß, Rad, Scooter, Auto, Boot|Leertaste=springen|mouse=umsehen',
  'load.keys.doener': 'W A S D=laufen|Shift=rennen|1 2 3=zu Fuß, Rad, Scooter|mouse=umsehen|=In einen 🥙 hineinlaufen, um zu essen',
  'load.keys.common': 'C=Kamera|P Esc=Pause',
  'load.touch': 'links ziehen=bewegen|rechts wischen=umsehen|🚲=zum gezeigten Fahrzeug wechseln|⤒=springen|⏸=Pause',
  'load.heat': 'Asphalt wird vorgeheizt…|Trinkbrunnen werden aufgedreht…|Sonnencreme wird verteilt…|Schattenplätze werden gezählt…',
  'load.giessen': 'Wassersäcke werden gefüllt…|Straßenpumpen werden geölt…|Jungbäume werden nach ihrem Durst gefragt…',
  'load.toilets': 'Klopapier wird nachgefüllt…|Toiletten werden gezählt…|Die Blase füllt sich…|50 Cent werden gesucht…',
  'load.doener': 'Der Spieß wird gedreht…|Zwiebeln werden geschnitten…|Soße wird angerührt…|„Mit alles?“',
  'hint.noFair': 'In diesem Build gibt es keinen fairen Start – gespielt wird hier, ohne Wertung',
  'hint.cantStart': 'Start fehlgeschlagen: {e}',
  'hint.notIn': 'nicht bei {game}',
  'hint.noFlying': 'in diesem Spiel wird nicht geflogen',
  'hint.pEnds': 'Esc oder P: Pause – dort lässt sich das Spiel beenden',

  'menu.free.title': 'Freies Erkunden',
  'menu.free.blurb': 'Laufen, radeln, fahren und fliegen durch ganz Berlin. Mit L eigene Datenebenen hinzufügen.',
  'menu.free.source': 'alles offene Daten',
  'menu.notPlayed': 'heutiger Startpunkt: noch nicht gespielt',
  'menu.todayBest': 'heute bestes: {n} Punkte',
  'menu.note': 'Ziele kurz hintereinander bauen eine Combo bis ×5 auf und bringen Extrasekunden · '
    + '✨ goldene Ziele zählen dreifach<br>'
    + 'Ein Klick auf einen Modus startet am Startpunkt des Tages – derselbe für alle, '
    + 'also vergleichbare Punkte · <kbd>P</kbd> holt dieses Menü zurück',
  'menu.challenge': '{emoji} Herausforderung: {title}',
  'menu.challengeText': 'Jemand hat dich herausgefordert. Gleicher Startpunkt, gleiche Ziele – schlag die Punktzahl.',
  'menu.start': 'Los',
  'menu.unranked': 'dort gespielt, wo du standest – ohne Wertung',
  'menu.today': 'Startpunkt des Tages · Bestwert {best}',
  'menu.course': 'Startpunkt {seed} · Bestwert {best}',
  'menu.newBest': '★ neuer Bestwert! ({course})',
  'menu.data': 'Daten: {src}',
  'menu.again': 'Nochmal', 'menu.freeRoam': 'Freies Erkunden',
  'menu.share': 'Startpunkt teilen', 'menu.copied': 'Link kopiert',
  'menu.abandoned': 'Spiel abgebrochen.',
  'scores.title': 'Bestenliste',
  'scores.unranked': 'ohne Wertung',
  'board.close': 'Schließen',
  'board.today': 'Startpunkt des Tages · {date}',
  'board.loading': 'lädt…',
  'board.offline': 'Die gemeinsame Bestenliste ist gerade nicht erreichbar.',
  'board.empty': 'Heute noch keine Einträge – hol dir Platz 1!',
  'board.players': '{n} {n|Person|Personen} an diesem Startpunkt',
  'board.joinHint': 'Gib oben einen Spitznamen ein, um mitzuspielen.',
  'board.mine': 'Deine Spiele',
  'board.notPlayed': 'Noch nicht gespielt.',
  'board.record': 'Rekord {n}', 'board.todayMine': 'heute {n}',
  'board.played': '{n} {n|Spiel|Spiele}',
  'board.course': 'Startpunkt {seed}',
  'board.name': 'Dein Name in der Bestenliste',
  'board.namePh': 'Spitzname',
  'board.save': 'Speichern',
  'board.ok': 'Gespeichert – deine Spiele kommen jetzt in die Bestenliste.',
  'board.taken': 'Diesen Namen hat schon jemand.',
  'board.invalid': '2–20 Zeichen: Buchstaben, Ziffern, Leerzeichen, - _ .',
  'board.privacy': 'Bitte einen Spitznamen, nicht deinen echten Namen. Gespeichert werden nur Name und Punkte – '
    + 'kein Konto, keine IP-Adresse. Ohne Namen bleiben deine Spiele in diesem Browser.',
  'board.rank': '🏆 Platz {rank} von {n} an diesem Startpunkt',
  'board.localRank': '🏆 Platz {rank} von {n} in diesem Browser',
  'board.local': 'In diesem Browser gespeichert – die gemeinsame Bestenliste ist gerade nicht erreichbar.',
  'board.localNote': 'Die gemeinsame Bestenliste ist gerade nicht erreichbar – das sind die Spiele in diesem Browser.',
  'board.noName': '(ohne Namen)',
  'board.join': 'Mit Spitznamen in die Bestenliste:',
  'board.joinBtn': 'Eintragen',
  'menu.short': 'Nur {n} Punkte am Rekord vorbei – nochmal?',
  'menu.stats': 'beste Combo ×{c}',
  'menu.golds': '✨ {g} {g|goldenes Ziel|goldene Ziele}',

  'game.go': 'LOS!',
  'pause.title': 'Pause',
  'pause.info': 'noch {time} · {n} Punkte',
  'pause.resume': 'Weiter',
  'pause.restart': 'Neu starten',
  'pause.exit': 'Spiel beenden',
  'pause.note': '<kbd>Esc</kbd> oder <kbd>P</kbd> spielt weiter',
  'dur.s': '{n} Sekunden',
  'dur.m': '{n} {n|Minute|Minuten}',
  'game.none': 'in der Nähe ist nichts mehr',
  'game.noTargets': 'hier im gebauten Gebiet gibt es keine Ziele',
  'game.points': '{n} Punkte',
  'game.combo': 'COMBO ×{n}',
  'game.comboEnd': 'Combo vorbei',
  'game.time': '+{n} s',
  'game.gold': '✨ GOLD ×{n}',
  'game.medal': '{m} Medaille!',
  'game.record': '🏆 NEUER REKORD!',
  'game.best': '🏆 Rekord {n}',
  'game.beaten': '🏆 Rekord geknackt!',
  'game.chase': '🏆 Zu schlagen: {n} Punkte',
  'game.next': '{m} noch {n}',
  'game.allMedals': '🥇 geschafft!',


  'mode.heat.title': 'Hitzewelle',
  'mode.heat.blurb': '34 °C und es wird heißer. Bleib im Schatten der Bäume, hüpf von Trinkbrunnen zu Planschen, kühlen Räumen und Badestellen und halte {dur} durch.',
  'mode.heat.controls': 'Schatten bremst die Hitze · Rennen heizt auf · 1 2 3 zu Fuß, Rad, Scooter',
  'mode.heat.source': 'Trinkbrunnen, Zierbrunnen, Kühle Räume, Badestellen · im Geist der Erfrischungskarte',
  'mode.heat.score': '<b>{n}</b> {n|Abkühlung|Abkühlungen}',
  'mode.heat.unit': '{n} {n|Abkühlung|Abkühlungen}',
  'mode.heat.shade': '🌳 Schatten', 'mode.heat.sun': '☀️ Sonne',
  'mode.heat.warn': '🥵 Überhitzung! Such Wasser oder Schatten',
  'mode.heat.drink': 'Trinkbrunnen – ahh, kaltes Wasser',
  'mode.heat.splash': 'Platsch! Rein in den Brunnen',
  'mode.heat.indoor': 'Kühler Raum – Klimaanlage!',
  'mode.heat.swim': 'Ab ins Wasser! Komplett abgekühlt',
  'mode.heat.won': 'Hitze besiegt!', 'mode.heat.lost': 'Hitzschlag!',
  'mode.heat.wonLine': '{dur} durchgehalten und {n}-mal abgekühlt.',
  'mode.heat.lostLine': 'Nach {time} überhitzt, mit {n} {n|Abkühlung|Abkühlungen}.',
  'mode.heat.bonus': 'Durchgehalten: +{n} Punkte',
  'mode.heat.tip': 'Tipp: Geh im Schatten der Straßenbäume – Rennen heizt dich auf.',

  'mode.giessen.title': 'Gieß den Kiez',
  'mode.giessen.blurb': 'Junge Straßenbäume haben Durst. Füll deinen Wassersack an einer Straßenpumpe und gieß in {dur} so viele Bäume wie möglich. Je jünger der Baum, desto mehr braucht er.',
  'mode.giessen.controls': 'an der Pumpe stehen füllt auf · am 💧-Baum stehen gießt · 1 2 3 zu Fuß, Rad, Scooter',
  'mode.giessen.source': 'Baumkataster (Bäume unter 15 Jahren) · OSM-Straßenpumpen wie bei Gieß den Kiez',
  'mode.giessen.score': '<b>{n}</b> {n|Baum|Bäume} gegossen · <b>{l}</b> L',
  'mode.giessen.unit': '{n} {n|Baum|Bäume}',
  'mode.giessen.tree': 'Jungbaum, {age}', 'mode.giessen.age1': '1 Jahr', 'mode.giessen.ageN': '{n} Jahre',
  'mode.giessen.age0': 'unter 1 Jahr',
  'mode.giessen.pump': 'Straßenpumpe',
  'mode.giessen.full': '🪣 Voll! Ab zu den Bäumen',
  'mode.giessen.thanks': '🌳 Danke! {name} hat {l} L bekommen',
  'mode.giessen.empty': '🪣 Leer – such eine Straßenpumpe 🚰',
  'mode.giessen.watering': 'gieße… {got}/{need} L',
  'mode.giessen.pumping': 'pumpe…',
  'mode.giessen.bag': '{l} L im Sack',
  'mode.giessen.won': 'Der Kiez sagt danke!', 'mode.giessen.lost': 'Jeder Liter zählt',
  'mode.giessen.line': 'Du hast {n} {n|jungen Baum|junge Bäume} mit {l} Litern gegossen.',
  'mode.giessen.real': 'Die echten Bäume warten auf giessdenkiez.de – adoptier einen!',

  'mode.toilets.title': 'Klo-Notstand',
  'mode.toilets.blurb': 'Finde {goal} öffentliche Toiletten in {dur}. Deine Blase wartet nicht: Ist sie voll, kannst du nur noch watscheln.',
  'mode.toilets.controls': '1 2 3 4 5 zu Fuß, Rad, Scooter, Auto, Boot – alles erlaubt',
  'mode.toilets.source': 'Öffentliche Toiletten Berlin',
  'mode.toilets.score': '<b>{n}</b> / {goal} Toiletten',
  'mode.toilets.unit': '{n} {n|Toilette|Toiletten}',
  'mode.toilets.full': '😬 Blase voll – nur noch Watscheln!',
  'mode.toilets.waddle': '😬 watschel…', 'mode.toilets.bladder': 'Blase {p} %',
  'mode.toilets.hit': '🚽 Puh! {name}',
  'mode.toilets.won': 'Erleichtert!', 'mode.toilets.lost': 'Zu spät…',
  'mode.toilets.wonLine': 'Alle {goal} Toiletten in {time}.',
  'mode.toilets.lostLine': '{n} von {goal} Toiletten in {dur}.',
  'mode.toilets.bonus': '{s} s übrig: +{n} Punkte',

  'mode.doener.title': 'Döner-Marathon',
  'mode.doener.blurb': 'Iss in {dur} bei so vielen Dönerläden wie möglich. Jeder Döner gibt einen Geschwindigkeitsschub – und macht dich ein bisschen schwerer.',
  'mode.doener.controls': 'in einen 🥙 laufen zum Essen · 1 2 3 zu Fuß, Rad, Scooter',
  'mode.doener.source': 'Dönerläden aus OpenStreetMap',
  'mode.doener.score': '<b>{n}</b> Döner',
  'mode.doener.unit': '{n} Döner',
  'mode.doener.power': '⚡ Döner-Power!',
  'mode.doener.weight': '{kg} kg Döner an Bord',
  'mode.doener.hit': '🥙 Mit alles! {name}',
  'mode.doener.won': 'Döner-Legende', 'mode.doener.lost': 'Satt.',
  'mode.doener.line': '{n} Döner in {dur} – {kg} kg.',
};

type Key = keyof typeof de;

const en: Record<Key, string> = {
  'page.title': 'Berlin — The Game',
  'boot.sub': 'built from open geodata',
  'boot.start': 'starting…',
  'boot.manifest': 'reading manifest…',
  'boot.textures': 'ground textures',
  'boot.sky': 'sky lighting',
  'boot.tile': 'loading tile {k}',
  'boot.ready': 'ready',
  'boot.failed': 'failed to load: {e}',

  'keys.help': '<kbd>W A S D</kbd> move · <kbd>Q</kbd> <kbd>E</kbd> turn · <kbd>R</kbd> <kbd>F</kbd> tilt<br>'
    + '<kbd>Shift</kbd> sprint · <kbd>Space</kbd> jump<br>'
    + 'look up and walk forward to fly · fly into the ground to land<br>'
    + '<kbd>1</kbd> foot · <kbd>2</kbd> bike · <kbd>3</kbd> scooter · <kbd>4</kbd> car · <kbd>5</kbd> boat<br>'
    + '<kbd>H</kbd> fly · <kbd>C</kbd> camera · <kbd>N</kbd> night · <kbd>T</kbd> labels<br>'
    + '<kbd>G</kbd> shadows · <kbd>M</kbd> map zoom · <kbd>X</kbd> respawn<br>'
    + '<kbd>L</kbd> data layers · <kbd>/</kbd> search · <kbd>Esc</kbd> release mouse<br>'
    + '<kbd>P</kbd> game modes',
  'layers.title': 'Data layers',
  'layers.add': '+ add GeoJSON or CSV (or drop a file)',
  'layers.addWfs': '+ load a WFS service',
  'layers.note': 'Files are read in this browser and not uploaded anywhere. Points need lat/lon or EPSG:25833.',
  'layers.data': 'Datasets',
  'osm.streets': 'Street names',
  'osm.refresh': 'Refreshment', 'osm.food': 'Food & drink', 'osm.shop': 'Shops',
  'osm.culture': 'Culture', 'osm.transit': 'Transit', 'osm.green': 'Parks',
  'imp.title': 'Import data',
  'imp.rows': '{n} {n|row|rows}',
  'imp.name': 'Layer name',
  'imp.where': 'Location',
  'imp.geom': "from the features' geometry",
  'imp.x': 'Longitude / X (easting)', 'imp.y': 'Latitude / Y (northing)',
  'imp.label': 'Label',
  'imp.attrs': 'Extra information at the point',
  'imp.ok': 'Import', 'imp.cancel': 'Cancel',
  'wfs.title': 'Load a WFS service',
  'wfs.help': 'Address of a WFS, e.g. from daten.berlin.de (the "WFS" resource). The service must allow browser access; gdi.berlin.de does.',
  'wfs.query': 'Query', 'wfs.load': 'Load', 'wfs.loading': 'asking the service …',
  'wfs.badUrl': 'not a valid address',
  'wfs.noTypes': 'the service lists no feature types',
  'wfs.unreachable': 'service unreachable, or it does not allow browser access (CORS)',
  'wfs.noJson': 'the service does not deliver this type as GeoJSON',
  'wfs.capped': 'the first {n} of {total}',
  'layers.none': 'none yet',
  'layers.remove': 'remove this layer',
  'layers.added': '{name}: {n} points',
  'layers.inArea': '{n} in the built area',
  'layers.outside': '{n} outside Berlin left out',
  'layer.toiletten': 'Public toilets',
  'layer.schulen': 'Schools',
  'err.noPoints': 'no usable points',
  'err.farAway': 'none of its {n} points is near Berlin - check the coordinate columns',
  'err.json': 'not valid JSON - expected GeoJSON or a .csv file',
  'err.noFeatures': 'no features - expected a GeoJSON FeatureCollection',
  'err.crs': 'coordinates like {x}, {y} are in no system this reads (WGS84, EPSG:25833, Web Mercator)',
  'err.csvEmpty': 'the CSV has no data rows',
  'err.csvCols': 'no coordinate columns: need lat/lon (WGS84) or x/y (EPSG:25833)',
  'search.placeholder': 'address or place…',
  'search.link': 'link',
  'search.linkTitle': 'copy a link to this spot',
  'search.looking': 'looking up "{q}"…',
  'search.failed': 'lookup failed: {e}',
  'search.busy': 'still looking up the last one',
  'search.none': 'no match for "{q}"',
  'search.outside': '{name} is outside the downloaded tiles (~{d} m away)',
  'credits': 'Buildings, streets © OpenStreetMap contributors (ODbL), modelled by OSM2World · '
    + 'terrain: ALS Berlin · photos: TrueDOP 2024 · trees: Baumbestand Berlin (dl-de/zero-2.0)',

  'credits.short': '© OpenStreetMap contributors (ODbL) · Berlin geodata (dl-de/zero-2.0)',
  'hud.fps': 'fps', 'hud.draws': 'draws', 'hud.tris': 'M tris',
  'hud.buildings': 'buildings', 'hud.trees': 'trees', 'hud.tiles': 'tiles',
  'hud.zoom': 'M — {n} M',
  'move.foot': 'on foot', 'move.bike': 'on a bike', 'move.scooter': 'on an e-scooter',
  'move.car': 'driving', 'move.boat': 'by motorboat', 'move.flying': 'flying',

  'hint.foot': 'on foot',
  'hint.bike': 'on a bike — Shift to push harder',
  'hint.scooter': 'on an e-scooter',
  'hint.car': 'in the car — W/S throttle, A/D steer',
  'hint.boat': 'in the motorboat — W/S throttle, A/D rudder, water only',
  'hint.noWater': 'no water nearby — the boat needs the Spree, a canal or a lake',
  'hint.cam0': 'third person', 'hint.cam1': 'close', 'hint.cam2': 'first person',
  'hint.night': 'night', 'hint.day': 'day',
  'hint.flyOn': 'flying — Shift to boost, Space/Ctrl up-down',
  'hint.flyOff': 'back on the ground',
  'hint.airborne': 'airborne — look down and fly into the ground to land',
  'hint.landed': 'landed',
  'hint.labelsOn': 'labels on', 'hint.labelsOff': 'labels off',
  'hint.layersOn': 'data layers shown', 'hint.layersOff': 'data layers hidden',
  'hint.respawn': 'back at the start',
  'hint.shadowsOn': 'shadows on', 'hint.shadowsOff': 'shadows off',
  'hint.linkCopied': 'link to this spot copied',
  'hint.free': 'free roam · click to look around · P for game modes',
  'load.play': 'Let’s go', 'load.back': 'Back to menu (Esc)',
  'load.ready': 'All set – Enter or Space starts', 'load.readyTouch': 'All set',
  'load.keys.heat': 'W A S D=walk|Shift=run – heats you up|1 2 3=foot, bike, scooter|mouse=look around|=Keep to the shade, cool off at fountains and bathing spots',
  'load.keys.giessen': 'W A S D=walk|Shift=run|1 2 3=foot, bike, scooter|mouse=look around|=Stand at a pump to fill up, at a 💧 tree to water it',
  'load.keys.toilets': 'W A S D=walk|Shift=run|1 2 3 4 5=foot, bike, scooter, car, boat|Space=jump|mouse=look around',
  'load.keys.doener': 'W A S D=walk|Shift=run|1 2 3=foot, bike, scooter|mouse=look around|=Run into a 🥙 to eat it',
  'load.keys.common': 'C=camera|P Esc=pause',
  'load.touch': 'drag left=move|swipe right=look around|🚲=switch to the vehicle shown|⤒=jump|⏸=pause',
  'load.heat': 'Preheating the asphalt…|Turning on the fountains…|Applying sunscreen…|Counting the shady spots…',
  'load.giessen': 'Filling the water bags…|Oiling the street pumps…|Asking young trees how thirsty they are…',
  'load.toilets': 'Restocking toilet paper…|Counting the toilets…|Your bladder is filling up…|Looking for 50 cents…',
  'load.doener': 'Turning the spit…|Chopping onions…|Mixing the sauce…|“With everything?”',
  'hint.noFair': 'no fair start in this build — playing where you stand, unranked',
  'hint.cantStart': 'could not start: {e}',
  'hint.notIn': 'not in {game}',
  'hint.noFlying': 'no flying in this game',
  'hint.pEnds': 'Esc or P: pause — the game can be quit from there',

  'menu.free.title': 'Free roam',
  'menu.free.blurb': 'Walk, ride, drive and fly through Berlin. Add your own data layers with L.',
  'menu.free.source': 'all of it open data',
  'menu.notPlayed': "today's start: not played yet",
  'menu.todayBest': "today's best: {n} points",
  'menu.note': 'targets in quick succession build a combo up to ×5 and win back seconds · '
    + '✨ golden targets count triple<br>'
    + "a mode starts at today's starting point — the same for everyone, so scores compare · "
    + '<kbd>P</kbd> brings this menu back',
  'menu.challenge': '{emoji} Challenge: {title}',
  'menu.challengeText': 'Someone challenged you. Same start, same targets — beat their score.',
  'menu.start': 'Start',
  'menu.unranked': 'played where you stood — unranked',
  'menu.today': "today's start · best {best}",
  'menu.course': 'start {seed} · best {best}',
  'menu.newBest': '★ new best! ({course})',
  'menu.data': 'Data: {src}',
  'menu.again': 'Again', 'menu.freeRoam': 'Free roam',
  'menu.share': 'Share start', 'menu.copied': 'link copied',
  'menu.abandoned': 'Game abandoned.',
  'scores.title': 'High scores',
  'scores.unranked': 'unranked',
  'board.close': 'Close',
  'board.today': "Today's start · {date}",
  'board.loading': 'loading…',
  'board.offline': "The shared board can't be reached right now.",
  'board.empty': 'No entries today yet — take first place!',
  'board.players': '{n} {n|player|players} from this start',
  'board.joinHint': 'Enter a nickname above to join in.',
  'board.mine': 'Your games',
  'board.notPlayed': 'Not played yet.',
  'board.record': 'record {n}', 'board.todayMine': 'today {n}',
  'board.played': '{n} {n|game|games}',
  'board.course': 'start {seed}',
  'board.name': 'Your name on the board',
  'board.namePh': 'nickname',
  'board.save': 'Save',
  'board.ok': 'Saved — your games now go on the board.',
  'board.taken': 'Someone already has that name.',
  'board.invalid': '2–20 characters: letters, digits, spaces, - _ .',
  'board.privacy': 'Please use a nickname, not your real name. Only the name and points are stored — '
    + 'no account, no IP address. Without a name your games stay in this browser.',
  'board.rank': '🏆 #{rank} of {n} from this start',
  'board.localRank': '🏆 #{rank} of {n} in this browser',
  'board.local': "Saved in this browser — the shared board can't be reached right now.",
  'board.localNote': "The shared board can't be reached right now — these are the games in this browser.",
  'board.noName': '(no name)',
  'board.join': 'Join the board with a nickname:',
  'board.joinBtn': 'Join',
  'menu.short': 'Just {n} points short of the record — again?',
  'menu.stats': 'best combo ×{c}',
  'menu.golds': '✨ {g} golden {g|target|targets}',

  'game.go': 'GO!',
  'pause.title': 'Paused',
  'pause.info': '{time} left · {n} points',
  'pause.resume': 'Resume',
  'pause.restart': 'Restart',
  'pause.exit': 'Quit game',
  'pause.note': '<kbd>Esc</kbd> or <kbd>P</kbd> resumes',
  'dur.s': '{n} seconds',
  'dur.m': '{n} {n|minute|minutes}',
  'game.none': 'nothing left nearby',
  'game.noTargets': 'no targets in the built area here',
  'game.points': '{n} points',
  'game.combo': 'COMBO ×{n}',
  'game.comboEnd': 'combo over',
  'game.time': '+{n} s',
  'game.gold': '✨ GOLD ×{n}',
  'game.medal': '{m} medal!',
  'game.record': '🏆 NEW RECORD!',
  'game.best': '🏆 record {n}',
  'game.beaten': '🏆 record broken!',
  'game.chase': '🏆 To beat: {n} points',
  'game.next': '{m} {n} to go',
  'game.allMedals': '🥇 done!',


  'mode.heat.title': 'Heat Wave',
  'mode.heat.blurb': '34 °C and climbing. Stay in the shade of the trees, hop between drinking fountains, splash pools, cool rooms and bathing spots, and survive {dur}.',
  'mode.heat.controls': 'shade slows the heat · running speeds it up · 1 2 3 foot, bike, scooter',
  'mode.heat.source': 'Trinkbrunnen, Zierbrunnen, Kühle Räume, Badestellen · in the spirit of the Erfrischungskarte',
  'mode.heat.score': '<b>{n}</b> {n|cool spot|cool spots}',
  'mode.heat.unit': '{n} {n|cool spot|cool spots}',
  'mode.heat.shade': '🌳 shade', 'mode.heat.sun': '☀️ sun',
  'mode.heat.warn': '🥵 Overheating! Find water or shade',
  'mode.heat.drink': 'Drinking fountain — ahh, cold water',
  'mode.heat.splash': 'Splash! Straight into the fountain',
  'mode.heat.indoor': 'Cool room — air conditioning!',
  'mode.heat.swim': 'Into the lake! Fully cooled down',
  'mode.heat.won': 'You beat the heat!', 'mode.heat.lost': 'Heatstroke!',
  'mode.heat.wonLine': 'Survived {dur} and cooled off {n} {n|time|times}.',
  'mode.heat.lostLine': 'Overheated after {time}, with {n} {n|cool spot|cool spots} visited.',
  'mode.heat.bonus': 'Survived: +{n} points',
  'mode.heat.tip': 'Tip: walk in the shade of the street trees — running heats you up.',

  'mode.giessen.title': 'Water the Kiez',
  'mode.giessen.blurb': 'Young street trees are thirsty. Fill your water bag at a street pump and water as many trees as you can in {dur}. The younger the tree, the more it needs.',
  'mode.giessen.controls': 'stand at a pump to fill up · stand at a 💧 tree to water it · 1 2 3 foot, bike, scooter',
  'mode.giessen.source': 'Baumkataster (trees under 15 years) · OSM street pumps, as in Gieß den Kiez',
  'mode.giessen.score': '<b>{n}</b> {n|tree|trees} watered · <b>{l}</b> L',
  'mode.giessen.unit': '{n} {n|tree|trees}',
  'mode.giessen.tree': 'young tree, {age}', 'mode.giessen.age1': '1 year', 'mode.giessen.ageN': '{n} years',
  'mode.giessen.age0': 'under a year',
  'mode.giessen.pump': 'street pump',
  'mode.giessen.full': '🪣 Full! Off to the trees',
  'mode.giessen.thanks': '🌳 Thank you! {name} got {l} L',
  'mode.giessen.empty': '🪣 Empty — find a street pump 🚰',
  'mode.giessen.watering': 'watering… {got}/{need} L',
  'mode.giessen.pumping': 'pumping…',
  'mode.giessen.bag': '{l} L in the bag',
  'mode.giessen.won': 'The Kiez says thank you!', 'mode.giessen.lost': 'Every litre counts',
  'mode.giessen.line': 'You watered {n} young {n|tree|trees} with {l} litres.',
  'mode.giessen.real': 'The real trees are on giessdenkiez.de — adopt one!',

  'mode.toilets.title': 'Toilet Emergency',
  'mode.toilets.blurb': "Find {goal} public toilets in {dur}. Your bladder doesn't wait: when it's full, you can only waddle.",
  'mode.toilets.controls': '1 2 3 4 5 foot, bike, scooter, car, boat — anything goes',
  'mode.toilets.source': 'Öffentliche Toiletten Berlin',
  'mode.toilets.score': '<b>{n}</b> / {goal} toilets',
  'mode.toilets.unit': '{n} {n|toilet|toilets}',
  'mode.toilets.full': '😬 Bladder full — you can only waddle!',
  'mode.toilets.waddle': '😬 waddling…', 'mode.toilets.bladder': 'bladder {p}%',
  'mode.toilets.hit': '🚽 Phew! {name}',
  'mode.toilets.won': 'Relieved!', 'mode.toilets.lost': 'Too late…',
  'mode.toilets.wonLine': 'All {goal} toilets in {time}.',
  'mode.toilets.lostLine': '{n} of {goal} toilets in {dur}.',
  'mode.toilets.bonus': '{s} s to spare: +{n} points',

  'mode.doener.title': 'Döner Marathon',
  'mode.doener.blurb': 'Eat at as many kebab shops as you can in {dur}. Every Döner is a burst of speed — and makes you a little heavier.',
  'mode.doener.controls': 'run into a 🥙 to eat · 1 2 3 foot, bike, scooter',
  'mode.doener.source': 'Kebab shops from OpenStreetMap',
  'mode.doener.score': '<b>{n}</b> Döner',
  'mode.doener.unit': '{n} Döner',
  'mode.doener.power': '⚡ Döner power!',
  'mode.doener.weight': '{kg} kg of Döner on board',
  'mode.doener.hit': '🥙 With everything! {name}',
  'mode.doener.won': 'Döner legend', 'mode.doener.lost': 'Stuffed.',
  'mode.doener.line': '{n} Döner in {dur} — {kg} kg.',
};

const DICTS: Record<Lang, Record<Key, string>> = { de, en };

function initial(): Lang {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'de' || q === 'en') return q;
  try {
    const s = localStorage.getItem('berlin.lang');
    if (s === 'de' || s === 'en') return s;
  } catch { /* storage blocked */ }
  return 'de';
}

export let lang: Lang = initial();
const listeners: (() => void)[] = [];

/** A string in the current language, with {name} placeholders filled in. */
export function t(key: Key | string, vars: Record<string, string | number> = {}): string {
  const s = DICTS[lang][key as Key] ?? de[key as Key] ?? key;
  return s
    .replace(/\{(\w+)\|([^|}]*)\|([^}]*)\}/g, (_m, k: string, one: string, many: string) =>
      (Number(vars[k]) === 1 ? one : many))
    .replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** Is there a translation for this key? (Layer names, for one, may not.) */
export function has(key: string): boolean {
  return key in de;
}

/** Numbers the way the language writes them: 1,5 kg or 1.5 kg. */
export function num(n: number, digits = 1): string {
  return n.toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB',
                          { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function setLang(l: Lang): void {
  if (l === lang) return;
  lang = l;
  try { localStorage.setItem('berlin.lang', l); } catch { /* storage blocked */ }
  applyStatic();
  for (const f of listeners) f();
}

/** Run f whenever the language changes. */
export function onLang(f: () => void): void {
  listeners.push(f);
}

/** Fill in every element in index.html that names a key. */
export function applyStatic(): void {
  document.documentElement.lang = lang;
  document.title = t('page.title');
  for (const e of document.querySelectorAll<HTMLElement>('[data-i18n]')) e.textContent = t(e.dataset.i18n!);
  for (const e of document.querySelectorAll<HTMLElement>('[data-i18n-html]')) e.innerHTML = t(e.dataset.i18nHtml!);
  for (const e of document.querySelectorAll<HTMLInputElement>('[data-i18n-placeholder]')) {
    e.placeholder = t(e.dataset.i18nPlaceholder!);
  }
  for (const e of document.querySelectorAll<HTMLElement>('[data-i18n-title]')) e.title = t(e.dataset.i18nTitle!);
  for (const b of document.querySelectorAll<HTMLElement>('[data-lang]')) {
    b.classList.toggle('on', b.dataset.lang === lang);
  }
}
