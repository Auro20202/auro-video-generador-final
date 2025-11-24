'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus, Video, Clock, CheckCircle, XCircle } from 'lucide-react'

export default function DashboardPage() {
  const [videos, setVideos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadVideos()
  }, [])

  async function loadVideos() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (data) {
      setVideos(data)
    }

    setLoading(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'processing':
        return <Clock className="w-5 h-5 text-cyan-500 animate-spin" />
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-slate-500" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completado'
      case 'processing':
        return 'Procesando'
      case 'failed':
        return 'Error'
      default:
        return 'Pendiente'
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-slate-400">Cargando vídeos...</div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Mis Vídeos
          </h1>
          <p className="text-slate-400">
            Gestiona y crea nuevos vídeos corporativos
          </p>
        </div>
        <Link href="/dashboard/create">
          <Button className="bg-cyan-500 hover:bg-cyan-400 text-black font-medium">
            <Plus className="w-4 h-4 mr-2" />
            Crear Vídeo
          </Button>
        </Link>
      </div>

      {videos.length === 0 ? (
        <Card className="bg-slate-900 border-slate-800 p-12 text-center">
          <Video className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">
            No tienes vídeos todavía
          </h3>
          <p className="text-slate-400 mb-6">
            Crea tu primer vídeo corporativo con IA en segundos
          </p>
          <Link href="/dashboard/create">
            <Button className="bg-cyan-500 hover:bg-cyan-400 text-black font-medium">
              <Plus className="w-4 h-4 mr-2" />
              Crear mi primer vídeo
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Card
              key={video.id}
              className="bg-slate-900 border-slate-800 p-6 hover:border-cyan-500/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {video.title || 'Sin título'}
                  </h3>
                  <p className="text-sm text-slate-400 line-clamp-2">
                    {video.inputs?.prompt || 'Sin descripción'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-800">
                {getStatusIcon(video.status)}
                <span className="text-sm text-slate-400">
                  {getStatusText(video.status)}
                </span>
              </div>

              <div className="text-xs text-slate-500 mt-2">
                {new Date(video.created_at).toLocaleDateString('es-ES', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </div>

              {video.status === 'completed' && video.output_url && (
                <div className="mt-4">
                  <a
                    href={video.output_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-cyan-500 hover:text-cyan-400"
                  >
                    Ver vídeo →
                  </a>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
