"use client";

import Logo from "@/components/Logo";
import MainAnimation from "@/components/MainAnimation";
import Navbar from "@/components/Navbar";
import Separator from "@/components/Separator";
import TextWrapper from "@/components/TextWrapper";
import BottomLargeComponent from "@/components/BottomLargeComponent";
import  Image from "next/image";
import Link from "next/link";
import { useGSAP } from '@gsap/react';
import {gsap} from 'gsap';
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollSmoother, ScrollTrigger)
export default function Home() {
// useGSAP(() => {
//     ScrollSmoother.create({
//       // wrapper: "#smooth-wrapper",
//       // content: "#smooth-content",
//       smooth: 1,
//       effects: true,
//       // smoothTouch: 0.1,
//     });
//   });
  
  return (
    <div id="smooth-wrapper" className="">
      {/* <header className="max-w-7xl flex items-center justify-between text-black border border-black/10 p-6 rounded-xl mx-auto my-10">
        <h1 className="text-4xl font-bold">
          Broken Code
        </h1>
        <nav>
          <ul className="flex items-center justify-center gap-4">
            <li className="text-base letter-spacing-1"><Link href={"#"}> Home</Link></li>
            <li className="text-base letter-spacing-1"><Link href={"#"}> About</Link></li>
            <li className="text-base letter-spacing-1"><Link href={"#"}> Contact</Link></li>
            <li className="text-base letter-spacing-1"><Link href={"#"}> Projects</Link></li>
          </ul>
        </nav>
      </header> */}
      <div className="mx-10  " id="smooth-content">
        <Logo />
        <MainAnimation />
        <Separator/>
        <Navbar/>
        <TextWrapper/>
        <BottomLargeComponent/>
      </div>
    </div>
  );
}
