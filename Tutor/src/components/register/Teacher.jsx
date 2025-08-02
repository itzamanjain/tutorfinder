import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'


function Teacher() {
    const [formdata , setformdata] = useState({
        subject:'',
        batchtime:'',
        qualification:'',
        experience:'',
        thumbnail:null

})
const navigator = useNavigate()
const [message , setmessage] = useState('')
const handlechanges = (e) => {
    const {name , value , files} = e.target
    if(name === "thumbnail"){
        setformdata({...formdata , thumbnail:files[0]})
    }
    else{
        setformdata({...formdata , [name] : value})
    }
} 

const handlesubmit = async(e) => {
    e.preventDefault()

    try{
        const token = JSON.parse(localStorage.getItem("token"))

        if(!token){
            setmessage('no token found plzz login')
            return
        }
        


        const formdatasend = new FormData()
        formdatasend.append('subject' , formdata.subject)
        formdatasend.append('batchtime' , formdata.batchtime)
        formdatasend.append('qualification' , formdata.qualification)
        formdatasend.append('experience' , formdata.experience)
        formdatasend.append('thumbnail' , formdata.thumbnail)
        const res = await axios.post('http://localhost:8000/user/teacher' , formdatasend , {
            headers:{
                'Content-Type' : 'multipart/form-data',
                'Authorization' : `Bearer ${token}`
            },
            withCredentials:true
        }) 
       console.log(token)


        navigator('/home')
        console.log(res.data.teacher || "Submit successfully")
        setmessage(res.data.teacher || 'submit successfully')
        

     

    }
    catch(error){
        console.log(error.response?.data?.message || 'submit error')
        setmessage(error.response?.data?.message || "Submit error")

    }
}
  return (
    <div>
        <div>
        <form onSubmit={handlesubmit} className='absolute inset-0 mt-24 flex  justify-center item-start z-20 p-4 '>
            
            
            <motion.div
            initial={{scale:0 , opacity:0}}
            animate={{scale:1 , opacity:1}}
            transition={{type:'spring' , stiffness:20}}
            
            className=' space-y-10 bg-white/20 mt-[-2rem] h-full max-h-xl max-h-xl  w-full max-w-2xl p-10 rounded-lg bg-blur-sm shadow-xl'>
                
            <div className='flex  justify-center mt-20'>
                
        <input type='file'
         name='thumbnail'
          accept='image/*'
           onChange={handlechanges} 
           className='bg-white/20  w-full max-w-sm  rounded-xl p-2 text-sm' />
        </div>
        <div className='flex flex-col sm:flex-row item-start sm:item-center gap-2 '>
            <label className='text-lg font-semibold w-24'>Subject : </label>
        <input type='text' name='subject' value={formdata.subject} onChange={handlechanges} placeholder='subject' className='bg-black/20 mr-[10rem] h-10 w-[16rem] rounded-xl'/>
        </div>
        <div className='flex flex-col sm:flex-row item-start sm:item-center gap-2'>
           <label className='text-lg font-semibold w-24'>Experience : </label>
        <input type='text' name='experience' value={formdata.experience} onChange={handlechanges} placeholder='experience' className='bg-black/10  h-10  w-full sm:w-[16rem] rounded-xl p-3' />
        </div>
        <div className='flex flex-col sm:flex-row item-start sm:item-center gap-2'>    
            <label className='text-lg font-semibold w-24'>Qualification : </label>
          <input type='text' name='qualification' value={formdata.qualification} onChange={handlechanges} placeholder='qualification' className='bg-black/20 mr-[10rem] rounded-xl h-10 w-[16rem]' />
          </div>
          <div className='flex flex-col sm:flex-row item-start sm:item-center gap-2'>
             <label className='text-lg font-semibold w-24'>Batchtime : </label>
        <input type='time' name='batchtime' value={formdata.batchtime} onChange={handlechanges} placeholder='batchtime' className='bg-black/20 mr-[10rem] rounded-xl h-10 w-[16rem]' />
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
      
    </div>
  )
}

export default Teacher
