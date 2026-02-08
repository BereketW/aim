import { Superscript } from 'lucide-react'
import React from 'react'

export default function TextWrapper() {
  return (
   
        // <div  className=' border flex flex-col items-end justify-end' >
        <>
            <div  id="text-wrapper" className='min-h-screen  flex justify-end flex-col border border-red-300  space-x-0.5'>
                <p>
                  <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px]'>This AI experiment delves into a</span>
                  <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px] '>contemporary reimagining of the Kharkiv</span>
                  <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px] ml-4'>Modernism<sup className='tracking-normal leading-0 font-light '>[*]</sup> movement from 1910 to</span>
                  <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px]'>1930. Drawing inspiration from the avant-</span>
                  <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px]'>garde artists and intellectuals of that era,</span>
                  <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px]'>we employ cutting-edge artificial<sup>[**]</sup></span>
                  <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px] ml-4'>intelligence techniques to reinterpret and</span>
                  <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px]'>garde artists and intellectuals of that era,</span>
                  <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px]'>revive their visionary ideas.</span>
                </p>
            </div>
            <div id="text-wrapper-2" className='mt-10'><span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px]'>By leveraging modern technology, we<sup className=''>[***]</sup></span>
        <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px]'>aim to uncover new perspectives on the</span>
        <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px]'>artistic, architectural, and cultural legacy</span>
        <span className='font-medium text-[5.5em] leading-[102.95px] tracking-[-3.373px]'>of Kharkiv Modernism.</span></div>
        </>
        
    
  )
}
