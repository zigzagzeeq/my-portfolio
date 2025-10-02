import React from 'react'
import aboutImg from '../assets/haziqProfile.png'
import { ABOUT_TEXT } from '../constants'
import { motion as Motion } from 'framer-motion'

const About = () => {
  return (
    <div className='border-b border-neutral-900 pb-4'>
        <h1 className='my-20 text-center text-4xl'>
            About <span className='text-neutral-500'>Me</span>
        </h1>
        <div className='flex flex-wrap'>
            <Motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className='w-full lg:w-1/2 lg:p-8'>
                <div className='flex items-center justify-center'>
                    <img className='rounded-2xl' src={aboutImg} alt='about'/>
                </div>
            </Motion.div>
            <Motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 100}}
            transition={{ duration: 0.5 }}
            className='w-full lg:w-1/2'>
                <div className='flex justify-center lg:justify-start'>
                    <p className='my-2 max-w-xl py-6'>{ABOUT_TEXT}</p>
                </div>
            </Motion.div>
        </div>
    </div>
  )
}

export default About
