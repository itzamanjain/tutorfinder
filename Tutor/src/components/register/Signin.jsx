import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function Signin() {
    const [formdata , setformdata] = useState({
        username:'',
        email:'',
        password:''
    })
    const [message , setmessage] = useState('')
    const navigator = useNavigate()

    const handlechanges = (e) => {
        setformdata({...formdata , [e.target.name]: e.target.value})
    }

    const handlesubmit = async(e) => {
        e.preventDefault()
        
        try{
            const res = await axios.post('http://localhost:8000/user/signin' , formdata , {
                headers:{
                    'Content-Type' : 'application/json'
                },
                withCredentials:true
            })
            console.log(res.data.user , "login successfully")
            localStorage.setItem('loggedin' , 'true')
            setmessage("Login successfully")
setTimeout(() => {
  navigator('/watingpage')
}, 2000)

            localStorage.setItem("user" , JSON.stringify(res.data.user))
            const token = res.data.user.accesstoken
            localStorage.setItem("token" , token)
            console.log("token ", token)
            window.location.href = "/watingpage";
            
            


        }
        catch(error){
            console.log(error.response?.data?.message , "error message")
            setmessage(error.response?.data?.message || 'register error')
        }


    }
  return (
    <>
     <img src='/public/signin.png' className='h-screen w-screen object-cover mt-[-4rem]'/>
     <div className='h-screen w-screen bg-white/20 absolute inset-0 backdrop-blur-md'></div>
     
    <div>
        
        <form onSubmit={handlesubmit} className='absolute inset-0 mt-[10rem] flex justify-center items-start'>  
            <motion.div
            initial={{scale:0 , opacity:0}}
            animate={{scale:1 , opacity:1}}
            transition={{type:'spring' , stiffness:20}}
             className='space-y-10  bg-white/20 rounded-2xl  h-full p-6 mt-[-4rem] w-full max-w-xl'>

                <label className='ml-[7rem] mt-10 font-bold text-3xl'>Welcome In Tuter Finder</label>
                
            <div className='flex justify-center  mt-[10rem] gap-2'>
                 <label className=' text-lg mt-[7rem] font-semibold w-24'>Username :</label>
        <input type='text' name='username' onChange={handlechanges} value={formdata.username} placeholder='username'
        className='w-[16rem] mt-[7rem] mr-[2rem] rounded-lg'
        />
        </div>
        <div className='flex justify-center gap-2 '>
            <label className=' text-lg font-semibold w-24'>Email :</label>
        <input type='text' name='email' onChange={handlechanges} value={formdata.email} placeholder='email' className='w-[16rem] mr-[2rem] rounded-lg'/>
        </div>
        <div className='flex justify-center'>
            <label className=' text-lg font-semibold w-24'>Password :</label>
        <input type='text' name='password' onChange={handlechanges} value={formdata.password} placeholder='password'className='w-[16rem] mr-[2rem] rounded-lg'/>
        </div>
        <div className='flex justify-center'>

        <button type='submit' className='bg-purple-200 h-8 w-[6rem] rounded-lg hover:rounded-xl hover:bg-purple-400 ml-10'>Log in</button>
        </div>
        <div className='flex justify-center'>
       
        {message && (<p className='text-center text-xl font-semibold'>{message}</p>)}
        </div>
        </motion.div>
         </form>

      
    </div>
    </>
  )
}

export default Signin
