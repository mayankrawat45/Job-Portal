import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading ,setUser} from '@/redux/slice/authSlice'
import { Loader } from 'lucide-react'
const Login = () => {
    const [input, setInput] = useState({
        email: "",
        role: "",
        password:""
    })
    const {loading}=useSelector(store=>store.auth);
    const navigate=useNavigate();
    const dispatch=useDispatch();
    const changeEventhandler = (e) => {
         setInput({ ...input, [e.target.name]: e.target.value })
    }
    const handlesubmit=async(e)=>{
            e.preventDefault();
            try {
                dispatch(setLoading(true))
                const res=await axios.post('http://localhost:8000/api/v1/user/login',input,{
                    headers:{
                        "Content-Type":"application/json"
                    },
                    withCredentials:true,
                })
                if(res.data.success){
                    dispatch(setUser(res.data.user))
                    navigate('/')
                    toast.success(res.data.message)
                }
            } catch (error) {
                console.log(error)
            }finally{
                dispatch(setLoading(false))
            }
        }
    return (
        <div>
            <Navbar />
            <div className='flex items-center justify-center max-w-7xl mx-auto'>
                <form onSubmit={handlesubmit} className='w-1/2 border border-gray-200 rounded-md p-4 my-10' >
                    <h1 className='font-bold text-xl mb-5'>Login</h1>
                    <div className='my-2'>
                        <Label>Email</Label>
                        <Input
                            type="email"
                            value={input.email}
                            name="email"
                            onChange={changeEventhandler}
                            placeholder="jhondoe@abc.com"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Password</Label>
                        <Input
                            type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventhandler}
                        />
                    </div>
                    <div className='flex items-center justify-between '>
                        <RadioGroup className="flex gap-5 my-4">
                            <div className="flex items-center space-x-2">
                                <Input
                                    type="radio"
                                    value="student"
                                    name="role"
                                    id="option-one"
                                    checked={input.role === "student"}
                                    onChange={changeEventhandler}
                                    className="cursor-pointer"
                                />
                                <Label htmlFor="option-one">Student</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Input
                                    type="radio"
                                    value="recruiter"
                                    name="role"
                                    id="option-two"
                                    checked={input.role === "recruiter"}
                                    onChange={changeEventhandler}
                                    className="cursor-pointer"
                                />
                                <Label htmlFor="option-two">Recruiter</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    {
                        loading ? <Button className="w-full my-2"><Loader className=' mr-2 animate-spin' />Please wait</Button> : <Button type="submit" className="w-full my-2 " >Login</Button>
                    }
                    
                    <span className='text-sm'>Don't have an account? <Link to="/signup" className='text-blue-600' >Sign up</Link> </span>
                </form>
            </div>
        </div>
    )
}

export default Login
