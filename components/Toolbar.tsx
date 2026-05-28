import React from 'react'

import {
  Bold,
  Italic,
  Strikethrough,
  List,
  ListOrdered,
  Heading2,
  Underline,
  Quote,
  Code,
  Undo,
  Redo
} from 'lucide-react'
import { type Editor } from '@tiptap/react';

type Props = {
  editor: Editor | null,
  content: string;
}

const Toolbar = ({editor, content}: Props) => {

  if (!editor) {
    return null;
  }

  return (
    <div
      className='px-20 py-3 rounded-tl-md rounded-tr-md flex justify-between items-start
      gap-5 w-full flex-wrap border border-gray-700'
    >
      <div className='flex justify-start items-center gap-5 w-full lg:w-10/12'>
        {/* Bold Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().toggleBold().run();
          }}
          className={
            editor.isActive("bold")
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black"
          }
        >
          <Bold className='w-5 h-5' />
        </button>

        {/* Italic Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().toggleItalic().run();
          }}
          className={
            editor.isActive("italic")
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black"
          }
        >
          <Italic className='w-5 h-5' />
        </button>

        {/* Underline Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().toggleUnderline().run();
          }}
          className={
            editor.isActive("underline")
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black"
          }
        >
          <Underline className='w-5 h-5' />
        </button>

        {/* Strikethrough Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().toggleStrike().run();
          }}
          className={
            editor.isActive("strike")
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black"
          }
        >
          <Strikethrough className='w-5 h-5' />
        </button>
        
        {/* h2 heading Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().toggleHeading({level:2}).run();
          }}
          className={
            editor.isActive("heading", {level:2})
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black"
          }
        >
          <Heading2 className='w-5 h-5' />
        </button>

        {/* Unordered List Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().toggleBulletList().run();
          }}
          className={
            editor.isActive("bulletList")
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black"
          }
        >
          <List className='w-5 h-5' />
        </button>

        {/* Ordered List Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().toggleOrderedList().run();
          }}
          className={
            editor.isActive("orderedList")
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black"
          }
        >
          <ListOrdered className='w-5 h-5' />
        </button>

        {/* Blockquote Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().toggleBlockquote().run();
          }}
          className={
            editor.isActive("blockquote")
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black"
          }
        >
          <Quote className='w-5 h-5' />
        </button>

        {/* Code Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().setCode().run();
          }}
          className={
            editor.isActive("code")
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black"
          }
        >
          <Code className='w-5 h-5' />
        </button>

        {/* Undo Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().undo().run();
          }}
          className={
            editor.isActive("undo")
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black hover:bg-sky-700 hover:text-white p-1 hover:rounded-lg"
          }
        >
          <Undo className='w-5 h-5' />
        </button>

        {/* Redo Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            editor.chain().focus().redo().run();
          }}
          className={
            editor.isActive("redo")
             ? "bg-sky-700 text-white p-2 rounded-lg"
             : "text-black hover:bg-sky-700 hover:text-white p-1 hover:rounded-lg"
          }
        >
          <Redo className='w-5 h-5' />
        </button>

      </div>

      {content && (
        <button
          type="submit"
          className='px-4 bg-sky-700 text-white py-2 rounded-md'
        >Add</button>
      )} 
    </div>
  )
}

export default Toolbar