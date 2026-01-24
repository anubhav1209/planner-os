import { redirect } from 'next/navigation'
import { getUser } from '@/lib/supabase/server'

export default async function HomePage() {
  const user = await getUser()

  if (!user) {
    redirect('/login')
  }

  // If logged in, redirect to appropriate dashboard
  // This will be handled by middleware
  redirect('/planner')
}
