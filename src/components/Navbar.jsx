import React from 'react'
import logo from '../assets/haziqLogo.png'
import { FaLinkedin } from 'react-icons/fa'
import { FaGithub } from 'react-icons/fa'
import { FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Navbar = () => {
  return (
    <nav className='mb-20 flex items-center justify-between py-6'>
      <div className='flex flex-shrink-0 items-center'>
        <img className='mx-2 w-20' src={logo} alt='logo'/>
      </div>
      <div className='m-8 flex items-center justify-center gap-4 text-2xl'>
        <a href='https://www.linkedin.com/in/haziq-amsyar-a00a5220a/' target='_blank' rel='noopener noreferrer'>
          <FaLinkedin className='cursor-pointer hover:text-blue-400'/>
        </a>
        <a href='https://github.com/zigzagzeeq' target='_blank' rel='noopener noreferrer'>
          <FaGithub className='cursor-pointer hover:text-gray-400'/>
        </a>
        <a href='https://www.instagram.com/hhaziiq?igsh=ZW50c2NiaDFtNTVx&utm_source=qr' target='_blank' rel='noopener noreferrer'>
          <FaInstagram className='cursor-pointer hover:text-pink-500'/>
        </a>
        <a href='https://x.com/hhaziiq_?s=21&t=oUgl_ASXXVz9kNS6aYlIUA' target='_blank' rel='noopener noreferrer'>
          <FaXTwitter className='cursor-pointer hover:text-gray-800'/>
        </a>
      </div>
    </nav>
  )
}

export default Navbar