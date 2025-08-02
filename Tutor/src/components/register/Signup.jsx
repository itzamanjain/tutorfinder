import React from 'react'
import { useState , useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
function Signup() {
    const [formdata , setformdata] = useState({
        username:'',
        email:'',
        number:'',
        password:'',
        role:'',
        avatar:null
    })
    const [message , setmessage] = useState('')

    const navigator = useNavigate()

  
 

 

    const handlechanges = (e) => {
        const {name , value , files} = e.target

        if(name === 'avatar'){
            setformdata({...formdata , avatar:files[0]})
        }
        else{
            setformdata({...formdata , [name] : value})
        }
        
    }

    const handlesubmit = async(e) => {
        e.preventDefault()

        const formdatasend = new FormData()
        formdatasend.append('username' , formdata.username)
        formdatasend.append('email' , formdata.email)
        formdatasend.append('number' , formdata.number)
        formdatasend.append('password' , formdata.password)
        formdatasend.append('role' , formdata.role)
        formdatasend.append('avatar' , formdata.avatar) 



        try{
            const res = await axios.post('http://localhost:8000/user/signup' , formdatasend, {
                headers:{
                    'Content-Type' : 'multipart/form-data'
                },
                withCredentials:true
            })

            console.log(res.data.user || 'Register succcesfully')
            localStorage.setItem('user' , JSON.stringify(res.data.user))
            localStorage.setItem('token' , JSON.stringify(res.data.accesstoken))
            localStorage.setItem('loggedin' , 'true')
            setmessage(res.data.user || 'Register successfully')
            

            if(formdata.role === 'teacher'){
                navigator('/teacher')
            }
            else{
                navigator("/home")
            }
        }
        catch(error){
           
    console.log(error.response?.data?.message || 'register error')
    setmessage(error.response?.data?.message || 'register error')
    


        }
    }
  return (
    <>
     <img src='/public/imagecopy1.png' className='h-screen w-screen object-cover mt-[-4rem]' />
        <div className='bg-white/30 h-screen absolute inset-0  z-10 '></div>
  
       


<div>
        <form onSubmit={handlesubmit} className='absolute inset-0 mt-24 flex  justify-center item-start z-20 p-4 '>
            
            
            <motion.div
            initial={{scale:0 , opacity:0}}
            animate={{scale:1 , opacity:1}}
            transition={{type:'spring' , stiffness:20}}
            
            className=' space-y-10 bg-white/20 mt-[-2rem] h-full max-h-xl max-h-xl  w-full max-w-2xl p-10 rounded-lg bg-blur-sm shadow-xl'>
                
            <div className='flex  justify-center mt-20'>
                
        <input type='file'
         name='avatar'
          accept='image/*'
           onChange={handlechanges} 
           className='bg-white/20  w-full max-w-sm  rounded-xl p-2 text-sm' />
        </div>
        <div className='flex flex-col sm:flex-row item-start sm:item-center gap-2 '>
            <label className='text-lg font-semibold w-24'>Username : </label>
        <input type='text' name='username' value={formdata.username} onChange={handlechanges} placeholder='username' className='bg-black/20 mr-[10rem] h-10 w-[16rem] rounded-xl'/>
        </div>
        <div className='flex flex-col sm:flex-row item-start sm:item-center gap-2'>
           <label className='text-lg font-semibold w-24'>Email : </label>
        <input type='text' name='email' value={formdata.email} onChange={handlechanges} placeholder='email' className='bg-black/10  h-10 w-[16rem] w-full sm:w-[16rem] rounded-xl p-3' />
        </div>
        <div className='flex flex-col sm:flex-row item-start sm:item-center gap-2'>    
            <label className='text-lg font-semibold w-24'>Number : </label>
          <input type='text' name='number' value={formdata.number} onChange={handlechanges} placeholder='number' className='bg-black/20 mr-[10rem] rounded-xl h-10 w-[16rem]' />
          </div>
          <div className='flex flex-col sm:flex-row item-start sm:item-center gap-2'>
             <label className='text-lg font-semibold w-24'>Password : </label>
        <input type='text' name='password' value={formdata.password} onChange={handlechanges} placeholder='password' className='bg-black/20 mr-[10rem] rounded-xl h-10 w-[16rem]' />
        </div>
        <div className='flex  justify-center'>
        
       <select
  name='role'
  value={formdata.role}
  onChange={handlechanges}
  className='bg-purple-200 h-10 w-24 rounded-lg hover:rounded-xl hover:bg-purple-300'
>
  <option value="">Select role</option>
  <option value="teacher">Teacher</option>
  <option value="student">Student</option>
</select>

        </div>
        <div className='flex  justify-center'>
        
        <button type='submit'  className='bg-purple-200 h-10 w-24 rounded-lg hover:rounded-xl hover:bg-purple-300'>sign up</button>
        </div>

        
        <div className='flex  justify-center'>
        
        {message && (<p className='text-black'>{message}</p>)}
        </div>
        </motion.div>
        </form>

        
        </div>

  </>


      

    
  )
}

export default Signup
