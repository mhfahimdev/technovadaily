import Link from "next/link";
import Image from "next/image";
import { directory } from "@/lib/tools";
import { types, pricing } from "@/lib/tool-options";
import { frame } from "@/lib/media";
import { archiveSeo } from "@/lib/seo";
import { indexable } from "@/lib/site";

export async function generateMetadata({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  const params = await searchParams;
  const read = (key:string) => typeof params[key] === "string" ? params[key] : "";
  const filtered = ["q", "category", "pricing", "platform"].some(key => read(key)) || read("sort") === "name";
  const seo = archiveSeo("/ai-tools", read("page") || undefined, (await directory()).length, undefined, 12);
  return {title:"AI tools directory", description:"Browse AI tools by category, pricing and platform.", alternates:{canonical:seo.canonical}, robots:filtered || seo.noindex || !indexable ? {index:false,follow:indexable} : undefined};
}

export default async function Directory({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  const params = await searchParams;
  const read = (key:string) => typeof params[key] === "string" ? params[key] : "";
  const all = await directory();
  const q = read("q").trim().slice(0,100);
  const category = read("category"), price = read("pricing"), platform = read("platform"), sort = read("sort");
  const tools = all.filter(t => (!category || category===t.category) && (!price || price===t.pricing)
    && (!platform || t.platforms?.includes(platform)) && (t.title+" "+t.excerpt).toLowerCase().includes(q.toLowerCase()));
  if (sort==="name") tools.sort((a,b)=>a.title.localeCompare(b.title));
  const pages = Math.ceil(tools.length/12);
  const page = Math.max(1,Math.min(pages,Math.floor(Number(read("page")))||1));
  const filters = {
    category: [...new Set([...types,...all.flatMap(t=>t.category?[t.category]:[])])].map(v=>[v,v]),
    pricing:Object.entries(pricing),
    platform:[...new Set(all.flatMap(t=>t.platforms??[]))].sort().map(v=>[v,v]),
    sort:[["newest","Newest"],["name","Name"]],
  };
  return <div className="space-y-8 py-10">
    <h1 className="text-4xl font-black">AI tools directory</h1>
    <form className="flex flex-wrap gap-3 [&_select]:max-w-full [&_select]:rounded-lg [&_select]:border [&_select]:bg-white [&_select]:p-2 [&_select]:text-slate-900 dark:[&_select]:border-slate-700 dark:[&_select]:bg-slate-900 dark:[&_select]:text-slate-100">
      <input name="q" aria-label="Search tools" placeholder="Search tools" maxLength={100} defaultValue={q} className="min-w-0 rounded-lg border border-slate-300 bg-white p-2 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"/>
      {Object.entries(filters).map(([key,options])=><select key={key} name={key} aria-label={key} defaultValue={read(key)}>
        {key!=="sort" && <option value="">Any {key}</option>}
        {options.map(([value,label])=><option key={value} value={value}>{label}</option>)}
      </select>)}
      <button className="rounded-full bg-blue-700 px-5 py-2 text-white">Apply</button>
      <Link className="p-2 underline" href="/ai-tools">Reset</Link>
    </form>
    {tools.some(t=>t.featured) && <section><h2 className="text-xl font-bold">Featured tools</h2>
      {tools.filter(t=>t.featured).slice(0,3).map(t=><Link className="mr-4 underline" key={t.slug} href={"/ai-tools/"+t.slug}>{t.title}</Link>)}</section>}
    {!tools.length && <p>{all.length ? "No matching tools. Try fewer filters." : "No tools published yet."} <Link className="underline" href="/category/ai-tools">Browse AI tools articles</Link></p>}
    <div className="grid gap-5 md:grid-cols-3">{tools.slice((page-1)*12,page*12).map(t=>{
      const logo=frame(t.logo,false);
      return <Link key={t.slug} href={"/ai-tools/"+t.slug} className="space-y-2 rounded-2xl border border-slate-300 p-5 hover:border-blue-600 dark:border-slate-700">
        {logo && <Image {...logo} alt={t.logo?.alt||""} className="h-12 w-12 object-contain"/>}
        <h2 className="text-xl font-bold">{t.title}</h2><p className="text-slate-600 dark:text-slate-300">{t.excerpt}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{[t.category,t.pricing && pricing[t.pricing],...(t.platforms??[])].filter(Boolean).join(" · ")}</p>
      </Link>;
    })}</div>
    <nav aria-label="Directory pages">{[page-1,page+1].filter(n=>n>0 && n<=pages).map(n=>
      <Link key={n} className="mr-5 underline" href={{pathname:"/ai-tools",query:{q,category,platform,pricing:price,sort,page:n}}}>{n<page?"Previous":"Next"}</Link>)}</nav>
  </div>;
}
