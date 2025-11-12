import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Plans from './pages/Plans'
import Dashboard from './pages/Dashboard'
import Nav from './components/Nav'
export default function App(){ return (<div className='min-h-screen bg-gray-900 text-white'><Nav/><div className='p-6'><Routes><Route path='/' element={<Home/>} /><Route path='/plans' element={<Plans/>} /><Route path='/dashboard' element={<Dashboard/>} /></Routes></div></div>) }
