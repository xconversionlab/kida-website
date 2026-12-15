export type VehicleCategoryId = "bike" | "auto" | "mini" | "sedan" | "xl";

export interface VehicleCategory {
  id: VehicleCategoryId;
  slug: string;
  href: string;
  seats: number;
  image: string;
  imageAlt: string;
  name: { en: string; mr: string; hi: string };
  kicker: { en: string; mr: string; hi: string };
  summary: { en: string; mr: string; hi: string };
  idealFor: { en: string[]; mr: string[]; hi: string[] };
  safetyHighlights: { en: string[]; mr: string[]; hi: string[] };
  coverageNote: { en: string; mr: string; hi: string };
}

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  {
    id: "bike",
    slug: "bike-taxi",
    href: "/vehicles/bike-taxi",
    seats: 1,
    image: "/images/bike-taxi.jpg",
    imageAlt: "Commuter motorcycle rider wearing a helmet on a Maharashtra avenue",
    name: {
      en: "Bike Taxi",
      mr: "बाइक टॅक्सी",
      hi: "बाइक टैक्सी",
    },
    kicker: {
      en: "Single rider · Agile urban & last-mile commute",
      mr: "१ प्रवासी · शहर आणि शेवटच्या टप्प्याचा प्रवास",
      hi: "1 यात्री · तेज़ शहरी और लास्ट-माइल सफर",
    },
    summary: {
      en: "Built for solo daily commutes, narrow market lanes, and quick station-to-home connections across Maharashtra cities and towns.",
      mr: "महाराष्ट्रातील शहरे व गावांमध्ये एकट्या प्रवासासाठी, बाजारपेठेतील अरुंद रस्त्यांसाठी आणि स्टेशन कनेक्टिव्हिटीसाठी उपयुक्त.",
      hi: "महाराष्ट्र के शहरों और कस्बों में अकेले दैनिक सफर, बाजार की संकरी गलियों और स्टेशन कनेक्टिविटी के लिए उपयुक्त।",
    },
    idealFor: {
      en: [
        "Solo office and college commutes during peak traffic hours",
        "Last-mile hops between railway stations, metro stops, and residential lanes",
        "Short intra-town errands where four-wheelers take longer to navigate",
      ],
      mr: [
        "गर्दीच्या वेळेत ऑफिस आणि कॉलेजचा एकटा प्रवास",
        "रेल्वे स्टेशन, मेट्रो आणि घरादरम्यानचा शेवटचा टप्पा",
        "शहरांतर्गत जलद कामांसाठी सोयीस्कर पर्याय",
      ],
      hi: [
        "व्यस्त समय में ऑफिस और कॉलेज का अकेला सफर",
        "रेलवे स्टेशन, मेट्रो और घर के बीच लास्ट-माइल यात्रा",
        "कस्बों के भीतर छोटे और तेज़ कामकाजी सफर",
      ],
    },
    safetyHighlights: {
      en: [
        "Rider and pillion helmet requirement in Captain guidelines",
        "Verified driver identity and vehicle registration number shown before boarding",
        "In-app trip sharing and SOS workflow designed into the ride experience",
      ],
      mr: [
        "चालक आणि प्रवाशासाठी हेल्मेट नियमांचे पालन",
        "प्रवासापूर्वी सत्यापित वाहन क्रमांक आणि चालकाची ओळख",
        "ट्रिप शेअरिंग आणि आपत्कालीन मदतीची सुविधा",
      ],
      hi: [
        "राइडर और सह-यात्री के लिए हेलमेट दिशानिर्देश",
        "बोर्डिंग से पहले सत्यापित चालक पहचान और वाहन नंबर",
        "राइड में ट्रिप शेयरिंग और आपातकालीन सहायता का प्रवाह",
      ],
    },
    coverageNote: {
      en: "Designed for short-to-medium city, town, and village trips where local road access permits.",
      mr: "शहर, तालुका आणि गावातील लहान ते मध्यम अंतराच्या प्रवासासाठी नियोजित.",
      hi: "शहर, कस्बों और गांवों में छोटी से मध्यम दूरी की यात्राओं के लिए नियोजित।",
    },
  },
  {
    id: "auto",
    slug: "auto-rickshaw",
    href: "/vehicles/auto-rickshaw",
    seats: 3,
    image: "/images/auto-rickshaw.jpg",
    imageAlt: "Maharashtra black-and-yellow three-wheeler auto-rickshaw on a sunlit street",
    name: {
      en: "Auto Rickshaw",
      mr: "ऑटो रिक्षा",
      hi: "ऑटो रिक्शा",
    },
    kicker: {
      en: "Up to 3 passengers · Everyday neighbourhood standard",
      mr: "३ प्रवासी · दैनंदिन प्रवासाचा विश्वासू आधार",
      hi: "3 यात्री · रोज़मर्रा के सफर का भरोसेमंद साधन",
    },
    summary: {
      en: "Maharashtra's everyday three-wheeler connecting markets, bus stands, hospitals, and neighbourhood streets via app, WhatsApp, or phone call.",
      mr: "बाजार, बस स्टँड, रुग्णालये आणि वस्त्या जोडणारी महाराष्ट्राची रोजची ऑटो सेवा — अ‍ॅप, व्हॉट्सअ‍ॅप किंवा कॉलद्वारे.",
      hi: "बाजार, बस स्टैंड, अस्पताल और मोहल्लों को जोड़ने वाला महाराष्ट्र का रोज़मर्रा का ऑटो — ऐप, व्हाट्सएप या कॉल के ज़रिए।",
    },
    idealFor: {
      en: [
        "Everyday market trips, school drop-offs, and clinic visits",
        "Landmark-based pickups across towns and semi-urban neighbourhoods",
        "Accessible open-side boarding for seniors and family errands",
      ],
      mr: [
        "दैनंदिन बाजार, शाळा आणि दवाखान्याच्या फेऱ्या",
        "प्रमुख खुणांच्या आधारे गाव आणि उपनगरांतील पिकअप",
        "ज्येष्ठ नागरिक आणि कुटुंबासाठी सोयीस्कर चढ-उतार",
      ],
      hi: [
        "दैनिक बाजार, स्कूल और क्लिनिक की यात्राएं",
        "कस्बों और उपनगरों में लैंडमार्क आधारित पिकअप",
        "वरिष्ठ नागरिकों और परिवार के लिए आसान बोर्डिंग",
      ],
    },
    safetyHighlights: {
      en: [
        "Upfront estimated fare breakdown before trip confirmation",
        "Vehicle plate and Captain details shared prior to arrival",
        "Support for WhatsApp and call-assisted booking without app barriers",
      ],
      mr: [
        "प्रवासापूर्वी पारदर्शक अंदाजित भाडे तपशील",
        "आगमनापूर्वीच वाहन क्रमांक आणि चालकाची माहिती",
        "अ‍ॅपशिवाय कॉल व व्हॉट्सअ‍ॅपद्वारे मदतीची सोय",
      ],
      hi: [
        "बुकिंग पुष्टि से पहले स्पष्ट अनुमानित किराया विवरण",
        "पहुंचने से पहले वाहन नंबर और कैप्टन की जानकारी",
        "ऐप के बिना व्हाट्सएप और कॉल सहायता से बुकिंग",
      ],
    },
    coverageNote: {
      en: "Core short-and-medium distance category across Maharashtra metros, towns, and villages.",
      mr: "महाराष्ट्रातील शहरे, तालुके आणि गावांमध्ये मुख्य स्थानिक सेवा.",
      hi: "महाराष्ट्र के महानगरों, कस्बों और गांवों में प्रमुख स्थानीय श्रेणी।",
    },
  },
  {
    id: "mini",
    slug: "mini-cabs",
    href: "/vehicles/mini-cabs",
    seats: 4,
    image: "/images/hero-maharashtra.jpg",
    imageAlt: "Clean modern white compact hatchback cab on a Maharashtra city road",
    name: {
      en: "Mini Cabs",
      mr: "मिनी कॅब्स",
      hi: "मिनी कैब्स",
    },
    kicker: {
      en: "Up to 4 passengers · Compact climate-controlled hatchbacks",
      mr: "४ प्रवासी · आरामदायी आणि किफायतशीर हॅचबॅक",
      hi: "4 यात्री · आरामदायक कॉम्पैक्ट हैचबैक",
    },
    summary: {
      en: "Practical, air-conditioned compact cars engineered for smooth city travel, monsoon comfort, and economical daily rides.",
      mr: "शहरातील प्रवास, पावसाळ्यातील संरक्षण आणि परवडणाऱ्या दैनंदिन राइड्ससाठी वातानुकूलित कॉम्पैक्ट कार.",
      hi: "शहर में आरामदायक सफर, मानसून सुरक्षा और किफायती दैनिक राइड्स के लिए वातानुकूलित कॉम्पैक्ट कार।",
    },
    idealFor: {
      en: [
        "All-weather daily office commutes across Pune, Mumbai, and Nagpur",
        "Small-family visits with light cabin baggage",
        "Point-to-point urban rides balancing comfort and economy",
      ],
      mr: [
        "पुणे, मुंबई आणि नागपूरमध्ये सर्व ऋतूंतील ऑफिस प्रवास",
        "छोट्या कुटुंबासाठी हलक्या सामानासह प्रवास",
        "आराम आणि खर्चाचा समतोल साधणारा शहरी प्रवास",
      ],
      hi: [
        "पुणे, मुंबई और नागपुर में हर मौसम में ऑफिस सफर",
        "हल्के सामान के साथ छोटे परिवार की यात्राएं",
        "आराम और किफायत का संतुलन बनाने वाली शहरी राइड",
      ],
    },
    safetyHighlights: {
      en: [
        "Commercial vehicle documentation verification during Captain onboarding",
        "Pre-ride driver profile, vehicle colour, and plate confirmation",
        "Shareable trip preview for family and trusted contacts",
      ],
      mr: [
        "नोंदणीदरम्यान व्यावसायिक वाहन कागदपत्रांची पडताळणी",
        "प्रवासापूर्वी चालकाचे नाव, रंग आणि वाहन क्रमांक",
        "कुटुंबीयांसोबत लाइव्ह ट्रिप तपशील शेअर करण्याची सोय",
      ],
      hi: [
        "कैप्टन ऑनबोर्डिंग के दौरान वाणिज्यिक वाहन दस्तावेज़ सत्यापन",
        "राइड से पहले चालक विवरण, वाहन रंग और नंबर प्लेट",
        "परिवार के साथ ट्रिप प्रीव्यू साझा करने की सुविधा",
      ],
    },
    coverageNote: {
      en: "Planned across primary Maharashtra urban and inter-town routes.",
      mr: "महाराष्ट्रातील प्रमुख शहरी आणि शहर-तालुका मार्गांवर नियोजित.",
      hi: "महाराष्ट्र के प्रमुख शहरी और अंतर-नगर मार्गों पर नियोजित।",
    },
  },
  {
    id: "sedan",
    slug: "sedan-cabs",
    href: "/vehicles/sedan-cabs",
    seats: 4,
    image: "/images/safety-evening.jpg",
    imageAlt: "Clean modern white sedan cab waiting safely outside an evening metro terminal",
    name: {
      en: "Sedan Cabs",
      mr: "सेदान कॅब्स",
      hi: "सेडान कैब्स",
    },
    kicker: {
      en: "Up to 4 passengers · Spacious cabin & boot capacity",
      mr: "४ प्रवासी · प्रशस्त आसनव्यवस्था आणि लगेज स्पेस",
      hi: "4 यात्री · विशाल केबिन और लगेज स्पेस",
    },
    summary: {
      en: "Quiet, roomy sedans suited for airport and rail transfers, business schedules, and longer highway journeys across Maharashtra.",
      mr: "विमानतळ व रेल्वे प्रवास, व्यावसायिक बैठका आणि लांबच्या महामार्ग प्रवासासाठी शांत व प्रशस्त सेदान.",
      hi: "एयरपोर्ट और रेलवे ट्रांसफर, व्यावसायिक बैठकों और महाराष्ट्र के लंबे हाईवे सफर के लिए आरामदायक सेडान।",
    },
    idealFor: {
      en: [
        "Airport and mainline railway terminal transfers with full luggage",
        "Corporate commutes and executive guest travel",
        "Intercity corridors such as Mumbai–Pune or Pune–Nashik",
      ],
      mr: [
        "प्रवासाच्या मोठ्या बॅगांसह विमानतळ आणि रेल्वे स्टेशन प्रवास",
        "कॉर्पोरेट प्रवास आणि पाहुण्यांची वाहतूक",
        "मुंबई–पुणे किंवा पुणे–नाशिक सारखे आंतरशहर मार्ग",
      ],
      hi: [
        "पूरे सामान के साथ एयरपोर्ट और रेलवे स्टेशन ट्रांसफर",
        "कॉर्पोरेट सफर और मेहमानों की यात्रा",
        "मुंबई–पुणे या पुणे–नासिक जैसे इंटरसिटी मार्ग",
      ],
    },
    safetyHighlights: {
      en: [
        "Verified Captain credentials and commercial permit checks",
        "Scheduled booking option for early-morning departures",
        "24/7 digital trip logs and dedicated support channel",
      ],
      mr: [
        "सत्यापित चालक पात्रता आणि व्यावसायिक परवाना तपासणी",
        "सकाळच्या प्रवासासाठी आगाऊ नियोजित बुकिंगची सोय",
        "प्रवास नोंदणी आणि समर्पित मदत केंद्र",
      ],
      hi: [
        "सत्यापित कैप्टन साख और वाणिज्यिक परमिट जांच",
        "सुबह की यात्राओं के लिए शेड्यूल्ड बुकिंग विकल्प",
        "डिजिटल ट्रिप रिकॉर्ड और समर्पित सहायता चैनल",
      ],
    },
    coverageNote: {
      en: "Available across urban hubs and scheduled intercity corridors.",
      mr: "प्रमुख शहरे आणि आंतरशहर महामार्ग मार्गांवर उपलब्धतेसाठी नियोजित.",
      hi: "प्रमुख शहरी केंद्रों और अंतर-नगर मार्गों पर नियोजित।",
    },
  },
  {
    id: "xl",
    slug: "seven-seater",
    href: "/vehicles/seven-seater",
    seats: 6,
    image: "/images/highway-sedan-xl.jpg",
    imageAlt: "Clean modern 7-seater MPV cruising on a scenic Maharashtra highway",
    name: {
      en: "7-Seater Vehicles",
      mr: "७-सीटर वाहने",
      hi: "7-सीटर वाहन",
    },
    kicker: {
      en: "Up to 6 passengers + driver · Family & group MPVs",
      mr: "६ प्रवासी + चालक · कुटुंब आणि ग्रुप प्रवासासाठी MPV",
      hi: "6 यात्री + ड्राइवर · परिवार और समूह यात्रा के लिए MPV",
    },
    summary: {
      en: "Multi-purpose vehicles built so extended families, wedding guests, and team groups can travel together comfortably across Maharashtra.",
      mr: "एकत्र कुटुंब, सण-समारंभ, तीर्थक्षेत्र भेट आणि ग्रुप प्रवासासाठी प्रशस्त ७-सीटर वाहने.",
      hi: "संयुक्त परिवार, समारोह, समूह यात्रा और लंबे आउटस्टेशन सफर के लिए विशाल 7-सीटर वाहन।",
    },
    idealFor: {
      en: [
        "Multi-generational family trips, festivals, and weekend travel",
        "Group airport transfers with multiple suitcases",
        "Regional town and village visits where one shared vehicle keeps everyone together",
      ],
      mr: [
        "संपूर्ण कुटुंबाचा प्रवास, सण आणि विकेंड सहली",
        "जास्त सामानासह ग्रुप विमानतळ प्रवास",
        "गावाकडील किंवा जिल्हास्तरीय प्रवासासाठी एकच प्रशस्त वाहन",
      ],
      hi: [
        "पूरे परिवार की यात्राएं, त्योहार और सप्ताहांत सफर",
        "अधिक सामान के साथ ग्रुप एयरपोर्ट ट्रांसफर",
        "कस्बों और गांवों के लिए एक साथ सुरक्षित पारिवारिक वाहन",
      ],
    },
    safetyHighlights: {
      en: [
        "Seatbelt and passenger-capacity adherence (up to 6 riders)",
        "Verified driver onboarding and commercial fitness checks",
        "Pre-trip vehicle identification and emergency contact sharing",
      ],
      mr: [
        "कमाल ६ प्रवासी क्षमता आणि सीटबेल्ट नियमांचे पालन",
        "सत्यापित चालक आणि वाहन फिटनेस तपासणी",
        "प्रवासापूर्वी वाहन ओळख आणि आपत्कालीन संपर्क शेअरिंग",
      ],
      hi: [
        "अधिकतम 6 यात्री क्षमता और सीटबेल्ट मानकों का पालन",
        "सत्यापित कैप्टन ऑनबोर्डिंग और वाहन फिटनेस जांच",
        "यात्रा से पहले वाहन पहचान और आपातकालीन संपर्क साझाकरण",
      ],
    },
    coverageNote: {
      en: "Focused on metro hubs, highways, and pre-scheduled family or group journeys.",
      mr: "महानगरे, महामार्ग आणि आगाऊ नियोजित कौटुंबिक प्रवासासाठी नियोजित.",
      hi: "महानगरों, राजमार्गों और पूर्व-निर्धारित पारिवारिक यात्राओं पर केंद्रित।",
    },
  },
];

export function getVehicleBySlug(slug: string): VehicleCategory | undefined {
  return VEHICLE_CATEGORIES.find((v) => v.slug === slug);
}
