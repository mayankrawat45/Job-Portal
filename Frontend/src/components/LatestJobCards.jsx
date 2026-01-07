import React from 'react'
import { Badge } from './ui/badge'


const LatestJobCards = () => {
  return (
    <div className='p-5 rounded-2xl shadow-xl bg-white border border-gray-100 cursor-pointer'>
      <div>
        <h1 className='text-lg font-medium'>Company Name</h1>
        <p className='text-sm text-gray-500'>India</p>
      </div>
      <div>
        <h1 className='text-lg font-bold my-4'>Job Title</h1>
        <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
      </div>
      <div className='flex items-center gap-4 mt-4'>
        <Badge variant={"ghost"} className={'font-bold text-blue-700'}>12 Positions</Badge>
        <Badge variant={"ghost"} className={'font-bold text-red-700'}>Part-time</Badge>
        <Badge variant={"ghost"} className={'font-bold text-violet-700'}>24 LPA</Badge>
      </div>
    </div>
  )
}

export default LatestJobCards
