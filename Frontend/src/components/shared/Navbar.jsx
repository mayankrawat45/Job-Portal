import React from 'react'
import { Avatar, AvatarImage } from '../ui/avatar'
import { Popover, PopoverTrigger } from '../ui/popover'
import { PopoverContent } from '@radix-ui/react-popover'
import { LogOut, User } from 'lucide-react'
import { Button } from '../ui/button'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Navbar = () => {
    const {user}=useSelector(state=>state.auth);
    return (
        <div className='bg-white'>
            <div className='flex items-center justify-between mx-auto max-w-7xl'>
                <div>
                    <h1 className='text-2xl font-bold'>Job <span className='text-red-500'>Portal</span></h1>
                </div>
                <div className='flex gap-12'>
                    <ul className='flex font-medium items-center justify-center gap-5'>
                        <Link to={"/"}><li>Home</li></Link>
                        <Link to={"/jobs"}><li>Jobs</li></Link>
                        <Link to={"/browse"}><li>Browse</li></Link>
                    </ul>
                    {
                        !user ? (
                            <div className='flex gap-2'>
                                <Link to="/login" ><Button variant="outline">Login</Button></Link>
                                <Link to="/signup" ><Button className="bg-[#5A7ACD] hover:bg-[#244fba]" >Signup</Button></Link>
                            </div>
                        ):(
                            <Popover >
                        <PopoverTrigger asChild>
                            <Avatar className="cursor-pointer" >
                                <AvatarImage src="https:github.com/shadcn.png" alt="github" />
                            </Avatar>
                        </PopoverTrigger>
                        <PopoverContent className='w-80 border-[2px] mt-5 rounded-xl'>
                            <div className='flex gap-4 px-5 mb-5  items-center mt-3'>
                                <Avatar className="cursor-pointer" >
                                    <AvatarImage src="https:github.com/shadcn.png" alt="github" />
                                </Avatar>
                                <div>
                                    <h4 className='font-medium '>Rawat Mern Stack</h4>
                                    <p className='text-sm text-muted-foreground'>Lorem, ipsum dolor sit amet </p>
                                </div>
                            </div>
                            <div className='px-5 mb-4'>
                                <div className='flex gap-4 items-center'>
                                    <User />
                                    <Button variant="link"><Link to={'/profile'}>View Profile</Link></Button>
                                </div>
                                <div className='flex gap-4 items-center'>
                                    <LogOut />
                                    <Button variant="link">Logout</Button>
                                </div>
                            </div>
                        </PopoverContent>
                    </Popover>
                        )
                    }
                    
                </div>
            </div>
        </div>
    )
}

export default Navbar
