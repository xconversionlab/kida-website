"use client";

import { CarFront, Headphones, Languages, ReceiptText, Wallet, ClipboardCheck, MapPin, Smartphone, ShieldCheck, Monitor, Clock, LockKeyhole } from "lucide-react";
import { useLocale } from "./LocaleProvider";

const copy = {
 en:{
 title:"Built for a better ride experience",
 intro:"Our operating model brings rural access, driver welfare, connected technology and passenger safety together.",
 groups:[
 {title:"Rural access & affordability",items:[["Call-based booking","Book with help from the customer support and operations desk on 9588618904, even without a smartphone."],["Multilingual access","Marathi, Hindi and English are central to our plan for accessible service in towns and villages."],["Competitive pricing","Our goal is affordable fares with transparent GST-inclusive pricing information."]]},
 {title:"Driver welfare & earnings",items:[["Driver-first earnings","Proposed 100% share of eligible ride earnings, subject to final payout terms and applicable charges."],["Transparent ledger","Planned real-time earnings records and fast weekly payouts, so Captains can understand their income."],["Commercial fleet standards","Yellow-plate commercial vehicles, valid permits, registration, fitness and insurance checks."]]},
 {title:"One connected platform",items:[["Customer app","Planned live GPS tracking, fare estimates and masked calling."],["Captain app","Digital KYC onboarding, earnings ledger and planned payout facilities."],["Operations dashboard","Fleet oversight, driver audits and a planned round-the-clock support model."]]},
 {title:"Safety & regulatory readiness",items:[["Cybersecurity & payments","CERT-In audit readiness is a target. PCI DSS standards and applicable RBI payment requirements guide our roadmap."],["Commercial permit verification","Checks for yellow plates, RC, fitness certificates, commercial permits and insurance."],["Operational safeguards","Planned live GPS, ride-start OTP and driver working-hour limits of 8–12 hours, subject to applicable rules."]]}
 ],
 note:"Pre-launch operating objectives. Features, payout terms, compliance milestones and availability are subject to final rollout and applicable requirements; this is not a certification or earnings guarantee."
 },
 mr:{
 title:"अधिक चांगल्या प्रवासासाठी आमची योजना",
 intro:"ग्रामीण भागात सेवा, चालकांचे कल्याण, तंत्रज्ञान आणि प्रवाशांची सुरक्षा यांना एकत्र आणणारी व्यवस्था.",
 groups:[
 {title:"ग्रामीण भागात परवडणारी सेवा",items:[["फोनवरून बुकिंग","स्मार्टफोन नसला तरी ग्राहक मदत व व्यवस्थापन केंद्राच्या 9588618904 या क्रमांकावर कॉल करून बुकिंगसाठी मदत मिळवा."],["तीन भाषांमध्ये सेवा","शहरे आणि गावांमधील प्रवाशांसाठी मराठी, हिंदी आणि इंग्रजी भाषांना प्राधान्य."],["स्पर्धात्मक भाडे","परवडणारे भाडे आणि GST सह भाड्याची स्पष्ट माहिती देण्याचे उद्दिष्ट."]]},
 {title:"चालकांचे कल्याण आणि कमाई",items:[["चालकांना प्राधान्य","पात्र प्रवासाच्या कमाईचा १००% हिस्सा देण्याचे प्रस्तावित मॉडेल. अंतिम देयक अटी आणि लागू शुल्क यांच्या अधीन."],["कमाईचा स्पष्ट हिशोब","कमाईची अद्ययावत नोंद आणि दर आठवड्याला जलद पैसे देण्याची योजना."],["व्यावसायिक वाहनांचे निकष","पिवळ्या नंबर प्लेटची व्यावसायिक वाहने, वैध परवाना, नोंदणी, फिटनेस आणि विम्याची पडताळणी."]]},
 {title:"एकमेकांशी जोडलेली तीन साधने",items:[["ग्राहक अ‍ॅप","GPS द्वारे प्रवासाची थेट माहिती, अंदाजित भाडे आणि फोन नंबर गोपनीय ठेवून कॉल करण्याची नियोजित सुविधा."],["चालक अ‍ॅप","ऑनलाइन ओळख पडताळणी, कमाईचा हिशोब आणि पैसे मिळण्याची नियोजित सुविधा."],["व्यवस्थापन डॅशबोर्ड","वाहनांचे निरीक्षण, चालकांची तपासणी आणि चोवीस तास मदत देण्याची योजना."]]},
 {title:"सुरक्षा आणि नियमांचे पालन",items:[["सायबर सुरक्षा आणि पेमेंट","CERT-In ऑडिटसाठी तयारी हे उद्दिष्ट आहे. PCI DSS मानके आणि लागू RBI पेमेंट नियमांनुसार नियोजन."],["व्यावसायिक परवान्याची पडताळणी","पिवळी नंबर प्लेट, RC, फिटनेस प्रमाणपत्र, व्यावसायिक परवाना आणि विमा तपासणे."],["प्रवासातील सुरक्षा","थेट GPS, प्रवास सुरू करण्यासाठी OTP आणि लागू नियमांनुसार चालकांच्या कामाच्या ८–१२ तासांच्या मर्यादेची योजना."]]}
 ],
 note:"ही सेवा सुरू होण्यापूर्वीची उद्दिष्टे आहेत. सुविधा, देयक अटी, नियमपालन व उपलब्धता अंतिम अंमलबजावणीवर अवलंबून आहेत. हे प्रमाणपत्र किंवा कमाईची हमी नाही."
 },
 hi:{
 title:"बेहतर यात्रा के लिए हमारी योजना",
 intro:"ग्रामीण पहुंच, चालक कल्याण, तकनीक और यात्री सुरक्षा को एक साथ लाने वाला संचालन मॉडल।",
 groups:[
 {title:"ग्रामीण पहुंच और किफायती यात्रा",items:[["फोन से बुकिंग","स्मार्टफोन न होने पर भी ग्राहक सहायता और संचालन केंद्र के 9588618904 नंबर पर कॉल करके बुकिंग में मदद लें।"],["तीन भाषाओं में सेवा","शहरों और गांवों के यात्रियों के लिए मराठी, हिंदी और अंग्रेजी को प्राथमिकता।"],["प्रतिस्पर्धी किराया","किफायती किराए और GST सहित स्पष्ट किराया जानकारी देने का लक्ष्य।"]]},
 {title:"चालक कल्याण और कमाई",items:[["चालकों को प्राथमिकता","पात्र यात्रा की कमाई का 100% हिस्सा देने का प्रस्तावित मॉडल। अंतिम भुगतान शर्तों और लागू शुल्क के अधीन।"],["कमाई का पारदर्शी हिसाब","कमाई का ताजा रिकॉर्ड और हर सप्ताह तेजी से भुगतान की योजना।"],["व्यावसायिक वाहन मानक","पीली नंबर प्लेट वाले व्यावसायिक वाहन, वैध परमिट, पंजीकरण, फिटनेस और बीमा की जांच।"]]},
 {title:"एक-दूसरे से जुड़े तीन प्लेटफॉर्म",items:[["ग्राहक ऐप","लाइव GPS ट्रैकिंग, अनुमानित किराया और फोन नंबर गोपनीय रखकर कॉल करने की नियोजित सुविधा।"],["चालक ऐप","डिजिटल पहचान जांच, कमाई का हिसाब और भुगतान की नियोजित सुविधा।"],["संचालन डैशबोर्ड","वाहनों की निगरानी, चालकों की जांच और चौबीस घंटे सहायता देने की योजना।"]]},
 {title:"सुरक्षा और नियमों के पालन की तैयारी",items:[["साइबर सुरक्षा और भुगतान","CERT-In ऑडिट की तैयारी हमारा लक्ष्य है। PCI DSS मानकों और लागू RBI भुगतान नियमों के अनुसार योजना।"],["व्यावसायिक परमिट की जांच","पीली नंबर प्लेट, RC, फिटनेस प्रमाणपत्र, व्यावसायिक परमिट और बीमा की जांच।"],["संचालन सुरक्षा","लाइव GPS, यात्रा शुरू करने का OTP और लागू नियमों के अनुसार चालक के काम की 8–12 घंटे की सीमा की योजना।"]]}
 ],
 note:"ये लॉन्च से पहले के संचालन लक्ष्य हैं। सुविधाएं, भुगतान शर्तें, नियमों का पालन और उपलब्धता अंतिम कार्यान्वयन पर निर्भर हैं। यह प्रमाणन या कमाई की गारंटी नहीं है।"
 }
};
const icons=[[Headphones,Languages,ReceiptText],[Wallet,ClipboardCheck,CarFront],[Smartphone,MapPin,Monitor],[LockKeyhole,ShieldCheck,Clock]];
export function KidaOperatingModel({complianceOnly=false}:{complianceOnly?:boolean}){
 const {locale}=useLocale();const t=copy[locale];const groups=complianceOnly?t.groups.slice(3):t.groups;
 return <section className={complianceOnly?"mt-12 border-t border-line pt-10":"border-t border-line bg-surface py-16"}>
 <div className={complianceOnly?"":"mx-auto max-w-6xl px-4 sm:px-6"}>
 {!complianceOnly&&<><h2 className="font-display text-3xl font-semibold text-ink">{t.title}</h2><p className="mt-3 max-w-3xl text-muted">{t.intro}</p></>}
 <div className="mt-8 space-y-10">{groups.map((g,i)=><div key={g.title}><h3 className="border-b border-line pb-4 font-display text-xl font-semibold text-ink">{g.title}</h3><div className="mt-5 grid gap-6 md:grid-cols-3">{g.items.map(([title,body],j)=>{const Icon=icons[complianceOnly?3:i][j];return <article key={title} className="flex gap-3"><div className="shrink-0 text-primary"><Icon size={23} aria-hidden="true"/></div><div><h4 className="font-semibold text-ink">{title}</h4><p className="mt-2 text-sm leading-relaxed text-muted">{body}</p></div></article>})}</div></div>)}</div>
 <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted">{t.note}</p>
 </div></section>
}
