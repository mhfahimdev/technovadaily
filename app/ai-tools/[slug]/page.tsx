import {notFound} from "next/navigation";
import Link from "next/link";
import ArticleBody, {Figure} from "@/components/ArticleBody";
import {directory} from "@/lib/tools";
import {pricing} from "@/lib/tool-options";
import {external} from "@/lib/media";

type Props = {params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props) {
  const {slug}=await params;
  const [tool]=await directory(slug);
  if (!tool) notFound();
  const title=tool.seo?.title||tool.title, description=tool.seo?.description||tool.excerpt;
  return {title,description,alternates:{canonical:"/ai-tools/"+slug},openGraph:{title,description,url:"/ai-tools/"+slug},twitter:{card:"summary",title,description}};
}
export default async function Detail({params}:Props) {
  const {slug}=await params;
  const [tool]=await directory(slug);
  if (!tool) notFound();
  const related=(await directory()).filter(t=>t.slug!==slug && t.category && t.category===tool.category).slice(0,3);
  const url=external(tool.website);
  return <article className="mx-auto max-w-3xl space-y-6 py-10">
    <Link href="/ai-tools" className="underline">AI tools directory</Link>
    {tool.logo && <div className="max-w-24"><Figure image={tool.logo}/></div>}
    <h1 className="text-4xl font-black">{tool.title}</h1>
    <p>{tool.excerpt}</p><p>{[tool.category,tool.pricing && pricing[tool.pricing],...(tool.platforms??[])].filter(Boolean).join(" · ")}</p>
    {tool.verified && <p>Last verified {tool.verified}</p>}
    {tool.disclosure && <p>{tool.disclosure}</p>}
    {url && <a data-tool className="inline-block rounded-full bg-blue-700 px-5 py-3 text-white" rel={tool.disclosure?"sponsored noopener noreferrer":"noopener noreferrer"} href={url}>Official website</a>}
    {Object.entries({Features:tool.features,Pros:tool.pros,Cons:tool.cons,"Use cases":tool.useCases}).map(([title,list])=>list?.length ?
      <section key={title}><h2 className="text-xl font-bold">{title}</h2><ul className="list-disc pl-5">{list.map(item=><li key={item}>{item}</li>)}</ul></section>:null)}
    <ArticleBody body={tool.body}/>
    {!!related.length && <section><h2 className="font-bold">Related tools</h2>{related.map(t=><Link className="block underline" key={t.slug} href={"/ai-tools/"+t.slug}>{t.title}</Link>)}</section>}
  </article>;
}
