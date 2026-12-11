(function () {
  "use strict";

  const HERO_TITLES = {
    zh: '璁╂瘡涓€娆¤缁?br>閮芥洿鏈?em>DEREN</em>鍔涢噺',
    en: 'Every session,<br>stronger with <em>DEREN</em>',
    es: 'Cada entrenamiento,<br>m谩s fuerte con <em>DEREN</em>',
    de: 'Jedes Training,<br>st盲rker mit <em>DEREN</em>'
  };

  const PAGE_META = {
    zh: {
      title: "DEREN 寰蜂粊 | 涓撲笟鏅媺鎻愪笌鍔涢噺璁粌璁惧",
      description: "DEREN 寰蜂粊涓撲笟鏅媺鎻愬櫒鏉愪笌鍝戦搩鍔涢噺璁粌璁惧浜у搧鐩綍锛屽湪绾挎祻瑙堝畬鏁?PDF 浜у搧鍐屻€?
    },
    en: {
      title: "DEREN | Professional Pilates & Strength Equipment",
      description: "DEREN specializes in Pilates equipment and strength-training machines. Browse the complete original PDF catalogs online."
    },
    es: {
      title: "DEREN | Equipos profesionales de Pilates y fuerza",
      description: "DEREN se especializa en equipos de Pilates y entrenamiento de fuerza. Explore los cat谩logos PDF originales en l铆nea."
    },
    de: {
      title: "DEREN | Professionelle Pilates- und Kraftger盲te",
      description: "DEREN ist spezialisiert auf Pilates-Ger盲te und Krafttrainingsausr眉stung. Bl盲ttern Sie durch die vollst盲ndigen Original-PDF-Kataloge."
    }
  };

  const CATALOG_NAMES = {
    en: { pilates: "Pilates Equipment Catalog", dumbbell: "Dumbbell Catalog" },
    es: { pilates: "Cat谩logo de equipos de Pilates", dumbbell: "Cat谩logo de mancuernas" },
    de: { pilates: "Pilates-Ger盲tekatalog", dumbbell: "Hantelkatalog" }
  };

  const CHAPTERS = {
    en: {
      "灏侀潰": "Cover",
      "鍝佺墝浠嬬粛": "Brand Introduction",
      "鍏徃绠€浠?: "Company Profile",
      "浜у搧鎬荤洰褰?: "Master Product Index",
      "瀹炴湪绯诲垪 路 01": "Solid Wood Series 路 01",
      "鍑开鎷夊厠搴?路 03": "Cadillac Reformer 路 03",
      "绾㈡鏈ㄦ牳蹇冨簥 路 11": "Red Oak Reformer 路 11",
      "鎶樺彔鏍稿績搴?路 17": "Folding Reformer 路 17",
      "閾濆悎閲戠郴鍒?路 22": "Aluminum Alloy Series 路 22",
      "鎶樺彔閾濆悎閲戝簥 路 25": "Folding Aluminum Reformer 路 25",
      "澶氬姛鑳界郴鍒?路 29": "Multi-Purpose Series 路 29",
      "姊《 路 33": "Ladder Barrel 路 33",
      "閰嶄欢涓庤壊鍗?: "Accessories & Color Charts",
      "浜у搧鐩綍": "Product Index",
      "鍗佷簩杈瑰搼閾?路 01": "12-Sided Dumbbells 路 01",
      "鏂板瀷鍝戦搩 路 06": "New Dumbbell Designs 路 06",
      "鍙皟鑺傚搼閾?路 11": "Adjustable Dumbbells 路 11",
      "鏉犻搩绯诲垪 路 17": "Barbell Series 路 17",
      "濂冲＋鍝戦搩 路 23": "Women's Dumbbells 路 23",
      "澹堕搩 路 24": "Kettlebells 路 24",
      "璁粌鍑?路 25": "Training Benches 路 25",
      "鍝戦搩鏋?路 27": "Dumbbell Racks 路 27"
    },
    es: {
      "灏侀潰": "Portada",
      "鍝佺墝浠嬬粛": "Introducci贸n de la marca",
      "鍏徃绠€浠?: "Perfil de la empresa",
      "浜у搧鎬荤洰褰?: "脥ndice general de productos",
      "瀹炴湪绯诲垪 路 01": "Serie de Madera Maciza 路 01",
      "鍑开鎷夊厠搴?路 03": "Reformer Cadillac 路 03",
      "绾㈡鏈ㄦ牳蹇冨簥 路 11": "Reformer de roble rojo 路 11",
      "鎶樺彔鏍稿績搴?路 17": "Reformer plegable 路 17",
      "閾濆悎閲戠郴鍒?路 22": "Serie de Aleaci贸n de Aluminio 路 22",
      "鎶樺彔閾濆悎閲戝簥 路 25": "Reformer plegable de aluminio 路 25",
      "澶氬姛鑳界郴鍒?路 29": "Serie Multiprop贸sito 路 29",
      "姊《 路 33": "Barril de escalera 路 33",
      "閰嶄欢涓庤壊鍗?: "Accesorios y muestras de color",
      "浜у搧鐩綍": "脥ndice de productos",
      "鍗佷簩杈瑰搼閾?路 01": "Mancuernas dodecagonales 路 01",
      "鏂板瀷鍝戦搩 路 06": "Nuevos dise帽os de mancuernas 路 06",
      "鍙皟鑺傚搼閾?路 11": "Mancuernas ajustables 路 11",
      "鏉犻搩绯诲垪 路 17": "Serie de barras 路 17",
      "濂冲＋鍝戦搩 路 23": "Mancuernas femeninas 路 23",
      "澹堕搩 路 24": "Pesas rusas 路 24",
      "璁粌鍑?路 25": "Bancos de entrenamiento 路 25",
      "鍝戦搩鏋?路 27": "Soportes para mancuernas 路 27"
    },
    de: {
      "灏侀潰": "Umschlag",
      "鍝佺墝浠嬬粛": "Markenvorstellung",
      "鍏徃绠€浠?: "Unternehmensportr盲t",
      "浜у搧鎬荤洰褰?: "Gesamtproduktindex",
      "瀹炴湪绯诲垪 路 01": "Massivholz-Serie 路 01",
      "鍑开鎷夊厠搴?路 03": "Cadillac-Reformer 路 03",
      "绾㈡鏈ㄦ牳蹇冨簥 路 11": "Roteiche-Reformer 路 11",
      "鎶樺彔鏍稿績搴?路 17": "Klapp-Reformer 路 17",
      "閾濆悎閲戠郴鍒?路 22": "Aluminiumlegierung-Serie 路 22",
      "鎶樺彔閾濆悎閲戝簥 路 25": "Klapp-Aluminiumreformer 路 25",
      "澶氬姛鑳界郴鍒?路 29": "Multifunktions-Serie 路 29",
      "姊《 路 33": "Leiterfass 路 33",
      "閰嶄欢涓庤壊鍗?: "Zubeh枚r & Farbkarten",
      "浜у搧鐩綍": "Produktindex",
      "鍗佷簩杈瑰搼閾?路 01": "12-kantige Hanteln 路 01",
      "鏂板瀷鍝戦搩 路 06": "Neue Hantelmodelle 路 06",
      "鍙皟鑺傚搼閾?路 11": "Verstellbare Hanteln 路 11",
      "鏉犻搩绯诲垪 路 17": "Langhantel-Serie 路 17",
      "濂冲＋鍝戦搩 路 23": "Damenhanteln 路 23",
      "澹堕搩 路 24": "Kettlebells 路 24",
      "璁粌鍑?路 25": "Trainingsb盲nke 路 25",
      "鍝戦搩鏋?路 27": "Hantelst盲nder 路 27"
    }
  };

  const STATUS = {
    zh: (name, page) => "姝ｅ湪鏄剧ず锛? + name + " 路 绗?" + page + " 椤?,
    en: (name, page) => "Showing: " + name + " 路 Page " + page,
    es: (name, page) => "Mostrando: " + name + " 路 P谩gina " + page,
    de: (name, page) => "Anzeige: " + name + " 路 Seite " + page
  };

  const DICT = {
    en: {
      "DEREN 棣栭〉": "DEREN home",
      "寰蜂粊鍋ヨ韩鍣ㄦ潗": "Fitness Equipment",
      "涓诲鑸?: "Main navigation",
      "棣栭〉": "Home",
      "浜у搧绯诲垪": "Collections",
      "绮鹃€変骇鍝?: "Featured Products",
      "鍦ㄧ嚎鐩綍": "Online Catalog",
      "鍏充簬寰蜂粊": "About DEREN",
      "鑱旂郴鎴戜滑": "Contact Us",
      "鏌ョ湅瀹屾暣鐩綍": "View Full Catalog",
      "鎵撳紑瀵艰埅鑿滃崟": "Open navigation menu",
      "PROFESSIONAL FITNESS EQUIPMENT": "PROFESSIONAL FITNESS EQUIPMENT",
      "寰峰窞寰蜂粊鍋ヨ韩鍣ㄦ潗鏈夐檺鍏徃涓撴敞鏅媺鎻愬櫒鏉愪笌鍔涢噺璁粌璁惧鐨勭爺鍙戙€佺敓浜т笌閿€鍞€傚疄鏈ㄣ€侀摑鍚堥噾銆佸鍔熻兘涓夊ぇ鏅媺鎻愮郴鍒楋紝鎼厤瀹屾暣鍝戦搩涓庡姏閲忚缁冧骇鍝佺嚎锛屼负涓撲笟鍦洪鎻愪緵绋冲畾鍙潬鐨勫櫒姊伴€夋嫨銆?: "Dezhou Deren Fitness Equipment Co., Ltd. specializes in the R&D, production and sales of Pilates equipment and strength-training machines. Three Pilates lines鈥攕olid wood, aluminum alloy and multi-purpose鈥攃ombined with a complete dumbbell and strength range, deliver dependable equipment for professional facilities.",
      "鎺㈢储浜у搧": "Explore Products",
      "鍦ㄧ嚎缈婚槄鐩綍": "Browse Catalog",
      "椤靛畬鏁翠骇鍝佺洰褰曞凡宓屽叆鏈綉椤碉紝鏀寔鎸夌珷鑺傚揩閫熻烦杞€?: "pages of the original catalogs are embedded on this page, with quick chapter navigation.",
      "浼佷笟鏁版嵁": "Company figures",
      "鍏徃鎴愮珛骞翠唤": "Year established",
      "浜у搧鍑哄彛鍥藉涓庡湴鍖?: "Countries and regions exported to",
      "鏈嶅姟鍥藉唴鍋ヨ韩鏈烘瀯": "Domestic fitness facilities served",
      "鏅媺鎻愪笌鍝戦搩浜у搧缂栧彿": "Pilates and dumbbell product numbers",
      "01 / PILATES COLLECTION": "01 / PILATES COLLECTION",
      "鏅媺鎻愬櫒鏉愪笁澶х郴鍒?: "Three Pilates Equipment Collections",
      "浠庣粡鍏稿疄鏈ㄥ埌杞婚噺鍖栭摑鍚堥噾锛屽啀鍒板鍏冨寲璁粌璁惧锛岃鐩栧伐浣滃銆佸仴韬埧涓庝笓涓氳缁冨満鏅€?: "From classic solid wood to lightweight aluminum alloy and versatile training equipment, our range serves studios, gyms and professional training facilities.",
      "SOLID WOOD SERIES": "SOLID WOOD SERIES",
      "瀹炴湪绯诲垪": "Solid Wood Series",
      "浜у搧缂栧彿 01鈥?1銆傝繘鍙ｆ灚鏈ㄣ€佺孩姗℃湪涓庢鑳舵湪妗嗘灦锛屾彁渚涙爣鍑嗘牳蹇冨簥銆佸崐楂樻灦銆佸嚡杩媺鍏嬪強鎶樺彔娆俱€?: "Product Nos. 01鈥?1. Imported maple, red oak and rubberwood frames, available as standard Reformer, half-tower, Cadillac and folding models.",
      "ALUMINUM ALLOY SERIES": "ALUMINUM ALLOY SERIES",
      "閾濆悎閲戠郴鍒?: "Aluminum Alloy Series",
      "浜у搧缂栧彿 22鈥?8銆傞摑鍚堥噾涓讳綋缁撴瀯锛屽吋椤捐交鐩堛€佽€愮敤涓庡妗ｈ皟鑺傦紝閫傚悎楂橀鍟嗕笟浣跨敤銆?: "Product Nos. 22鈥?8. Aluminum alloy frames combine light weight, durability and multiple adjustment levels for intensive commercial use.",
      "MULTI-PURPOSE SERIES": "MULTI-PURPOSE SERIES",
      "澶氬姛鑳界郴鍒?: "Multi-Purpose Series",
      "浜у搧缂栧彿 29鈥?7銆傚嚡杩媺鍏嬪簥銆乄unda Chair銆佹妗躲€佸鎸傚崟鍏冦€佽剨鏌辩煫姝ｅ櫒涓庨厤浠惰壊鍗°€?: "Product Nos. 29鈥?7. Cadillac, Wunda Chair, Ladder Barrel, wall unit, Spine Corrector and accessory color charts.",
      "DEREN 鍝戦搩涓庡姏閲忚缁冭澶?: "DEREN dumbbells and strength-training equipment",
      "02 / STRENGTH COLLECTION": "02 / STRENGTH COLLECTION",
      "鍝戦搩涓庡姏閲忚缁冧骇鍝佺嚎": "Dumbbell and Strength Training Range",
      "浠庢敞濉戝搼閾冦€佸彲璋冭妭鍝戦搩鍒颁笓涓氭潬閾冦€佸６閾冦€佽缁冩灦涓庨厤浠讹紝DEREN 涓哄姏閲忚缁冪┖闂存彁渚涚郴缁熷寲鍣ㄦ潗閰嶇疆銆?: "From injection-molded and adjustable dumbbells to professional barbells, kettlebells, racks and accessories, DEREN provides a systematic equipment package for strength-training spaces.",
      "鍝戦搩涓庢潬閾冪墖绯诲垪": "Dumbbells and Weight Plates",
      "鍗佷簩杈瑰搼閾冦€佸弻瀛?鍥涘瓟鏉犻搩鐗囥€佸寘鑳舵潬閾冪墖绛?: "12-sided dumbbells, two-/four-hole plates, rubber-coated plates and more",
      "鍙皟鑺備笌鏉犻搩绯诲垪": "Adjustable Dumbbells and Barbells",
      "鍙皟鑺傚搼閾冦€佹洸鏉嗙洿鏉嗐€佸ゥ鏋楀尮鍏嬫潬閾冧笌妫掗搩": "Adjustable dumbbells, curl and straight bars, Olympic barbells and weight clubs",
      "濂冲＋鍝戦搩涓庤缁冮厤浠?: "Women's Dumbbells and Training Accessories",
      "灏忔柟鐗囧彲璋冨搼閾冦€佽蒋寮忓搼閾冦€佸６閾冦€佽缁冨嚦涓庤吂鑲屾澘": "Compact plate-loaded dumbbells, soft dumbbells, kettlebells, benches and ab boards",
      "鍝戦搩鏋剁郴鍒?: "Dumbbell Rack Series",
      "澶氬眰鏈ㄨ川鍝戦搩鏋朵笌钀藉湴寮忔敹绾虫灦": "Multi-tier wooden and freestanding dumbbell racks",
      "03 / FEATURED PRODUCTS": "03 / FEATURED PRODUCTS",
      "浠ヤ笅浜у搧鍥剧墖涓庡瀷鍙峰潎鍙栬嚜鎮ㄦ彁渚涚殑鍘熷鐩綍銆傜偣鍑烩€滃湪鐩綍涓煡鐪嬧€濆彲璺宠浆鑷冲搴?PDF 椤甸潰銆?: "All product images and model names are taken from the original catalogs. Click 鈥淰iew in Catalog鈥?to jump to the corresponding PDF page.",
      "浜у搧绛涢€?: "Product filter",
      "鍏ㄩ儴浜у搧": "All Products",
      "鏅媺鎻愬櫒鏉?: "Pilates Equipment",
      "鍝戦搩涓庡姏閲?: "Dumbbells & Strength",
      "GH88-Reformer 瀹炴湪鏍稿績搴?: "GH88-Reformer solid wood Pilates Reformer",
      "杩涘彛鏋湪妗嗘灦锛岀粡鍏稿崟浣撴牳蹇冨簥缁撴瀯锛岄€傜敤浜庡熀纭€涓庤繘闃舵櫘鎷夋彁璁粌銆?: "Imported maple frame with a classic single-unit Reformer structure, suitable for foundational and advanced Pilates training.",
      "鐩綍绗?9 椤?: "Catalog p. 9",
      "鍦ㄧ洰褰曚腑鏌ョ湅": "View in Catalog",
      "鍦ㄧ洰褰曚腑鏌ョ湅 鈫?: "View in Catalog 鈫?,
      "鏍稿績搴婄粨鍚堝崐楂樻灦缁撴瀯锛屾嫇灞曟偓鍚婁笌闃诲姏璁粌鍔ㄤ綔缁勫悎銆?: "Reformer combined with a half-tower frame to expand suspension and resistance exercise combinations.",
      "鐩綍绗?11 椤?: "Catalog p. 11",
      "鍑开鎷夊厠搴婁笌鏍稿績搴婁竴浣撳寲璁捐锛屾彁渚涘叏鏂逛綅鏀拺涓庢偓鎸傝缁冪┖闂淬€?: "Integrated Cadillac and Reformer design providing full-body support and suspension training space.",
      "鐩綍绗?13 椤?: "Catalog p. 13",
      "閾濆悎閲戜富浣撴鏋讹紝缁撴瀯杞荤泩绋冲畾锛岄€傚悎楂樺己搴﹀晢涓氬満棣嗕娇鐢ㄣ€?: "Aluminum alloy main frame: lightweight, stable and built for high-intensity commercial use.",
      "鐩綍绗?51 椤?: "Catalog p. 51",
      "澶氬姛鑳藉嚡杩媺鍏嬭缁冨簥锛岄厤澶囧悐鍏蜂笌鍙皟妗嗘灦锛岄€傚悎涓板瘜璇剧▼缂栨帓銆?: "Multi-purpose Cadillac trainer with straps and an adjustable frame for varied class programming.",
      "鐩綍绗?65 椤?: "Catalog p. 65",
      "缁忓吀 Wunda Chair 缁撴瀯锛屽皬宸у崰鍦帮紝寮哄寲鏍稿績鎺у埗涓庤偄浣撳崗璋冭缁冦€?: "Classic Wunda Chair design with a compact footprint for core control and coordination training.",
      "鐩綍绗?69 椤?: "Catalog p. 69",
      "12-Sided Dumbbell 鍗佷簩杈瑰搼閾?: "12-sided dumbbell",
      "鍝戦搩绯诲垪": "Dumbbell Series",
      "閾搁搧鑺灞?PU 鍖呰兌锛屽崄浜岃竟闃叉粴鍔ㄨ璁★紝瑕嗙洊澶氭。閲嶉噺閰嶇疆銆?: "Cast-iron core with PU coating; 12-sided anti-roll design available in multiple weight options.",
      "鐩綍绗?4 椤?: "Catalog p. 4",
      "鍙皟鑺傜郴鍒?: "Adjustable Series",
      "鍦嗘潌 / 鐩存潌": "Curl bar / Straight bar",
      "鍙洿鎹㈤厤閲嶇墖璁捐锛屼竴浠樺搼閾冭鐩栧妗ｈ缁冮噸閲忥紝鑺傜渷鍦洪鏀剁撼绌洪棿銆?: "Replaceable weight-plate design lets one dumbbell cover several resistance levels and saves storage space.",
      "鐩綍绗?15 椤?: "Catalog p. 15",
      "Dumbbell Rack 鍝戦搩鏋?: "Dumbbell rack",
      "鏀剁撼绯诲垪": "Storage Series",
      "澶氬眰鏈ㄨ川鍝戦搩鏀剁撼鏋讹紝缁撴瀯绋冲浐锛岄€傚悎鍝戦搩鍖烘暣榻愰檲鍒椾笌蹇€熷彇鐢ㄣ€?: "Multi-tier wooden dumbbell rack with a stable structure for tidy display and quick access.",
      "鐩綍绗?32 椤?: "Catalog p. 32",
      "04 / PRODUCT INDEX": "04 / PRODUCT INDEX",
      "鐩綍浜у搧绱㈠紩": "Product Index",
      "鐐瑰嚮灞曞紑鏌ョ湅鍘熺増鐩綍涓殑浜у搧缂栧彿涓庡悕绉般€傚畬鏁村弬鏁般€佸昂瀵镐笌鍥剧墖璇蜂互鍦ㄧ嚎 PDF 鐩綍涓哄噯銆?: "Expand to view product numbers and names from the original catalogs. Refer to the online PDF catalogs for full specifications, dimensions and images.",
      "瀹炴湪绯诲垪 Solid Wood Series 路 01鈥?1": "Solid Wood Series 路 01鈥?1",
      "閾濆悎閲戠郴鍒?Aluminum Alloy Series 路 22鈥?8": "Aluminum Alloy Series 路 22鈥?8",
      "澶氬姛鑳界郴鍒?Multi-Purpose Series 路 29鈥?7": "Multi-Purpose Series 路 29鈥?7",
      "Product Accessories": "Product Accessories",
      "05 / ONLINE CATALOG": "05 / ONLINE CATALOG",
      "鍦ㄧ嚎浜у搧鐩綍": "Online Product Catalogs",
      "涓や唤 PDF 鍘熺増鐩綍宸茬洿鎺ュ祵鍏ョ綉椤点€傞€夋嫨鐩綍鍚庯紝鍙粠宸︿晶绔犺妭蹇€熻烦杞埌鎸囧畾椤甸潰銆?: "Both original PDF catalogs are embedded directly in this page. Select a catalog and jump to any page from the chapter list.",
      "閫夋嫨鐩綍": "Select Catalog",
      "鏅媺鎻愬櫒鏉愮洰褰曞皝闈?: "Pilates equipment catalog cover",
      "鏅媺鎻愬櫒鏉愮洰褰?: "Pilates Equipment Catalog",
      "82 椤?路 Pilates Equipment": "82 pages 路 Pilates Equipment",
      "鍝戦搩浜у搧鐩綍灏侀潰": "Dumbbell catalog cover",
      "鍝戦搩浜у搧鐩綍": "Dumbbell Catalog",
      "33 椤?路 Dumbbell List": "33 pages 路 Dumbbell List",
      "蹇€熻烦杞?/ CHAPTERS": "Quick Jump / CHAPTERS",
      "鑻ュ綋鍓嶆祻瑙堝櫒涓嶆敮鎸佸唴宓?PDF锛岃鐐瑰嚮宸ュ叿鏍忎腑鐨勨€滄柊绐楀彛鎵撳紑鈥濇煡鐪嬪師鐗堢洰褰曘€?: "If your browser cannot display embedded PDFs, click 鈥淥pen in New Window鈥?in the toolbar to view the original catalog.",
      "鏂扮獥鍙ｆ墦寮€": "Open in New Window",
      "涓嬭浇 PDF": "Download PDF",
      "鍏ㄥ睆闃呰": "Full Screen",
      "閫€鍑哄叏灞?: "Exit Full Screen",
      "DEREN 浜у搧鐩綍 PDF 闃呰鍣?: "DEREN product catalog PDF reader",
      "寰峰窞寰蜂粊鍋ヨ韩鍣ㄦ潗鏈夐檺鍏徃鍘傚尯": "Dezhou Deren Fitness Equipment Co., Ltd. factory",
      "06 / ABOUT DEREN": "06 / ABOUT DEREN",
      "涓撴敞鍋ヨ韩鍣ㄦ潗锛屾湇鍔″叏鐞冭缁冪┖闂?: "Focused on Fitness Equipment, Serving Training Spaces Worldwide",
      "寰峰窞寰蜂粊鍋ヨ韩鍣ㄦ潗鏈夐檺鍏徃鎴愮珛浜?2018 骞达紝鏄竴瀹堕泦鐮斿彂銆佺敓浜с€侀攢鍞簬涓€浣撶殑缁煎悎鍨嬪仴韬櫒鏉愪紒涓氥€傚叕鍙镐綅浜庡北涓滃痉宸炲畞娲ュ幙锛屾嫢鏈夊畬鍠勭殑鐢熶骇娴佺▼涓庡厛杩涚敓浜ц澶囥€?: "Founded in 2018, Dezhou Deren Fitness Equipment Co., Ltd. is an integrated company covering R&D, manufacturing and sales. Based in Ningjin County, Dezhou, Shandong, it operates complete production processes and advanced equipment.",
      "浜у搧绾挎兜鐩栨櫘鎷夋彁鍣ㄦ潗銆佸姩鎰熷崟杞︺€佸垝鑸规満銆佽窇姝ユ満銆佸搼閾冦€佸ゥ鏋楀尮鍏嬫潬閾冪瓑锛屽箍娉涘簲鐢ㄤ簬鍋ヨ韩鎴裤€佺憸浼介銆佷紒涓氬仴韬腑蹇冨拰涓撲笟璁粌鍦烘墍銆備骇鍝佸凡鍑哄彛鑷崇編鍥姐€佹棩鏈€侀煩鍥姐€佸痉鍥姐€佹剰澶у埄绛?60 澶氫釜鍥藉鍜屽湴鍖恒€?: "The product range covers Pilates equipment, spin bikes, rowing machines, treadmills, dumbbells and Olympic barbells, widely used in gyms, yoga studios, corporate fitness centers and professional training venues. Products have been exported to more than 60 countries and regions, including the USA, Japan, South Korea, Germany and Italy.",
      "璐ㄩ噺浼樺厛": "Quality First",
      "瀹㈡埛浼樺厛": "Customer First",
      "瀹屽杽鏈嶅姟": "Complete Service",
      "07 / CONTACT": "07 / CONTACT",
      "鑾峰彇鏇村浜у搧涓庢姤浠蜂俊鎭?: "Request Product Information and a Quote",
      "鐢佃瘽 / TEL": "Tel",
      "閭 / E-MAIL": "Email",
      "鍦板潃 / ADDRESS": "Address",
      "鍦ㄧ嚎鐩綍 / CATALOG": "Online Catalog",
      "鏅媺鎻愬櫒鏉愮洰褰?路 鍝戦搩浜у搧鐩綍": "Pilates Equipment Catalog 路 Dumbbell Catalog",
      "DEREN 鑱旂郴浜岀淮鐮?: "DEREN contact QR code",
      "鎵爜鍜ㄨ浜у搧涓庨噰璐?: "Scan to inquire about products and purchasing",
      "漏 2026 DEREN Fitness Equipment. 浜у搧浠嬬粛缃戦〉绀轰緥銆?: "漏 2026 DEREN Fitness Equipment. Product presentation website.",
      "鍐呭鏉ユ簮锛欴EREN PIlates Equipment Catalog / Deren Dumbbell List": "Source: DEREN Pilates Equipment Catalog / Deren Dumbbell List",
      "姝ｅ湪鏄剧ず锛氭櫘鎷夋彁鍣ㄦ潗鐩綍 路 绗?1 椤?: "Showing: Pilates Equipment Catalog 路 Page 1",
      "Language / Idioma / Sprache": "Language"
    },
    es: {
      "DEREN 棣栭〉": "Inicio de DEREN",
      "寰蜂粊鍋ヨ韩鍣ㄦ潗": "Equipamiento de fitness",
      "涓诲鑸?: "Navegaci贸n principal",
      "棣栭〉": "Inicio",
      "浜у搧绯诲垪": "Colecciones",
      "绮鹃€変骇鍝?: "Productos destacados",
      "鍦ㄧ嚎鐩綍": "Cat谩logo en l铆nea",
      "鍏充簬寰蜂粊": "Sobre DEREN",
      "鑱旂郴鎴戜滑": "Cont谩ctanos",
      "鏌ョ湅瀹屾暣鐩綍": "Ver cat谩logo completo",
      "鎵撳紑瀵艰埅鑿滃崟": "Abrir men煤 de navegaci贸n",
      "PROFESSIONAL FITNESS EQUIPMENT": "EQUIPAMIENTO PROFESIONAL DE FITNESS",
      "寰峰窞寰蜂粊鍋ヨ韩鍣ㄦ潗鏈夐檺鍏徃涓撴敞鏅媺鎻愬櫒鏉愪笌鍔涢噺璁粌璁惧鐨勭爺鍙戙€佺敓浜т笌閿€鍞€傚疄鏈ㄣ€侀摑鍚堥噾銆佸鍔熻兘涓夊ぇ鏅媺鎻愮郴鍒楋紝鎼厤瀹屾暣鍝戦搩涓庡姏閲忚缁冧骇鍝佺嚎锛屼负涓撲笟鍦洪鎻愪緵绋冲畾鍙潬鐨勫櫒姊伴€夋嫨銆?: "Dezhou Deren Fitness Equipment Co., Ltd. se dedica a la investigaci贸n, el desarrollo, la producci贸n y la venta de equipos de Pilates y de entrenamiento de fuerza. Tres l铆neas de Pilates 鈥攎adera maciza, aleaci贸n de aluminio y multiprop贸sito鈥?junto con una gama completa de mancuernas y fuerza, ofrecen equipos fiables para instalaciones profesionales.",
      "鎺㈢储浜у搧": "Explorar productos",
      "鍦ㄧ嚎缈婚槄鐩綍": "Explorar cat谩logo",
      "椤靛畬鏁翠骇鍝佺洰褰曞凡宓屽叆鏈綉椤碉紝鏀寔鎸夌珷鑺傚揩閫熻烦杞€?: "p谩ginas de los cat谩logos originales integradas en esta web, con navegaci贸n r谩pida por cap铆tulos.",
      "浼佷笟鏁版嵁": "Datos de la empresa",
      "鍏徃鎴愮珛骞翠唤": "A帽o de fundaci贸n",
      "浜у搧鍑哄彛鍥藉涓庡湴鍖?: "Pa铆ses y regiones de exportaci贸n",
      "鏈嶅姟鍥藉唴鍋ヨ韩鏈烘瀯": "Instalaciones fitness nacionales atendidas",
      "鏅媺鎻愪笌鍝戦搩浜у搧缂栧彿": "Referencias de Pilates y mancuernas",
      "01 / PILATES COLLECTION": "01 / COLECCI脫N DE PILATES",
      "鏅媺鎻愬櫒鏉愪笁澶х郴鍒?: "Tres colecciones de equipos de Pilates",
      "浠庣粡鍏稿疄鏈ㄥ埌杞婚噺鍖栭摑鍚堥噾锛屽啀鍒板鍏冨寲璁粌璁惧锛岃鐩栧伐浣滃銆佸仴韬埧涓庝笓涓氳缁冨満鏅€?: "Desde la madera maciza cl谩sica hasta la aleaci贸n de aluminio ligera y los equipos vers谩tiles, cubrimos estudios, gimnasios y espacios de entrenamiento profesional.",
      "SOLID WOOD SERIES": "SERIE DE MADERA MACIZA",
      "瀹炴湪绯诲垪": "Serie de Madera Maciza",
      "浜у搧缂栧彿 01鈥?1銆傝繘鍙ｆ灚鏈ㄣ€佺孩姗℃湪涓庢鑳舵湪妗嗘灦锛屾彁渚涙爣鍑嗘牳蹇冨簥銆佸崐楂樻灦銆佸嚡杩媺鍏嬪強鎶樺彔娆俱€?: "N.潞 01鈥?1. Estructuras de arce importado, roble rojo y madera de caucho, disponibles en Reformer est谩ndar, media torre, Cadillac y modelos plegables.",
      "ALUMINUM ALLOY SERIES": "SERIE DE ALEACI脫N DE ALUMINIO",
      "閾濆悎閲戠郴鍒?: "Serie de Aleaci贸n de Aluminio",
      "浜у搧缂栧彿 22鈥?8銆傞摑鍚堥噾涓讳綋缁撴瀯锛屽吋椤捐交鐩堛€佽€愮敤涓庡妗ｈ皟鑺傦紝閫傚悎楂橀鍟嗕笟浣跨敤銆?: "N.潞 22鈥?8. Estructuras de aleaci贸n de aluminio ligeras, duraderas y con m煤ltiples ajustes, ideales para uso comercial intensivo.",
      "MULTI-PURPOSE SERIES": "SERIE MULTIPROP脫SITO",
      "澶氬姛鑳界郴鍒?: "Serie Multiprop贸sito",
      "浜у搧缂栧彿 29鈥?7銆傚嚡杩媺鍏嬪簥銆乄unda Chair銆佹妗躲€佸鎸傚崟鍏冦€佽剨鏌辩煫姝ｅ櫒涓庨厤浠惰壊鍗°€?: "N.潞 29鈥?7. Cadillac, Wunda Chair, barril de escalera, unidad de pared, corrector de columna y muestras de colores de accesorios.",
      "DEREN 鍝戦搩涓庡姏閲忚缁冭澶?: "Mancuernas y equipos de fuerza DEREN",
      "02 / STRENGTH COLLECTION": "02 / COLECCI脫N DE FUERZA",
      "鍝戦搩涓庡姏閲忚缁冧骇鍝佺嚎": "L铆nea de mancuernas y entrenamiento de fuerza",
      "浠庢敞濉戝搼閾冦€佸彲璋冭妭鍝戦搩鍒颁笓涓氭潬閾冦€佸６閾冦€佽缁冩灦涓庨厤浠讹紝DEREN 涓哄姏閲忚缁冪┖闂存彁渚涚郴缁熷寲鍣ㄦ潗閰嶇疆銆?: "Desde mancuernas moldeadas por inyecci贸n y ajustables hasta barras profesionales, pesas rusas, soportes y accesorios, DEREN ofrece una configuraci贸n integral para espacios de fuerza.",
      "鍝戦搩涓庢潬閾冪墖绯诲垪": "Mancuernas y discos",
      "鍗佷簩杈瑰搼閾冦€佸弻瀛?鍥涘瓟鏉犻搩鐗囥€佸寘鑳舵潬閾冪墖绛?: "Mancuernas dodecagonales, discos de dos/cuatro orificios, discos recubiertos de caucho, etc.",
      "鍙皟鑺備笌鏉犻搩绯诲垪": "Mancuernas ajustables y barras",
      "鍙皟鑺傚搼閾冦€佹洸鏉嗙洿鏉嗐€佸ゥ鏋楀尮鍏嬫潬閾冧笌妫掗搩": "Mancuernas ajustables, barras curvas y rectas, barras ol铆mpicas y pesas indias",
      "濂冲＋鍝戦搩涓庤缁冮厤浠?: "Mancuernas femeninas y accesorios",
      "灏忔柟鐗囧彲璋冨搼閾冦€佽蒋寮忓搼閾冦€佸６閾冦€佽缁冨嚦涓庤吂鑲屾澘": "Mancuernas compactas ajustables, mancuernas blandas, pesas rusas, bancos y tablas abdominales",
      "鍝戦搩鏋剁郴鍒?: "Soportes para mancuernas",
      "澶氬眰鏈ㄨ川鍝戦搩鏋朵笌钀藉湴寮忔敹绾虫灦": "Soportes de madera multinivel y estantes de pie",
      "03 / FEATURED PRODUCTS": "03 / PRODUCTOS DESTACADOS",
      "浠ヤ笅浜у搧鍥剧墖涓庡瀷鍙峰潎鍙栬嚜鎮ㄦ彁渚涚殑鍘熷鐩綍銆傜偣鍑烩€滃湪鐩綍涓煡鐪嬧€濆彲璺宠浆鑷冲搴?PDF 椤甸潰銆?: "Todas las im谩genes y modelos proceden de los cat谩logos originales facilitados. Haga clic en 芦Ver en el cat谩logo禄 para ir a la p谩gina PDF correspondiente.",
      "浜у搧绛涢€?: "Filtro de productos",
      "鍏ㄩ儴浜у搧": "Todos los productos",
      "鏅媺鎻愬櫒鏉?: "Equipos de Pilates",
      "鍝戦搩涓庡姏閲?: "Mancuernas y fuerza",
      "GH88-Reformer 瀹炴湪鏍稿績搴?: "Reformer GH88 de madera maciza",
      "杩涘彛鏋湪妗嗘灦锛岀粡鍏稿崟浣撴牳蹇冨簥缁撴瀯锛岄€傜敤浜庡熀纭€涓庤繘闃舵櫘鎷夋彁璁粌銆?: "Estructura de arce importado con dise帽o cl谩sico de Reformer monopieza, apta para entrenamiento de Pilates inicial y avanzado.",
      "鐩綍绗?9 椤?: "Cat谩logo p谩g. 9",
      "鍦ㄧ洰褰曚腑鏌ョ湅": "Ver en el cat谩logo",
      "鍦ㄧ洰褰曚腑鏌ョ湅 鈫?: "Ver en el cat谩logo 鈫?,
      "鏍稿績搴婄粨鍚堝崐楂樻灦缁撴瀯锛屾嫇灞曟偓鍚婁笌闃诲姏璁粌鍔ㄤ綔缁勫悎銆?: "Reformer combinado con media torre para ampliar las combinaciones de suspensi贸n y resistencia.",
      "鐩綍绗?11 椤?: "Cat谩logo p谩g. 11",
      "鍑开鎷夊厠搴婁笌鏍稿績搴婁竴浣撳寲璁捐锛屾彁渚涘叏鏂逛綅鏀拺涓庢偓鎸傝缁冪┖闂淬€?: "Dise帽o integrado de Cadillac y Reformer, con soporte integral y espacio para entrenamiento suspendido.",
      "鐩綍绗?13 椤?: "Cat谩logo p谩g. 13",
      "閾濆悎閲戜富浣撴鏋讹紝缁撴瀯杞荤泩绋冲畾锛岄€傚悎楂樺己搴﹀晢涓氬満棣嗕娇鐢ㄣ€?: "Estructura principal de aleaci贸n de aluminio, ligera y estable, apta para uso comercial intensivo.",
      "鐩綍绗?51 椤?: "Cat谩logo p谩g. 51",
      "澶氬姛鑳藉嚡杩媺鍏嬭缁冨簥锛岄厤澶囧悐鍏蜂笌鍙皟妗嗘灦锛岄€傚悎涓板瘜璇剧▼缂栨帓銆?: "Cadillac multiprop贸sito con correas y estructura ajustable, ideal para programar clases variadas.",
      "鐩綍绗?65 椤?: "Cat谩logo p谩g. 65",
      "缁忓吀 Wunda Chair 缁撴瀯锛屽皬宸у崰鍦帮紝寮哄寲鏍稿績鎺у埗涓庤偄浣撳崗璋冭缁冦€?: "Wunda Chair cl谩sica, compacta, para fortalecer el control del core y la coordinaci贸n.",
      "鐩綍绗?69 椤?: "Cat谩logo p谩g. 69",
      "12-Sided Dumbbell 鍗佷簩杈瑰搼閾?: "Mancuerna dodecagonal",
      "鍝戦搩绯诲垪": "Serie de mancuernas",
      "閾搁搧鑺灞?PU 鍖呰兌锛屽崄浜岃竟闃叉粴鍔ㄨ璁★紝瑕嗙洊澶氭。閲嶉噺閰嶇疆銆?: "N煤cleo de hierro fundido con recubrimiento de PU, dise帽o dodecagonal anti-rodadura y varios niveles de peso.",
      "鐩綍绗?4 椤?: "Cat谩logo p谩g. 4",
      "鍙皟鑺傜郴鍒?: "Serie ajustable",
      "鍦嗘潌 / 鐩存潌": "Barra curva / Barra recta",
      "鍙洿鎹㈤厤閲嶇墖璁捐锛屼竴浠樺搼閾冭鐩栧妗ｈ缁冮噸閲忥紝鑺傜渷鍦洪鏀剁撼绌洪棿銆?: "Discos de peso intercambiables: una mancuerna cubre varios niveles de carga y ahorra espacio de almacenaje.",
      "鐩綍绗?15 椤?: "Cat谩logo p谩g. 15",
      "Dumbbell Rack 鍝戦搩鏋?: "Soporte para mancuernas",
      "鏀剁撼绯诲垪": "Serie de almacenaje",
      "澶氬眰鏈ㄨ川鍝戦搩鏀剁撼鏋讹紝缁撴瀯绋冲浐锛岄€傚悎鍝戦搩鍖烘暣榻愰檲鍒椾笌蹇€熷彇鐢ㄣ€?: "Soporte de madera multinivel, estable, para exhibir mancuernas con orden y f谩cil acceso.",
      "鐩綍绗?32 椤?: "Cat谩logo p谩g. 32",
      "04 / PRODUCT INDEX": "04 / 脥NDICE DE PRODUCTOS",
      "鐩綍浜у搧绱㈠紩": "脥ndice de productos",
      "鐐瑰嚮灞曞紑鏌ョ湅鍘熺増鐩綍涓殑浜у搧缂栧彿涓庡悕绉般€傚畬鏁村弬鏁般€佸昂瀵镐笌鍥剧墖璇蜂互鍦ㄧ嚎 PDF 鐩綍涓哄噯銆?: "Despliegue para ver los n煤meros y nombres de los cat谩logos originales. Consulte los PDF en l铆nea para especificaciones, dimensiones e im谩genes completas.",
      "瀹炴湪绯诲垪 Solid Wood Series 路 01鈥?1": "Serie de Madera Maciza 路 01鈥?1",
      "閾濆悎閲戠郴鍒?Aluminum Alloy Series 路 22鈥?8": "Serie de Aleaci贸n de Aluminio 路 22鈥?8",
      "澶氬姛鑳界郴鍒?Multi-Purpose Series 路 29鈥?7": "Serie Multiprop贸sito 路 29鈥?7",
      "Product Accessories": "Accesorios",
      "05 / ONLINE CATALOG": "05 / CAT脕LOGO EN L脥NEA",
      "鍦ㄧ嚎浜у搧鐩綍": "Cat谩logos de productos en l铆nea",
      "涓や唤 PDF 鍘熺増鐩綍宸茬洿鎺ュ祵鍏ョ綉椤点€傞€夋嫨鐩綍鍚庯紝鍙粠宸︿晶绔犺妭蹇€熻烦杞埌鎸囧畾椤甸潰銆?: "Ambos cat谩logos PDF originales est谩n integrados. Seleccione un cat谩logo y salte a cualquier p谩gina desde la lista de cap铆tulos.",
      "閫夋嫨鐩綍": "Seleccionar cat谩logo",
      "鏅媺鎻愬櫒鏉愮洰褰曞皝闈?: "Portada del cat谩logo de equipos de Pilates",
      "鏅媺鎻愬櫒鏉愮洰褰?: "Cat谩logo de equipos de Pilates",
      "82 椤?路 Pilates Equipment": "82 p谩ginas 路 Equipos de Pilates",
      "鍝戦搩浜у搧鐩綍灏侀潰": "Portada del cat谩logo de mancuernas",
      "鍝戦搩浜у搧鐩綍": "Cat谩logo de mancuernas",
      "33 椤?路 Dumbbell List": "33 p谩ginas 路 Lista de mancuernas",
      "蹇€熻烦杞?/ CHAPTERS": "Acceso r谩pido / CAP脥TULOS",
      "鑻ュ綋鍓嶆祻瑙堝櫒涓嶆敮鎸佸唴宓?PDF锛岃鐐瑰嚮宸ュ叿鏍忎腑鐨勨€滄柊绐楀彛鎵撳紑鈥濇煡鐪嬪師鐗堢洰褰曘€?: "Si el navegador no admite PDF incrustados, haga clic en 芦Abrir en ventana nueva禄 para ver el cat谩logo original.",
      "鏂扮獥鍙ｆ墦寮€": "Abrir en ventana nueva",
      "涓嬭浇 PDF": "Descargar PDF",
      "鍏ㄥ睆闃呰": "Pantalla completa",
      "閫€鍑哄叏灞?: "Salir de pantalla completa",
      "DEREN 浜у搧鐩綍 PDF 闃呰鍣?: "Lector de PDF del cat谩logo DEREN",
      "寰峰窞寰蜂粊鍋ヨ韩鍣ㄦ潗鏈夐檺鍏徃鍘傚尯": "F谩brica de Dezhou Deren Fitness Equipment Co., Ltd.",
      "06 / ABOUT DEREN": "06 / SOBRE DEREN",
      "涓撴敞鍋ヨ韩鍣ㄦ潗锛屾湇鍔″叏鐞冭缁冪┖闂?: "Especializados en equipos de fitness para espacios de entrenamiento de todo el mundo",
      "寰峰窞寰蜂粊鍋ヨ韩鍣ㄦ潗鏈夐檺鍏徃鎴愮珛浜?2018 骞达紝鏄竴瀹堕泦鐮斿彂銆佺敓浜с€侀攢鍞簬涓€浣撶殑缁煎悎鍨嬪仴韬櫒鏉愪紒涓氥€傚叕鍙镐綅浜庡北涓滃痉宸炲畞娲ュ幙锛屾嫢鏈夊畬鍠勭殑鐢熶骇娴佺▼涓庡厛杩涚敓浜ц澶囥€?: "Fundada en 2018, Dezhou Deren Fitness Equipment Co., Ltd. integra I+D, producci贸n y venta. Con sede en el condado de Ningjin, Dezhou, Shandong, cuenta con procesos productivos completos y maquinaria avanzada.",
      "浜у搧绾挎兜鐩栨櫘鎷夋彁鍣ㄦ潗銆佸姩鎰熷崟杞︺€佸垝鑸规満銆佽窇姝ユ満銆佸搼閾冦€佸ゥ鏋楀尮鍏嬫潬閾冪瓑锛屽箍娉涘簲鐢ㄤ簬鍋ヨ韩鎴裤€佺憸浼介銆佷紒涓氬仴韬腑蹇冨拰涓撲笟璁粌鍦烘墍銆備骇鍝佸凡鍑哄彛鑷崇編鍥姐€佹棩鏈€侀煩鍥姐€佸痉鍥姐€佹剰澶у埄绛?60 澶氫釜鍥藉鍜屽湴鍖恒€?: "La gama cubre equipos de Pilates, bicicletas est谩ticas, remeros, cintas de correr, mancuernas y barras ol铆mpicas, y se utiliza en gimnasios, estudios de yoga, centros fitness corporativos y recintos de entrenamiento profesional. Los productos se exportan a m谩s de 60 pa铆ses y regiones, entre ellos EE. UU., Jap贸n, Corea del Sur, Alemania e Italia.",
      "璐ㄩ噺浼樺厛": "Calidad ante todo",
      "瀹㈡埛浼樺厛": "El cliente primero",
      "瀹屽杽鏈嶅姟": "Servicio integral",
      "07 / CONTACT": "07 / CONTACTO",
      "鑾峰彇鏇村浜у搧涓庢姤浠蜂俊鎭?: "Solicite informaci贸n y presupuesto",
      "鐢佃瘽 / TEL": "Tel茅fono",
      "閭 / E-MAIL": "Correo electr贸nico",
      "鍦板潃 / ADDRESS": "Direcci贸n",
      "鍦ㄧ嚎鐩綍 / CATALOG": "Cat谩logo en l铆nea",
      "鏅媺鎻愬櫒鏉愮洰褰?路 鍝戦搩浜у搧鐩綍": "Cat谩logo de equipos de Pilates 路 Cat谩logo de mancuernas",
      "DEREN 鑱旂郴浜岀淮鐮?: "C贸digo QR de contacto de DEREN",
      "鎵爜鍜ㄨ浜у搧涓庨噰璐?: "Escanee para consultar productos y compras",
      "漏 2026 DEREN Fitness Equipment. 浜у搧浠嬬粛缃戦〉绀轰緥銆?: "漏 2026 DEREN Fitness Equipment. Web de presentaci贸n de productos.",
      "鍐呭鏉ユ簮锛欴EREN PIlates Equipment Catalog / Deren Dumbbell List": "Fuente: DEREN Pilates Equipment Catalog / Deren Dumbbell List",
      "姝ｅ湪鏄剧ず锛氭櫘鎷夋彁鍣ㄦ潗鐩綍 路 绗?1 椤?: "Mostrando: Cat谩logo de equipos de Pilates 路 P谩gina 1",
      "Language / Idioma / Sprache": "Idioma"
    },
    de: {
      "DEREN 棣栭〉": "DEREN Startseite",
      "寰蜂粊鍋ヨ韩鍣ㄦ潗": "Fitnessger盲te",
      "涓诲鑸?: "Hauptnavigation",
      "棣栭〉": "Startseite",
      "浜у搧绯诲垪": "Kollektionen",
      "绮鹃€変骇鍝?: "Produkt Highlights",
      "鍦ㄧ嚎鐩綍": "Online-Katalog",
      "鍏充簬寰蜂粊": "脺ber DEREN",
      "鑱旂郴鎴戜滑": "Kontakt",
      "鏌ョ湅瀹屾暣鐩綍": "Gesamten Katalog ansehen",
      "鎵撳紑瀵艰埅鑿滃崟": "Navigationsmen眉 枚ffnen",
      "PROFESSIONAL FITNESS EQUIPMENT": "PROFESSIONELLE FITNESSGER脛TE",
      "寰峰窞寰蜂粊鍋ヨ韩鍣ㄦ潗鏈夐檺鍏徃涓撴敞鏅媺鎻愬櫒鏉愪笌鍔涢噺璁粌璁惧鐨勭爺鍙戙€佺敓浜т笌閿€鍞€傚疄鏈ㄣ€侀摑鍚堥噾銆佸鍔熻兘涓夊ぇ鏅媺鎻愮郴鍒楋紝鎼厤瀹屾暣鍝戦搩涓庡姏閲忚缁冧骇鍝佺嚎锛屼负涓撲笟鍦洪鎻愪緵绋冲畾鍙潬鐨勫櫒姊伴€夋嫨銆?: "Die Dezhou Deren Fitness Equipment Co., Ltd. entwickelt, produziert und vertreibt Pilates-Ger盲te sowie Krafttrainingsausr眉stung. Drei Pilates-Serien 鈥?Massivholz, Aluminiumlegierung und Multifunktion 鈥?erg盲nzt durch ein komplettes Hantel- und Kraftsortiment, bieten professionellen Anlagen zuverl盲ssige Ger盲te.",
      "鎺㈢储浜у搧": "Produkte entdecken",
      "鍦ㄧ嚎缈婚槄鐩綍": "Katalog bl盲ttern",
      "椤靛畬鏁翠骇鍝佺洰褰曞凡宓屽叆鏈綉椤碉紝鏀寔鎸夌珷鑺傚揩閫熻烦杞€?: "Seiten der Originalkataloge sind hier eingebettet 鈥?mit schneller Kapitelnavigation.",
      "浼佷笟鏁版嵁": "Unternehmensdaten",
      "鍏徃鎴愮珛骞翠唤": "Gr眉ndungsjahr",
      "浜у搧鍑哄彛鍥藉涓庡湴鍖?: "Exportl盲nder und -regionen",
      "鏈嶅姟鍥藉唴鍋ヨ韩鏈烘瀯": "Betreute Fitnessanlagen im Inland",
      "鏅媺鎻愪笌鍝戦搩浜у搧缂栧彿": "Pilates- und Hantel-Produktnummern",
      "01 / PILATES COLLECTION": "01 / PILATES-KOLLEKTION",
      "鏅媺鎻愬櫒鏉愪笁澶х郴鍒?: "Drei Pilates-Ger盲tekollektionen",
      "浠庣粡鍏稿疄鏈ㄥ埌杞婚噺鍖栭摑鍚堥噾锛屽啀鍒板鍏冨寲璁粌璁惧锛岃鐩栧伐浣滃銆佸仴韬埧涓庝笓涓氳缁冨満鏅€?: "Von klassischem Massivholz 眉ber leichtes Aluminium bis hin zu vielseitigen Trainingsger盲ten 鈥?wir decken Studios, Fitnessstudios und professionelle Trainingsbereiche ab.",
      "SOLID WOOD SERIES": "MASSIVHOLZ-SERIE",
      "瀹炴湪绯诲垪": "Massivholz-Serie",
      "浜у搧缂栧彿 01鈥?1銆傝繘鍙ｆ灚鏈ㄣ€佺孩姗℃湪涓庢鑳舵湪妗嗘灦锛屾彁渚涙爣鍑嗘牳蹇冨簥銆佸崐楂樻灦銆佸嚡杩媺鍏嬪強鎶樺彔娆俱€?: "Produkt-Nr. 01鈥?1. Rahmen aus importiertem Ahorn, Roteiche und Gummiholz; als Standard-Reformer, Halbturm, Cadillac und Klappmodelle erh盲ltlich.",
      "ALUMINUM ALLOY SERIES": "ALUMINIUMLEGIERUNG-SERIE",
      "閾濆悎閲戠郴鍒?: "Aluminiumlegierung-Serie",
      "浜у搧缂栧彿 22鈥?8銆傞摑鍚堥噾涓讳綋缁撴瀯锛屽吋椤捐交鐩堛€佽€愮敤涓庡妗ｈ皟鑺傦紝閫傚悎楂橀鍟嗕笟浣跨敤銆?: "Produkt-Nr. 22鈥?8. Rahmen aus Aluminiumlegierung: leicht, robust und mehrfach verstellbar f眉r den gewerblichen Dauereinsatz.",
      "MULTI-PURPOSE SERIES": "MULTIFUNKTIONS-SERIE",
      "澶氬姛鑳界郴鍒?: "Multifunktions-Serie",
      "浜у搧缂栧彿 29鈥?7銆傚嚡杩媺鍏嬪簥銆乄unda Chair銆佹妗躲€佸鎸傚崟鍏冦€佽剨鏌辩煫姝ｅ櫒涓庨厤浠惰壊鍗°€?: "Produkt-Nr. 29鈥?7. Cadillac, Wunda Chair, Leiterfass, Wandger盲t, Wirbels盲ulen-Korrektor und Farbkarten f眉r Zubeh枚r.",
      "DEREN 鍝戦搩涓庡姏閲忚缁冭澶?: "DEREN Hanteln und Krafttrainingsger盲te",
      "02 / STRENGTH COLLECTION": "02 / KRAFT-KOLLEKTION",
      "鍝戦搩涓庡姏閲忚缁冧骇鍝佺嚎": "Hantel- und Krafttrainingssortiment",
      "浠庢敞濉戝搼閾冦€佸彲璋冭妭鍝戦搩鍒颁笓涓氭潬閾冦€佸６閾冦€佽缁冩灦涓庨厤浠讹紝DEREN 涓哄姏閲忚缁冪┖闂存彁渚涚郴缁熷寲鍣ㄦ潗閰嶇疆銆?: "Von spritzgegossenen und verstellbaren Hanteln 眉ber professionelle Langhanteln, Kettlebells und St盲nder bis zu Zubeh枚r bietet DEREN ein systematisches Ger盲tepaket f眉r Krafttrainingsbereiche.",
      "鍝戦搩涓庢潬閾冪墖绯诲垪": "Hanteln und Gewichtsscheiben",
      "鍗佷簩杈瑰搼閾冦€佸弻瀛?鍥涘瓟鏉犻搩鐗囥€佸寘鑳舵潬閾冪墖绛?: "12-kantige Hanteln, Scheiben mit zwei/vier L枚chern, gummibeschichtete Scheiben u. v. m.",
      "鍙皟鑺備笌鏉犻搩绯诲垪": "Verstellbare Hanteln und Langhanteln",
      "鍙皟鑺傚搼閾冦€佹洸鏉嗙洿鏉嗐€佸ゥ鏋楀尮鍏嬫潬閾冧笌妫掗搩": "Verstellbare Hanteln, Curl- und Geradstangen, Olympiastangen und Kraftkeulen",
      "濂冲＋鍝戦搩涓庤缁冮厤浠?: "Damenhanteln und Trainingszubeh枚r",
      "灏忔柟鐗囧彲璋冨搼閾冦€佽蒋寮忓搼閾冦€佸６閾冦€佽缁冨嚦涓庤吂鑲屾澘": "Kompakte scheibenbeladbare Hanteln, Soft-Hanteln, Kettlebells, B盲nke und Bauchbretter",
      "鍝戦搩鏋剁郴鍒?: "Hantelst盲nder-Serie",
      "澶氬眰鏈ㄨ川鍝戦搩鏋朵笌钀藉湴寮忔敹绾虫灦": "Mehrst枚ckige Holz-Hantelst盲nder und freistehende Ablagen",
      "03 / FEATURED PRODUCTS": "03 / AUSGEW脛HLTE PRODUKTE",
      "浠ヤ笅浜у搧鍥剧墖涓庡瀷鍙峰潎鍙栬嚜鎮ㄦ彁渚涚殑鍘熷鐩綍銆傜偣鍑烩€滃湪鐩綍涓煡鐪嬧€濆彲璺宠浆鑷冲搴?PDF 椤甸潰銆?: "Alle Produktbilder und Modellbezeichnungen stammen aus den Originalkatalogen. Klicken Sie auf 鈥濱m Katalog ansehen鈥? um zur passenden PDF-Seite zu springen.",
      "浜у搧绛涢€?: "Produktfilter",
      "鍏ㄩ儴浜у搧": "Alle Produkte",
      "鏅媺鎻愬櫒鏉?: "Pilates-Ger盲te",
      "鍝戦搩涓庡姏閲?: "Hanteln & Kraft",
      "GH88-Reformer 瀹炴湪鏍稿績搴?: "GH88-Reformer aus Massivholz",
      "杩涘彛鏋湪妗嗘灦锛岀粡鍏稿崟浣撴牳蹇冨簥缁撴瀯锛岄€傜敤浜庡熀纭€涓庤繘闃舵櫘鎷夋彁璁粌銆?: "Rahmen aus importiertem Ahorn, klassische Monoblock-Reformer-Bauweise f眉r Einsteiger- und Fortgeschrittenentraining.",
      "鐩綍绗?9 椤?: "Katalog S. 9",
      "鍦ㄧ洰褰曚腑鏌ョ湅": "Im Katalog ansehen",
      "鍦ㄧ洰褰曚腑鏌ョ湅 鈫?: "Im Katalog ansehen 鈫?,
      "鏍稿績搴婄粨鍚堝崐楂樻灦缁撴瀯锛屾嫇灞曟偓鍚婁笌闃诲姏璁粌鍔ㄤ綔缁勫悎銆?: "Reformer mit Halbturm erweitert die M枚glichkeiten f眉r Suspensions- und Widerstands眉bungen.",
      "鐩綍绗?11 椤?: "Katalog S. 11",
      "鍑开鎷夊厠搴婁笌鏍稿績搴婁竴浣撳寲璁捐锛屾彁渚涘叏鏂逛綅鏀拺涓庢偓鎸傝缁冪┖闂淬€?: "Integriertes Cadillac-Reformer-Design f眉r umfassende Unterst眉tzung und Hangtraining.",
      "鐩綍绗?13 椤?: "Katalog S. 13",
      "閾濆悎閲戜富浣撴鏋讹紝缁撴瀯杞荤泩绋冲畾锛岄€傚悎楂樺己搴﹀晢涓氬満棣嗕娇鐢ㄣ€?: "Hauptrahmen aus Aluminiumlegierung: leicht, stabil und f眉r den gewerblichen Dauereinsatz geeignet.",
      "鐩綍绗?51 椤?: "Katalog S. 51",
      "澶氬姛鑳藉嚡杩媺鍏嬭缁冨簥锛岄厤澶囧悐鍏蜂笌鍙皟妗嗘灦锛岄€傚悎涓板瘜璇剧▼缂栨帓銆?: "Multifunktionaler Cadillac-Trainer mit Schlaufen und verstellbarem Rahmen f眉r abwechslungsreiche Kursgestaltung.",
      "鐩綍绗?65 椤?: "Katalog S. 65",
      "缁忓吀 Wunda Chair 缁撴瀯锛屽皬宸у崰鍦帮紝寮哄寲鏍稿績鎺у埗涓庤偄浣撳崗璋冭缁冦€?: "Klassische Wunda Chair mit kompaktem Platzbedarf f眉r Rumpfkontrolle und Koordination.",
      "鐩綍绗?69 椤?: "Katalog S. 69",
      "12-Sided Dumbbell 鍗佷簩杈瑰搼閾?: "12-kantige Hantel",
      "鍝戦搩绯诲垪": "Hantel-Serie",
      "閾搁搧鑺灞?PU 鍖呰兌锛屽崄浜岃竟闃叉粴鍔ㄨ璁★紝瑕嗙洊澶氭。閲嶉噺閰嶇疆銆?: "Gusskern mit PU-Beschichtung, 12-kantiges Anti-Roll-Design in mehreren Gewichtsstufen.",
      "鐩綍绗?4 椤?: "Katalog S. 4",
      "鍙皟鑺傜郴鍒?: "Verstellbare Serie",
      "鍦嗘潌 / 鐩存潌": "Curlstange / Geradstange",
      "鍙洿鎹㈤厤閲嶇墖璁捐锛屼竴浠樺搼閾冭鐩栧妗ｈ缁冮噸閲忥紝鑺傜渷鍦洪鏀剁撼绌洪棿銆?: "Wechselbare Gewichtsscheiben: eine Hantel deckt mehrere Laststufen ab und spart Stauraum.",
      "鐩綍绗?15 椤?: "Katalog S. 15",
      "Dumbbell Rack 鍝戦搩鏋?: "Hantelst盲nder",
      "鏀剁撼绯诲垪": "Aufbewahrungs-Serie",
      "澶氬眰鏈ㄨ川鍝戦搩鏀剁撼鏋讹紝缁撴瀯绋冲浐锛岄€傚悎鍝戦搩鍖烘暣榻愰檲鍒椾笌蹇€熷彇鐢ㄣ€?: "Mehrst枚ckiger Holz-Hantelst盲nder, stabil f眉r ordentliche Pr盲sentation und schnellen Zugriff.",
      "鐩綍绗?32 椤?: "Katalog S. 32",
      "04 / PRODUCT INDEX": "04 / PRODUKTINDEX",
      "鐩綍浜у搧绱㈠紩": "Produktindex",
      "鐐瑰嚮灞曞紑鏌ョ湅鍘熺増鐩綍涓殑浜у搧缂栧彿涓庡悕绉般€傚畬鏁村弬鏁般€佸昂瀵镐笌鍥剧墖璇蜂互鍦ㄧ嚎 PDF 鐩綍涓哄噯銆?: "Aufklappen, um Produktnummern und -namen aus den Originalkatalogen zu sehen. Ma脽e, Daten und Bilder finden Sie in den Online-PDF-Katalogen.",
      "瀹炴湪绯诲垪 Solid Wood Series 路 01鈥?1": "Massivholz-Serie 路 01鈥?1",
      "閾濆悎閲戠郴鍒?Aluminum Alloy Series 路 22鈥?8": "Aluminiumlegierung-Serie 路 22鈥?8",
      "澶氬姛鑳界郴鍒?Multi-Purpose Series 路 29鈥?7": "Multifunktions-Serie 路 29鈥?7",
      "Product Accessories": "Zubeh枚r",
      "05 / ONLINE CATALOG": "05 / ONLINE-KATALOG",
      "鍦ㄧ嚎浜у搧鐩綍": "Online-Produktkataloge",
      "涓や唤 PDF 鍘熺増鐩綍宸茬洿鎺ュ祵鍏ョ綉椤点€傞€夋嫨鐩綍鍚庯紝鍙粠宸︿晶绔犺妭蹇€熻烦杞埌鎸囧畾椤甸潰銆?: "Beide Original-PDF-Kataloge sind direkt eingebettet. W盲hlen Sie einen Katalog und springen Sie 眉ber die Kapitelliste zur gew眉nschten Seite.",
      "閫夋嫨鐩綍": "Katalog ausw盲hlen",
      "鏅媺鎻愬櫒鏉愮洰褰曞皝闈?: "Umschlag des Pilates-Ger盲tekatalogs",
      "鏅媺鎻愬櫒鏉愮洰褰?: "Pilates-Ger盲tekatalog",
      "82 椤?路 Pilates Equipment": "82 Seiten 路 Pilates-Ger盲te",
      "鍝戦搩浜у搧鐩綍灏侀潰": "Umschlag des Hantelkatalogs",
      "鍝戦搩浜у搧鐩綍": "Hantelkatalog",
      "33 椤?路 Dumbbell List": "33 Seiten 路 Hantelliste",
      "蹇€熻烦杞?/ CHAPTERS": "Schnellsprung / KAPITEL",
      "鑻ュ綋鍓嶆祻瑙堝櫒涓嶆敮鎸佸唴宓?PDF锛岃鐐瑰嚮宸ュ叿鏍忎腑鐨勨€滄柊绐楀彛鎵撳紑鈥濇煡鐪嬪師鐗堢洰褰曘€?: "Wenn Ihr Browser eingebettete PDFs nicht anzeigt, klicken Sie in der Leiste auf 鈥濱n neuem Fenster 枚ffnen鈥? um den Originalkatalog zu sehen.",
      "鏂扮獥鍙ｆ墦寮€": "In neuem Fenster 枚ffnen",
      "涓嬭浇 PDF": "PDF herunterladen",
      "鍏ㄥ睆闃呰": "Vollbild",
      "閫€鍑哄叏灞?: "Vollbild beenden",
      "DEREN 浜у搧鐩綍 PDF 闃呰鍣?: "DEREN Produktkatalog-PDF-Reader",
      "寰峰窞寰蜂粊鍋ヨ韩鍣ㄦ潗鏈夐檺鍏徃鍘傚尯": "Werk der Dezhou Deren Fitness Equipment Co., Ltd.",
      "06 / ABOUT DEREN": "06 / 脺BER DEREN",
      "涓撴敞鍋ヨ韩鍣ㄦ潗锛屾湇鍔″叏鐞冭缁冪┖闂?: "Fokus auf Fitnessger盲te f眉r Trainingsr盲ume weltweit",
      "寰峰窞寰蜂粊鍋ヨ韩鍣ㄦ潗鏈夐檺鍏徃鎴愮珛浜?2018 骞达紝鏄竴瀹堕泦鐮斿彂銆佺敓浜с€侀攢鍞簬涓€浣撶殑缁煎悎鍨嬪仴韬櫒鏉愪紒涓氥€傚叕鍙镐綅浜庡北涓滃痉宸炲畞娲ュ幙锛屾嫢鏈夊畬鍠勭殑鐢熶骇娴佺▼涓庡厛杩涚敓浜ц澶囥€?: "2018 gegr眉ndet, ist die Dezhou Deren Fitness Equipment Co., Ltd. ein integriertes Unternehmen f眉r Entwicklung, Produktion und Vertrieb. Mit Sitz im Kreis Ningjin, Dezhou, Shandong, verf眉gt es 眉ber vollst盲ndige Produktionsabl盲ufe und moderne Anlagen.",
      "浜у搧绾挎兜鐩栨櫘鎷夋彁鍣ㄦ潗銆佸姩鎰熷崟杞︺€佸垝鑸规満銆佽窇姝ユ満銆佸搼閾冦€佸ゥ鏋楀尮鍏嬫潬閾冪瓑锛屽箍娉涘簲鐢ㄤ簬鍋ヨ韩鎴裤€佺憸浼介銆佷紒涓氬仴韬腑蹇冨拰涓撲笟璁粌鍦烘墍銆備骇鍝佸凡鍑哄彛鑷崇編鍥姐€佹棩鏈€侀煩鍥姐€佸痉鍥姐€佹剰澶у埄绛?60 澶氫釜鍥藉鍜屽湴鍖恒€?: "Das Sortiment umfasst Pilates-Ger盲te, Spin-Bikes, Ruderger盲te, Laufb盲nder, Hanteln und Olympiastangen und wird in Fitnessstudios, Yogastudios, Betriebsfitness-Centern und professionellen Trainingsst盲tten eingesetzt. Die Produkte werden in mehr als 60 L盲nder und Regionen exportiert, darunter USA, Japan, S眉dkorea, Deutschland und Italien.",
      "璐ㄩ噺浼樺厛": "Qualit盲t zuerst",
      "瀹㈡埛浼樺厛": "Kunde zuerst",
      "瀹屽杽鏈嶅姟": "Umfassender Service",
      "07 / CONTACT": "07 / KONTAKT",
      "鑾峰彇鏇村浜у搧涓庢姤浠蜂俊鎭?: "Produktinformationen und Angebot anfordern",
      "鐢佃瘽 / TEL": "Telefon",
      "閭 / E-MAIL": "E-Mail",
      "鍦板潃 / ADDRESS": "Adresse",
      "鍦ㄧ嚎鐩綍 / CATALOG": "Online-Katalog",
      "鏅媺鎻愬櫒鏉愮洰褰?路 鍝戦搩浜у搧鐩綍": "Pilates-Ger盲tekatalog 路 Hantelkatalog",
      "DEREN 鑱旂郴浜岀淮鐮?: "DEREN Kontakt-QR-Code",
      "鎵爜鍜ㄨ浜у搧涓庨噰璐?: "Scannen Sie f眉r Produkt- und Kaufanfragen",
      "漏 2026 DEREN Fitness Equipment. 浜у搧浠嬬粛缃戦〉绀轰緥銆?: "漏 2026 DEREN Fitness Equipment. Produktpr盲sentations-Website.",
      "鍐呭鏉ユ簮锛欴EREN PIlates Equipment Catalog / Deren Dumbbell List": "Quelle: DEREN Pilates Equipment Catalog / Deren Dumbbell List",
      "姝ｅ湪鏄剧ず锛氭櫘鎷夋彁鍣ㄦ潗鐩綍 路 绗?1 椤?: "Anzeige: Pilates-Ger盲tekatalog 路 Seite 1",
      "Language / Idioma / Sprache": "Sprache"
    }
  };

  const SUPPORTED = ["zh", "en", "es", "de"];
  const listeners = [];
  let lang = "zh";

  function t(key) {
    return (DICT[lang] && Object.prototype.hasOwnProperty.call(DICT[lang], key)) ? DICT[lang][key] : key;
  }

  function chapter(label) {
    return (CHAPTERS[lang] && Object.prototype.hasOwnProperty.call(CHAPTERS[lang], label)) ? CHAPTERS[lang][label] : label;
  }

  function catalogName(key) {
    return (CATALOG_NAMES[lang] && CATALOG_NAMES[lang][key]) ||
      (key === "pilates" ? "Pilates Equipment Catalog" : "Dumbbell Catalog");
  }

  function status(key, page) {
    return (STATUS[lang] || STATUS.zh)(catalogName(key), page);
  }

  function applyStaticText() {
    const dict = DICT[lang] || {};
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest("script, style, [data-i18n], [data-i18n-skip]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) {
      if (node.__derenSource === undefined) node.__derenSource = node.nodeValue.trim();
      const source = node.__derenSource;
      const leading = /^\s*/.exec(node.nodeValue)[0];
      const trailing = /\s*$/.exec(node.nodeValue)[0];
      const value = Object.prototype.hasOwnProperty.call(dict, source) ? dict[source] : source;
      node.nodeValue = leading + value + trailing;
    }

    const hero = document.querySelector("[data-i18n='hero-title']");
    if (hero) hero.innerHTML = HERO_TITLES[lang] || HERO_TITLES.zh;

    document.querySelectorAll("[data-i18n-aria]").forEach(el => {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(el => {
      const key = el.getAttribute("data-i18n-title");
      el.setAttribute("title", t(key));
    });
  }

  function applyMeta() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    document.title = PAGE_META[lang].title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", PAGE_META[lang].description);
  }

  function applyLangButtons() {
    document.querySelectorAll("[data-lang]").forEach(btn => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function setLang(next) {
    if (SUPPORTED.indexOf(next) === -1) return;
    lang = next;
    try { localStorage.setItem("deren-lang", next); } catch (e) { /* storage unavailable */ }
    applyMeta();
    applyStaticText();
    applyLangButtons();
    listeners.forEach(fn => fn(lang));
  }

  window.DEREN_I18N = {
    get lang() { return lang; },
    t: t,
    chapter: chapter,
    catalogName: catalogName,
    status: status,
    setLang: setLang,
    onChange(fn) { if (typeof fn === "function") listeners.push(fn); }
  };

  function boot() {
    let stored = "zh";
    try { stored = localStorage.getItem("deren-lang") || "zh"; } catch (e) { /* storage unavailable */ }
    document.querySelectorAll("[data-lang]").forEach(btn => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
    });
    setLang(stored);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
