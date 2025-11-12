import React from 'react'
import { Link } from 'react-router-dom'
import AuthButton from './AuthButton'
export default function Nav(){ return (<nav className='bg-gradient-to-r from-purple-900 to-black p-4 flex justify-between items-center'><Link to='/' className='text-2xl font-bold'>Galaxy System</Link><div className='flex items-center gap-4'><Link to='/plans' className='hover:underline'>Planos</Link><Link to='/dashboard' className='hover:underline'>Dashboard</Link><AuthButton/></div></nav>) }
