// The language this app teaches: Swedish, said the way people talk in and around Stockholm.
// Everything the engine (app.js) needs to know about it is here.
//
// Swedish spelling hides a few things (soft k and g, the sj sound, small words that lose letters), so the
// pronunciation guide is a list: GUIDE below has every word of the course, and rules only step in for a word
// that is missing.
//   å is aw (short: o), ä is eh or e, är is air, ö is ö (say ay with rounded lips), y is ü (say ee with
//   rounded lips), a long u is ew, o is oo or o; sj, skj, stj, soft sk and -tion are hw, soft k and tj are sh,
//   rs is sh, j and soft g are y. The stressed syllable is in capitals: tack för maten tahk för MAH-ten.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  const GUIDE = {
    "affär": 'ah-FAIR', "affären": 'ah-FAIR-en', aldrig: 'AHL-dree', alle: 'AHL-leh',
    "allemansrätten": 'ah-leh-MAHNS-ret-ten', allergisk: 'ah-LER-gisk', allt: 'ahlt', alltid: 'AHL-teed',
    "alltså": 'AHLT-saw', amen: 'AH-men', amerikan: 'ah-meh-ree-KAHN', annan: 'AHN-nahn', annat: 'AHN-naht',
    apoteket: 'ah-poo-TAY-ket', att: 'aht', "avgång": 'AHV-gong', bada: 'BAH-dah', badar: 'BAH-dar',
    bagage: 'bah-GAHSH', bana: 'BAH-nah', banken: 'BAHNG-ken', bara: 'BAH-rah', barn: 'bahrn', barnen: 'BAHR-nen',
    batteriet: 'bah-teh-REE-et', be: 'bay', "behöver": 'beh-HÖ-ver', ben: 'bayn', ber: 'bair',
    "beställa": 'beh-STEL-lah', betala: 'beh-TAH-lah', betyder: 'beh-TÜ-der', bi: 'bee', bibeln: 'BEE-beln',
    biblioteket: 'bib-lee-oo-TAY-ket', bil: 'beel', bilar: 'BEE-lar', bilarna: 'BEE-lar-nah', bilen: 'BEE-len',
    biljett: 'bil-YET', biljetter: 'bil-YET-ter', billigt: 'BIL-lit', bio: 'BEE-oo', blick: 'blik', "blå": 'blaw',
    "blåbär": 'BLAW-bair', "blåbären": 'BLAW-bair-en', "blåser": 'BLAW-ser', bo: 'boo', bok: 'book',
    bokning: 'BOOK-ning', boll: 'bol', bor: 'boor', bord: 'boord', borde: 'BOOR-deh', bort: 'bort', borta: 'BOR-tah',
    bra: 'brah', broder: 'BROO-der', bror: 'broor', "bröd": 'bröd', "brödet": 'BRÖ-det', buk: 'bewk',
    bullar: 'BUL-lar', bulle: 'BUL-leh', buss: 'bus', bussen: 'BUS-sen', by: 'bü', byta: 'BÜ-tah', "bär": 'bair',
    "bättre": 'BET-treh', "börjar": 'BÖR-yar', centrum: 'SEN-trum', checka: 'SHEK-kah', dag: 'dahg', dagar: 'DAH-gar',
    daglig: 'DAHG-lig', de: 'dom', december: 'deh-SEM-ber', den: 'den', det: 'day', dig: 'day', din: 'deen',
    dina: 'DEE-nah', ding: 'ding', ditt: 'dit', dong: 'dong', dotter: 'DOT-ter', drack: 'drahk', dricker: 'DRIK-ker',
    du: 'dew', duk: 'dewk', duschen: 'DUSH-en', dyrt: 'dürt', "där": 'dair', "däremellan": 'DAIR-eh-mel-lahn',
    "då": 'daw', "dåliga": 'DAW-lee-gah', "dåligt": 'DAW-lit', "dör": 'dör', efter: 'EF-ter',
    eftermiddagen: 'EF-ter-mid-dah-gen', ej: 'ay', ek: 'ayk', elden: 'EL-den', eller: 'EL-ler', elsa: 'EL-sah',
    elva: 'EL-vah', emot: 'eh-MOOT', en: 'en', engelska: 'ENG-el-skah', ensam: 'AYN-sahm', erik: 'AY-rik', ett: 'et',
    familj: 'fah-MILY', far: 'fahr', farfar: 'FAHR-far', farmor: 'FAHR-moor', fasta: 'FAHS-tah', fattas: 'FAHT-tahs',
    favorit: 'fah-voo-REET', favoritmat: 'fah-voo-REET-maht', feber: 'FAY-ber', fem: 'fem', femton: 'FEM-ton',
    festen: 'FES-ten', fika: 'FEE-kah', film: 'film', fin: 'feen', fina: 'FEE-nah', finns: 'fins', fint: 'feent',
    fisk: 'fisk', "fjällhöga": 'FYEL-hö-gah', flicka: 'FLIK-kah', flickor: 'FLIK-kor', flickorna: 'FLIK-kor-nah',
    flyg: 'flüg', flygplats: 'FLÜG-plahts', flygplatsen: 'FLÜG-plaht-sen', "flög": 'flög',
    fortfarande: 'FOORT-fah-rahn-deh', fot: 'foot', fotboll: 'FOOT-bol', fots: 'foots', fram: 'frahm',
    fredag: 'FRAY-dah', fredagsmys: 'FRAY-dahgs-müs', fri: 'free', fria: 'FREE-ah', fritid: 'FREE-teed',
    fritiden: 'FREE-tee-den', fru: 'frew', frukosten: 'FRUK-kos-ten', "fråga": 'FRAW-gah', "från": 'frawn',
    ful: 'fewl', full: 'ful', fungerar: 'fung-GAY-rar', fyra: 'FÜ-rah', "färjan": 'FAIR-yahn', "få": 'faw',
    "får": 'fawr', "födelse": 'FÖ-del-seh', "födelsedagen": 'FÖ-del-seh-dah-gen', "följa": 'FÖL-yah',
    "fönster": 'FÖN-ster', "för": 'för', "förlåt": 'för-LAWT', "förra": 'FÖR-rah', "försenad": 'för-SHAY-nahd',
    "försenat": 'för-SHAY-naht', "försiktig": 'för-SHIK-tig', "först": 'försht', "förstår": 'för-SHTAWR',
    "försöker": 'för-SHÖ-ker', "föräldrar": 'för-EL-drar', gamla: 'GAHM-lah', gammal: 'GAHM-mahl', gata: 'GAH-tah',
    gatan: 'GAH-tahn', gate: 'gayt', gick: 'yik', gift: 'yift', giftig: 'YIF-tig', gillar: 'YIL-lar',
    gjorde: 'YOO-deh', glad: 'glahd', glas: 'glaahs', glass: 'glahs', "glädjerika": 'GLED-yeh-ree-kah',
    "glöm": 'glöm', "glömmer": 'GLÖM-mer', god: 'goo', goda: 'GOO-dah', gott: 'got', gratis: 'GRAH-tis',
    grattis: 'GRAHT-tis', grodorna: 'GROO-dor-nah', "grön": 'grön', "gröna": 'GRÖ-nah', "grönsaker": 'GRÖN-sah-ker',
    gud: 'gewd', guds: 'gewds', "gudstjänsten": 'GEWDS-shen-sten', "gå": 'gaw', "gång": 'gong', "går": 'gawr',
    "gått": 'got', "gör": 'yör', "göra": 'YÖ-rah', "göteborg": 'yö-teh-BORY', ha: 'hah', hade: 'HAH-deh',
    halt: 'hahlt', halv: 'hahlv', hamnen: 'HAHM-nen', hand: 'hahnd', handduk: 'HAHN-dewk', har: 'hahr', hat: 'haaht',
    hatt: 'haht', hava: 'HAH-vah', hej: 'hay', helgen: 'HEL-yen', hem: 'hem', hemma: 'HEM-mah', herde: 'HAIR-deh',
    herren: 'HER-ren', heter: 'HAY-ter', himmel: 'HIM-mel', hinna: 'HIN-nah', hinner: 'HIN-ner',
    historien: 'his-TOO-ree-en', hit: 'heet', "hjälp": 'yelp', "hjälpa": 'YEL-pah', "hjälper": 'YEL-per',
    hoppas: 'HOP-pahs', hundra: 'HUN-drah', hungrig: 'HUNG-rig', hur: 'hewr', hus: 'hews', husdjur: 'HEWS-yewr',
    huset: 'HEW-set', huvudet: 'HEW-vu-det', "hälsa": 'HEL-sah', "hälsar": 'HEL-sar', "här": 'hair',
    "håller": 'HOL-ler', "hållplats": 'HOL-plahts', "höger": 'HÖ-ger', "hör": 'hör', "hörnet": 'HÖR-net',
    "hörs": 'hörsh', i: 'ee', "idé": 'ee-DAY', "ifrån": 'ee-FRAWN', igen: 'ee-YEN', in: 'in', inga: 'ING-ah',
    ingen: 'ING-en', inget: 'ING-et', "ingår": 'IN-gawr', inte: 'IN-teh', intet: 'IN-tet',
    intressant: 'in-treh-SAHNT', ja: 'yah', jacka: 'YAHK-kah', jackan: 'YAHK-kahn', jag: 'yah', jaha: 'yah-HAH',
    jakob: 'YAH-kop', jesus: 'YAY-sus', jo: 'yoo', jobb: 'yob', jobba: 'YOB-bah', jobbade: 'YOB-bah-deh',
    jobbar: 'YOB-bar', jobbet: 'YOB-bet', jord: 'yoord', jorden: 'YOOR-den', jul: 'yewl', julen: 'YEW-len',
    "jätte": 'YET-teh', "jättebra": 'YET-teh-brah', "jättekul": 'YET-teh-kewl', "jättestor": 'YET-teh-stoor',
    "jättetrevlig": 'YET-teh-trayv-lig', kaffe: 'KAHF-feh', kaffi: 'KAHF-fee', "kaféet": 'kah-FAY-et', kal: 'kahl',
    kallt: 'kahlt', kan: 'kahn', kanel: 'kah-NAYL', kanelbulle: 'kah-NAYL-bul-leh', kanske: 'KAHN-hweh',
    karta: 'KAHR-tah', kim: 'kim', kina: 'SHEE-nah', kind: 'shind', kiruna: 'KEE-ru-nah', kista: 'SHIS-tah',
    klart: 'klahrt', klockan: 'KLOK-kahn', "kläder": 'KLEH-der', kniv: 'kneev', "knäcka": 'KNEK-kah',
    "knäckebröd": 'KNEK-keh-bröd', kom: 'kom', komma: 'KOM-mah', kommen: 'KOM-men', kommer: 'KOM-mer',
    kontant: 'kon-TAHNT', kort: 'koort', kostar: 'KOS-tar', krita: 'KREE-tah', kronor: 'KROO-nor', krya: 'KRÜ-ah',
    kul: 'kewl', kvart: 'kvahrt', kvittot: 'KVIT-tot', "kväll": 'kvel', "kvällen": 'KVEL-len', kyckling: 'SHÜK-ling',
    kyrka: 'SHÜR-kah', kyrkan: 'SHÜR-kahn', "kär": 'shair', "kål": 'kawl', "köper": 'SHÖ-per', "köpte": 'SHÖP-teh',
    "kött": 'shöt', "köttbullar": 'SHÖT-bul-lar', lag: 'lahg', laga: 'LAH-gah', lagom: 'LAH-gom', land: 'lahnd',
    landar: 'LAHN-dar', lax: 'lahks', ledigt: 'LAY-dit', ledsen: 'LES-sen', letar: 'LAY-tar', lite: 'LEE-teh',
    liten: 'LEE-ten', lov: 'lawv', lucia: 'lu-SEE-ah', lus: 'lews', lustiga: 'LUS-tee-gah', lycka: 'LÜK-kah',
    lys: 'lüs', "läget": 'LEH-get', "läkare": 'LEH-kah-reh', "länge": 'LENG-eh', "lär": 'lair', "lära": 'LAIR-ah',
    "lärare": 'LAIR-ah-reh', "lärde": 'LAIR-deh', "läsa": 'LEH-sah', "läser": 'LEH-ser', "lång": 'long',
    "långsammare": 'LONG-sahm-mah-reh', "långt": 'longt', "lör": 'lör', "lördag": 'LÖR-dah', "lösen": 'LÖ-sen',
    "lösenordet": 'LÖ-sen-oor-det', magen: 'MAH-gen', "malmö": 'MAHLM-ö', mamma: 'MAHM-mah', man: 'mahn',
    mans: 'mahns', mat: 'maht', matbutik: 'MAHT-bu-teek', maten: 'MAH-ten', matsal: 'MAHT-sahl', med: 'may',
    meddelande: 'MAY-day-lahn-deh', men: 'men', menyn: 'meh-NÜN', mer: 'mair', mid: 'mid', middag: 'MID-dah',
    midsommar: 'MID-som-mar', mig: 'may', min: 'min', mina: 'MEE-nah', minusgrader: 'MEE-nus-grah-der',
    minuter: 'mi-NEW-ter', missade: 'MIS-sah-deh', misstag: 'MIS-tahg', mitt: 'mit', "mjölk": 'myölk',
    mobil: 'moo-BEEL', mobilen: 'moo-BEE-len', moped: 'moo-PAYD', mor: 'moor', morfar: 'MOOR-far', morgon: 'MOR-ron',
    morgonen: 'MOR-ron-en', mormor: 'MOOR-moor', mot: 'moot', museet: 'mu-SAY-et', musik: 'mu-SEEK',
    mycket: 'MÜK-ket', mysigt: 'MÜ-sit', "mätt": 'met', "måltid": 'MAWL-teed', "måndag": 'MON-dah',
    "många": 'MONG-ah', "mår": 'mawr', "måste": 'MOS-teh', "mörkt": 'mörkt', n: 'en', namnet: 'NAHM-net',
    natt: 'naht', nej: 'nay', "nervös": 'ner-VÖS', ni: 'nee', nio: 'NEE-oo', noll: 'nol', nord: 'noord', norr: 'nor',
    norrskenet: 'NOR-hway-net', notan: 'NOO-tahn', nu: 'new', nummer: 'NUM-mer', nyckel: 'NÜK-kel',
    nyckeln: 'NÜK-keln', nytt: 'nüt', "när": 'nair', "nära": 'NAIR-ah', "nästa": 'NES-tah', "nätter": 'NET-ter',
    "något": 'NAW-got', "nötter": 'NÖT-ter', och: 'ok', "också": 'OK-saw', okej: 'o-KAY', olycklig: 'OO-lük-lig',
    om: 'om', ombudsman: 'OM-buds-mahn', "omöjlig": 'oo-MÖY-lig', ons: 'oons', onsdag: 'OONS-dah', ont: 'oont',
    ord: 'oord', oroa: 'OO-roo-ah', ost: 'oost', ovanlig: 'OO-vahn-lig', "ovän": 'OO-ven', pappa: 'PAHP-pah',
    parken: 'PAHR-ken', pass: 'pahs', passet: 'PAHS-set', pengar: 'PENG-ar', plats: 'plahts', plocka: 'PLOK-kah',
    plockar: 'PLOK-kar', "plån": 'plawn', "plånbok": 'PLAWN-book', "plötsligt": 'PLÖTS-lit', polisen: 'poo-LEE-sen',
    potatis: 'poo-TAH-tis', prata: 'PRAH-tah', pratar: 'PRAH-tar', precis: 'preh-SEES', present: 'preh-SENT',
    problem: 'proo-BLAYM', promenad: 'proo-meh-NAHD', prosit: 'PROO-sit', prova: 'PROO-vah', "på": 'paw',
    "påse": 'PAW-seh', "påsk": 'posk', "påska": 'POS-kah', r: 'air', rakt: 'rahkt', redan: 'RAY-dahn',
    regna: 'RENG-nah', regnar: 'RENG-nar', resa: 'RAY-sah', restaurang: 'res-to-RAHNG', retur: 'reh-TEWR',
    ring: 'ring', ringde: 'RING-deh', ringer: 'RING-er', rolig: 'ROO-lig', roligt: 'ROO-lit', roll: 'rol',
    rot: 'root', rum: 'rum', rummet: 'RUM-met', runt: 'runt', rut: 'rewt', rygg: 'rüg', "ryggsäck": 'RÜG-sek',
    "rätt": 'ret', "rådhus": 'RAWD-hews', "röka": 'RÖ-kah', sagan: 'SAH-gahn', saker: 'SAH-ker', saknar: 'SAHK-nar',
    sam: 'sahm', sambo: 'SAHM-boo', sant: 'sahnt', se: 'say', sedan: 'SAY-dahn', semester: 'seh-MES-ter', sen: 'sayn',
    senare: 'SAY-nah-reh', senast: 'SAY-nahst', sent: 'saynt', ser: 'sair', ses: 'says', sex: 'seks', sig: 'say',
    simma: 'SIM-mah', sitta: 'SIT-tah', sitter: 'SIT-ter', sju: 'hwew', sjuk: 'hwewk', sjukhus: 'HWEWK-hews',
    sjukhuset: 'HWEWK-hew-set', "sjuksköterska": 'HWEWK-hwö-tesh-kah', "själv": 'hwelv', "självklart": 'HWELV-klahrt',
    "sjön": 'hwön', "sjösjuk": 'HWÖ-hwewk', ska: 'skah', skall: 'skahl', skam: 'skahm', sken: 'hwayn', skepp: 'hwep',
    skicka: 'HWIK-kah', skickar: 'HWIK-kar', skidor: 'HWEE-dor', skina: 'HWEE-nah', skiner: 'HWEE-ner',
    skjorta: 'HWOOR-tah', sko: 'skoo', skogen: 'SKOO-gen', skolan: 'SKOO-lahn', skrattade: 'SKRAHT-tah-deh',
    skulle: 'SKUL-leh', sky: 'hwü', "skär": 'hwair', "skål": 'skawl', "sköna": 'HWÖ-nah', slut: 'slewt',
    smakar: 'SMAH-kar', smaklig: 'SMAHK-lig', "små": 'smaw', "smör": 'smör', "smörgås": 'SMÖR-gos',
    "smörgåsbord": 'SMÖR-gos-boord', snapp: 'snahp', snart: 'snahrt', snipp: 'snip', snut: 'snewt', "snöa": 'SNÖ-ah',
    "snöar": 'SNÖ-ar', socker: 'SOK-ker', sol: 'sool', solen: 'SOO-len', sommar: 'SOM-mar', sommaren: 'SOM-mah-ren',
    son: 'sawn', sov: 'sawv', sova: 'SAW-vah', sover: 'SAW-ver', spelar: 'SPAY-lar', "spår": 'spawr',
    staden: 'STAH-den', stan: 'stahn', stannade: 'STAHN-nah-deh', stark: 'stahrk', station: 'stah-HWOON',
    stationen: 'stah-HWOO-nen', sten: 'stayn', stockholm: 'STOK-holm', stor: 'stoor', stora: 'STOO-rah',
    storlek: 'STOOR-layk', stort: 'stoort', stressad: 'STRES-sahd', student: 'stew-DENT', stuga: 'STEW-gah',
    stugan: 'STEW-gahn', stulen: 'STEW-len', "stämmer": 'STEM-mer', "stängd": 'stengd', "stängt": 'stengt',
    svamp: 'svahmp', svampen: 'SVAHM-pen', svansar: 'SVAHN-sar', svensk: 'svensk', svenska: 'SVEN-skah',
    sverige: 'SVER-yeh', "svårt": 'svawrt', synd: 'sünd', systembolaget: 'süs-TAYM-boo-lah-get', syster: 'SÜS-ter',
    "säck": 'sek', "säga": 'SAY-ah', "säger": 'SAY-er', "särbo": 'SAIR-boo', "så": 'saw', "såg": 'sawg',
    "sång": 'song', "söndag": 'SÖN-dah', ta: 'tah', tack: 'tahk', tag: 'tahg', tak: 'taahk',
    tandborste: 'TAHND-bosh-teh', tappat: 'TAHP-paht', tar: 'tahr', taxi: 'TAHK-see', te: 'tay', tid: 'teed',
    tidigt: 'TEE-dit', tidning: 'TEED-ning', till: 'til', tillbaka: 'til-BAH-kah', tillsammans: 'til-SAHM-mahns',
    ting: 'ting', tio: 'TEE-oo', tisdag: 'TEES-dah', titta: 'TIT-tah', tittar: 'TIT-tar', tjena: 'SHAY-nah',
    tjugo: 'SHEW-goo', tjugoett: 'shew-goo-ET', "tjänst": 'shenst', toaletten: 'too-ah-LET-ten', tolv: 'tolv',
    torget: 'TOR-yet', tors: 'toosh', torsdag: 'TOOSH-dah', trasig: 'TRAH-sig', tre: 'tray', tretti: 'TRET-tee',
    trettio: 'TRET-tee-oo', trevlig: 'TRAYV-lig', trevligt: 'TRAYV-lit', tror: 'troor', "träffas": 'TREF-fahs',
    "tråkigt": 'TRAW-kit', "trött": 'tröt', tungsten: 'TUNG-stayn', tunn: 'tun', tunnel: 'TUN-nel',
    tunnelbanan: 'TUN-nel-bah-nahn', tur: 'tewr', tusen: 'TEW-sen', "två": 'tvaw', tycker: 'TÜK-ker', tyst: 'tüst',
    tysta: 'TÜS-tah', "tyvärr": 'tü-VAIR', "tälta": 'TEL-tah', "tänka": 'TENG-kah', "tänker": 'TENG-ker',
    "tåg": 'tawg', "tåget": 'TAW-get', "tågstationen": 'TAWG-stah-hwoo-nen', "tång": 'tong', "tårta": 'TAWR-tah',
    "törstig": 'TÖSH-tig', "uppå": 'UP-paw', "ursäkta": 'EW-shek-tah', usa: 'ew-es-AH', ut: 'ewt', utan: 'EW-tahn',
    ute: 'EW-teh', vacker: 'VAHK-ker', vackert: 'VAHK-kert', vad: 'vah', val: 'vahl', vanlig: 'VAHN-lig', var: 'vahr',
    varar: 'VAH-rar', "varför": 'VAHR-för', "varifrån": 'VAHR-ee-frawn', varit: 'VAH-rit', varje: 'VAHR-yeh',
    varm: 'vahrm', varmt: 'vahrmt', "varsågod": 'VAHR-shaw-goo', vart: 'vahrt', vatten: 'VAHT-ten',
    vattnet: 'VAHT-net', vecka: 'VEK-kah', veckan: 'VEK-kahn', veckor: 'VEK-kor', vegetarian: 'veh-geh-tah-ree-AHN',
    vem: 'vem', verkligen: 'VERK-lee-en', vet: 'vayt', vete: 'VAY-teh', vi: 'vee', vid: 'veed', vila: 'VEE-lah',
    vilja: 'VIL-yah', vilken: 'VIL-ken', vilket: 'VIL-ket', vill: 'vil', vilse: 'VIL-seh', vintern: 'VIN-tern',
    visste: 'VIS-teh', vit: 'veet', vitt: 'vit', vy: 'vü', "väder": 'VEH-der', "vädret": 'VEH-dret', "väg": 'vehg',
    "vägg": 'veg', "väl": 'vehl', "välkommen": 'VEL-kom-men', "välsigne": 'vel-SING-neh', "vän": 'ven',
    "vänaste": 'VEH-nahs-teh', "vänlig": 'VEN-lig', "vänster": 'VEN-ster', "väska": 'VES-kah', "växthus": 'VEXT-hews',
    "våning": 'VAW-ning', wifi: 'WAI-fai', "ägg": 'eg', "älg": 'ely', "älskar": 'EL-skar', "än": 'en',
    "ängder": 'ENG-der', "är": 'air', "äta": 'EH-tah', "äter": 'EH-ter', "ätit": 'EH-tit', "åh": 'aw',
    "åka": 'AW-kah', "åker": 'AW-ker', "åkte": 'AWK-teh', "år": 'awr', "året": 'AW-ret', "åt": 'awt',
    "åtta": 'OT-tah', "öga": 'Ö-gah', "ögon": 'Ö-gon', "ögonblick": 'Ö-gon-blik', "öl": 'öl', "öppen": 'ÖP-pen',
    "öppet": 'ÖP-pet', "öppnar": 'ÖP-nar', "öron": 'Ö-ron', "över": 'Ö-ver',
  };
  const V = { a: 'ah', e: 'eh', i: 'i', o: 'o', u: 'u', y: 'ü', 'å': 'aw', 'ä': 'e', 'ö': 'ö', 'é': 'ay' };
  function guess(w) {
    const s = w.replace(/^(hj|lj|dj|gj)/, 'j').replace(/skj|stj|sj|sk(?=[eiyäö])/g, '§').replace(/tion/g, '§on').replace(/kj|tj|^k(?=[eiyäö])|rs/g, '¤').replace(/^g(?=[eiyäö])/, 'j').replace(/ck/g, 'k');
    const syl = s.match(/[^aeiouyäöåé]*[aeiouyäöåé](?:[^aeiouyäöåé]+$|[^aeiouyäöåé](?=[^aeiouyäöåé]))?/g) || [s];
    return syl.map((x, i) => {
      const t = x.replace(/[aeiouyäöåé]/g, c => V[c].toUpperCase()).replace(/j/g, 'y').replace(/§/g, 'hw').replace(/¤/g, 'sh');
      return syl.length > 1 && i === 0 ? upper(t) : lower(t);
    }).join('-');
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    const w = lower(wd);
    if (GUIDE[w]) return GUIDE[w];
    return w.split('-').filter(Boolean).map(p => GUIDE[p] || guess(p)).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/sv.py reads this list too.
  const NAMES = ['stockholm', 'göteborg', 'malmö', 'kiruna', 'sverige', 'usa', 'kim', 'erik', 'elsa', 'systembolaget', 'lucia', 'gud', 'bibeln', 'jesus', 'jakob', 'herren', 'kina', 'guds', 'tors', 'ons'];
  const LET = 'A-Za-zÅÄÖÆØåäöæøéü';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'sv',
    bcp47: 'sv-SE',
    name: 'Swedish',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Mattias and Sofie, until native
    // recordings replace them).
    speakers: { male: 'Erik', female: 'Elsa' },
    testPhrase: 'Hej! Hur mår du?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-swedish-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ng']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Swedish sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÅÄÖÆØ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÅÄÖÆØ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Swedish does not change for a man or a woman, speaking or spoken to. The forms below are kept for
    // the learner's own name in the lessons ({Erik|Elsa}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
