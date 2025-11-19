import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function useAuth() {
  const [user, setUser] = useState(null)
  useEffect(() => {
    let mounted = true
    async function fetchUser() {
      const { data } = await supabase.auth.getUser()
      if (!mounted) return
      setUser(data?.user || null)
    }
    fetchUser()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      mounted = false
      listener?.subscription?.unsubscribe()
    }
  }, [])
  return { user }
}
