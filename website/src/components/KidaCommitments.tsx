"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Wallet, CarFront, Phone, ReceiptText, ClipboardCheck } from "lucide-react";
import { useLocale } from "./LocaleProvider";

const copy = {
 en: {
  title:"What makes Kida different",
  intro:"A Pune-founded mobility company putting passengers and Captains first, from cities to villages.",
  women:{label:"Women-to-women rides only",body:"A dedicated ride option exclusively for women passengers with verified women Captains. Planned safeguards include SOS assistance, live trip sharing and masked calling.",note:"Planned option · subject to availability of verified women Captains.",cta:"Explore passenger safety"},
  driver:{label:"100% driver share",body:"Our proposed driver-first earnings model aims to give Captains 100% of the eligible ride earnings, supported by a transparent, real-time ledger and planned fast weekly payouts.",note:"Subject to final payout terms, statutory deductions and applicable charges.",cta:"Become a Captain"},
  items:[["Commercial vehicles only","Yellow-plate commercial vehicles with valid permits, registration, fitness documents and insurance."],["No smartphone required","Call 9588618904 for assistance or use the separate WhatsApp chatbot on 7030700322."],["Transparent, affordable fares","Our goal is competitive pricing and clear fare information, including applicable GST, before confirmation."],["Accountable operations","Digital driver verification, planned ride-start OTP, fleet oversight and accessibility provisions for persons with disabilities."]],
  office:"Head office: Pimple Gurav, Pune – 411061",
  note:"Pre-launch commitments. Features, earnings and availability are subject to final rollout, terms and regulatory requirements."
 },
 mr: {
  title:"किडाचे वेगळेपण",
  intro:"पुण्यातून सुरू झालेली वाहतूक सेवा, शहरांपासून गावांपर्यंत प्रवासी आणि चालकांना प्राधान्य.",
  women:{label:"महिलांसाठी फक्त महिला चालक",body:"महिला प्रवाशांसाठी खास प्रवास पर्याय, ज्यात पडताळणी केलेल्या महिला चालकच असतील. SOS मदत, प्रवासाची थेट माहिती शेअर करणे आणि फोन नंबर गोपनीय ठेवण्याची सुविधा नियोजित आहे.",note:"नियोजित पर्याय · पडताळणी केलेल्या महिला चालकांच्या उपलब्धतेनुसार.",cta:"प्रवासी सुरक्षा जाणून घ्या"},
  driver:{label:"चालकांना १००% कमाईचा हिस्सा",body:"पात्र प्रवासाच्या कमाईचा १००% हिस्सा चालकांना देण्याचे आमचे प्रस्तावित मॉडेल आहे. कमाईचा स्पष्ट, अद्ययावत हिशोब आणि दर आठवड्याला जलद पैसे देण्याची योजना आहे.",note:"अंतिम देयक अटी, कायदेशीर कपाती व लागू शुल्क यांच्या अधीन.",cta:"किडा चालक बना"},
  items:[["फक्त व्यावसायिक वाहने","वैध परवाना, नोंदणी, फिटनेस प्रमाणपत्र आणि विमा असलेली पिवळ्या नंबर प्लेटची वाहने."],["स्मार्टफोनची गरज नाही","मदतीसाठी 9588618904 वर कॉल करा किंवा 7030700322 वर स्वतंत्र व्हॉट्सअ‍ॅप चॅटबॉट वापरा."],["परवडणारे आणि पारदर्शक भाडे","प्रवास निश्चित करण्यापूर्वी लागू GST सह स्पर्धात्मक भाड्याची स्पष्ट माहिती देण्याचे उद्दिष्ट."],["जबाबदार व्यवस्थापन","चालक कागदपत्रांची पडताळणी, प्रवास सुरू करण्यासाठी नियोजित OTP, वाहनांचे निरीक्षण आणि दिव्यांगांसाठी सुविधा."]],
  office:"मुख्य कार्यालय: पिंपळे गुरव, पुणे – 411061",
  note:"ही सेवा सुरू होण्यापूर्वीची उद्दिष्टे आहेत. सुविधा, कमाई व उपलब्धता अंतिम अटी, अंमलबजावणी आणि नियमांवर अवलंबून आहेत."
 },
 hi: {
  title:"किडा की खासियत",
  intro:"पुणे से शुरू हुई परिवहन सेवा, जो शहरों से गांवों तक यात्रियों और चालकों को प्राथमिकता देती है।",
  women:{label:"महिलाओं के लिए केवल महिला चालक",body:"महिला यात्रियों के लिए खास यात्रा विकल्प, जिसमें केवल सत्यापित महिला चालक होंगी। SOS सहायता, यात्रा की लाइव जानकारी साझा करना और फोन नंबर गोपनीय रखने की सुविधाएं नियोजित हैं।",note:"नियोजित विकल्प · सत्यापित महिला चालकों की उपलब्धता पर निर्भर।",cta:"यात्री सुरक्षा जानें"},
  driver:{label:"चालकों को 100% आय का हिस्सा",body:"हमारे प्रस्तावित मॉडल का लक्ष्य पात्र यात्रा की कमाई का 100% चालकों को देना है। कमाई का पारदर्शी, ताजा हिसाब और हर सप्ताह तेजी से भुगतान की योजना है।",note:"अंतिम भुगतान शर्तों, वैधानिक कटौतियों और लागू शुल्क के अधीन।",cta:"किडा चालक बनें"},
  items:[["केवल व्यावसायिक वाहन","वैध परमिट, पंजीकरण, फिटनेस प्रमाणपत्र और बीमा वाले पीली नंबर प्लेट के वाहन।"],["स्मार्टफोन जरूरी नहीं","मदद के लिए 9588618904 पर कॉल करें या 7030700322 पर अलग व्हाट्सएप चैटबॉट इस्तेमाल करें।"],["किफायती और पारदर्शी किराया","बुकिंग की पुष्टि से पहले लागू GST सहित प्रतिस्पर्धी किराए की स्पष्ट जानकारी देना हमारा लक्ष्य है।"],["जिम्मेदार संचालन","चालक दस्तावेज जांच, यात्रा शुरू करने का नियोजित OTP, वाहन निगरानी और दिव्यांगों के लिए सुविधाएं।"]],
  office:"मुख्य कार्यालय: पिंपले गुरव, पुणे – 411061",
  note:"ये लॉन्च से पहले की प्रतिबद्धताएं हैं। सुविधाएं, आय और उपलब्धता अंतिम शर्तों, कार्यान्वयन और नियामक आवश्यकताओं पर निर्भर हैं।"
 }
};
type Feature=typeof copy.en.women;
function FeatureCard({data,kind,link=true}:{data:Feature;kind:"women"|"driver";link?:boolean}) {
 const Icon=kind==="women"?ShieldCheck:Wallet;
 return <article className="rounded-xl border border-line bg-surface p-6 sm:p-8">
  <div className="flex items-center gap-3 text-primary"><Icon size={26} aria-hidden="true"/>{kind==="driver"&&<span className="font-display text-3xl font-semibold tabular">100%</span>}</div>
  <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{data.label}</h3>
  <p className="mt-3 text-sm leading-relaxed text-muted">{data.body}</p>
  <p className="mt-4 text-xs leading-relaxed text-muted">{data.note}</p>
  {link&&<Link href={kind==="women"?"/safety":"/captain"} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">{data.cta}<ArrowRight size={16} aria-hidden="true"/></Link>}
 </article>;
}
export function WomenRideCommitment(){const {locale}=useLocale();return <div className="mt-10"><FeatureCard kind="women" data={copy[locale].women} link={false}/></div>}
export function DriverShareCommitment(){const {locale}=useLocale();return <FeatureCard kind="driver" data={copy[locale].driver} link={false}/>}
export function KidaCommitments(){const {locale}=useLocale();const t=copy[locale];const icons=[CarFront,Phone,ReceiptText,ClipboardCheck];return <section id="why-kida" className="border-t border-line bg-paper py-16"><div className="mx-auto max-w-6xl px-4 sm:px-6">
 <h2 className="font-display text-3xl font-semibold">{t.title}</h2><p className="mt-3 max-w-2xl text-muted">{t.intro}</p>
 <div className="mt-8 grid gap-5 md:grid-cols-2"><FeatureCard kind="women" data={t.women}/><FeatureCard kind="driver" data={t.driver}/></div>
 <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{t.items.map(([h,p],i)=>{const Icon=icons[i];return <article key={h} className="border-t border-line pt-5"><Icon size={22} className="text-primary" aria-hidden="true"/><h3 className="mt-3 font-semibold text-lg">{h}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{p}</p></article>})}</div>
 <p className="mt-8 text-sm font-medium">{t.office}</p><p className="mt-2 max-w-3xl text-xs text-muted">{t.note}</p>
 </div></section>}
