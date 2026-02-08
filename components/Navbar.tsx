import { ArrowDown } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function Navbar() {
  return (
    <div className='my-5'>
        <nav className='flex  items-center justify-between'>
            <h1 className='text-xl'>AI Modernism of Kharkiv [Ukraine]</h1>
            <ul className='flex items-center gap-2'>
                <li className='hover:opacity-55 text-xl transition-all duration-200'><Link href={"#"}>Index</Link></li>
                <div>/</div>
                <li className='hover:opacity-55 text-xl transition-all duration-200'><Link href={"#"}>Experiment</Link></li>
                <div>/</div>

                <li className='hover:opacity-55 text-xl transition-all duration-200'><Link href={"#"}>About</Link></li>
            </ul>
                <Link href={"#"} className='hover:opacity-55 text-xl transition-all duration-200'>[Gallery]</Link>
                <h1 className='text-xl'>Obys Agency ©2025</h1>

        </nav>
        <section className='flex border-t border-b border-black my-3 min-h-[500px] w-full items-end '>
            <div className='w-1/3 '>
                <div className='flex  items-start mb-10 gap-10'>
                    <h1 className='text-xl'>Modernists: </h1>
                    <ul className='text-xl'>
                        <li>E01: Anatol Petrytskiy</li>


                        <li>E02: Vasyl Ermilov</li>
                        <li>E03: Oleksandr Khvostenko-Khvostov</li>

                        <li>E04: Borys Kosarev</li>
                        <li>E05: Vadym Meller</li>
                    </ul>
                </div>
            </div>
            <div className='w-2/3 flex items-end justify-between h-[500px]   border-l  '>
            <h1 className='text-7xl ml-10 mb-10 font-bold w-[390px]'><span>AIM—</span><br/>
AI Modernism
Of Kharkiv</h1>
           <button className='flex cursor-pointer items-center gap-2 text-xl mb-10'>Scroll to Explore <ArrowDown className='animate-bounce font-extralight' /> </button>
            </div>
        </section>
    </div>
  )
}
