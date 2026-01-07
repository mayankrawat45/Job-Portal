import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '@/redux/slice/authSlice'
import { Loader } from 'lucide-react'


const Signup = () => {
    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        role: "",
        password: "",
        file: null
    })
    const {loading}=useSelector(state=>state.auth);
    const navigate = useNavigate();
    const dispatch=useDispatch();
    const changeEventhandler = (e) => {
        if (e.target.type == "file") { setInput({ ...input, [e.target.name]: e.target.files[0] }) } else {

            setInput({ ...input, [e.target.name]: e.target.value })
        }
    }

    const handlesubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("fullname", input.fullname)
        formData.append("email", input.email)
        formData.append("password", input.password)
        formData.append("phoneNumber", input.phoneNumber)
        formData.append("role", input.role)
        if (input.file) {
            formData.append("file", input.file)
        }
        try {
            dispatch(setLoading(true));
            const res = await axios.post('http://localhost:8000/api/v1/user/register', formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                withCredentials: true,
            })
            if (res.data.success) {
                navigate('/login')
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log(error)
        }finally{
            dispatch(setLoading(false));
        }
    }

    return (
        <div>
            <Navbar />
            <div className='flex items-center justify-center max-w-7xl mx-auto'>
                <form action="" onSubmit={handlesubmit} className='w-1/2 border border-gray-200 rounded-md p-4 my-10' >
                    <h1 className='font-bold text-xl mb-5'>Signup</h1>
                    <div className='my-2'>
                        <Label>Full Name</Label>
                        <Input
                            type="text"
                            value={input.fullname}
                            name="fullname"
                            onChange={changeEventhandler}
                            placeholder="Jhon Doe"
                        />
                    </div>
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
                        <Label>Phone no</Label>
                        <Input
                            type="tel"
                            value={input.phoneNumber}
                            name="phoneNumber"
                            onChange={changeEventhandler}
                            placeholder="+91 98765 43210"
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
                        <div className='flex items-center gap-2'>
                            <Label htmlFor="profile">Profile</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                name="file"
                                id="profile"
                                className="cursor-pointer"
                                onChange={changeEventhandler}
                            />
                        </div>
                    </div>
                    {
                        loading ? <Button className="w-full my-2"><Loader className=' mr-2 animate-spin' />Please wait</Button> : <Button type="submit" className="w-full my-2 " >Sign in</Button>
                    }
                    <span className='text-sm'>Already have an account? <Link to="/login" className='text-blue-600' >login</Link> </span>
                </form>
            </div>
        </div>
    )
}

export default Signup
