import React from 'react'
import { Link } from 'react-router-dom'
export default function Home(){ return (<div className='max-w-4xl mx-auto'><h1 className='text-4xl font-bold mb-4'>Galaxy System — Bots de Discord</h1><p className='mb-6'>Venda e gerenciamento automático de bots com pagamento via Pix.</p><Link to='/plans' className='px-4 py-2 bg-blue-600 rounded'>Ver Planos</Link></div>) }
