import React from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'


const filterData=[
  {
    filterType:"Location",
    array:["Delhi NCR","Banglore","Hyderabad","Pune","Mumbai"]
  },
  {
    filterType:"Industry",
    array:["Frontend Developer","Backend Developer","FullStack Developer"]
  },
  {
    filterType:"Salary",
    array:["0-40k","42-1Lakh","1Lakh to 5Lakh"]
  },

]
const FilterCard = () => {
  return (
    <div className='w-full bg-white rounded-md p-3'>
      <h1 className='font-medium text-2xl'>Filter Jobs</h1>
      <hr className='mt-3' />
      <RadioGroup>
        {
          filterData.map((data,item)=>(
            <div className='my-2'>
              <h1 className='font-bold text-lg'>{data.filterType}</h1>
              {
                data.array.map((item,index)=>{
                  return (
                    <div className='flex items-center space-x-2 my-2'>
                      <RadioGroupItem value={item} id={index}/>
                      <Label id={index} className="cursor-pointer" >{item}</Label>
                    </div>
                  )
                })
              }
            </div>
          ))
        }
      </RadioGroup>
    </div>
  )
}

export default FilterCard
