import React from 'react'
import { Button } from './ui/button'
import {  Bookmark } from 'lucide-react'
import { Avatar, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'

const Job = () => {
  return (
    <div className='p-5 rounded-xl shadow-lg bg-white border border-gray-300'>
      <div className='flex justify-between items-center'>
      <p className='text-sm text-gray-500'>2 days ago</p>
      <Button variant="outline" className="rounded-full" size="icon"><Bookmark/></Button>
      </div>
      <div className='flex items-center gap-2 my-2'>
         <Button>
        <Avatar>
          <AvatarImage src="data:image/jpeg;base64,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" />
        </Avatar>
      </Button>
      <div>
        <h1 className='font-medium text-lg'>Company Name</h1>
        <p className='text-sm text-gray-500'>India</p>
      </div>
      </div>
      <div>
        <h2 className='font-bold text-lg my-2'>Title</h2>
        <p className='text-sm text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis quam laborum, quos reiciendis nostrum suscipit nulla repudiandae voluptate sed incidunt dolorum placeat rem.</p>
      </div>
      <div className='flex items-center gap-4 mt-4'>
        <Badge variant={"ghost"} className={'font-bold text-blue-700'}>12 Positions</Badge>
        <Badge variant={"ghost"} className={'font-bold text-red-700'}>Part-time</Badge>
        <Badge variant={"ghost"} className={'font-bold text-violet-700'}>24 LPA</Badge>
      </div>
      <div className='mt-4 flex items-center gap-4' >
        <Button variant="outline">Details</Button>
        <Button className="bg-[#5A7ACD] hover:bg-[#244fba]">Save for later</Button>
      </div> 
    </div>
  )
}

export default Job
