import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { LogbookPage } from '@/pages/Logbook'
import { Login } from '@/pages/Login'
import { Signup } from '@/pages/Signup'
import { Statistics } from '@/pages/Statistics'
import { LoadingSpinner } from '@/components/LoadingSpinner'

export function App() {
  const { user, loading } = useAuth()
  const [currentPage, setCurrentPage] = useState<string>(() => {
    const path = window.location.pathname
    if (path === '/login') return 'login'
    if (path === '/signup') return 'signup'
    if (path === '/statistics') return 'statistics'
    return 'logbook'
  })

  useEffect(() => {
    const handleNavigation = () => {
      const path = window.location.pathname
      if (path === '/login') setCurrentPage('login')
      else if (path === '/signup') setCurrentPage('signup')
      else if (path === '/statistics') setCurrentPage('statistics')
      else setCurrentPage('logbook')
    }

    window.addEventListener('popstate', handleNavigation)
    return () => window.removeEventListener('popstate', handleNavigation)
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }

  if (!user && currentPage !== 'login' && currentPage !== 'signup') {
    return <Login />
  }

  if (currentPage === 'login') {
    return <Login />
  }

  if (currentPage === 'signup') {
    return <Signup />
  }

  if (currentPage === 'statistics') {
    return user ? <Statistics /> : <Login />
  }

  return user ? <LogbookPage /> : <Login />
}
