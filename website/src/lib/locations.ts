export type SettlementTier = "metro" | "city" | "town" | "village";

export interface ServiceLocation {
  id: string;
  name: string;
  district: string;
  tier: SettlementTier;
  phaseStatus: "phase1" | "corridor";
  landmarks: string[];
  supportedVehicles: ("bike" | "auto" | "mini" | "sedan" | "xl")[];
  note: { en: string; mr: string; hi: string };
}

export const MAHARASHTRA_LOCATIONS: ServiceLocation[] = [
  {
    id: "mumbai",
    name: "Mumbai Metropolitan Region",
    district: "Mumbai / Mumbai Suburban / Thane",
    tier: "metro",
    phaseStatus: "phase1",
    landmarks: ["Dadar Station", "Bandra West", "CSMT", "Sion Hospital"],
    supportedVehicles: ["bike", "auto", "mini", "sedan", "xl"],
    note: {
      en: "Suburban rail, metro feeder corridors, and airport transfer readiness planned for January 1, 2027.",
      mr: "१ जानेवारी २०२७ पासून उपनगरीय रेल्वे, मेट्रो फीडर आणि विमानतळ कनेक्टिव्हिटीचे नियोजन.",
      hi: "1 जनवरी 2027 से उपनगरीय रेल, मेट्रो फीडर और एयरपोर्ट कनेक्टिविटी की योजना।",
    },
  },
  {
    id: "pune",
    name: "Pune & Pimpri-Chinchwad",
    district: "Pune",
    tier: "metro",
    phaseStatus: "phase1",
    landmarks: ["Pune Junction", "Central Bus Stand", "District Hospital", "Main Market"],
    supportedVehicles: ["bike", "auto", "mini", "sedan", "xl"],
    note: {
      en: "Primary Maharashtra launch hub covering IT corridors, educational zones, and Pune–Mumbai highway connections.",
      mr: "आयटी पार्क, शैक्षणिक संकुले आणि पुणे–मुंबई महामार्गासाठी महाराष्ट्रातील प्रमुख प्रारंभ केंद्र.",
      hi: "आईटी कॉरिडोर, शैक्षणिक क्षेत्रों और पुणे–मुंबई मार्ग के लिए महाराष्ट्र का प्रमुख लॉन्च केंद्र।",
    },
  },
  {
    id: "nagpur",
    name: "Nagpur",
    district: "Nagpur",
    tier: "city",
    phaseStatus: "phase1",
    landmarks: ["Nagpur Junction", "Central Bus Stand", "District Hospital", "Main Market"],
    supportedVehicles: ["bike", "auto", "mini", "sedan", "xl"],
    note: {
      en: "Vidarbha gateway focused on reliable urban auto, mini, and sedan connectivity from day one.",
      mr: "विदर्भातील दैनंदिन ऑटो, मिनी आणि सेदान प्रवासासाठी प्रमुख केंद्र.",
      hi: "विदर्भ क्षेत्र में भरोसेमंद ऑटो, मिनी और सेडान सेवा का प्रमुख केंद्र।",
    },
  },
  {
    id: "hiware-bazar",
    name: "Hiware Bazar & Ahmednagar Corridor",
    district: "Ahilyanagar (Ahmednagar)",
    tier: "village",
    phaseStatus: "phase1",
    landmarks: ["Village bus stop", "Government school", "Village temple", "Health centre"],
    supportedVehicles: ["bike", "auto", "mini", "sedan", "xl"],
    note: {
      en: "Landmark-first rural and town pickup model — bookable via WhatsApp or phone call when street addresses are incomplete.",
      mr: "गावे आणि तालुक्यांसाठी प्रमुख खुणांवर आधारित पिकअप आणि फोन/व्हॉट्सअ‍ॅप बुकिंग सुविधा.",
      hi: "गांवों और कस्बों के लिए लैंडमार्क-आधारित पिकअप तथा व्हाट्सएप व कॉल बुकिंग सुविधा।",
    },
  },
  {
    id: "nashik",
    name: "Nashik",
    district: "Nashik",
    tier: "city",
    phaseStatus: "corridor",
    landmarks: ["Nashik Road Station", "CBS Bus Stand", "Panchavati", "Ambad MIDC"],
    supportedVehicles: ["bike", "auto", "mini", "sedan", "xl"],
    note: {
      en: "North Maharashtra expansion corridor connecting industrial zones, pilgrims, and agricultural markets.",
      mr: "औद्योगिक वसाहती, तीर्थक्षेत्र आणि बाजारपेठ जोडणारा उत्तर महाराष्ट्र विस्तार मार्ग.",
      hi: "औद्योगिक क्षेत्रों, तीर्थ स्थलों और कृषि बाजारों को जोड़ने वाला उत्तर महाराष्ट्र कॉरिडोर।",
    },
  },
  {
    id: "sambhajinagar",
    name: "Chhatrapati Sambhajinagar",
    district: "Chhatrapati Sambhajinagar",
    tier: "city",
    phaseStatus: "corridor",
    landmarks: ["Railway Station", "CIDCO Bus Stand", "Waluj MIDC", "Ghati Hospital"],
    supportedVehicles: ["bike", "auto", "mini", "sedan", "xl"],
    note: {
      en: "Marathwada hub supporting commuter rides, industrial parks, and regional heritage routes.",
      mr: "मराठवाड्यातील दैनंदिन प्रवास, औद्योगिक वसाहत आणि पर्यटन मार्गांसाठी नियोजित केंद्र.",
      hi: "मराठवाड़ा में दैनिक सफर, औद्योगिक क्षेत्रों और क्षेत्रीय पर्यटन के लिए नियोजित केंद्र।",
    },
  },
  {
    id: "kolhapur",
    name: "Kolhapur & Sangli",
    district: "Kolhapur / Sangli",
    tier: "town",
    phaseStatus: "corridor",
    landmarks: ["Kolhapur CBS", "Chhatrapati Shahu Terminus", "CPR Hospital", "Mahalaxmi Precinct"],
    supportedVehicles: ["bike", "auto", "mini", "sedan", "xl"],
    note: {
      en: "Western Maharashtra town-and-village network designed around clear landmark pickups and call assistance.",
      mr: "पश्चिम महाराष्ट्रातील शहरे व ग्रामीण भागासाठी सुस्पष्ट लँडमार्क आणि कॉल सहाय्य सेवा.",
      hi: "पश्चिम महाराष्ट्र के कस्बों और गांवों के लिए स्पष्ट लैंडमार्क और कॉल सहायता नेटवर्क।",
    },
  },
];
