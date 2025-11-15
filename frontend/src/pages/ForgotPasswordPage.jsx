import React from 'react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import {useAuthStore} from '../store/authStore'
import {ArrowLeft, Mail} from 'lucide-react'
import Input from '../components/Input'
import { Link } from 'react-router-dom'

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState('');

  const {isLoading, forgotPassword} = useAuthStore()
  const handleSubmit = async (e) => {
    e.preventDefault();
    await forgotPassword(email);
    setIsSubmitted(true);
  }
  return (
    
      <motion.div
      initial={{opacity:0, y:20}}
      animate={{opacity:1, y:0}}
      transition={{duration:0.5, ease: 'easeInOut'}}
      className=' w-96 bg-gray-800 bg-opacity-50 backdrop-filter backdrop-overflow-hidden  rounded-lg'
      >
        <div className='p-8'>
          <h2 className='text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-text-transparent bg-clip-text'>
            Forgot Password
          </h2>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit}>
              <p className='text-gray-300 mb-6 text-center'>Enter your email address ans we will send you a email to change password.</p>
              <Input
              icon={Mail}
              type='email'
              placeholder='Email Address'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              />
              <button type='submit' className='w-full  bg-gradient-to-r from-purple-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white font-bold py-3 rounded-lg'>
                {isLoading? 'Loading...' : 'Send Reset Link'}
              </button>
            
            </form>
          ) : (<div className='text-center'>
						<motion.div
							initial={{ scale: 0 }}
							animate={{ scale: 1 }}
							transition={{ type: "spring", stiffness: 500, damping: 30 }}
							className='w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4'
						>
							<Mail className='h-8 w-8 text-white' />
						</motion.div>
						<p className='text-gray-300 mb-6'>
							If an account exists for {email}, you will receive a password reset link shortly.
						</p>
					</div>)}
        </div>
        <div>
          <p className='text-gray-300 px-8 py-4 justify-center flex bg-purple-950'>
            <Link to='/login' className='text-sm text-white-400 hover:underline flex items-center'>
            <ArrowLeft className='h-4 w-4 mr-2'/> Back to Login
            </Link>
          </p>
        </div>
      </motion.div>
   
    
  )
}

export default ForgotPasswordPage