import { useState, useEffect } from 'react'
import './App.css'
import AppRouter from './routes/AppRouter'
import { useAppDispatch } from './app/hooks'
import api from './api/axiosInterceptors'
import { logout, setCredentials } from './features/auth/authSlice'

function App() {

  const dispatch = useAppDispatch()

  useEffect(() => {
    const checkAuth = async () => {
      try{
        const response = await api.get('/auth/me')
        dispatch(setCredentials(response.data.user))
      } catch(error) {
        dispatch(logout())
      }
    }

    checkAuth()
  }, [dispatch])

  return (
    <>
      <AppRouter />
    </>
  )
}

export default App
