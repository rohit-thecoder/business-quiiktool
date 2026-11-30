"use client";
import {useState} from "react";
export default function Theme(){const [dark,setDark]=useState(false);return <button className="secondary theme" aria-label="Toggle color theme" aria-pressed={dark} onClick={()=>{const next=!dark;document.documentElement.dataset.theme=next?"dark":"light";setDark(next)}}>{dark?"☀":"☾"}</button>}
