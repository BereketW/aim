import React from 'react'

export default function Logo() {
  return (
    <div className='flex gap-4 min-w-[500px] absolute top-10 left-10  mx-auto  items-center justify-baseline'>
        <div className='flex  gap-2 items-center justify-center'>
            <div className='flex   gap-2 '>
                <div className='w-5  top-0 h-10   border-[#141414] border-2 rotate-[53deg] translate-x-2    '></div>
                <div className='w-5  top-0 h-10 z-10  bg-[#F5F2EE] border-[#141414] border-2'></div>
            </div>
            <div className='w-5 h-10 bg-inherit border-[#141414] border-2'></div>
        
            <div className='flex '>
                <div className='w-5 h-10 bg-inherit border-[#141414] border-2'></div>
                <div className='w-5 h-10 -rotate-[53deg]  bg-inherit border-[#141414] border-2'></div>
                <div className='w-5 h-10 rotate-[53deg]  bg-inherit border-[#141414] border-2'></div>
                <div className='w-5 h-10  bg-inherit border-[#141414] border-2'></div>
            </div>
        </div>
        <p className='font-bold leading-tight text-xl max-w-1/3'>AI Modernism Of Kharkiv [Ukraine]</p>
    </div>
  )
}
