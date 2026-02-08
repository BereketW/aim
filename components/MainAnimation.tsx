"use client";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React from 'react'

export default function MainAnimation() {
    useGSAP(() => {
    
        // GSAP animation code can be added here
        gsap.to("#main-animation", {
            scale: 0.5,
            y: "50%",
            // x: "-100",
            scrollTrigger:{
                trigger: "#text-wrapper",
                start: "top bottom",
                end:"center center",
                scrub: true,
                markers: true
                
            },
            ease:'power1'


        });
        gsap.to("#box-1", {
            rotate: 0,
            x: 500,
            ease:
            "power1",
            scrollTrigger:{
                trigger: "#text-wrapper",
                start: "tob bottom",
                end: "center center",
                scrub: true,
                markers: true,
            }
        })
         gsap.to("#box-2", {
            rotate: -90,
            // x: 750,
            x: -350,
            y: 125,
            ease:
            "power1",
            scrollTrigger:{
                trigger: "#text-wrapper",
                start: "tob bottom",
                end: "bottom bottom",
                scrub: true,
                markers: true,
            }
        })
         gsap.to("#box-3", {
            // rotate: 0,
            x: -250,
            ease:
            "power1",
            scrollTrigger:{
                trigger: "#text-wrapper",
                start: "tob bottom",
                end: "center center",
                scrub: true,
                markers: true,
            }
        })
         gsap.to("#box-5", {
            rotate: -180,
            y: -500,
            x: -265,
            ease:
            "power1",
            scrollTrigger:{
                trigger: "#text-wrapper",
                start: "tob bottom",
                end: "center center",
                scrub: true,
                markers: true,
            }
        })
         gsap.to("#box-6", {
            // rotate: -90,
            rotate: 180,
            y: 0,
            x: -250, 
            ease:
            "power1",
            scrollTrigger:{
                trigger: "#text-wrapper",
                start: "tob bottom",
                end: "center center",
                scrub: true,
                markers: true,
            }
        })
          gsap.to("#box-4", {
            rotate: 90,
            y: 125,
            x: 875, 
            ease:
            "power1",
            scrollTrigger:{
                trigger: "#text-wrapper",
                start: "tob bottom",
                end: "center center",
                scrub: true,
                markers: true,
            }
        })
          gsap.to("#box-7", {
            rotate: -180,
            // y: -125,
            y:0,
            x: -250, 
            ease:
            "power1",
            scrollTrigger:{
                trigger: "#text-wrapper",
                start: "tob bottom",
                end: "center center",
                scrub: true,
                markers: true,
            }
        })
        gsap.to("#box-1",{
            scrollTrigger:{
                trigger: "#text-wrapper-2",
                start: "top bottom",
                end: "center center",
                scrub: true,
                markers: true,
            },
            x: 300
        })
        gsap.to("#box-2", {
            scrollTrigger:{
                trigger:"#text-wrapper-2",
                start:"top bottom",
                end: "center center",
                scrub: true,
            
            },
         rotate: 0,
         y:0,
         x:0
        })
         gsap.to("#box-5", {
            scrollTrigger:{
                trigger:"#text-wrapper-2",
                start:"top bottom",
                end: "center center",
                scrub: true,
            
            },
        //  rotate: 0,
         y:0,
        //  x:0
        })
         gsap.to("#box-4", {
            scrollTrigger:{
                trigger:"#text-wrapper-2",
                start:"top bottom",
                end: "center center",
                scrub: true,
            
            },
         rotate: 0,
         y:0,
        })
        
        
    });
  return (
    <div id="main-animation" className='flex border border-red-300  sticky top-10 justify-center my-10 gap-4 items-center'>
        <div className='flex   gap-2 '>
            <div id='box-1' className='w-[250px]  top-0 h-[500px] bg-[#141414] rotate-53 translate-x-2      '></div>
            <div id='box-2' className='w-[250px]  top-0 h-[500px] bg-[#141414]'></div>
        </div>
        <div id="box-3" className='w-[250px] h-[500px] bg-[#141414]'></div>
        
        <div className='flex '>
            <div id='box-4' className='w-[250px] h-[500px] bg-[#141414]'></div>
            <div id='box-5' className='w-[250px] h-[500px] -rotate-[53deg]  bg-[#141414]'></div>
            <div id='box-6' className='w-[250px] h-[500px] rotate-[53deg]  bg-[#141414]'></div>
            <div id="box-7" className='w-[250px] h-[500px]  bg-[#141414]'></div>
        </div>
    </div>
  )
}
