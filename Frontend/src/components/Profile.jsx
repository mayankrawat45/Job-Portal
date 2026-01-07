import React from 'react'
import Navbar from './shared/Navbar'
import { Avatar } from './ui/avatar'
import { AvatarImage } from '@radix-ui/react-avatar'

const Profile = () => {
  return (
    <div>
      <Navbar />
      <div className='max-w-7xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8'>
        <div className='flex items-center gap-4'>
          <Avatar className="h-20 w-20">
            <AvatarImage src='https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80' alt='profile' />
          </Avatar>
          <div>
            <h1>Full Name</h1>
            <p>Add your bio here</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
