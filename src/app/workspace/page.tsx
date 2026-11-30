import Workspace from "../../components/Workspace";
export const metadata={title:"My Business Workspace",robots:{index:false,follow:true}};
export default function Page(){return <><div className="pageIntro"><h1>My business workspace</h1><p>Saved scenarios and favorite tools stay in this browser profile. They are not synced or encrypted.</p></div><Workspace/></>}
