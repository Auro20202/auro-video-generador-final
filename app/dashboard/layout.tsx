'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Play, Video, Settings, LogOut, Plus, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { NotificationsDropdown } from '@/components/notifications-dropdown'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [company, setCompany] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    checkAuth()
  }, [])

  async function checkAuth() {
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push('/login')
      return
    }

    setUser(user)

    const { data: userData } = await supabase
      .from('users')
      .select('company_id')
      .eq('id', user.id)
      .maybeSingle()

    if (userData?.company_id) {
      const { data: companyData } = await supabase
        .from('companies')
        .select('*')
        .eq('id', userData.company_id)
        .maybeSingle()

      if (companyData) {
        setCompany(companyData)
      }
    }

    setLoading(false)
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    window.location.href = '/login'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-400">Cargando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <nav className="bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-8">
              <Link href="/dashboard" className="flex items-center gap-3">
                {company?.logo_url ? (
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-slate-800">
                    <Image
                      src={company.logo_url}
                      alt={company.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2.5 rounded-xl">
                    <Play className="h-5 w-5 text-white fill-white" />
                  </div>
                )}
                <span className="text-xl font-bold text-white">
                  {company?.name || 'AUro'}
                </span>
              </Link>

              <div className="hidden md:flex items-center gap-2">
                <Link href="/dashboard">
                  <Button variant="ghost" className="text-slate-300 hover:text-white">
                    <Video className="w-4 h-4 mr-2" />
                    Mis Vídeos
                  </Button>
                </Link>
                <Link href="/dashboard/create">
                  <Button variant="ghost" className="text-slate-300 hover:text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Crear Vídeo
                  </Button>
                </Link>
                <Link href="/dashboard/analytics">
                  <Button variant="ghost" className="text-slate-300 hover:text-white">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </Button>
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <NotificationsDropdown />
              <Link href="/dashboard/settings">
                <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white">
                  <Settings className="w-5 h-5" />
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="text-slate-300 hover:text-white"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main>{children}</main>
    </div>
  )
}
