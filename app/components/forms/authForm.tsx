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

export default function AuthSreen() {


    const [isSignUp, setIsSignUp] = useState(false)

    const [email, setEmail] = useState('')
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
            setPassword('')
        } catch (error) {
            console.log(error)
        }
    }

    async function handleRegister() {
        try {
            await account.create(ID.unique(), email, password)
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
                <div className='flex flex-row items-center gap-4'>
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

}