const items = ["Student records", "Attendance", "Examinations", "Fee management", "Staff records", "Financial tracking", "Role-based access"];
export default function TrustMarquee() {
 return <div aria-label="SchoolERP modules" className="group overflow-hidden border-y border-white/10 bg-[#0d1729] py-5">
  <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">{[0,1].map((copy)=><ul key={copy} aria-hidden={copy===1?true:undefined} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">{items.map((item)=><li key={`${copy}-${item}`} className="flex items-center gap-3 whitespace-nowrap text-sm font-semibold text-slate-300"><span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.8)]"/>{item}</li>)}</ul>)}</div>
 </div>;
}
