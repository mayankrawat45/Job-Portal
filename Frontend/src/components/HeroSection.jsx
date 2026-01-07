import { Search } from 'lucide-react'
import React from 'react'
import { Button } from './ui/button'

const HeroSection = () => {
  return (
    <div className='text-center'>
      <div className='flex flex-col gap-5 my-10 '>
        <h2 className='mx-auto px-4 py-2 w-fit rounded-full bg-gray-100 text-red-600 font-medium'>No 1 job hunt website</h2>
        <h1 className='text-5xl font-bold'>Search ,Apply & <br />Get your <span className='text-[#5A7ACD]'>Dream Job</span></h1>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempora officia molestiae magni officiis nostrum aliquid odit ut recusandae enim itaque.</p>
        <div className='flex w-[30%] shadow  pl-3 rounded-full items-center gap-4 mx-auto '>
            <input
            type="text"
            placeholder='Find your dream jobs'
            className='outline-none border-none w-full' />
            <Button className="rounded-r-full bg-[#5A7ACD] hover:bg-[#244fba]">
                <Search className=''/>
            </Button>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
