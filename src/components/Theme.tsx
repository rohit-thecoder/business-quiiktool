"use client";
import {useState} from "react";
import {Icon} from "./Visuals";
export default function Theme(){const [dark,setDark]=useState(false);return <button className="secondary theme" aria-label={dark?"Switch to light theme":"Switch to dark theme"} aria-pressed={dark} onClick={()=>{const next=!dark;document.documentElement.dataset.theme=next?"dark":"light";setDark(next)}}><Icon name={dark?"sun":"moon"} size={20}/></button>}
