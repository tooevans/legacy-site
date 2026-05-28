'use client'

import React, { useState } from 'react'
import Tiptap from './Tiptap'
import { uuidv4 } from 'zod'

const NotePicker = () => {

  const [content, setContent] = useState<string>('')
  const handleContentChange = (reason: any) => {
    setContent(reason)
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    const data = {
      id: uuidv4(),
      content: content,
    }
    console.log(data)
    const existingDataString = localStorage.getItem('myData')
    const existingData = existingDataString
      ? JSON.parse(existingDataString)
      : []
      const updatedData = [...existingData, data]
      localStorage.setItem('myData', JSON.stringify(updatedData))
      setContent('')
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className='w-full  grid mx-auto pt-10 mb-10'
    >
        <div className=' text-black mb-10'>
            Presenting Illness:
        </div>
        <Tiptap
          content={content}
          onChange={(newContent: string) => handleContentChange(newContent)}
        />
    </form>
  )
}

export default NotePicker