import React from 'react'
export default function AuthButton(){ const oauthUrl = `${import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'}/api/auth/discord`; return (<a href={oauthUrl} className='px-4 py-2 bg-white text-black rounded'>Entrar com Discord</a>) }
