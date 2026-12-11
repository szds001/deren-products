(function () {
  "use strict";

  const HERO_TITLES = {
    zh: '让每一次训练<br>都更有<em>DEREN</em>力量',
    en: 'Every session,<br>stronger with <em>DEREN</em>',
    es: 'Cada entrenamiento,<br>más fuerte con <em>DEREN</em>',
    de: 'Jedes Training,<br>stärker mit <em>DEREN</em>'
  };

  const PAGE_META = {
    zh: {
      title: "DEREN 德仁 | 专业普拉提与力量训练设备",
      description: "DEREN 德仁专业普拉提器材与哑铃力量训练设备产品目录，在线浏览完整 PDF 产品册。"
    },
    en: {
      title: "DEREN | Professional Pilates & Strength Equipment",
      description: "DEREN specializes in Pilates equipment and strength-training machines. Browse the complete original PDF catalogs online."
    },
    es: {
      title: "DEREN | Equipos profesionales de Pilates y fuerza",
      description: "DEREN se especializa en equipos de Pilates y entrenamiento de fuerza. Explore los catálogos PDF originales en línea."
    },
    de: {
      title: "DEREN | Professionelle Pilates- und Kraftgeräte",
      description: "DEREN ist spezialisiert auf Pilates-Geräte und Krafttrainingsausrüstung. Blättern Sie durch die vollständigen Original-PDF-Kataloge."
    }
  };

  const CATALOG_NAMES = {
    en: { pilates: "Pilates Equipment Catalog", dumbbell: "Dumbbell Catalog" },
    es: { pilates: "Catálogo de equipos de Pilates", dumbbell: "Catálogo de mancuernas" },
    de: { pilates: "Pilates-Gerätekatalog", dumbbell: "Hantelkatalog" }
  };

  const CHAPTERS = {
    en: {
      "封面": "Cover",
      "品牌介绍": "Brand Introduction",
      "公司简介": "Company Profile",
      "产品总目录": "Master Product Index",
      "实木系列 · 01": "Solid Wood Series · 01",
      "凯迪拉克床 · 03": "Cadillac Reformer · 03",
      "红橡木核心床 · 11": "Red Oak Reformer · 11",
      "折叠核心床 · 17": "Folding Reformer · 17",
      "铝合金系列 · 22": "Aluminum Alloy Series · 22",
      "折叠铝合金床 · 25": "Folding Aluminum Reformer · 25",
      "多功能系列 · 29": "Multi-Purpose Series · 29",
      "梯桶 · 33": "Ladder Barrel · 33",
      "配件与色卡": "Accessories & Color Charts",
      "产品目录": "Product Index",
      "十二边哑铃 · 01": "12-Sided Dumbbells · 01",
      "新型哑铃 · 06": "New Dumbbell Designs · 06",
      "可调节哑铃 · 11": "Adjustable Dumbbells · 11",
      "杠铃系列 · 17": "Barbell Series · 17",
      "女士哑铃 · 23": "Women's Dumbbells · 23",
      "壶铃 · 24": "Kettlebells · 24",
      "训练凳 · 25": "Training Benches · 25",
      "哑铃架 · 27": "Dumbbell Racks · 27"
    },
    es: {
      "封面": "Portada",
      "品牌介绍": "Introducción de la marca",
      "公司简介": "Perfil de la empresa",
      "产品总目录": "Índice general de productos",
      "实木系列 · 01": "Serie de Madera Maciza · 01",
      "凯迪拉克床 · 03": "Reformer Cadillac · 03",
      "红橡木核心床 · 11": "Reformer de roble rojo · 11",
      "折叠核心床 · 17": "Reformer plegable · 17",
      "铝合金系列 · 22": "Serie de Aleación de Aluminio · 22",
      "折叠铝合金床 · 25": "Reformer plegable de aluminio · 25",
      "多功能系列 · 29": "Serie Multipropósito · 29",
      "梯桶 · 33": "Barril de escalera · 33",
      "配件与色卡": "Accesorios y muestras de color",
      "产品目录": "Índice de productos",
      "十二边哑铃 · 01": "Mancuernas dodecagonales · 01",
      "新型哑铃 · 06": "Nuevos diseños de mancuernas · 06",
      "可调节哑铃 · 11": "Mancuernas ajustables · 11",
      "杠铃系列 · 17": "Serie de barras · 17",
      "女士哑铃 · 23": "Mancuernas femeninas · 23",
      "壶铃 · 24": "Pesas rusas · 24",
      "训练凳 · 25": "Bancos de entrenamiento · 25",
      "哑铃架 · 27": "Soportes para mancuernas · 27"
    },
    de: {
      "封面": "Umschlag",
      "品牌介绍": "Markenvorstellung",
      "公司简介": "Unternehmensporträt",
      "产品总目录": "Gesamtproduktindex",
      "实木系列 · 01": "Massivholz-Serie · 01",
      "凯迪拉克床 · 03": "Cadillac-Reformer · 03",
      "红橡木核心床 · 11": "Roteiche-Reformer · 11",
      "折叠核心床 · 17": "Klapp-Reformer · 17",
      "铝合金系列 · 22": "Aluminiumlegierung-Serie · 22",
      "折叠铝合金床 · 25": "Klapp-Aluminiumreformer · 25",
      "多功能系列 · 29": "Multifunktions-Serie · 29",
      "梯桶 · 33": "Leiterfass · 33",
      "配件与色卡": "Zubehör & Farbkarten",
      "产品目录": "Produktindex",
      "十二边哑铃 · 01": "12-kantige Hanteln · 01",
      "新型哑铃 · 06": "Neue Hantelmodelle · 06",
      "可调节哑铃 · 11": "Verstellbare Hanteln · 11",
      "杠铃系列 · 17": "Langhantel-Serie · 17",
      "女士哑铃 · 23": "Damenhanteln · 23",
      "壶铃 · 24": "Kettlebells · 24",
      "训练凳 · 25": "Trainingsbänke · 25",
      "哑铃架 · 27": "Hantelständer · 27"
    }
  };

  const STATUS = {
    zh: (name, page) => "正在显示：" + name + " · 第 " + page + " 页",
    en: (name, page) => "Showing: " + name + " · Page " + page,
    es: (name, page) => "Mostrando: " + name + " · Página " + page,
    de: (name, page) => "Anzeige: " + name + " · Seite " + page
  };

  const DICT = {
    en: {
      "DEREN 首页": "DEREN home",
      "德仁健身器材": "Fitness Equipment",
      "主导航": "Main navigation",
      "首页": "Home",
      "产品系列": "Collections",
      "精选产品": "Featured Products",
      "在线目录": "Online Catalog",
      "关于德仁": "About DEREN",
      "联系我们": "Contact Us",
      "查看完整目录": "View Full Catalog",
      "打开导航菜单": "Open navigation menu",
      "PROFESSIONAL FITNESS EQUIPMENT": "PROFESSIONAL FITNESS EQUIPMENT",
      "德州德仁健身器材有限公司专注普拉提器材与力量训练设备的研发、生产与销售。实木、铝合金、多功能三大普拉提系列，搭配完整哑铃与力量训练产品线，为专业场馆提供稳定可靠的器械选择。": "Dezhou Deren Fitness Equipment Co., Ltd. specializes in the R&D, production and sales of Pilates equipment and strength-training machines. Three Pilates lines—solid wood, aluminum alloy and multi-purpose—combined with a complete dumbbell and strength range, deliver dependable equipment for professional facilities.",
      "探索产品": "Explore Products",
      "在线翻阅目录": "Browse Catalog",
      "页完整产品目录已嵌入本网页，支持按章节快速跳转。": "pages of the original catalogs are embedded on this page, with quick chapter navigation.",
      "企业数据": "Company figures",
      "公司成立年份": "Year established",
      "产品出口国家与地区": "Countries and regions exported to",
      "服务国内健身机构": "Domestic fitness facilities served",
      "普拉提与哑铃产品编号": "Pilates and dumbbell product numbers",
      "01 / PILATES COLLECTION": "01 / PILATES COLLECTION",
      "普拉提器材三大系列": "Three Pilates Equipment Collections",
      "从经典实木到轻量化铝合金，再到多元化训练设备，覆盖工作室、健身房与专业训练场景。": "From classic solid wood to lightweight aluminum alloy and versatile training equipment, our range serves studios, gyms and professional training facilities.",
      "SOLID WOOD SERIES": "SOLID WOOD SERIES",
      "实木系列": "Solid Wood Series",
      "产品编号 01–21。进口枫木、红橡木与橡胶木框架，提供标准核心床、半高架、凯迪拉克及折叠款。": "Product Nos. 01–21. Imported maple, red oak and rubberwood frames, available as standard Reformer, half-tower, Cadillac and folding models.",
      "ALUMINUM ALLOY SERIES": "ALUMINUM ALLOY SERIES",
      "铝合金系列": "Aluminum Alloy Series",
      "产品编号 22–28。铝合金主体结构，兼顾轻盈、耐用与多档调节，适合高频商业使用。": "Product Nos. 22–28. Aluminum alloy frames combine light weight, durability and multiple adjustment levels for intensive commercial use.",
      "MULTI-PURPOSE SERIES": "MULTI-PURPOSE SERIES",
      "多功能系列": "Multi-Purpose Series",
      "产品编号 29–37。凯迪拉克床、Wunda Chair、梯桶、壁挂单元、脊柱矫正器与配件色卡。": "Product Nos. 29–37. Cadillac, Wunda Chair, Ladder Barrel, wall unit, Spine Corrector and accessory color charts.",
      "DEREN 哑铃与力量训练设备": "DEREN dumbbells and strength-training equipment",
      "02 / STRENGTH COLLECTION": "02 / STRENGTH COLLECTION",
      "哑铃与力量训练产品线": "Dumbbell and Strength Training Range",
      "从注塑哑铃、可调节哑铃到专业杠铃、壶铃、训练架与配件，DEREN 为力量训练空间提供系统化器材配置。": "From injection-molded and adjustable dumbbells to professional barbells, kettlebells, racks and accessories, DEREN provides a systematic equipment package for strength-training spaces.",
      "哑铃与杠铃片系列": "Dumbbells and Weight Plates",
      "十二边哑铃、双孔/四孔杠铃片、包胶杠铃片等": "12-sided dumbbells, two-/four-hole plates, rubber-coated plates and more",
      "可调节与杠铃系列": "Adjustable Dumbbells and Barbells",
      "可调节哑铃、曲杆直杆、奥林匹克杠铃与棒铃": "Adjustable dumbbells, curl and straight bars, Olympic barbells and weight clubs",
      "女士哑铃与训练配件": "Women's Dumbbells and Training Accessories",
      "小方片可调哑铃、软式哑铃、壶铃、训练凳与腹肌板": "Compact plate-loaded dumbbells, soft dumbbells, kettlebells, benches and ab boards",
      "哑铃架系列": "Dumbbell Rack Series",
      "多层木质哑铃架与落地式收纳架": "Multi-tier wooden and freestanding dumbbell racks",
      "03 / FEATURED PRODUCTS": "03 / FEATURED PRODUCTS",
      "以下产品图片与型号均取自您提供的原始目录。点击“在目录中查看”可跳转至对应 PDF 页面。": "All product images and model names are taken from the original catalogs. Click “View in Catalog” to jump to the corresponding PDF page.",
      "产品筛选": "Product filter",
      "全部产品": "All Products",
      "普拉提器材": "Pilates Equipment",
      "哑铃与力量": "Dumbbells & Strength",
      "GH88-Reformer 实木核心床": "GH88-Reformer solid wood Pilates Reformer",
      "进口枫木框架，经典单体核心床结构，适用于基础与进阶普拉提训练。": "Imported maple frame with a classic single-unit Reformer structure, suitable for foundational and advanced Pilates training.",
      "目录第 9 页": "Catalog p. 9",
      "在目录中查看": "View in Catalog",
      "在目录中查看 →": "View in Catalog →",
      "核心床结合半高架结构，拓展悬吊与阻力训练动作组合。": "Reformer combined with a half-tower frame to expand suspension and resistance exercise combinations.",
      "目录第 11 页": "Catalog p. 11",
      "凯迪拉克床与核心床一体化设计，提供全方位支撑与悬挂训练空间。": "Integrated Cadillac and Reformer design providing full-body support and suspension training space.",
      "目录第 13 页": "Catalog p. 13",
      "铝合金主体框架，结构轻盈稳定，适合高强度商业场馆使用。": "Aluminum alloy main frame: lightweight, stable and built for high-intensity commercial use.",
      "目录第 51 页": "Catalog p. 51",
      "多功能凯迪拉克训练床，配备吊具与可调框架，适合丰富课程编排。": "Multi-purpose Cadillac trainer with straps and an adjustable frame for varied class programming.",
      "目录第 65 页": "Catalog p. 65",
      "经典 Wunda Chair 结构，小巧占地，强化核心控制与肢体协调训练。": "Classic Wunda Chair design with a compact footprint for core control and coordination training.",
      "目录第 69 页": "Catalog p. 69",
      "12-Sided Dumbbell 十二边哑铃": "12-sided dumbbell",
      "哑铃系列": "Dumbbell Series",
      "铸铁芯外层 PU 包胶，十二边防滚动设计，覆盖多档重量配置。": "Cast-iron core with PU coating; 12-sided anti-roll design available in multiple weight options.",
      "目录第 4 页": "Catalog p. 4",
      "可调节系列": "Adjustable Series",
      "圆杆 / 直杆": "Curl bar / Straight bar",
      "可更换配重片设计，一付哑铃覆盖多档训练重量，节省场馆收纳空间。": "Replaceable weight-plate design lets one dumbbell cover several resistance levels and saves storage space.",
      "目录第 15 页": "Catalog p. 15",
      "Dumbbell Rack 哑铃架": "Dumbbell rack",
      "收纳系列": "Storage Series",
      "多层木质哑铃收纳架，结构稳固，适合哑铃区整齐陈列与快速取用。": "Multi-tier wooden dumbbell rack with a stable structure for tidy display and quick access.",
      "目录第 32 页": "Catalog p. 32",
      "04 / PRODUCT INDEX": "04 / PRODUCT INDEX",
      "目录产品索引": "Product Index",
      "点击展开查看原版目录中的产品编号与名称。完整参数、尺寸与图片请以在线 PDF 目录为准。": "Expand to view product numbers and names from the original catalogs. Refer to the online PDF catalogs for full specifications, dimensions and images.",
      "实木系列 Solid Wood Series · 01–21": "Solid Wood Series · 01–21",
      "铝合金系列 Aluminum Alloy Series · 22–28": "Aluminum Alloy Series · 22–28",
      "多功能系列 Multi-Purpose Series · 29–37": "Multi-Purpose Series · 29–37",
      "Product Accessories": "Product Accessories",
      "05 / ONLINE CATALOG": "05 / ONLINE CATALOG",
      "在线产品目录": "Online Product Catalogs",
      "两份 PDF 原版目录已直接嵌入网页。选择目录后，可从左侧章节快速跳转到指定页面。": "Both original PDF catalogs are embedded directly in this page. Select a catalog and jump to any page from the chapter list.",
      "选择目录": "Select Catalog",
      "普拉提器材目录封面": "Pilates equipment catalog cover",
      "普拉提器材目录": "Pilates Equipment Catalog",
      "82 页 · Pilates Equipment": "82 pages · Pilates Equipment",
      "哑铃产品目录封面": "Dumbbell catalog cover",
      "哑铃产品目录": "Dumbbell Catalog",
      "33 页 · Dumbbell List": "33 pages · Dumbbell List",
      "快速跳转 / CHAPTERS": "Quick Jump / CHAPTERS",
      "若当前浏览器不支持内嵌 PDF，请点击工具栏中的“新窗口打开”查看原版目录。": "If your browser cannot display embedded PDFs, click “Open in New Window” in the toolbar to view the original catalog.",
      "新窗口打开": "Open in New Window",
      "下载 PDF": "Download PDF",
      "全屏阅读": "Full Screen",
      "退出全屏": "Exit Full Screen",
      "DEREN 产品目录 PDF 阅读器": "DEREN product catalog PDF reader",
      "德州德仁健身器材有限公司厂区": "Dezhou Deren Fitness Equipment Co., Ltd. factory",
      "06 / ABOUT DEREN": "06 / ABOUT DEREN",
      "专注健身器材，服务全球训练空间": "Focused on Fitness Equipment, Serving Training Spaces Worldwide",
      "德州德仁健身器材有限公司成立于 2018 年，是一家集研发、生产、销售于一体的综合型健身器材企业。公司位于山东德州宁津县，拥有完善的生产流程与先进生产设备。": "Founded in 2018, Dezhou Deren Fitness Equipment Co., Ltd. is an integrated company covering R&D, manufacturing and sales. Based in Ningjin County, Dezhou, Shandong, it operates complete production processes and advanced equipment.",
      "产品线涵盖普拉提器材、动感单车、划船机、跑步机、哑铃、奥林匹克杠铃等，广泛应用于健身房、瑜伽馆、企业健身中心和专业训练场所。产品已出口至美国、日本、韩国、德国、意大利等 60 多个国家和地区。": "The product range covers Pilates equipment, spin bikes, rowing machines, treadmills, dumbbells and Olympic barbells, widely used in gyms, yoga studios, corporate fitness centers and professional training venues. Products have been exported to more than 60 countries and regions, including the USA, Japan, South Korea, Germany and Italy.",
      "质量优先": "Quality First",
      "客户优先": "Customer First",
      "完善服务": "Complete Service",
      "07 / CONTACT": "07 / CONTACT",
      "获取更多产品与报价信息": "Request Product Information and a Quote",
      "电话 / TEL": "Tel",
      "邮箱 / E-MAIL": "Email",
      "地址 / ADDRESS": "Address",
      "在线目录 / CATALOG": "Online Catalog",
      "普拉提器材目录 · 哑铃产品目录": "Pilates Equipment Catalog · Dumbbell Catalog",
      "DEREN 联系二维码": "DEREN contact QR code",
      "扫码咨询产品与采购": "Scan to inquire about products and purchasing",
      "© 2026 DEREN Fitness Equipment. 产品介绍网页示例。": "© 2026 DEREN Fitness Equipment. Product presentation website.",
      "内容来源：DEREN PIlates Equipment Catalog / Deren Dumbbell List": "Source: DEREN Pilates Equipment Catalog / Deren Dumbbell List",
      "正在显示：普拉提器材目录 · 第 1 页": "Showing: Pilates Equipment Catalog · Page 1",
      "Language / Idioma / Sprache": "Language"
    },
    es: {
      "DEREN 首页": "Inicio de DEREN",
      "德仁健身器材": "Equipamiento de fitness",
      "主导航": "Navegación principal",
      "首页": "Inicio",
      "产品系列": "Colecciones",
      "精选产品": "Productos destacados",
      "在线目录": "Catálogo en línea",
      "关于德仁": "Sobre DEREN",
      "联系我们": "Contáctanos",
      "查看完整目录": "Ver catálogo completo",
      "打开导航菜单": "Abrir menú de navegación",
      "PROFESSIONAL FITNESS EQUIPMENT": "EQUIPAMIENTO PROFESIONAL DE FITNESS",
      "德州德仁健身器材有限公司专注普拉提器材与力量训练设备的研发、生产与销售。实木、铝合金、多功能三大普拉提系列，搭配完整哑铃与力量训练产品线，为专业场馆提供稳定可靠的器械选择。": "Dezhou Deren Fitness Equipment Co., Ltd. se dedica a la investigación, el desarrollo, la producción y la venta de equipos de Pilates y de entrenamiento de fuerza. Tres líneas de Pilates —madera maciza, aleación de aluminio y multipropósito— junto con una gama completa de mancuernas y fuerza, ofrecen equipos fiables para instalaciones profesionales.",
      "探索产品": "Explorar productos",
      "在线翻阅目录": "Explorar catálogo",
      "页完整产品目录已嵌入本网页，支持按章节快速跳转。": "páginas de los catálogos originales integradas en esta web, con navegación rápida por capítulos.",
      "企业数据": "Datos de la empresa",
      "公司成立年份": "Año de fundación",
      "产品出口国家与地区": "Países y regiones de exportación",
      "服务国内健身机构": "Instalaciones fitness nacionales atendidas",
      "普拉提与哑铃产品编号": "Referencias de Pilates y mancuernas",
      "01 / PILATES COLLECTION": "01 / COLECCIÓN DE PILATES",
      "普拉提器材三大系列": "Tres colecciones de equipos de Pilates",
      "从经典实木到轻量化铝合金，再到多元化训练设备，覆盖工作室、健身房与专业训练场景。": "Desde la madera maciza clásica hasta la aleación de aluminio ligera y los equipos versátiles, cubrimos estudios, gimnasios y espacios de entrenamiento profesional.",
      "SOLID WOOD SERIES": "SERIE DE MADERA MACIZA",
      "实木系列": "Serie de Madera Maciza",
      "产品编号 01–21。进口枫木、红橡木与橡胶木框架，提供标准核心床、半高架、凯迪拉克及折叠款。": "N.º 01–21. Estructuras de arce importado, roble rojo y madera de caucho, disponibles en Reformer estándar, media torre, Cadillac y modelos plegables.",
      "ALUMINUM ALLOY SERIES": "SERIE DE ALEACIÓN DE ALUMINIO",
      "铝合金系列": "Serie de Aleación de Aluminio",
      "产品编号 22–28。铝合金主体结构，兼顾轻盈、耐用与多档调节，适合高频商业使用。": "N.º 22–28. Estructuras de aleación de aluminio ligeras, duraderas y con múltiples ajustes, ideales para uso comercial intensivo.",
      "MULTI-PURPOSE SERIES": "SERIE MULTIPROPÓSITO",
      "多功能系列": "Serie Multipropósito",
      "产品编号 29–37。凯迪拉克床、Wunda Chair、梯桶、壁挂单元、脊柱矫正器与配件色卡。": "N.º 29–37. Cadillac, Wunda Chair, barril de escalera, unidad de pared, corrector de columna y muestras de colores de accesorios.",
      "DEREN 哑铃与力量训练设备": "Mancuernas y equipos de fuerza DEREN",
      "02 / STRENGTH COLLECTION": "02 / COLECCIÓN DE FUERZA",
      "哑铃与力量训练产品线": "Línea de mancuernas y entrenamiento de fuerza",
      "从注塑哑铃、可调节哑铃到专业杠铃、壶铃、训练架与配件，DEREN 为力量训练空间提供系统化器材配置。": "Desde mancuernas moldeadas por inyección y ajustables hasta barras profesionales, pesas rusas, soportes y accesorios, DEREN ofrece una configuración integral para espacios de fuerza.",
      "哑铃与杠铃片系列": "Mancuernas y discos",
      "十二边哑铃、双孔/四孔杠铃片、包胶杠铃片等": "Mancuernas dodecagonales, discos de dos/cuatro orificios, discos recubiertos de caucho, etc.",
      "可调节与杠铃系列": "Mancuernas ajustables y barras",
      "可调节哑铃、曲杆直杆、奥林匹克杠铃与棒铃": "Mancuernas ajustables, barras curvas y rectas, barras olímpicas y pesas indias",
      "女士哑铃与训练配件": "Mancuernas femeninas y accesorios",
      "小方片可调哑铃、软式哑铃、壶铃、训练凳与腹肌板": "Mancuernas compactas ajustables, mancuernas blandas, pesas rusas, bancos y tablas abdominales",
      "哑铃架系列": "Soportes para mancuernas",
      "多层木质哑铃架与落地式收纳架": "Soportes de madera multinivel y estantes de pie",
      "03 / FEATURED PRODUCTS": "03 / PRODUCTOS DESTACADOS",
      "以下产品图片与型号均取自您提供的原始目录。点击“在目录中查看”可跳转至对应 PDF 页面。": "Todas las imágenes y modelos proceden de los catálogos originales facilitados. Haga clic en «Ver en el catálogo» para ir a la página PDF correspondiente.",
      "产品筛选": "Filtro de productos",
      "全部产品": "Todos los productos",
      "普拉提器材": "Equipos de Pilates",
      "哑铃与力量": "Mancuernas y fuerza",
      "GH88-Reformer 实木核心床": "Reformer GH88 de madera maciza",
      "进口枫木框架，经典单体核心床结构，适用于基础与进阶普拉提训练。": "Estructura de arce importado con diseño clásico de Reformer monopieza, apta para entrenamiento de Pilates inicial y avanzado.",
      "目录第 9 页": "Catálogo pág. 9",
      "在目录中查看": "Ver en el catálogo",
      "在目录中查看 →": "Ver en el catálogo →",
      "核心床结合半高架结构，拓展悬吊与阻力训练动作组合。": "Reformer combinado con media torre para ampliar las combinaciones de suspensión y resistencia.",
      "目录第 11 页": "Catálogo pág. 11",
      "凯迪拉克床与核心床一体化设计，提供全方位支撑与悬挂训练空间。": "Diseño integrado de Cadillac y Reformer, con soporte integral y espacio para entrenamiento suspendido.",
      "目录第 13 页": "Catálogo pág. 13",
      "铝合金主体框架，结构轻盈稳定，适合高强度商业场馆使用。": "Estructura principal de aleación de aluminio, ligera y estable, apta para uso comercial intensivo.",
      "目录第 51 页": "Catálogo pág. 51",
      "多功能凯迪拉克训练床，配备吊具与可调框架，适合丰富课程编排。": "Cadillac multipropósito con correas y estructura ajustable, ideal para programar clases variadas.",
      "目录第 65 页": "Catálogo pág. 65",
      "经典 Wunda Chair 结构，小巧占地，强化核心控制与肢体协调训练。": "Wunda Chair clásica, compacta, para fortalecer el control del core y la coordinación.",
      "目录第 69 页": "Catálogo pág. 69",
      "12-Sided Dumbbell 十二边哑铃": "Mancuerna dodecagonal",
      "哑铃系列": "Serie de mancuernas",
      "铸铁芯外层 PU 包胶，十二边防滚动设计，覆盖多档重量配置。": "Núcleo de hierro fundido con recubrimiento de PU, diseño dodecagonal anti-rodadura y varios niveles de peso.",
      "目录第 4 页": "Catálogo pág. 4",
      "可调节系列": "Serie ajustable",
      "圆杆 / 直杆": "Barra curva / Barra recta",
      "可更换配重片设计，一付哑铃覆盖多档训练重量，节省场馆收纳空间。": "Discos de peso intercambiables: una mancuerna cubre varios niveles de carga y ahorra espacio de almacenaje.",
      "目录第 15 页": "Catálogo pág. 15",
      "Dumbbell Rack 哑铃架": "Soporte para mancuernas",
      "收纳系列": "Serie de almacenaje",
      "多层木质哑铃收纳架，结构稳固，适合哑铃区整齐陈列与快速取用。": "Soporte de madera multinivel, estable, para exhibir mancuernas con orden y fácil acceso.",
      "目录第 32 页": "Catálogo pág. 32",
      "04 / PRODUCT INDEX": "04 / ÍNDICE DE PRODUCTOS",
      "目录产品索引": "Índice de productos",
      "点击展开查看原版目录中的产品编号与名称。完整参数、尺寸与图片请以在线 PDF 目录为准。": "Despliegue para ver los números y nombres de los catálogos originales. Consulte los PDF en línea para especificaciones, dimensiones e imágenes completas.",
      "实木系列 Solid Wood Series · 01–21": "Serie de Madera Maciza · 01–21",
      "铝合金系列 Aluminum Alloy Series · 22–28": "Serie de Aleación de Aluminio · 22–28",
      "多功能系列 Multi-Purpose Series · 29–37": "Serie Multipropósito · 29–37",
      "Product Accessories": "Accesorios",
      "05 / ONLINE CATALOG": "05 / CATÁLOGO EN LÍNEA",
      "在线产品目录": "Catálogos de productos en línea",
      "两份 PDF 原版目录已直接嵌入网页。选择目录后，可从左侧章节快速跳转到指定页面。": "Ambos catálogos PDF originales están integrados. Seleccione un catálogo y salte a cualquier página desde la lista de capítulos.",
      "选择目录": "Seleccionar catálogo",
      "普拉提器材目录封面": "Portada del catálogo de equipos de Pilates",
      "普拉提器材目录": "Catálogo de equipos de Pilates",
      "82 页 · Pilates Equipment": "82 páginas · Equipos de Pilates",
      "哑铃产品目录封面": "Portada del catálogo de mancuernas",
      "哑铃产品目录": "Catálogo de mancuernas",
      "33 页 · Dumbbell List": "33 páginas · Lista de mancuernas",
      "快速跳转 / CHAPTERS": "Acceso rápido / CAPÍTULOS",
      "若当前浏览器不支持内嵌 PDF，请点击工具栏中的“新窗口打开”查看原版目录。": "Si el navegador no admite PDF incrustados, haga clic en «Abrir en ventana nueva» para ver el catálogo original.",
      "新窗口打开": "Abrir en ventana nueva",
      "下载 PDF": "Descargar PDF",
      "全屏阅读": "Pantalla completa",
      "退出全屏": "Salir de pantalla completa",
      "DEREN 产品目录 PDF 阅读器": "Lector de PDF del catálogo DEREN",
      "德州德仁健身器材有限公司厂区": "Fábrica de Dezhou Deren Fitness Equipment Co., Ltd.",
      "06 / ABOUT DEREN": "06 / SOBRE DEREN",
      "专注健身器材，服务全球训练空间": "Especializados en equipos de fitness para espacios de entrenamiento de todo el mundo",
      "德州德仁健身器材有限公司成立于 2018 年，是一家集研发、生产、销售于一体的综合型健身器材企业。公司位于山东德州宁津县，拥有完善的生产流程与先进生产设备。": "Fundada en 2018, Dezhou Deren Fitness Equipment Co., Ltd. integra I+D, producción y venta. Con sede en el condado de Ningjin, Dezhou, Shandong, cuenta con procesos productivos completos y maquinaria avanzada.",
      "产品线涵盖普拉提器材、动感单车、划船机、跑步机、哑铃、奥林匹克杠铃等，广泛应用于健身房、瑜伽馆、企业健身中心和专业训练场所。产品已出口至美国、日本、韩国、德国、意大利等 60 多个国家和地区。": "La gama cubre equipos de Pilates, bicicletas estáticas, remeros, cintas de correr, mancuernas y barras olímpicas, y se utiliza en gimnasios, estudios de yoga, centros fitness corporativos y recintos de entrenamiento profesional. Los productos se exportan a más de 60 países y regiones, entre ellos EE. UU., Japón, Corea del Sur, Alemania e Italia.",
      "质量优先": "Calidad ante todo",
      "客户优先": "El cliente primero",
      "完善服务": "Servicio integral",
      "07 / CONTACT": "07 / CONTACTO",
      "获取更多产品与报价信息": "Solicite información y presupuesto",
      "电话 / TEL": "Teléfono",
      "邮箱 / E-MAIL": "Correo electrónico",
      "地址 / ADDRESS": "Dirección",
      "在线目录 / CATALOG": "Catálogo en línea",
      "普拉提器材目录 · 哑铃产品目录": "Catálogo de equipos de Pilates · Catálogo de mancuernas",
      "DEREN 联系二维码": "Código QR de contacto de DEREN",
      "扫码咨询产品与采购": "Escanee para consultar productos y compras",
      "© 2026 DEREN Fitness Equipment. 产品介绍网页示例。": "© 2026 DEREN Fitness Equipment. Web de presentación de productos.",
      "内容来源：DEREN PIlates Equipment Catalog / Deren Dumbbell List": "Fuente: DEREN Pilates Equipment Catalog / Deren Dumbbell List",
      "正在显示：普拉提器材目录 · 第 1 页": "Mostrando: Catálogo de equipos de Pilates · Página 1",
      "Language / Idioma / Sprache": "Idioma"
    },
    de: {
      "DEREN 首页": "DEREN Startseite",
      "德仁健身器材": "Fitnessgeräte",
      "主导航": "Hauptnavigation",
      "首页": "Startseite",
      "产品系列": "Kollektionen",
      "精选产品": "Produkt Highlights",
      "在线目录": "Online-Katalog",
      "关于德仁": "Über DEREN",
      "联系我们": "Kontakt",
      "查看完整目录": "Gesamten Katalog ansehen",
      "打开导航菜单": "Navigationsmenü öffnen",
      "PROFESSIONAL FITNESS EQUIPMENT": "PROFESSIONELLE FITNESSGERÄTE",
      "德州德仁健身器材有限公司专注普拉提器材与力量训练设备的研发、生产与销售。实木、铝合金、多功能三大普拉提系列，搭配完整哑铃与力量训练产品线，为专业场馆提供稳定可靠的器械选择。": "Die Dezhou Deren Fitness Equipment Co., Ltd. entwickelt, produziert und vertreibt Pilates-Geräte sowie Krafttrainingsausrüstung. Drei Pilates-Serien – Massivholz, Aluminiumlegierung und Multifunktion – ergänzt durch ein komplettes Hantel- und Kraftsortiment, bieten professionellen Anlagen zuverlässige Geräte.",
      "探索产品": "Produkte entdecken",
      "在线翻阅目录": "Katalog blättern",
      "页完整产品目录已嵌入本网页，支持按章节快速跳转。": "Seiten der Originalkataloge sind hier eingebettet – mit schneller Kapitelnavigation.",
      "企业数据": "Unternehmensdaten",
      "公司成立年份": "Gründungsjahr",
      "产品出口国家与地区": "Exportländer und -regionen",
      "服务国内健身机构": "Betreute Fitnessanlagen im Inland",
      "普拉提与哑铃产品编号": "Pilates- und Hantel-Produktnummern",
      "01 / PILATES COLLECTION": "01 / PILATES-KOLLEKTION",
      "普拉提器材三大系列": "Drei Pilates-Gerätekollektionen",
      "从经典实木到轻量化铝合金，再到多元化训练设备，覆盖工作室、健身房与专业训练场景。": "Von klassischem Massivholz über leichtes Aluminium bis hin zu vielseitigen Trainingsgeräten – wir decken Studios, Fitnessstudios und professionelle Trainingsbereiche ab.",
      "SOLID WOOD SERIES": "MASSIVHOLZ-SERIE",
      "实木系列": "Massivholz-Serie",
      "产品编号 01–21。进口枫木、红橡木与橡胶木框架，提供标准核心床、半高架、凯迪拉克及折叠款。": "Produkt-Nr. 01–21. Rahmen aus importiertem Ahorn, Roteiche und Gummiholz; als Standard-Reformer, Halbturm, Cadillac und Klappmodelle erhältlich.",
      "ALUMINUM ALLOY SERIES": "ALUMINIUMLEGIERUNG-SERIE",
      "铝合金系列": "Aluminiumlegierung-Serie",
      "产品编号 22–28。铝合金主体结构，兼顾轻盈、耐用与多档调节，适合高频商业使用。": "Produkt-Nr. 22–28. Rahmen aus Aluminiumlegierung: leicht, robust und mehrfach verstellbar für den gewerblichen Dauereinsatz.",
      "MULTI-PURPOSE SERIES": "MULTIFUNKTIONS-SERIE",
      "多功能系列": "Multifunktions-Serie",
      "产品编号 29–37。凯迪拉克床、Wunda Chair、梯桶、壁挂单元、脊柱矫正器与配件色卡。": "Produkt-Nr. 29–37. Cadillac, Wunda Chair, Leiterfass, Wandgerät, Wirbelsäulen-Korrektor und Farbkarten für Zubehör.",
      "DEREN 哑铃与力量训练设备": "DEREN Hanteln und Krafttrainingsgeräte",
      "02 / STRENGTH COLLECTION": "02 / KRAFT-KOLLEKTION",
      "哑铃与力量训练产品线": "Hantel- und Krafttrainingssortiment",
      "从注塑哑铃、可调节哑铃到专业杠铃、壶铃、训练架与配件，DEREN 为力量训练空间提供系统化器材配置。": "Von spritzgegossenen und verstellbaren Hanteln über professionelle Langhanteln, Kettlebells und Ständer bis zu Zubehör bietet DEREN ein systematisches Gerätepaket für Krafttrainingsbereiche.",
      "哑铃与杠铃片系列": "Hanteln und Gewichtsscheiben",
      "十二边哑铃、双孔/四孔杠铃片、包胶杠铃片等": "12-kantige Hanteln, Scheiben mit zwei/vier Löchern, gummibeschichtete Scheiben u. v. m.",
      "可调节与杠铃系列": "Verstellbare Hanteln und Langhanteln",
      "可调节哑铃、曲杆直杆、奥林匹克杠铃与棒铃": "Verstellbare Hanteln, Curl- und Geradstangen, Olympiastangen und Kraftkeulen",
      "女士哑铃与训练配件": "Damenhanteln und Trainingszubehör",
      "小方片可调哑铃、软式哑铃、壶铃、训练凳与腹肌板": "Kompakte scheibenbeladbare Hanteln, Soft-Hanteln, Kettlebells, Bänke und Bauchbretter",
      "哑铃架系列": "Hantelständer-Serie",
      "多层木质哑铃架与落地式收纳架": "Mehrstöckige Holz-Hantelständer und freistehende Ablagen",
      "03 / FEATURED PRODUCTS": "03 / AUSGEWÄHLTE PRODUKTE",
      "以下产品图片与型号均取自您提供的原始目录。点击“在目录中查看”可跳转至对应 PDF 页面。": "Alle Produktbilder und Modellbezeichnungen stammen aus den Originalkatalogen. Klicken Sie auf „Im Katalog ansehen“, um zur passenden PDF-Seite zu springen.",
      "产品筛选": "Produktfilter",
      "全部产品": "Alle Produkte",
      "普拉提器材": "Pilates-Geräte",
      "哑铃与力量": "Hanteln & Kraft",
      "GH88-Reformer 实木核心床": "GH88-Reformer aus Massivholz",
      "进口枫木框架，经典单体核心床结构，适用于基础与进阶普拉提训练。": "Rahmen aus importiertem Ahorn, klassische Monoblock-Reformer-Bauweise für Einsteiger- und Fortgeschrittenentraining.",
      "目录第 9 页": "Katalog S. 9",
      "在目录中查看": "Im Katalog ansehen",
      "在目录中查看 →": "Im Katalog ansehen →",
      "核心床结合半高架结构，拓展悬吊与阻力训练动作组合。": "Reformer mit Halbturm erweitert die Möglichkeiten für Suspensions- und Widerstandsübungen.",
      "目录第 11 页": "Katalog S. 11",
      "凯迪拉克床与核心床一体化设计，提供全方位支撑与悬挂训练空间。": "Integriertes Cadillac-Reformer-Design für umfassende Unterstützung und Hangtraining.",
      "目录第 13 页": "Katalog S. 13",
      "铝合金主体框架，结构轻盈稳定，适合高强度商业场馆使用。": "Hauptrahmen aus Aluminiumlegierung: leicht, stabil und für den gewerblichen Dauereinsatz geeignet.",
      "目录第 51 页": "Katalog S. 51",
      "多功能凯迪拉克训练床，配备吊具与可调框架，适合丰富课程编排。": "Multifunktionaler Cadillac-Trainer mit Schlaufen und verstellbarem Rahmen für abwechslungsreiche Kursgestaltung.",
      "目录第 65 页": "Katalog S. 65",
      "经典 Wunda Chair 结构，小巧占地，强化核心控制与肢体协调训练。": "Klassische Wunda Chair mit kompaktem Platzbedarf für Rumpfkontrolle und Koordination.",
      "目录第 69 页": "Katalog S. 69",
      "12-Sided Dumbbell 十二边哑铃": "12-kantige Hantel",
      "哑铃系列": "Hantel-Serie",
      "铸铁芯外层 PU 包胶，十二边防滚动设计，覆盖多档重量配置。": "Gusskern mit PU-Beschichtung, 12-kantiges Anti-Roll-Design in mehreren Gewichtsstufen.",
      "目录第 4 页": "Katalog S. 4",
      "可调节系列": "Verstellbare Serie",
      "圆杆 / 直杆": "Curlstange / Geradstange",
      "可更换配重片设计，一付哑铃覆盖多档训练重量，节省场馆收纳空间。": "Wechselbare Gewichtsscheiben: eine Hantel deckt mehrere Laststufen ab und spart Stauraum.",
      "目录第 15 页": "Katalog S. 15",
      "Dumbbell Rack 哑铃架": "Hantelständer",
      "收纳系列": "Aufbewahrungs-Serie",
      "多层木质哑铃收纳架，结构稳固，适合哑铃区整齐陈列与快速取用。": "Mehrstöckiger Holz-Hantelständer, stabil für ordentliche Präsentation und schnellen Zugriff.",
      "目录第 32 页": "Katalog S. 32",
      "04 / PRODUCT INDEX": "04 / PRODUKTINDEX",
      "目录产品索引": "Produktindex",
      "点击展开查看原版目录中的产品编号与名称。完整参数、尺寸与图片请以在线 PDF 目录为准。": "Aufklappen, um Produktnummern und -namen aus den Originalkatalogen zu sehen. Maße, Daten und Bilder finden Sie in den Online-PDF-Katalogen.",
      "实木系列 Solid Wood Series · 01–21": "Massivholz-Serie · 01–21",
      "铝合金系列 Aluminum Alloy Series · 22–28": "Aluminiumlegierung-Serie · 22–28",
      "多功能系列 Multi-Purpose Series · 29–37": "Multifunktions-Serie · 29–37",
      "Product Accessories": "Zubehör",
      "05 / ONLINE CATALOG": "05 / ONLINE-KATALOG",
      "在线产品目录": "Online-Produktkataloge",
      "两份 PDF 原版目录已直接嵌入网页。选择目录后，可从左侧章节快速跳转到指定页面。": "Beide Original-PDF-Kataloge sind direkt eingebettet. Wählen Sie einen Katalog und springen Sie über die Kapitelliste zur gewünschten Seite.",
      "选择目录": "Katalog auswählen",
      "普拉提器材目录封面": "Umschlag des Pilates-Gerätekatalogs",
      "普拉提器材目录": "Pilates-Gerätekatalog",
      "82 页 · Pilates Equipment": "82 Seiten · Pilates-Geräte",
      "哑铃产品目录封面": "Umschlag des Hantelkatalogs",
      "哑铃产品目录": "Hantelkatalog",
      "33 页 · Dumbbell List": "33 Seiten · Hantelliste",
      "快速跳转 / CHAPTERS": "Schnellsprung / KAPITEL",
      "若当前浏览器不支持内嵌 PDF，请点击工具栏中的“新窗口打开”查看原版目录。": "Wenn Ihr Browser eingebettete PDFs nicht anzeigt, klicken Sie in der Leiste auf „In neuem Fenster öffnen“, um den Originalkatalog zu sehen.",
      "新窗口打开": "In neuem Fenster öffnen",
      "下载 PDF": "PDF herunterladen",
      "全屏阅读": "Vollbild",
      "退出全屏": "Vollbild beenden",
      "DEREN 产品目录 PDF 阅读器": "DEREN Produktkatalog-PDF-Reader",
      "德州德仁健身器材有限公司厂区": "Werk der Dezhou Deren Fitness Equipment Co., Ltd.",
      "06 / ABOUT DEREN": "06 / ÜBER DEREN",
      "专注健身器材，服务全球训练空间": "Fokus auf Fitnessgeräte für Trainingsräume weltweit",
      "德州德仁健身器材有限公司成立于 2018 年，是一家集研发、生产、销售于一体的综合型健身器材企业。公司位于山东德州宁津县，拥有完善的生产流程与先进生产设备。": "2018 gegründet, ist die Dezhou Deren Fitness Equipment Co., Ltd. ein integriertes Unternehmen für Entwicklung, Produktion und Vertrieb. Mit Sitz im Kreis Ningjin, Dezhou, Shandong, verfügt es über vollständige Produktionsabläufe und moderne Anlagen.",
      "产品线涵盖普拉提器材、动感单车、划船机、跑步机、哑铃、奥林匹克杠铃等，广泛应用于健身房、瑜伽馆、企业健身中心和专业训练场所。产品已出口至美国、日本、韩国、德国、意大利等 60 多个国家和地区。": "Das Sortiment umfasst Pilates-Geräte, Spin-Bikes, Rudergeräte, Laufbänder, Hanteln und Olympiastangen und wird in Fitnessstudios, Yogastudios, Betriebsfitness-Centern und professionellen Trainingsstätten eingesetzt. Die Produkte werden in mehr als 60 Länder und Regionen exportiert, darunter USA, Japan, Südkorea, Deutschland und Italien.",
      "质量优先": "Qualität zuerst",
      "客户优先": "Kunde zuerst",
      "完善服务": "Umfassender Service",
      "07 / CONTACT": "07 / KONTAKT",
      "获取更多产品与报价信息": "Produktinformationen und Angebot anfordern",
      "电话 / TEL": "Telefon",
      "邮箱 / E-MAIL": "E-Mail",
      "地址 / ADDRESS": "Adresse",
      "在线目录 / CATALOG": "Online-Katalog",
      "普拉提器材目录 · 哑铃产品目录": "Pilates-Gerätekatalog · Hantelkatalog",
      "DEREN 联系二维码": "DEREN Kontakt-QR-Code",
      "扫码咨询产品与采购": "Scannen Sie für Produkt- und Kaufanfragen",
      "© 2026 DEREN Fitness Equipment. 产品介绍网页示例。": "© 2026 DEREN Fitness Equipment. Produktpräsentations-Website.",
      "内容来源：DEREN PIlates Equipment Catalog / Deren Dumbbell List": "Quelle: DEREN Pilates Equipment Catalog / Deren Dumbbell List",
      "正在显示：普拉提器材目录 · 第 1 页": "Anzeige: Pilates-Gerätekatalog · Seite 1",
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
