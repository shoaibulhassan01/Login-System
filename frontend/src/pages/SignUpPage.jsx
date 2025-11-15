import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Input from '../components/Input';
import {User, Mail, Lock, Loader} from "lucide-react"
import { Link, useNavigate } from 'react-router-dom';
import PasswordStrengthMeter from '../components/PasswordStrengthMeter';
import { useAuthStore } from '../store/authStore';

const SignUpPage = () => {
    const [name, setName]  = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { signup, error, isLoading } =  useAuthStore()
    const navigate = useNavigate()

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            await signup(email, password, name)
            navigate("/verify-email")

        } catch (error) {
            console.log(error)
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='w-96 bg-gradient-to-r from-purple-950 via-purple-900 to-purple-950 backdrop-filter backdrop-blur-2xl rounded-2xl shadow-2xl'
        >
            <div className='p-8'>
                <h2 className='text-3xl font-bold mb-6 text-center bg-gradient-to-r from-white via-gray to-white text-transparent bg-clip-text'>
                    Create Account
                </h2>

                <form onSubmit={handleSignup}>
                    <Input 
                    icon={User}
                    type="text"
                    placeholder="Full name"
                    value={name}
                    onChange={(e)=> setName(e.target.value)}
                    />
                    <Input 
                    icon={Mail}
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e)=> setEmail(e.target.value)}
                    />
                    <Input 
                    icon={Lock}
                    type="password"
                    placeholder="Password"
                    value={password}s
                    onChange={(e)=> setPassword(e.target.value)}
                    />
                    {error && <p className='text-red-500 font-semibold mt-2'>{error}</p>}
                    {/* password strength meter */}
                <PasswordStrengthMeter password={password}/>
                <motion.button className='mt-5 w-full py-2 px-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white 
						font-bold rounded-lg shadow-lg hover:from-purple-600
						hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
						 focus:ring-offset-gray-900 transition duration-200'
                         whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
						type='submit'
                        disabled={isLoading}
                         > 
                         {isLoading ? <Loader   className='animate-spin mx-auto' size={24}/> : "Sign Up"}
                </motion.button>
                </form>
                
            </div>
            <div className='px-8 py-4 bg-gray-900 flex justify-center rounded-b-md bg-opacity-50'>
                <p className='text-sm text-gray-400'>
                    Already have an account?{""}
                    <Link to={"/login"} className='text-purple-400 hover:underline pl-1'>Login</Link>
                </p>
            </div>
        </motion.div>
    );
};

export default SignUpPage;
