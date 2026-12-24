"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const vercel = process.env.NEXT_PUBLIC_VERCEL_METRICS === "1";
const id = process.env.NEXT_PUBLIC_GA_ID;
const ga = id && /^G-[A-Z0-9]+$/.test(id);
type Queue = (...args: unknown[]) => void;
type Client = Window & {va?:Queue; vaq?:unknown[]; si?:Queue; siq?:unknown[]; dataLayer?:unknown[]};
function google(...args: unknown[]) {
  const client = window as Client;
  (client.dataLayer ??= []).push((function (...values:unknown[]) { void values; return arguments; })(...args));
}
export function metric(name:string) {
  if (!document.documentElement.hasAttribute("data-metrics")) return;
  if (vercel) (window as Client).va?.("event",{name});
  if (ga) google("event", name, {page_location:location.origin+location.pathname,page_referrer:""});
}

export default function Metrics() {
  const [active, setActive] = useState(false);
  const path = usePathname();
  const query = useSearchParams();
  const previous = useRef("");
  useEffect(()=>{
    function init(){
      if (localStorage.getItem("metrics")!=="yes" || navigator.doNotTrack==="1") return;
      const client=window as Client;
      if (vercel) {
        client.va ??= (...args)=>(client.vaq ??= []).push(args);
        client.si ??= (...args)=>(client.siq ??= []).push(args);
        const strip = (event:{url:string})=>({...event,url:event.url.split(/[?#]/)[0]});
        client.va("beforeSend",strip);
        client.si("beforeSend",strip);
      }
      if (ga) {
        google("js",new Date());
        google("config",id,{send_page_view:false,page_location:location.origin+location.pathname,page_referrer:"",allow_google_signals:false});
      }
      document.documentElement.dataset.metrics="on";
      setActive(true);
    }
    try { init(); } catch { return; }
  },[]);
  useEffect(()=>{
    if (!active) return;
    const key=path+"?"+query.toString();
    if (previous.current===key) return;
    previous.current=key;
    if (vercel) (window as Client).va?.("pageview",{path});
    if (ga) google("event","page_view",{page_location:location.origin+path,page_referrer:""});
    if (path.startsWith("/article/")) metric("article_view");
    if (path.startsWith("/category/")) metric("category_visit");
    if (query.has("q")) metric("search_used");
  },[active,path,query]);
  useEffect(()=>{
    if (!active) return;
    function click(e:MouseEvent) {
      const a=e.target instanceof Element && e.target.closest("a");
      if (!a) return;
      if (a.hasAttribute("data-share")) metric("share_click");
      else if (a.hasAttribute("data-tool")) metric("tool_click");
      else if (a.hostname==="technovadaily.kit.com") metric("newsletter_click");
      else if (a.origin!==location.origin && /^https?:$/.test(a.protocol)) metric("outbound_click");
    }
    document.addEventListener("click",click);
    return ()=>document.removeEventListener("click",click);
  },[active]);
  if (!vercel && !ga) return null;
  return <div className="mx-auto max-w-6xl p-4 text-sm">
    Optional audience and performance measurement via {vercel && "Vercel "}{ga && "Google Analytics "}.
    <button className="p-2 underline" onClick={()=>{
      localStorage.setItem("metrics",active?"no":"yes");
      location.reload();
    }}>{active?"Withdraw consent":"Allow analytics"}</button>
    {active && vercel && <>
      <Script src="/_vercel/insights/script.js" data-disable-auto-track="1" />
      <Script src="/_vercel/speed-insights/script.js" />
    </>}
    {active && ga && <Script src={"https://www.googletagmanager.com/gtag/js?id="+id}/>}
  </div>;
}
