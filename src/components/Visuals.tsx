import type {ReactNode} from "react";
export type IconName="calculator"|"chart"|"receipt"|"briefcase"|"sparkle"|"search"|"arrow"|"check"|"shield"|"box"|"clock"|"target"|"book"|"grid"|"close"|"menu"|"chevron"|"info"|"lightbulb"|"layers"|"sun"|"moon"|"wallet";
const paths:Record<IconName,ReactNode>={
 calculator:<><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2m4 0h2M8 15h2m4 0h2M8 18h2m4 0h2"/></>,
 chart:<><path d="M3 3v18h18M7 15l5-5 4 3 5-7M16 6h5v5"/></>,
 receipt:<><path d="M5 3h14v18l-3-2-4 2-4-2-3 2zM8 8h8M8 12h8M8 16h4"/></>,
 briefcase:<><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2"/></>,
 sparkle:<><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5zM20 2v4m-2-2h4"/></>,
 search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
 arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,
 check:<path d="m5 12 4 4L19 6"/>,
 shield:<><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></>,
 box:<><path d="m12 3 9 5v9l-9 5-9-5V8zM3 8l9 5 9-5m-9 5v9M7.5 5.5l9 5"/></>,
 clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
 target:<><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
 book:<><path d="M12 5C9 3 5 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-6-1-9 1v15"/></>,
 grid:<><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
 close:<path d="m6 6 12 12M18 6 6 18"/>, menu:<path d="M4 6h16M4 12h16M4 18h16"/>,chevron:<path d="m9 6 6 6-6 6"/>,
 info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
 lightbulb:<><path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2Z"/></>,
 layers:<><path d="m12 3 10 6-10 6L2 9zM2 13l10 6 10-6M2 17l10 5 10-5"/></>,
 sun:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/></>,
 moon:<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>,
 wallet:<><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 8h18m-5 4h5v4h-5a2 2 0 0 1 0-4Z"/></>
};
export function Icon({name,className="",size=22}:{name:IconName;className?:string;size?:number}){return <svg aria-hidden="true" focusable="false" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>}
export function BrandMark(){return <svg aria-hidden="true" width="42" height="42" viewBox="0 0 48 48" fill="none"><rect x="1" y="1" width="46" height="46" rx="13" fill="#152b50"/><path d="M30.6 33.8a13 13 0 1 1 6.2-11.1" stroke="#fff" strokeWidth="4.2" strokeLinecap="round"/><path d="m26 26 10.5 10.5M31.4 27.4l5.1-5.1" stroke="#fb923c" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
export function categoryStyle(category:string):{icon:IconName;tone:string}{switch(category){case "Service pricing":return{icon:"calculator",tone:"orange"};case "Financial":return{icon:"chart",tone:"blue"};case "Documents":return{icon:"receipt",tone:"indigo"};case "Workforce":return{icon:"clock",tone:"green"};case "Marketing":return{icon:"target",tone:"orange"};case "Inventory":return{icon:"box",tone:"teal"};case "Freelance":return{icon:"briefcase",tone:"blue"};default:return{icon:"calculator",tone:"blue"}}}
