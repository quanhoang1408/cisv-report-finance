import { useState, useEffect } from 'react'
import { Outlet, Route, Routes, Navigate } from 'react-router-dom'
import { TabBar } from './components/ui'
import { useActiveDelegationId } from './hooks/useDelegation'
import { useAutoSync } from './lib/sync'
import Home from './pages/Home'
import Setup from './pages/Setup'
import AddTransaction from './pages/AddTransaction'
import Exchange from './pages/Exchange'
import CashCount from './pages/CashCount'
import { TransactionDetail, Transactions } from './pages/Transactions'
import { MemberDetail, Members } from './pages/Members'
import { FundDetail, Funds } from './pages/Funds'
import Settings from './pages/Settings'
import Share from './pages/Share'
import ParentView from './pages/ParentView'
import Login from './pages/Login'
import { supabase } from './lib/supabase'

function LeaderLayout({ nav }: { nav: boolean }) {
  const id = useActiveDelegationId()
  useAutoSync(id)
  return (
    <>
      <Outlet />
      {nav && <TabBar />}
    </>
  )
}

// Protected route component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  
  useEffect(() => {
    if (!supabase) {
      setIsAuthenticated(false)
      return
    }

    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN') {
        setIsAuthenticated(true)
      } else if (event === 'SIGNED_OUT') {
        setIsAuthenticated(false)
      }
    })

    // Check current session
    supabase.auth.getSession().then(({ data }) => {
      setIsAuthenticated(!!data.session)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  if (isAuthenticated === null) {
    // Still checking auth state
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-600">Đang xác thực...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route element={
        <ProtectedRoute>
          <LeaderLayout nav={false} />
        </ProtectedRoute>
      }>
        <Route path="/setup" element={<Setup />} />
        <Route path="/add" element={<AddTransaction />} />
        <Route path="/tx/:txId" element={<TransactionDetail />} />
        <Route path="/tx/:txId/edit" element={<AddTransaction />} />
      </Route>
      
      <Route element={
        <ProtectedRoute>
          <LeaderLayout nav />
        </ProtectedRoute>
      }>
        <Route path="/" element={<Home />} />
        <Route path="/tx" element={<Transactions />} />
        <Route path="/exchange" element={<Exchange />} />
        <Route path="/exchange/:txId" element={<Exchange />} />
        <Route path="/count" element={<CashCount />} />
        <Route path="/members" element={<Members />} />
        <Route path="/members/:memberId" element={<MemberDetail />} />
        <Route path="/funds" element={<Funds />} />
        <Route path="/funds/:fundId" element={<FundDetail />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/share" element={<Share />} />
        <Route path="/p/:slug" element={<ParentView />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
