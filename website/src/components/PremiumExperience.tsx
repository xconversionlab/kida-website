"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, ChevronUp, Users } from "lucide-react";
import { VEHICLE_CATEGORIES } from "@/lib/vehicles";
import { VehicleIllustration } from "./BrandMark";
import { MediaFrame } from "./MediaFrame";
import { useLocale } from "./LocaleProvider";
const text = {
 en:{explore:"Explore this vehicle",seats:"Passengers",ideal:"Ideal for",fleet:"Find your ride",all:"Explore our fleet",back:"Back to top"},
 mr:{explore:"हे वाहन पहा",seats:"प्रवासी",ideal:"यासाठी योग्य",fleet:"तुमचे वाहन निवडा",all:"आमची वाहने",back:"वर जा"},
 hi:{explore:"इस वाहन को देखें",seats:"यात्री",ideal:"इसके लिए उपयुक्त",fleet:"अपनी सवारी चुनें",all:"हमारे वाहन",back:"ऊपर जाएं"}
};
export function FleetExplorer(){const {locale}=useLocale();const t=text[locale];const [index,setIndex]=useState(0);const vehicle=VEHICLE_CATEGORIES[index];return <div className="kida-fleet mt-10">
 <div className="kida-fleet-controls" role="group" aria-label={t.fleet}>{VEHICLE_CATEGORIES.map((v,i)=><button key={v.id} type="button" aria-pressed={i===index} onClick={()=>setIndex(i)} className="kida-fleet-tab"><VehicleIllustration id={v.id} className="h-9 w-16 shrink-0"/><span>{v.name[locale]}</span></button>)}</div>
 <div className="kida-fleet-stage" key={vehicle.id}><div className="kida-fleet-photo group"><MediaFrame src={vehicle.image} alt={vehicle.imageAlt} className="aspect-[16/10] md:aspect-auto md:h-full"/></div><div className="kida-fleet-details"><p className="kida-eyebrow">{vehicle.kicker[locale]}</p><h3 className="font-display text-3xl sm:text-4xl">{vehicle.name[locale]}</h3><p className="mt-4 text-muted leading-relaxed">{vehicle.summary[locale]}</p><div className="mt-5 inline-flex gap-2 items-center rounded-full bg-primary-soft px-3 py-2 text-sm text-primary"><Users size={16}/>{vehicle.seats} {t.seats}</div><p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted">{t.ideal}</p><ul className="mt-3 space-y-2 text-sm">{vehicle.idealFor[locale].map(s=><li key={s} className="flex gap-2"><ArrowRight className="size-4 shrink-0 text-primary mt-0.5"/><span>{s}</span></li>)}</ul><Link href={vehicle.href} className="mt-7 inline-flex min-h-12 items-center gap-2 self-start rounded-xl bg-primary px-5 text-sm font-semibold text-primary-ink">{t.explore}<ArrowUpRight size={17}/></Link></div></div>
 <div className="kida-fleet-links">{VEHICLE_CATEGORIES.map(v=><Link key={v.id} href={v.href} className="inline-flex items-center gap-1 font-medium text-primary hover:underline">{v.name[locale]}<ArrowUpRight size={13}/></Link>)}</div>
 </div>}
export function PremiumMotion(){const [visible,setVisible]=useState(false);const {locale}=useLocale();useEffect(()=>{const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");let frame=0;function update(){const max=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty("--kida-scroll",String(max>0?Math.min(1,window.scrollY/max):0));setVisible(window.scrollY>650);frame=0;}function scroll(){if(!frame)frame=requestAnimationFrame(update);}update();window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll);return()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll);if(frame)cancelAnimationFrame(frame);document.documentElement.style.removeProperty("--kida-scroll");};},[]);return <><div aria-hidden="true" className="kida-scroll-progress"/>{visible&&<button type="button" className="kida-back-top" aria-label={text[locale].back} onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}><ChevronUp size={19}/></button>}</>}
