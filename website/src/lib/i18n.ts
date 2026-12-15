export type Locale = "en" | "mr" | "hi";

export const LOCALES: { id: Locale; native: string; label: string }[] = [
  { id: "en", native: "English", label: "English" },
  { id: "mr", native: "मराठी", label: "Marathi" },
  { id: "hi", native: "हिन्दी", label: "Hindi" },
];

export const COPY = {
  en: {
    brandName: "KIDA CABS",
    launchBadge: "Maharashtra Launch · January 1, 2027",
    nav: {
      ride: "Ride",
      captain: "Drive",
      vehicles: "Vehicles",
      safety: "Safety",
      support: "Support",
      primaryCta: "WhatsApp Desk",
    },
    hero: {
      kicker: "Maharashtra Mobility Platform · Launching January 1, 2027",
      headline: "Your City. Your Journey. Your Kida.",
      subheadline: "Connecting people, places and possibilities.",
      body: "An all-road mobility ecosystem built for Maharashtra's metros, towns, and villages—bringing Bike Taxis, Auto Rickshaws, Mini Cabs, Sedans, and 7-Seaters together through one app, WhatsApp booking, and live phone support.",
      rideCta: "Ride with Kida",
      captainCta: "Become a Captain",
      whatsappCta: "Book via WhatsApp",
      callCta: "Call +91 7030700322",
      prototypeLink: "Open Connected Ride Prototype",
    },
    ecosystem: {
      title: "Four connected surfaces. One trusted journey.",
      subtitle: "From customer booking and Captain dispatch to operator-assisted phone rides, every Kida Cabs experience shares one operational standard.",
      items: [
        {
          index: "01",
          title: "Customer Booking & Landmark Discovery",
          body: "Choose Bike, Auto, Mini, Sedan, or 7-Seater with upfront fare structure and landmark-first pickups where street numbers fall short.",
        },
        {
          index: "02",
          title: "WhatsApp & Call-Assisted Dispatch",
          body: "Elders, rural commuters, and anyone without smartphone comfort can book seamlessly via +91 7030700322 on WhatsApp or voice call.",
        },
        {
          index: "03",
          title: "Verified Captain Onboarding",
          body: "Local two-wheeler riders, auto drivers, and cab owners register with transparent document verification and clear application tracking.",
        },
        {
          index: "04",
          title: "Unified Operations & Safety Desk",
          body: "Every trip—whether requested via mobile app, WhatsApp, or phone call—generates the same driver details, vehicle plate, and trip sharing record.",
        },
      ],
    },
    apps: {
      sectionTitle: "Mobile Applications — Preparing for January 1, 2027",
      sectionLead: "Dedicated Android and iOS builds for Riders and Captains are in pre-launch readiness for Maharashtra. Explore the connected web prototype today or register for launch-day release access.",
      customerTitle: "Kida Customer App",
      customerDesc: "Book Bike, Auto, Mini, Sedan, and 7-Seater rides in English, Marathi, or Hindi with transparent fare estimates and one-tap trip sharing.",
      captainTitle: "Kida Captain App",
      captainDesc: "Designed for Maharashtra's drivers and vehicle owners—accept rides, view landmark pickup hints, track onboarding status, and access Captain support.",
      prelaunchNote: "Pre-launch · Store links publish ahead of January 1, 2027",
      notifyAction: "Request Launch Access",
      openPrototype: "Try Live Ride Prototype",
      registerCaptain: "Apply as Captain",
    },
    howItWorks: {
      title: "How Kida Works",
      subtitle: "Built to work reliably across busy Mumbai intersections, Pune corridors, and village bus stops alike.",
      steps: [
        {
          num: "01",
          title: "Choose your channel",
          body: "Open the Kida app, message +91 7030700322 on WhatsApp, or call our Maharashtra support desk directly.",
        },
        {
          num: "02",
          title: "Pin a landmark or address",
          body: "Select a station, market, hospital, school, or street pin—built so drivers find you accurately even on unmapped village roads.",
        },
        {
          num: "03",
          title: "Pick the right vehicle",
          body: "Compare Bike Taxi, Auto Rickshaw, Mini Cab, Sedan, or 7-Seater options with clear capacity and fare breakdown before confirming.",
        },
        {
          num: "04",
          title: "Verify & ride safely",
          body: "Check the Captain's name and vehicle registration number before boarding, and share your trip status with trusted contacts.",
        },
      ],
    },
    benefits: {
      title: "Built for Riders and Captains Together",
      customerHeading: "For Riders across Maharashtra",
      customerPoints: [
        "Five practical vehicle tiers from solo Bike Taxis to 7-Seater family MPVs",
        "Landmark-based pickups across metros, towns, and villages",
        "Bookable in English, Marathi, and Hindi without smartphone barriers",
        "Clear vehicle identification and trip-sharing before every journey",
      ],
      captainHeading: "For Captains & Fleet Owners",
      captainPoints: [
        "Open to bike, auto-rickshaw, hatchback, sedan, and 7-seater operators",
        "Transparent digital registration with real-time application status lookup",
        "Dedicated Captain support desk reachable on +91 7030700322",
        "Structured onboarding designed around local compliance and safety standards",
      ],
    },
    safety: {
      title: "Safety as Foundation, Not Afterthought",
      lead: "Every ride architecture decision at Kida Cabs starts with clear accountability—before, during, and after the trip.",
      cta: "Explore Safety Architecture",
      pillars: [
        {
          title: "Verified Captain & Vehicle Identity",
          body: "Driver profiles, driving licences, commercial permits, and vehicle registration numbers undergo structured verification prior to activation.",
        },
        {
          title: "Pre-Boarding Verification & Trip Sharing",
          body: "Riders see driver name, vehicle colour, and plate number upfront and can share active trip records with family members.",
        },
        {
          title: "Explicit Location Consent",
          body: "Phone and WhatsApp bookings never read GPS silently. Location links require explicit customer consent.",
        },
      ],
    },
    languagesSection: {
      title: "Speak in the Language You Trust",
      body: "Whether booking a morning train transfer in Pune, calling from a village bus stop in Ahmednagar, or onboarding as a Captain in Nagpur, Kida Cabs operates natively in English, Marathi (मराठी), and Hindi (हिन्दी).",
    },
    launchBanner: {
      title: "Preparing Maharashtra for January 1, 2027",
      body: "Kida Cabs is completing platform integration, Captain verification workflows, and regional support operations ahead of commercial launch. Early Captain onboarding and partnership inquiries are open now.",
      ctaPrimary: "Apply as a Captain",
      ctaSecondary: "Partner with Kida",
    },
    footer: {
      tagline: "Your City. Your Journey. Your Kida.",
      colMobility: "Mobility & Fleet",
      colEcosystem: "Captains & Growth",
      colCompany: "Company & Help",
      colLegal: "Legal & Compliance",
      legalNotice: "Legal documents on this portal are pre-launch drafts pending formal corporate and legal approval prior to January 1, 2027.",
      rights: "KIDA CABS · Maharashtra, India · Target Commercial Launch: January 1, 2027",
    },
  },
  mr: {
    brandName: "KIDA CABS",
    launchBadge: "महाराष्ट्र प्रारंभ · १ जानेवारी २०२७",
    nav: {
      ride: "प्रवास",
      captain: "कॅप्टन बना",
      vehicles: "वाहने",
      safety: "सुरक्षा",
      support: "मदत",
      primaryCta: "व्हॉट्सअ‍ॅप मदत",
    },
    hero: {
      kicker: "महाराष्ट्र मोबिलिटी प्लॅटफॉर्म · प्रारंभ १ जानेवारी २०२७",
      headline: "तुमचे शहर. तुमचा प्रवास. तुमची किडा.",
      subheadline: "लोकांना, ठिकाणांना आणि संधींना जोडणारी सेवा.",
      body: "महाराष्ट्रातील महानगरे, शहरे आणि गावांसाठी तयार केलेली आधुनिक वाहतूक व्यवस्था — बाइक टॅक्सी, ऑटो रिक्षा, मिनी कॅब, सेदान आणि ७-सीटर वाहने अ‍ॅप, व्हॉट्सअ‍ॅप आणि फोन कॉलद्वारे एकाच मंचावर.",
      rideCta: "किडासोबत प्रवास करा",
      captainCta: "कॅप्टन म्हणून नोंदणी करा",
      whatsappCta: "व्हॉट्सअ‍ॅपवर बुक करा",
      callCta: "कॉल करा +91 7030700322",
      prototypeLink: "कनेक्टेड राइड प्रोटोटाइप पहा",
    },
    ecosystem: {
      title: "चार जोडलेल्या सेवा. एक विश्वासार्ह प्रवास.",
      subtitle: "ग्राहक बुकिंगपासून कॅप्टन ऑनबोर्डिंग आणि कॉल-सेंटर मदतीपर्यंत संपूर्ण यंत्रणा एकाच मानकावर चालते.",
      items: [
        {
          index: "01",
          title: "ग्राहक बुकिंग आणि लँडमार्क शोध",
          body: "बाइक, ऑटो, मिनी, सेदान किंवा ७-सीटर निवडा. गावांत किंवा वस्त्यांत पत्ते अपुरे असल्यास प्रमुख खुणांवरून पिकअप मिळवा.",
        },
        {
          index: "02",
          title: "व्हॉट्सअ‍ॅप आणि फोन कॉलद्वारे बुकिंग",
          body: "ज्येष्ठ नागरिक आणि अ‍ॅप न वापरणाऱ्यांसाठी +91 7030700322 वर व्हॉट्सअ‍ॅप किंवा थेट कॉलद्वारे राइड बुक करण्याची सोय.",
        },
        {
          index: "03",
          title: "सत्यापित कॅप्टन नोंदणी प्रक्रिया",
          body: "दुचाकी, रिक्षा आणि कॅब चालकांसाठी पारदर्शक कागदपत्र तपासणी आणि अर्जाची स्थिती पाहण्याची ऑनलाइन सुविधा.",
        },
        {
          index: "04",
          title: "सुरक्षा आणि एकत्रित नियंत्रण कक्ष",
          body: "अ‍ॅप असो वा फोन बुकिंग — प्रत्येक राइडसाठी चालक माहिती, वाहन क्रमांक आणि ट्रिप शेअरिंगची समान सुरक्षा.",
        },
      ],
    },
    apps: {
      sectionTitle: "मोबाईल अ‍ॅप्स — १ जानेवारी २०२७ च्या स्वागतासाठी सज्ज",
      sectionLead: "प्रवासी आणि कॅप्टनसाठी अँड्रॉइड व आयओएस अ‍ॅप्स महाराष्ट्रातील प्रक्षेपणपूर्व चाचणीत आहेत. आजच वेब प्रोटोटाइप पहा किंवा लाँच अपडेटसाठी नोंदणी करा.",
      customerTitle: "किडा ग्राहक अ‍ॅप",
      customerDesc: "मराठी, हिंदी आणि इंग्रजीमध्ये बाइक, ऑटो, मिनी, सेदान आणि ७-सीटर राइड बुक करा — पारदर्शक भाडे आणि ट्रिप शेअरिंगसह.",
      captainTitle: "किडा कॅप्टन अ‍ॅप",
      captainDesc: "महाराष्ट्रातील चालक व वाहन मालकांसाठी — राइड विनंत्या, स्पष्ट लँडमार्क आणि थेट कॅप्टन मदत.",
      prelaunchNote: "प्रक्षेपणपूर्व स्थिती · १ जानेवारी २०२७ पूर्वी अ‍ॅप स्टोअरवर उपलब्ध",
      notifyAction: "लाँच सूचना मिळवा",
      openPrototype: "लाइव्ह प्रोटोटाइप उघडा",
      registerCaptain: "कॅप्टन अर्ज भरा",
    },
    howItWorks: {
      title: "किडा कसे कार्य करते",
      subtitle: "मुंबईतील गर्दीच्या चौकांपासून पुणे महामार्ग आणि गावातील बस स्टॉपपर्यंत सहज प्रवासासाठी.",
      steps: [
        {
          num: "01",
          title: "सोयीचा मार्ग निवडा",
          body: "किडा अ‍ॅप वापरा, +91 7030700322 वर व्हॉट्सअ‍ॅप संदेश पाठवा किंवा आमच्या मदत केंद्रावर कॉल करा.",
        },
        {
          num: "02",
          title: "ठिकाण किंवा खूण नोंदवा",
          body: "स्टेशन, बाजार, रुग्णालय, शाळा किंवा जवळची खूण निवडा जेणेकरून चालक तुम्हाला अचूक शोधू शकेल.",
        },
        {
          num: "03",
          title: "योग्य वाहन निवडा",
          body: "प्रवासाच्या गरजेनुसार बाइक, ऑटो रिक्षा, मिनी कॅब, सेदान किंवा ७-सीटरची निवड करा.",
        },
        {
          num: "04",
          title: "पडताळणी करा आणि प्रवास करा",
          body: "वाहनात बसण्यापूर्वी चालकाचे नाव व क्रमांक तपासा आणि कुटुंबीयांसोबत प्रवास तपशील शेअर करा.",
        },
      ],
    },
    benefits: {
      title: "प्रवासी आणि कॅप्टन दोघांसाठी उपयुक्त",
      customerHeading: "महाराष्ट्रातील प्रवाशांसाठी",
      customerPoints: [
        "एकट्या प्रवासापासून मोठ्या कुटुंबापर्यंत ५ वाहन प्रकार",
        "शहर, तालुका आणि गावांमध्ये प्रमुख खुणांवर आधारित पिकअप",
        "मराठी, हिंदी आणि इंग्रजी भाषेत सहज वापर",
        "प्रवासापूर्वी चालकाची व वाहनाची स्पष्ट ओळख",
      ],
      captainHeading: "कॅप्टन आणि वाहन मालकांसाठी",
      captainPoints: [
        "बाइक, ऑटो, मिनी, सेदान आणि ७-सीटर चालकांसाठी संधी",
        "संदर्भ क्रमांकाद्वारे अर्जाची स्थिती तपासण्याची पारदर्शक सुविधा",
        "+91 7030700322 वर समर्पित कॅप्टन मदत डेस्क",
        "स्थानिक नियम आणि सुरक्षिततेला प्राधान्य देणारी नोंदणी प्रक्रिया",
      ],
    },
    safety: {
      title: "सुरक्षा हीच आमची पायाभरणी",
      lead: "प्रवासापूर्वी, प्रवासादरम्यान आणि प्रवासानंतरही स्पष्ट जबाबदारी हे किडा कॅब्सचे मुख्य सूत्र आहे.",
      cta: "सुरक्षा व्यवस्था पहा",
      pillars: [
        {
          title: "सत्यापित कॅप्टन आणि वाहन नोंदणी",
          body: "सक्रिय करण्यापूर्वी चालकाचे परवाने, ओळखपत्र आणि व्यावसायिक वाहन कागदपत्रांची तपासणी केली जाते.",
        },
        {
          title: "प्रवासापूर्वी पडताळणी आणि ट्रिप शेअरिंग",
          body: "प्रवाशांना वाहनाचा क्रमांक व चालकाचे नाव आधीच दिसते आणि ते कुटुंबासोबत प्रवास शेअर करू शकतात.",
        },
        {
          title: "संमतीशिवाय लोकेशन नाही",
          body: "फोन आणि व्हॉट्सअ‍ॅप बुकिंगमध्ये ग्राहकाच्या स्पष्ट संमतीशिवाय जीपीएस ट्रॅक केले जात नाही.",
        },
      ],
    },
    languagesSection: {
      title: "तुमच्या हक्काच्या भाषेत सेवा",
      body: "पुण्यातील ऑफिस प्रवास असो, अहमदनगरच्या गावातील कॉल असो किंवा नागपूरमधील कॅप्टन नोंदणी — किडा कॅब्स मराठी, हिन्दी आणि English मध्ये कार्य करते.",
    },
    launchBanner: {
      title: "१ जानेवारी २०२७ साठी महाराष्ट्रात तयारी सुरू",
      body: "व्यावसायिक प्रारंभ होण्यापूर्वी किडा कॅब्स कॅप्टन नोंदणी, सुरक्षा तपासणी आणि प्रादेशिक मदत कक्ष सज्ज करत आहे. आगाऊ कॅप्टन नोंदणी आणि व्यवसाय भागीदारी सुरू आहे.",
      ctaPrimary: "कॅप्टन बना",
      ctaSecondary: "व्यवसाय भागीदारी",
    },
    footer: {
      tagline: "तुमचे शहर. तुमचा प्रवास. तुमची किडा.",
      colMobility: "सेवा आणि वाहने",
      colEcosystem: "कॅप्टन आणि संधी",
      colCompany: "कंपनी आणि मदत",
      colLegal: "कायदेशीर धोरणे",
      legalNotice: "येथील कायदेशीर मजकूर १ जानेवारी २०२७ पूर्वीच्या अंतर्गत व कायदेशीर मंजुरीच्या अधीन असलेला मसुदा आहे.",
      rights: "KIDA CABS · महाराष्ट्र, भारत · नियोजित प्रारंभ: १ जानेवारी २०२७",
    },
  },
  hi: {
    brandName: "KIDA CABS",
    launchBadge: "महाराष्ट्र लॉन्च · 1 जनवरी 2027",
    nav: {
      ride: "सफर",
      captain: "कैप्टन बनें",
      vehicles: "वाहन",
      safety: "सुरक्षा",
      support: "सहायता",
      primaryCta: "व्हाट्सएप डेस्क",
    },
    hero: {
      kicker: "महाराष्ट्र मोबिलिटी प्लेटफॉर्म · लॉन्च 1 जनवरी 2027",
      headline: "आपका शहर. आपका सफर. आपकी किडा.",
      subheadline: "लोगों, स्थानों और संभावनाओं को जोड़ता सफर।",
      body: "महाराष्ट्र के महानगरों, कस्बों और गांवों के लिए निर्मित मोबिलिटी प्लेटफॉर्म — बाइक टैक्सी, ऑटो रिक्शा, मिनी कैब, सेडान और 7-सीटर वाहन एक ऐप, व्हाट्सएप बुकिंग और लाइव फोन सहायता के माध्यम से।",
      rideCta: "किडा के साथ सफर करें",
      captainCta: "कैप्टन के रूप में जुड़ें",
      whatsappCta: "व्हाट्सएप से बुक करें",
      callCta: "कॉल करें +91 7030700322",
      prototypeLink: "कनेक्टेड राइड प्रोटोटाइप खोलें",
    },
    ecosystem: {
      title: "चार जुड़े हुए प्लेटफॉर्म। एक भरोसेमंद यात्रा।",
      subtitle: "ग्राहक बुकिंग से लेकर कैप्टन डिस्पैच और फोन-आधारित बुकिंग तक हर सेवा एक ही गुणवत्ता मानक पर काम करती है।",
      items: [
        {
          index: "01",
          title: "ग्राहक बुकिंग और लैंडमार्क खोज",
          body: "बाइक, ऑटो, मिनी, सेडान या 7-सीटर चुनें। जहां पते स्पष्ट न हों, वहां प्रमुख लैंडमार्क से सटीक पिकअप पाएं।",
        },
        {
          index: "02",
          title: "व्हाट्सएप और कॉल-आधारित बुकिंग",
          body: "वरिष्ठ नागरिकों और स्मार्टफोन से असहज यात्रियों के लिए +91 7030700322 पर व्हाट्सएप या कॉल द्वारा आसान बुकिंग।",
        },
        {
          index: "03",
          title: "सत्यापित कैप्टन ऑनबोर्डिंग",
          body: "बाइक, ऑटो और कैब चालक पारदर्शी दस्तावेज़ सत्यापन के साथ पंजीकरण कर सकते हैं और आवेदन स्थिति देख सकते हैं।",
        },
        {
          index: "04",
          title: "एकीकृत संचालन और सुरक्षा डेस्क",
          body: "ऐप, व्हाट्सएप या कॉल से बुक हर राइड में समान चालक विवरण, वाहन नंबर और ट्रिप शेयरिंग सुरक्षा मिलती है।",
        },
      ],
    },
    apps: {
      sectionTitle: "मोबाइल एप्लिकेशन — 1 जनवरी 2027 लॉन्च की तैयारी",
      sectionLead: "यात्रियों और कैप्टन के लिए समर्पित Android और iOS ऐप महाराष्ट्र लॉन्च के लिए तैयार किए जा रहे हैं। आज कनेक्टेड वेब प्रोटोटाइप देखें या लॉन्च सूचना के लिए पंजीकरण करें।",
      customerTitle: "किडा कस्टमर ऐप",
      customerDesc: "अंग्रेज़ी, मराठी या हिंदी में बाइक, ऑटो, मिनी, सेडान और 7-सीटर राइड बुक करें — स्पष्ट किराया विवरण और ट्रिप शेयरिंग के साथ।",
      captainTitle: "किडा कैप्टन ऐप",
      captainDesc: "महाराष्ट्र के चालकों और वाहन मालिकों के लिए — राइड स्वीकार करें, लैंडमार्क संकेत देखें और कैप्टन सहायता प्राप्त करें।",
      prelaunchNote: "प्री-लॉन्च · स्टोर लिंक 1 जनवरी 2027 से पहले प्रकाशित होंगे",
      notifyAction: "लॉन्च सूचना पाएं",
      openPrototype: "लाइव प्रोटोटाइप खोलें",
      registerCaptain: "कैप्टन आवेदन करें",
    },
    howItWorks: {
      title: "किडा कैसे काम करता है",
      subtitle: "मुंबई के व्यस्त चौराहों, पुणे कॉरिडोर और गांव के बस स्टॉप पर समान रूप से भरोसेमंद।",
      steps: [
        {
          num: "01",
          title: "अपना माध्यम चुनें",
          body: "किडा ऐप खोलें, +91 7030700322 पर व्हाट्सएप संदेश भेजें या सीधे हमारे सहायता डेस्क पर कॉल करें।",
        },
        {
          num: "02",
          title: "पता या लैंडमार्क चुनें",
          body: "स्टेशन, बाजार, अस्पताल, स्कूल या नजदीकी लैंडमार्क चुनें ताकि चालक आपको आसानी से ढूंढ सके।",
        },
        {
          num: "03",
          title: "सही वाहन चुनें",
          body: "अपनी यात्रा के अनुसार बाइक टैक्सी, ऑटो रिक्शा, मिनी, सेडान या 7-सीटर की तुलना करें और चुनें।",
        },
        {
          num: "04",
          title: "सत्यापित करें और सफर करें",
          body: "बैठने से पहले चालक का नाम व वाहन नंबर मिलाएं और भरोसेमंद संपर्कों के साथ ट्रिप साझा करें।",
        },
      ],
    },
    benefits: {
      title: "यात्रियों और कैप्टन दोनों के लिए निर्मित",
      customerHeading: "महाराष्ट्र के यात्रियों के लिए",
      customerPoints: [
        "अकेले सफर से लेकर 7-सीटर परिवार यात्रा तक 5 वाहन श्रेणियां",
        "शहरों, कस्बों और गांवों में लैंडमार्क आधारित पिकअप",
        "अंग्रेज़ी, मराठी और हिंदी में सुलभ सेवा",
        "हर यात्रा से पहले स्पष्ट चालक और वाहन पहचान",
      ],
      captainHeading: "कैप्टन और वाहन मालिकों के लिए",
      captainPoints: [
        "बाइक, ऑटो, मिनी, सेडान और 7-सीटर चालकों के लिए खुला अवसर",
        "संदर्भ आईडी के साथ ऑनलाइन आवेदन स्थिति ट्रैकिंग",
        "+91 7030700322 पर समर्पित कैप्टन सहायता डेस्क",
        "स्थानीय नियमों और सुरक्षा मानकों पर आधारित स्पष्ट ऑनबोर्डिंग",
      ],
    },
    safety: {
      title: "सुरक्षा हमारी बुनियाद है",
      lead: "किडा कैब्स में हर तकनीक और सेवा निर्णय यात्रा से पहले, दौरान और बाद की जवाबदेही से शुरू होता है।",
      cta: "सुरक्षा विवरण देखें",
      pillars: [
        {
          title: "सत्यापित कैप्टन और वाहन पहचान",
          body: "सक्रियण से पहले चालक की पहचान, लाइसेंस और वाणिज्यिक वाहन दस्तावेज़ों की व्यवस्थित जांच होती है।",
        },
        {
          title: "प्री-बोर्डिंग जांच और ट्रिप शेयरिंग",
          body: "यात्री पहले से चालक का नाम, वाहन रंग और नंबर प्लेट देखते हैं और परिवार से ट्रिप साझा कर सकते हैं।",
        },
        {
          title: "स्पष्ट लोकेशन सहमति",
          body: "फोन और व्हाट्सएप बुकिंग में ग्राहक की स्पष्ट सहमति के बिना GPS ट्रैक नहीं किया जाता।",
        },
      ],
    },
    languagesSection: {
      title: "अपनी भाषा में भरोसेमंद सेवा",
      body: "चाहे पुणे में सुबह का सफर हो, अहमदनगर के किसी गांव से फोन बुकिंग हो या नागपुर में कैप्टन पंजीकरण — किडा कैब्स English, मराठी और हिन्दी में उपलब्ध है।",
    },
    launchBanner: {
      title: "1 जनवरी 2027 महाराष्ट्र लॉन्च की तैयारी",
      body: "व्यावसायिक शुरुआत से पहले किडा कैब्स प्लेटफॉर्म एकीकरण, कैप्टन सत्यापन और क्षेत्रीय सहायता संचालन को अंतिम रूप दे रहा है। प्रारंभिक कैप्टन आवेदन और साझेदारी पूछताछ अभी खुली हैं।",
      ctaPrimary: "कैप्टन बनें",
      ctaSecondary: "बिज़नेस पार्टनरशिप",
    },
    footer: {
      tagline: "आपका शहर. आपका सफर. आपकी किडा.",
      colMobility: "सेवाएं और वाहन",
      colEcosystem: "कैप्टन और अवसर",
      colCompany: "कंपनी और सहायता",
      colLegal: "कानूनी नीतियां",
      legalNotice: "इस पोर्टल पर कानूनी नीतियां 1 जनवरी 2027 के लॉन्च से पहले औपचारिक व्यावसायिक और कानूनी अनुमोदन के अधीन प्री-लॉन्च ड्राफ्ट हैं।",
      rights: "KIDA CABS · महाराष्ट्र, भारत · लक्षित लॉन्च: 1 जनवरी 2027",
    },
  },
} as const;
