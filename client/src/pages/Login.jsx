import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { doLogin } from '../api'

export default function Login({ setUser }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault(); setErr('')
    try{
      const res = await doLogin({ email, password })
      setUser(res.user)
      localStorage.setItem('user', JSON.stringify(res.user))
      nav('/')
    }catch(e){ setErr('Invalid credentials') }
  }

  return (
    <form className="auth" onSubmit={submit}>
      <h2>Login</h2>
      {err && <div className="error">{err}</div>}
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn">Login</button>
    </form>
  )
}
