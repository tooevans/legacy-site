'use client'

import React from 'react'

import {
    DATABASE_NEW_ID,
    MED_ID,
    databases,
    account
} from "@/lib/appwriteConfig"
import { AuthUser } from '@/lib/authConfig'
import { useRouter } from 'next/navigation'
import { ID, Models } from "appwrite"

import { createContext, useContext, useEffect, useState } from "react";


export function VitalsForm() {

    const [pressure, setPressure] = useState<string>("");
    const [pulse, setPulse] = useState<string>("");
    const [sugars, setSugars] = useState<string>("");
    const router = useRouter();
    const [error, setError] = useState<string>("")

    const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
    
    
        useEffect(() => {
            getUser();
        }, [user])
    
        const getUser = async () => {
            try {
                const session = await account.get();
                setUser(session);
            } catch (error) {
                setUser(null)
            }
        }


    

    const handleSubmit = async () => {
        

        try {
            await databases.createDocument(
                DATABASE_NEW_ID,
                MED_ID,
                ID.unique(),
                {
                    
                    pressure,
                    pulse,
                    sugars
                }
            );
            router.back();
        } catch (error) {
            
        }
    }
    


  return (
    <div className='max-w-3xl mx-auto'>
        <div className='p-6 border-b flex justify-between bg-blue-500 rounded-bl-lg rounded br-lg'>
            <div className='text-2xl font-bold text-white'>Add vital signs.</div>
        </div>

        <div>
            <h2 className='my-6 font-bold'>For patient use only.</h2>
        </div>
        <form className='flex flex-col gap-4'>
            
            <div className='flex flex-row gap-7'>
                <label className='my-4'>
                    <input
                        type='checkbox'
                    />
                    Diabetes
                </label>
                <label className='my-4'>
                    <input
                        type='checkbox'
                        className=''
                    />
                    Hypertension
                </label>
                <label className='my-4'>
                    <input
                        type='checkbox'
                        className=''
                    />
                    Asthma
                </label>
            </div>
            
            <div className='flex flex-row gap-6'>
                <textarea
                    name='pressure'
                    rows={2}
                    placeholder='Pressure'
                    className='py-1 px-4 border-2 border-black rounded-md resize-none'

                    onChange={(e) => setPressure(e.target.value)}

                />
                <textarea
                    name='pulse'
                    rows={2}
                    placeholder='Pulse'
                    className='py-1 px-4 border-2 border-black rounded-md resize-none'
                    onChange={(e) => setPulse(e.target.value)}
                />
                <input
                    type='text'
                    name='sugars'
                    placeholder='Sugars'
                    className='py-1 px-4 border-2 border-black rounded-md'
                    onChange={(e) => setSugars(e.target.value)}
                />
            </div>
            <div className='flex justify-center my-5'>
                <button
                    className='border-2 border-black text-black rounded-full px-12 py-2 inline-block font-semibold hover:bg-blue-500
                                    hover:text-white'
                    onClick={handleSubmit}
                    type='submit'
                >
                    Submit
                </button>
            </div>
        </form>
    </div>
  )
}
