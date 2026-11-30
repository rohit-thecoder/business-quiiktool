import Link from "next/link";
import type {Metadata} from "next";
import type {ReactNode} from "react";
import Navigation from "../components/Navigation";
import "@fontsource-variable/google-sans-flex";
import {site} from "../lib/site";
import "./globals.css";
export const metadata:Metadata={metadataBase:new URL(site),title:{default:"Free Small Business Calculators & Pricing Tools | QuiikTool Business",template:"%s | QuiikTool Business"},description:"Free browser-based business pricing, financial calculators and professional document generators for US small businesses.",applicationName:"QuiikTool Business",verification:{google:process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION||undefined,other:process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?{"msvalidate.01":process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION}:undefined},openGraph:{siteName:"QuiikTool Business",locale:"en_US",type:"website"},twitter:{card:"summary"}};
export default function Layout({children}:{children:ReactNode}){return <html lang="en-US"><body><a className="skip" href="#main">Skip to content</a><Navigation/><main id="main" className="container">{children}</main><footer><div className="container footer"><div><strong>QuiikTool Business</strong><p>Practical business decisions, powered by your numbers.</p><a href="https://quiiktool.com/">Main QuiikTool website ↗</a></div><div><Link href="/about/">About</Link><Link href="/privacy-policy/">Privacy policy</Link><Link href="/terms/">Terms</Link><Link href="/disclaimer/">Disclaimer</Link><Link href="/editorial-policy/">Editorial policy</Link><Link href="/accessibility/">Accessibility</Link><Link href="/contact/">Contact</Link></div></div></footer></body></html>}
