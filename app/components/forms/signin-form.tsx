'use client'

import React from 'react'
import { FaRegEnvelope } from 'react-icons/fa'
import { MdLockOutline } from 'react-icons/md'

import { useEffect, useState } from 'react'
import { account, ID } from '@/lib/appwriteConfig'
import { ToastContainer, toast} from 'react-toastify'

import { useRouter } from 'next/navigation'
import { Models } from 'appwrite'
import Link from 'next/link'

import { auth } from '@/lib/firebase'

export function SigninForm () {

    const [isSignUp, setIsSignUp] = useState(false)
    
    const [email, setEmail] = useState('')
    const [name, setName] = useState('')
    const [password, setPassword] = useState('')
    const [user, setUser] = useState<Models.User<Models.Preferences> |null>(null);
    const [loadingUser, setLoadingUser] = useState<boolean>(false)
    const [error, setError] = useState<string | null>('');

    const router = useRouter();
 
    useEffect(() => {
        async function getUser() {
            setUser(await account.get())
            setLoadingUser(false)
        }
        getUser();
    }, [])

    async function handleLogout(){
        try {
            await account.deleteSession('current');
            setUser(null)
        } catch (error) {
            console.log(error)
        }
    }

    async function handleLogin() {
        try {
            await account.createEmailPasswordSession(email, password);
            setUser(await account.get())
            setEmail('')
            setName('')
            setPassword('')
        } catch (error) {
            console.log(error)
        }
    }


    async function handleRegister() {
        try {
            await account.create(
                ID.unique(),
                name, 
                email, 
                password
            )
            await handleLogin()
        } catch (error) {
            console.log(error)
        }
    }

    if (loadingUser) {
        return (
            <div className='bg-gray-700 p-8 max-w-sm mx-auto rounded-lg shadow-md mt-10'>
                <div className='flex items-center space-x-4'>
                    <p className='text-white font-semibold text-lg'>Loading User</p>
                     <button 
                    className='border-2 border-blue-500 text-blue-500 rounded-full px-12 py-2 inline-block font-semibold hover:bg-blue-500
                                    hover:text-white'
                    onClick={handleLogout}>Log out
                </button>
                </div>
            </div>
        )
    }

    if (user) {
        return (
            // <div className='bg-gray-700 p-8 max-w-sm mx-auto rounded-lg shadow-md mt-10'>
                <div className='flex flex-col items-center gap-4'>
                    <p>Logged in as {user.name}</p>
                    <button className='border-2 border-blue-500 text-blue-500 rounded-full px-12 py-2 inline-block font-semibold hover:bg-blue-500
                                    hover:text-white'>
                        <Link href='/patient'>Go to Patient's page</Link>
                        
                    </button>
                    <button className='border-2 border-blue-500 text-blue-500 rounded-full px-12 py-2 inline-block font-semibold hover:bg-blue-500
                                    hover:text-white'>
                        <Link href='/doctor'>Go to Doctor's Page</Link>
                        
                    </button>
                    <button 
                    className='border-2 border-blue-500 text-blue-500 rounded-full px-12 py-2 inline-block font-semibold hover:bg-blue-500
                                    hover:text-white'
                    onClick={handleLogout}>Log out
                    </button>
                    
                </div>
            //</div>
        )
    }

    
    return (
        //<div className='flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100'>
            <div className='flex flex-col items-center justify-center w-full flex-1 px-20 text-center'>
                <div className='bg-white rounded-2xl shadow-2xl flex w-2/3 max-w-4xl'>
                    <div className='w-3/5 p-5'>
                        <div className='text-left font-bold'>
                            <span className='text-blue-300'>L</span>egacy
                        </div>
                        <div className='py-10'>
                            <h2 className='text-3xl font-bold text-blue-500 mb-2'>
                                Log In
                            </h2>
                            <div className='border-2 w-10 border-blue-500 inline-block mb-2'></div>
                            <div className='flex- justify-center my-2'></div>
                            <div className='flex flex-col items-center'>
                                <div className='bg-gray-100 w-64 p-2 flex items-center mb-3'>
                                    <FaRegEnvelope className='text-gray-700 m-2' />
                                    <input
                                        type='email'
                                        name='email'
                                        placeholder='Email'
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className='bg-gray-100 outline-none text-sm flex-1'
                                    />
                                </div>

                                <div className='bg-gray-100 w-64 p-2 flex items-center mb-3'>
                                    <MdLockOutline className='text-gray-700 m-2' />
                                    <input
                                        type='password'
                                        name='password'
                                        placeholder='Password'
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className='bg-gray-100 outline-none text-sm flex-1'
                                    />
                                </div>

                                <div className='flex justify-between w-64 mb-5'>
                                    <label className='flex items-center text-xs'>
                                        <input
                                            type='checkbox'
                                            name='remember'
                                            className='mr-1'
                                        />
                                        Remember Me
                                    </label>
                                    <a href='#' className='text-xs'>Forgot Password</a>
                                </div>
                                <button 
                                    className='border-2 border-blue-500 text-blue-500 rounded-full px-12 py-2 inline-block font-semibold hover:bg-blue-500
                                    hover:text-white'
                                    type='button'
                                    onClick={handleLogin}
                                >
                                    Login
                                </button>
                            </div>
                        </div>
                    </div>
                    {/* Sign up Section */}
                    <div className='w-2/5 bg-blue-500 text-white rounded-tr-2xl rounded-br-2xl py-36 px-12'>
                        <h2 className='text-3xl font-bold mb-2'>Hello👋</h2>
                        <div className='border-2 w-10 border-white inline-block mb-2'></div>
                        <p className='mb-10'>Fill up some details to start your journey</p>
                        <a
                            className='border-2 border-white rounded-full px-12 py-2 inline-block font-semibold hover:bg-white
                            hover:text-black'
                            href='/signup'
                            
                        >
                            Sign Up
                        </a>
                    </div>
                </div>
            </div>
        //</div>
    )
}