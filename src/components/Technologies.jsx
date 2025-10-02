import React from 'react'
import { RiReactjsLine } from 'react-icons/ri'
import { TbBrandNextjs } from 'react-icons/tb'
import { SiLaravel, SiMongodb } from 'react-icons/si'
import { FaNodeJs } from 'react-icons/fa'
import { BiLogoPostgresql } from 'react-icons/bi'
import { motion as Motion } from 'framer-motion'

const iconVariant = (duration) => ({
  initial: {y: -10},
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: 'linear',
      repeat: Infinity,
      repeatType: 'reverse',
    }
  },
})

const Technologies = () => {
  return (
    <div className='border-b border-neutral-800 pb-24'>
      <Motion.h2 
      whileInView={{opacity: 1, y: 0}}
      initial={{opacity: 0, y: -100}}
      transition={{duration: 1.5}}
      className='my-20 text-center text-4xl'>Technologies</Motion.h2>
      <Motion.div 
      whileInView={{opacity: 1, x: 0}}
      initial={{opacity: 0, x: -100}}
      transition={{duration: 1.5}}
      className='flex flex-wrap items-center justify-center gap-4'>
        <Motion.div 
        variants={iconVariant(2.5)}
        initial='initial'
        animate='animate'
        className='rounded-2xl border-4 border-neutral-800 p-4'>
          <RiReactjsLine className='text-7xl text-cyan-400'/>
        </Motion.div>
        <Motion.div 
        variants={iconVariant(3)}
        initial='initial'
        animate='animate'
        className='rounded-2xl border-4 border-neutral-800 p-4'>
          <TbBrandNextjs className='text-7xl'/>
        </Motion.div>
        <Motion.div 
        variants={iconVariant(5)}
        initial='initial'
        animate='animate'
        className='rounded-2xl border-4 border-neutral-800 p-4'>
          <SiMongodb className='text-7xl text-green-500'/>
        </Motion.div>
        <Motion.div 
        variants={iconVariant(2)}
        initial='initial'
        animate='animate'
        className='rounded-2xl border-4 border-neutral-800 p-4'>
          <SiLaravel className='text-7xl text-red-700'/>
        </Motion.div>
        <Motion.div 
        variants={iconVariant(6)}
        initial='initial'
        animate='animate'
        className='rounded-2xl border-4 border-neutral-800 p-4'>
          <FaNodeJs className='text-7xl text-green-500'/>
        </Motion.div>
        <Motion.div 
        variants={iconVariant(4)}
        initial='initial'
        animate='animate'
        className='rounded-2xl border-4 border-neutral-800 p-4'>
          <BiLogoPostgresql className='text-7xl text-sky-700'/>
        </Motion.div>
      </Motion.div>
    </div>
  )
}

export default Technologies
