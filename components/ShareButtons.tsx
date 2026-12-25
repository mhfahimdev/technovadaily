export default function ShareButtons({ title, url }: { title: string; url: string }) {
  const text = encodeURIComponent(title);
  const link = encodeURIComponent(url);
  const items = [
    ["X", `https://twitter.com/intent/tweet?text=${text}&url=${link}`],
    ["WhatsApp", `https://wa.me/?text=${text}%20${link}`],
    ["Telegram", `https://t.me/share/url?url=${link}&text=${text}`],
    ["Email", `mailto:?subject=${text}&body=${link}`],
  ];
  return (
    <div className="mt-10 flex flex-wrap items-center gap-2">
      <span className="font-bold">Share:</span>
      {items.map(([label, href]) => (
        <a data-share key={label} href={href} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-300 dark:border-slate-700">{label}</a>
      ))}
    </div>
  );
}
