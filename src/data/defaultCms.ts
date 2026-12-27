import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'cic-v1',
  updatedAt: '2026-12-26T12:00:00.000Z',
  theme: {
    primaryColor: '#C8560C',
    primaryDarkColor: '#A84506',
    accentColor: '#FF9233',
    lightGreenColor: '#F27B21',
    darkSurfaceColor: '#0B0C0F',
    darkCardColor: '#16181D',
  },
  business: {
    businessName: "Cuttin' It Close Landscape & Land Services, LLC",
    shortName: "Cuttin' It Close",
    brandMonogram: 'CIC',
    ownerName: 'Randy',
    assistantName: 'Sofia',
    primaryKeyword: {
      en: 'Forestry Mulching, Land Clearing & Drainage Services',
      es: 'Trituración Forestal, Limpieza de Terrenos y Drenaje',
    },
    cityState: 'Bainbridge, GA',
    serviceArea:
      'Decatur County, Southwest Georgia & North Florida — Bainbridge, Cairo, Donalsonville, Colquitt, Thomasville, Climax, Attapulgus, Whigham, Camilla, Quincy & Tallahassee',
    serviceCities: [
      'Bainbridge, GA',
      'Cairo, GA',
      'Donalsonville, GA',
      'Thomasville, GA',
      'Quincy, FL',
      'Tallahassee, FL',
    ],
    phone: '(229) 766-9091',
    phoneHref: 'tel:+12297669091',
    email: '84landscapesupply@gmail.com',
    operatingHours: {
      en: 'Mon – Sat 7:00 AM – 6:00 PM · Sun Closed',
      es: 'Lun – Sáb 7:00 AM – 6:00 PM · Dom Cerrado',
    },
    googleRating: 4.9,
    googleReviewCount: 38,
    googleRatingLabel: {
      en: '4.9★ · Google Reviews · Licensed & Insured',
      es: '4.9★ · Reseñas en Google · Con Licencia y Seguro',
    },
    logoUrl: '/assets/cic/logo.png',
    heroImageUrl: '/assets/cic/hero.jpg',
    assistantAvatarUrl: '/assets/cic/sofia-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1200,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, yard drainage, grading or brush cleanup',
        subtitleEs: 'Lote residencial, drenaje, nivelación o limpieza ligera',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Forestry mulching, fence-line clearing or sod prep',
        subtitleEs: 'Trituración forestal, linderos o preparación para pasto',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre mulching, land clearing or build-site prep',
        subtitleEs: 'Limpieza completa de 1 acre o preparación de terreno',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homesite, pasture reclaiming or commercial parcel',
        subtitleEs: 'Terreno residencial, pastizal o parcela comercial',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Farms, hunting tracts & acreage',
        subtitleEs: 'Descuento multi-acre · Fincas y grandes terrenos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush, Tall Grass & Overgrowth',
        labelEs: 'Maleza Ligera, Pasto Alto y Matorral Bajo',
        descriptionEn: 'Brush mowing, light undergrowth, weeds & clean acreage recovery',
        descriptionEs: 'Corte de maleza, pasto alto y recuperación ligera del terreno',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1350, 1650],
          '1.00': [1700, 2200],
          '2.00': [3100, 3950],
        },
        perAcreRange: [1450, 1900],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Scrub, Briar & Saplings',
        labelEs: 'Matorral Medio, Zarzas y Brotes',
        descriptionEn: 'Dense Georgia brush, sweetgum saplings, vines & forestry mulching',
        descriptionEs: 'Vegetación densa, brotes, enredaderas y trituración forestal',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1600, 2000],
          '1.00': [2200, 2800],
          '2.00': [4100, 5200],
        },
        perAcreRange: [1900, 2450],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Dense Hardwood & Stumps',
        labelEs: 'Arboleda Pesada, Troncos y Tocones',
        descriptionEn: 'Full lot clearing, grapple root raking, stump work & heavy debris',
        descriptionEs: 'Desmonte completo, extracción con pinza y retiro de tocones',
        fixedRates: {
          '0.25': [1550, 1950],
          '0.50': [1950, 2550],
          '1.00': [2850, 3750],
          '2.00': [5300, 6800],
        },
        perAcreRange: [2550, 3350],
      },
    ],
    addons: [
      {
        id: 'drainage',
        icon: 'wrench',
        price: 750,
        labelEn: 'Yard Drainage & Slope Grading',
        labelEs: 'Drenaje de Patio y Nivelación de Pendiente',
        descriptionEn: 'French drains, fill dirt, and finish grading to eliminate standing water',
        descriptionEs: 'Drenes franceses, tierra de relleno y nivelación para evitar encharcamientos',
      },
      {
        id: 'sod-prep',
        icon: 'shovel',
        price: 650,
        labelEn: 'Topsoil Spread & Sod Site Prep',
        labelEs: 'Tierra Vegetal y Preparación para Pasto',
        descriptionEn: 'Screened topsoil spreading, raking, and clean lawn bed preparation',
        descriptionEs: 'Extendido de tierra vegetal, rastrillado y cama lista para colocar rollos de pasto',
      },
      {
        id: 'debris-hauling',
        icon: 'truck',
        price: 600,
        labelEn: 'Grapple Load-Out & Debris Hauling',
        labelEs: 'Carga con Pinza y Acarreo de Escombros',
        descriptionEn: 'Skid-steer grapple stacking and haul-off of timber, brush piles & storm waste',
        descriptionEs: 'Apilado con pinza hidráulica y retiro de troncos, ramas y desechos de tormenta',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 550,
        labelEn: 'Stump Grinding & Root Removal',
        labelEs: 'Triturado de Tocones y Raíces',
        descriptionEn: 'Below-grade stump grinding and root clearing for clean mowing or construction',
        descriptionEs: 'Triturado bajo nivel del suelo para dejar el área lista para pasto o losa',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: '20+ Years Experience Serving Bainbridge, Decatur County & North Florida',
        es: 'Más de 20 Años de Experiencia en Bainbridge, Decatur County y el Norte de Florida',
      },
      licensedLabel: {
        en: 'Licensed & Insured · 20+ Yrs Experience',
        es: 'Con Licencia y Seguro · +20 Años Exp.',
      },
      spanishBadge: {
        en: 'Southwest GA & North FL',
        es: 'Suroeste de GA y Norte de FL',
      },
      subheadline: {
        en: "Cuttin' It Close Landscape & Land Services, LLC provides dependable forestry mulching, land clearing, property drainage, laser yard grading, sod restoration, and bulk landscape supply across Bainbridge, Cairo, Thomasville & Tallahassee. Free on-site estimates.",
        es: "Cuttin' It Close Landscape & Land Services, LLC ofrece trituración forestal, limpieza de terrenos, drenaje pluvial, nivelación láser, instalación de pasto en rollo y entrega de materiales en Bainbridge, Cairo, Thomasville y Tallahassee. Estimados gratis en sitio.",
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (229) 766-9091',
        es: 'Llamar (229) 766-9091',
      },
      serviceAreaPrefix: {
        en: 'Proudly Serving',
        es: 'Atendiendo en',
      },
      formTitle: {
        en: 'Get Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Share your property details with Randy in Bainbridge — or call (229) 766-9091 directly.',
        es: 'Envía los detalles de tu propiedad a Randy en Bainbridge — o llama al (229) 766-9091.',
      },
    },
    estimator: {
      kicker: {
        en: 'Preliminary Planning · Residential, Rural & Commercial',
        es: 'Planificación Preliminar · Residencial, Rural y Comercial',
      },
      title: {
        en: "Cuttin' It Close Lot & Land Estimator",
        es: 'Calculadora de Limpieza y Terrenos',
      },
      subtitle: {
        en: 'Get a quick ballpark range for forestry mulching, land clearing, property drainage, yard grading, or debris hauling across Decatur County, Southwest Georgia & North Florida.',
        es: 'Obtén un rango preliminar para trituración forestal, limpieza de terrenos, drenaje, nivelación o acarreo en Decatur County, el suroeste de Georgia y el norte de Florida.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Drainage slope, fill dirt volume, tree density, and site access are confirmed during your free on-site estimate.',
        es: 'Cifras preliminares de referencia. La pendiente de drenaje, volumen de relleno, densidad de árboles y acceso se confirman en tu estimado gratis en sitio.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free On-Site Estimate',
        es: 'Solicita Tu Estimado Gratis en Sitio',
      },
      lockFormSubtitle: {
        en: "Send this ballpark range directly to Cuttin' It Close to schedule an on-site property walkthrough with Randy.",
        es: "Envía este rango preliminar a Cuttin' It Close para coordinar la visita gratuita a tu propiedad con Randy.",
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sat 7:00 AM – 6:00 PM · Bainbridge, GA Base',
        es: 'Lun – Sáb 7:00 AM – 6:00 PM · Base en Bainbridge, GA',
      },
      title: {
        en: 'Schedule a Free On-Site Estimate',
        es: 'Agenda Tu Evaluación Gratis en Sitio',
      },
      subtitle: {
        en: 'Pick a convenient window Monday through Saturday for Randy to walk your lot, evaluate drainage or forestry mulching needs, and provide an exact written quote.',
        es: 'Elige un horario de lunes a sábado para que Randy visite tu terreno, evalúe el drenaje o la trituración forestal y te entregue una cotización exacta.',
      },
    },
    services: {
      kicker: {
        en: '6 Core Services · Forestry Mulching, Land & Drainage',
        es: '6 Servicios Principales · Trituración, Terrenos y Drenaje',
      },
      title: {
        en: 'Forestry Mulching, Land Clearing & Drainage Pros',
        es: 'Especialistas en Trituración Forestal, Terrenos y Drenaje',
      },
      subtitle: {
        en: 'Backed by 20+ years of local experience, heavy tracked skid steers, forestry mulching heads, root grapples, grading equipment, and our Bainbridge supply yard.',
        es: 'Respaldados por más de 20 años de experiencia local, cargadores sobre orugas, cabezales trituradores forestales, pinzas hidráulicas y nuestro patio de materiales en Bainbridge.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Recent Projects · Bainbridge, Decatur County & North FL',
        es: 'Proyectos Recientes · Bainbridge, Decatur County y Norte de FL',
      },
      title: {
        en: "See Cuttin' It Close at Work",
        es: 'Nuestro Equipo y Trabajos en Campo',
      },
      subtitle: {
        en: 'Nine field highlights covering forestry mulching, standing-water backyard drainage, finish yard grading, sod installation, grapple debris haul-off, and bulk landscape supply.',
        es: 'Nueve muestras reales de nuestro trabajo en trituración forestal, solución de inundaciones en patios, nivelación, instalación de pasto en rollo, pinza hidráulica y entrega de materiales.',
      },
    },
    reviews: {
      kicker: {
        en: '4.9★ Rated Local Contractor · Bainbridge, GA',
        es: 'Contratista Local 4.9★ · Bainbridge, GA',
      },
      title: {
        en: 'Trusted by Homeowners, Builders & Landowners',
        es: 'La Confianza de Propietarios y Constructores',
      },
      subtitle: {
        en: 'Known across Bainbridge, Decatur County, and North Florida for punctual arrivals, drainage systems that work, spotless fence & yard restoration, and fair pricing.',
        es: 'Reconocidos en Bainbridge, Decatur County y el norte de Florida por puntualidad, sistemas de drenaje efectivos, restauración cuidadosa de patios y precios justos.',
      },
      leaveReviewNote: {
        en: "Worked with Cuttin' It Close? Leave a review on Google or follow our recent jobs on Facebook.",
        es: "¿Trabajaste con Cuttin' It Close? Déjanos tu reseña en Google o sigue nuestros proyectos en Facebook.",
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Forestry Mulching, Land Clearing & Drainage FAQ',
        es: 'Preguntas Sobre Trituración, Terrenos y Drenaje',
      },
      subtitle: {
        en: 'Clear answers about our Southwest Georgia & North Florida service area, backyard flooding fixes, forestry mulching, bulk supply deliveries, and free estimates.',
        es: 'Respuestas claras sobre nuestra cobertura en el suroeste de Georgia y norte de Florida, drenaje para patios inundados, trituración forestal, entregas y estimados gratis.',
      },
    },
    footer: {
      tagline: {
        en: "Cuttin' It Close Landscape & Land Services, LLC — Licensed & insured forestry mulching, land clearing, drainage, grading & landscape supply based in Bainbridge, GA. Serving Decatur County, Southwest GA & North FL.",
        es: "Cuttin' It Close Landscape & Land Services, LLC — Empresa con licencia y seguro en Bainbridge, GA especializada en trituración forestal, limpieza de terrenos, drenaje, nivelación y suministro de materiales.",
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Sofia with Cuttin' It Close Landscape & Land Services in Bainbridge, GA. Ask me about forestry mulching, land clearing, yard drainage, sod prep, ballpark pricing, or book a free on-site estimate with Randy!",
      welcomeEs:
        "¡Hola! Soy Sofia de Cuttin' It Close Landscape & Land Services en Bainbridge, GA. Pregúntame sobre trituración forestal, limpieza de terrenos, drenaje de patio, pasto, precios o agenda un estimado gratis con Randy.",
      extraInstructions:
        "You are Sofia, the friendly bilingual virtual assistant for Cuttin' It Close Landscape & Land Services, LLC based in Bainbridge, GA (607 Faceville Hwy, Bainbridge, GA 39819 · Decatur County, Southwest Georgia & North Florida). Owner / Lead Operator: Randy (20+ years experience; co-operated alongside Audrey & 84 Landscape Supply). Email: 84landscapesupply@gmail.com. Phone: (229) 766-9091. Hours: Mon-Sat 7:00 AM - 6:00 PM (Sun Closed). Licensed & insured. Google rating: 4.9 stars. Profiles: Google Business (https://share.google/aTsGMN4KrpI6Ve5HW) and Facebook (https://www.facebook.com/preferredlandandsite/). Service Area: Bainbridge, Cairo, Donalsonville, Colquitt, Thomasville, Climax, Attapulgus, Whigham, Camilla, Quincy, and Tallahassee. Core Services: Forestry Mulching & Underbrush Clearing, Land Clearing & Lot Preparation, Property Drainage Systems & Laser Yard Grading (solving flooded backyards with French drains, fill, grading & fence restoration), Skid-Steer Grapple & Storm Debris Haul-Off, Sod Installation & Lawn Restoration, and Bulk Mulch/Topsoil/Fill Dirt & Landscape Supply Delivery (607 Faceville Hwy). Estimator ballpark figures: Minimum mobilization $1,200; 1/4 acre ~$1,200–$1,950, 1/2 acre ~$1,350–$2,550, 1 acre ~$1,700–$3,750, 2 acres ~$3,100–$6,800, 5+ acres get a 12% bulk discount ($1,450–$3,350/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.",
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'layers',
      titleEn: 'Forestry Mulching & Underbrush Clearing',
      titleEs: 'Trituración Forestal y Desbroce',
      summaryEn:
        'High-efficiency tracked forestry mulchers turn thick Georgia briars, undergrowth, sweetgum saplings, and scrub directly into a protective organic mulch bed without burn piles.',
      summaryEs:
        'Cargadores sobre orugas con cabezal forestal que transforman maleza espesa, zarzas y arbustos directamente en mantillo protector sobre el suelo sin quemas ni zanjas.',
      highlightsEn: [
        'Selective clearing preserving mature oaks & pines',
        'Natural erosion-control mulch carpet left behind',
        'Ideal for hunting lanes, fence lines & acreage',
      ],
      highlightsEs: [
        'Desmonte selectivo que protege robles y pinos',
        'Deja una capa orgánica que evita erosión',
        'Ideal para linderos, senderos y terrenos amplios',
      ],
    },
    {
      id: 'land-clearing',
      number: '02',
      icon: 'trees',
      titleEn: 'Land Clearing & Homesite Preparation',
      titleEs: 'Limpieza de Terrenos y Preparación de Lotes',
      summaryEn:
        'Complete residential, agricultural, and commercial lot clearing from dense wooded parcels to clean, build-ready house pads, barn pads, and pasture openings.',
      summaryEs:
        'Desmonte completo de lotes residenciales, fincas y parcelas comerciales para dejar áreas limpias y listas para construcción de viviendas, galpones o pastizales.',
      highlightsEn: [
        'House pads, barn pads & driveway cut-ins',
        'Root raking & clean sub-grade preparation',
        'Residential & multi-acre rural tracts',
      ],
      highlightsEs: [
        'Plataformas para casas, galpones y accesos',
        'Rastrillado de raíces y terreno firme',
        'Lotes residenciales y hectáreas rurales',
      ],
    },
    {
      id: 'drainage-grading',
      number: '03',
      icon: 'wrench',
      titleEn: 'Property Drainage & Yard Grading',
      titleEs: 'Sistemas de Drenaje y Nivelación',
      summaryEn:
        'Proven solutions for flooding yards and low spots — custom French drains, clean fill dirt hauling, precision finish grading, and thoughtful fence re-installation.',
      summaryEs:
        'Soluciones efectivas para patios con inundación o estancamiento: drenes franceses, tierra de relleno, nivelación precisa y reinstalación prolija de cercas.',
      highlightsEn: [
        'Fixes backyard flooding & standing water',
        'Sloped grading away from foundations & patios',
        'Clean fence removal & seamless restoration',
      ],
      highlightsEs: [
        'Elimina encharcamientos e inundaciones',
        'Pendiente segura lejos de la vivienda',
        'Retiro y reinstalación cuidadosa de cercas',
      ],
    },
    {
      id: 'debris-grapple',
      number: '04',
      icon: 'shield',
      titleEn: 'Root Grapple & Storm Debris Removal',
      titleEs: 'Pinza Hidráulica y Retiro de Escombros',
      summaryEn:
        'Heavy skid-steer root grapple loading and dump-trailer haul-off for storm-downed limbs, brush piles, uprooted stumps, and construction clearing waste.',
      summaryEs:
        'Carga pesada con pinza hidráulica y retiro en remolque de volteo para árboles caídos por tormenta, pilas de maleza, tocones y desechos de obra.',
      highlightsEn: [
        'Fast storm-damage limb & log cleanup',
        'Heavy root-rake & brush pile haul-off',
        'Clean, nail-free final site finish',
      ],
      highlightsEs: [
        'Respuesta rápida tras tormentas y vientos',
        'Retiro total de troncos, raíces y ramas',
        'Entrega del terreno limpio y parejo',
      ],
    },
    {
      id: 'sod-restoration',
      number: '05',
      icon: 'wheat',
      titleEn: 'Sod Installation & Lawn Restoration',
      titleEs: 'Instalación de Pasto en Rollo y Jardín',
      summaryEn:
        'Full lawn turnarounds from bare or flooded dirt — screened topsoil prep, fine finish grading, and fresh farm-cut turf sod laid tight for instant curb appeal.',
      summaryEs:
        'Renovación total de jardines desde suelo desnudo o inundado: nivelado fino con tierra vegetal cernida y colocación de rollos de césped fresco.',
      highlightsEn: [
        'Fresh palletized turf sod installation',
        'Fine seedbed raking & soil conditioning',
        'Seamless post-drainage yard restoration',
      ],
      highlightsEs: [
        'Colocación de césped en rollo recién cortado',
        'Preparación y nivelado fino de la cama',
        'Acabado impecable tras obras de drenaje',
      ],
    },
    {
      id: 'landscape-supply',
      number: '06',
      icon: 'shovel',
      titleEn: 'Bulk Mulch, Topsoil & Landscape Supply',
      titleEs: 'Entrega de Mantillo, Tierra y Materiales',
      summaryEn:
        'Direct bulk delivery and installation from our 84 Landscape Supply yard at 607 Faceville Hwy — screened topsoil, fill dirt, pine straw, cypress/hardwood mulch & gravel.',
      summaryEs:
        'Entrega e instalación directa desde nuestro patio 84 Landscape Supply en 607 Faceville Hwy: tierra vegetal cernida, relleno, mantillo, grava y pinocha.',
      highlightsEn: [
        'Screened topsoil, clay fill & driveway gravel',
        'Pine bark, cypress mulch & decorative stone',
        'Same-team spreading & grading available',
      ],
      highlightsEs: [
        'Tierra vegetal cernida, relleno y grava',
        'Mantillo de ciprés, corteza y piedra decorativa',
        'Opción de extendido y nivelado en sitio',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'cic-work-01',
      url: '/assets/cic/work-01.jpg',
      titleEn: 'Tracked Skid-Steer Forestry Mulching',
      titleEs: 'Trituración Forestal con Orugas',
      locationEn: 'Bainbridge, GA · Forestry Mulching',
      locationEs: 'Bainbridge, GA · Trituración Forestal',
      captionEn:
        'Heavy-duty forestry mulching head clearing dense pine-forest undergrowth cleanly in a single pass while protecting mature timber.',
      captionEs:
        'Cabezal triturador forestal despejando sotobosque denso entre pinos en una sola pasada limpia sin dañar los árboles principales.',
    },
    {
      id: 'cic-work-02',
      url: '/assets/cic/work-02.jpg',
      titleEn: 'Backyard Drainage & Laser Grading',
      titleEs: 'Drenaje de Patio y Nivelación',
      locationEn: 'Bainbridge, GA · Property Drainage',
      locationEs: 'Bainbridge, GA · Drenaje Residencial',
      captionEn:
        'Compact loader finishing clean slope grading and French drain installation so rainwater channels cleanly away from the home.',
      captionEs:
        'Cargador compacto afinando la pendiente y el sistema de drenaje para dirigir el agua de lluvia lejos de la vivienda.',
    },
    {
      id: 'cic-work-03',
      url: '/assets/cic/work-03.jpg',
      titleEn: 'Fresh Sod & Full Lawn Restoration',
      titleEs: 'Pasto Nuevo y Restauración Total',
      locationEn: 'Decatur County, GA · Sod & Grading',
      locationEs: 'Decatur County, GA · Pasto en Rollo',
      captionEn:
        'Newly filled, leveled, and sodded residential backyard with fence restored cleanly right after completing sub-surface drainage work.',
      captionEs:
        'Patio residencial rellenado, nivelado y cubierto con césped nuevo tras finalizar el drenaje y reinstalar la cerca sin marcas.',
    },
    {
      id: 'cic-work-04',
      url: '/assets/cic/work-04.jpg',
      titleEn: 'Root Grapple & Brush Haul-Off',
      titleEs: 'Pinza Hidráulica y Retiro de Ramas',
      locationEn: 'Southwest Georgia · Debris Removal',
      locationEs: 'Suroeste de Georgia · Acarreo',
      captionEn:
        'Skid-steer root grapple lifting tangled brush, downed timber, and storm debris cleanly for fast property turnaround.',
      captionEs:
        'Pinza hidráulica cargando ramas, troncos caídos y desechos de limpieza para despejar la propiedad rápidamente.',
    },
    {
      id: 'cic-work-05',
      url: '/assets/cic/work-05.jpg',
      titleEn: 'Bulk Mulch, Topsoil & Fill Yard',
      titleEs: 'Patio de Materiales y Tierra Vegetal',
      locationEn: '607 Faceville Hwy · Bainbridge, GA',
      locationEs: '607 Faceville Hwy · Bainbridge, GA',
      captionEn:
        'Direct supply of hardwood mulch, screened topsoil, fill dirt, and river rock stocked for rapid residential and commercial delivery.',
      captionEs:
        'Suministro directo de mantillo, tierra vegetal cernida, relleno y grava listo para entrega rápida en obra o domicilio.',
    },
    {
      id: 'cic-work-06',
      url: '/assets/cic/work-06.jpg',
      titleEn: 'Carbide-Tooth Mulching Drum',
      titleEs: 'Tambor Triturador de Carburo',
      locationEn: 'Decatur County, GA · Equipment',
      locationEs: 'Decatur County, GA · Maquinaria',
      captionEn:
        'Commercial carbide-tooth mulching drum grinding thick briars, sweetgum saplings, and scrub directly into fine ground cover.',
      captionEs:
        'Tambor profesional con dientes de carburo que pulveriza maleza dura y arbustos directamente en cobertura orgánica.',
    },
    {
      id: 'cic-work-07',
      url: '/assets/cic/work-07.jpg',
      titleEn: 'Pasture Brush Mowing & Fence Lines',
      titleEs: 'Desbroce de Pastizales y Linderos',
      locationEn: 'Cairo & Donalsonville, GA · Mowing',
      locationEs: 'Cairo y Donalsonville, GA · Desbroce',
      captionEn:
        'High-capacity rotary brush cutting reclaiming overgrown rural pastures and perimeter fence rows without disturbing shade oaks.',
      captionEs:
        'Corte rotativo pesado para recuperar potreros cubiertos y líneas de cerca conservando los árboles de sombra.',
    },
    {
      id: 'cic-work-08',
      url: '/assets/cic/work-08.jpg',
      titleEn: 'Wooded Homesite & Timber Clearing',
      titleEs: 'Desmonte para Vivienda Nueva',
      locationEn: 'Thomasville Area · Lot Clearing',
      locationEs: 'Área de Thomasville · Limpieza de Lote',
      captionEn:
        'Selective timber and root clearing opening up a quiet wooded parcel ready for driveway stone and house pad grading.',
      captionEs:
        'Apertura selectiva de terreno arbolado preparando el acceso y la plataforma firme para nueva construcción residencial.',
    },
    {
      id: 'cic-work-09',
      url: '/assets/cic/work-09.jpg',
      titleEn: 'Site Cleanup & Dump-Trailer Loadout',
      titleEs: 'Limpieza Final y Carga de Volteo',
      locationEn: 'Bainbridge & North FL · Site Prep',
      locationEs: 'Bainbridge y Norte de FL · Limpieza',
      captionEn:
        'Full site load-out removing stumps, clay spoils, and brush piles so your finished yard or building pad stays spotless.',
      captionEs:
        'Retiro completo de tocones, raíces y sobrantes en remolque de volteo para dejar el terreno limpio y listo para usar.',
    },
  ],
  reviews: [
    {
      id: 'rev-cic-01',
      author: 'Kathy K.',
      location: 'Bainbridge, GA',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Randy was so professional. We just purchased our home and the backyard was flooding. He was out right away and installed a drainage system, filled the backyard, graded, and laid new sod. The fence was put back up like nothing ever happened and everything looks great! He was on time and very reliable.',
      textEs:
        'Randy fue muy profesional. Acabábamos de comprar la casa y el patio trasero se inundaba. Vino de inmediato, instaló un sistema de drenaje, rellenó, niveló y colocó pasto nuevo. Volvieron a poner la cerca como si nada hubiera pasado y todo quedó increíble. Muy puntual y confiable.',
    },
    {
      id: 'rev-cic-02',
      author: 'Mark T.',
      location: 'Bainbridge, GA',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "Called Cuttin' It Close to forestry mulch two overgrown acres behind our house. Randy kept every mature live oak and pine we wanted, ground the briars flat, and left the ground clean with zero burn piles.",
      textEs:
        "Llamamos a Cuttin' It Close para trituración forestal en dos acres llenos de maleza detrás de casa. Randy conservó cada roble y pino que queríamos y dejó el terreno limpio sin pilas para quemar.",
    },
    {
      id: 'rev-cic-03',
      author: 'Diane H.',
      location: 'Decatur County, GA',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Honest pricing, dependable communication, and solid equipment. They cleared stumps and thick brush for our pole barn pad and delivered fill dirt right from their Bainbridge yard.',
      textEs:
        'Precios honestos, comunicación clara y excelente maquinaria. Limpiaron tocones y maleza densa para nuestro galpón y trajeron tierra de relleno directo desde su patio en Bainbridge.',
    },
    {
      id: 'rev-cic-04',
      author: 'Greg W.',
      location: 'Cairo, GA',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'After heavy rain left standing water by our garage, Randy re-graded the yard and added a clean drainage run. First storm since the job drained dry right away.',
      textEs:
        'Después de que las lluvias dejaran agua estancada junto al garaje, Randy reniveló el patio e instaló drenaje. En la siguiente tormenta el agua corrió por completo sin encharcarse.',
    },
    {
      id: 'rev-cic-05',
      author: 'Sandra B.',
      location: 'Thomasville, GA',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "Randy and his crew showed up right on schedule, cleared our fence lines with the mulcher, and hauled off the old storm limbs. You can tell they have over 20 years of hands-on experience.",
      textEs:
        'Randy y su equipo llegaron puntuales, limpiaron nuestros linderos con la trituradora y retiraron ramas viejas de tormenta. Se nota su experiencia de más de 20 años.',
    },
    {
      id: 'rev-cic-06',
      author: 'Jason M.',
      location: 'Tallahassee, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Top-notch work from start to finish. Screened topsoil delivery, yard grading, and fresh sod went down smoothly and turned a muddy lot into a great yard.',
      textEs:
        'Trabajo de primera de principio a fin. Entrega de tierra vegetal cernida, nivelación y pasto fresco que transformaron un terreno lodoso en un patio impecable.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: "What areas does Cuttin' It Close Landscape & Land Services cover?",
      questionEs: "¿Qué áreas atiende Cuttin' It Close Landscape & Land Services?",
      answerEn:
        'From our Bainbridge, GA base (607 Faceville Hwy), we serve Decatur County, Southwest Georgia, and North Florida — including Bainbridge, Cairo, Donalsonville, Colquitt, Thomasville, Climax, Attapulgus, Whigham, Camilla, Quincy, and Tallahassee.',
      answerEs:
        'Desde nuestra base en Bainbridge, GA (607 Faceville Hwy), atendemos Decatur County, el suroeste de Georgia y el norte de Florida: Bainbridge, Cairo, Donalsonville, Colquitt, Thomasville, Climax, Attapulgus, Whigham, Camilla, Quincy y Tallahassee.',
    },
    {
      id: 'faq-drainage',
      questionEn: 'Do you fix flooded backyards and install sod after grading?',
      questionEs: '¿Resuelven patios inundados e instalan pasto después de nivelar?',
      answerEn:
        'Yes! Property drainage is one of our specialties. Randy inspects the grade, installs drainage lines or swales, hauls in clean fill dirt, laser-grades the yard, lays fresh sod, and cleanly puts fences back up when needed.',
      answerEs:
        '¡Sí! El drenaje residencial es una de nuestras especialidades. Randy evalúa la pendiente, instala drenajes, aporta relleno, nivela con precisión, coloca pasto nuevo y vuelve a montar cercas si hace falta.',
    },
    {
      id: 'faq-mulching',
      questionEn: 'Why choose forestry mulching instead of bulldozing everything?',
      questionEs: '¿Por qué elegir trituración forestal en lugar de buldócer tradicional?',
      answerEn:
        'Forestry mulching grinds undergrowth, briars, and small saplings directly into protective mulch in one step — keeping your topsoil intact, preventing erosion, eliminating burn piles, and letting us weave carefully around mature oaks and pines.',
      answerEs:
        'La trituración forestal convierte maleza y arbustos en mantillo protector en un solo paso, sin arrancar la capa fértil, evitando erosión y quemas, y permitiendo trabajar con cuidado entre tus árboles maduros.',
    },
    {
      id: 'faq-supply',
      questionEn: 'Can you deliver mulch, topsoil, fill dirt, or gravel too?',
      questionEs: '¿También entregan mantillo, tierra vegetal, relleno o grava?',
      answerEn:
        'Yes. Through our Bainbridge supply operation at 607 Faceville Hwy (84 Landscape Supply), we supply and deliver bulk mulch, screened topsoil, fill dirt, pine straw, and landscape stone — and we can spread and grade it on site.',
      answerEs:
        'Sí. A través de nuestro patio de materiales en 607 Faceville Hwy, Bainbridge (84 Landscape Supply), surtimos y entregamos mantillo, tierra vegetal cernida, tierra de relleno, pinocha y piedra, con opción de extendido y nivelado.',
    },
    {
      id: 'faq-pricing',
      questionEn: 'How are forestry mulching and land clearing jobs priced?',
      questionEs: '¿Cómo calculan el costo de trituración y limpieza de terrenos?',
      answerEn:
        'Jobs depend on acreage, brush/timber density, drainage or fill requirements, and site access. Our online estimator gives an instant ballpark range, and Randy confirms your exact written quote during a free on-site walkthrough.',
      answerEs:
        'El precio depende del tamaño en acres, densidad de maleza, requerimientos de drenaje o relleno y acceso. La calculadora te da un rango preliminar y Randy confirma el presupuesto exacto en una visita gratuita.',
    },
    {
      id: 'faq-contact',
      questionEn: "What are your hours and how do I reach Cuttin' It Close?",
      questionEs: "¿Cuál es su horario y cómo contacto a Cuttin' It Close?",
      answerEn:
        'We operate Monday through Saturday from 7:00 AM to 6:00 PM (closed Sundays). Call or text (229) 766-9091, email 84landscapesupply@gmail.com, or book a free on-site estimate directly on the calendar.',
      answerEs:
        'Atendemos de lunes a sábado de 7:00 AM a 6:00 PM (domingos cerrado). Llama al (229) 766-9091, escribe a 84landscapesupply@gmail.com o agenda tu estimado gratis en el calendario de esta página.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1200;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1200;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1200;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
