import {Icon} from "../../components/Visuals";
import Directory from "../../components/Directory";
export const metadata={title:"All Small Business Tools",description:"Browse free small business calculators and document generators.",alternates:{canonical:"/tools/"}};
export default function Page(){return <><div className="pageIntro toolIntro" data-tone="blue"><div className="cardGrid"/><Icon name="grid" className="introWatermark" size={150}/><span className="toolIcon"><Icon name="grid" size={30}/></span><div><div className="eyebrow">TOOL DIRECTORY</div><h1>All business tools</h1><p>Choose a calculator or create a professional document using your own numbers.</p></div></div><Directory/></>}
