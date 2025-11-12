import React, { useEffect, useState } from 'react'
import api from '../services/api'
export default function Plans(){ const [plans,setPlans]=useState([]); useEffect(()=>setPlans([{id:'starter',name:'Starter',price:10,description:'1 bot / 1 servidor'},{id:'pro',name:'Pro',price:25,description:'3 bots / 3 servidores'}]),[])
 async function buy(plan){ const userId='mock-user'; const res=await api.post('/payments/create',{userId,planId:plan.id,amount:plan.price,botType:'default'}); alert('Pagamento criado. Verifique o backend para QR em desenvolvimento.'); }
 return (<div className='max-w-4xl mx-auto grid gap-4 grid-cols-1 md:grid-cols-2'>{plans.map(p=>(<div key={p.id} className='p-4 bg-gray-800 rounded'><h3 className='text-xl font-bold'>{p.name}</h3><p className='mb-2'>{p.description}</p><div className='flex items-center justify-between'><strong>R$ {p.price},00</strong><button onClick={()=>buy(p)} className='px-3 py-1 bg-green-600 rounded'>Comprar</button></div></div>))}</div>) }
