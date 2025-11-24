'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card } from '@/components/ui/card'
import { Video, Clock, DollarSign, TrendingUp, BarChart3, Zap } from 'lucide-react'

export default function AnalyticsPage() {
  const [stats, setStats] = useState({
    totalVideos: 0,
    completedVideos: 0,
    processingVideos: 0,
    failedVideos: 0,
    averageProcessingTime: 0,
    totalCost: 0,
    videosThisMonth: 0,
    successRate: 0,
  })
  const [recentAnalytics, setRecentAnalytics] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadAnalytics()
  }, [])

  async function loadAnalytics() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: videos } = await supabase
      .from('videos')
      .select('*')
      .eq('user_id', user.id)

    const { data: analytics } = await supabase
      .from('video_analytics')
      .select('*, videos!inner(*)')
      .eq('videos.user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(10)

    if (videos) {
      const completed = videos.filter(v => v.status === 'completed').length
      const processing = videos.filter(v => v.status === 'processing').length
      const failed = videos.filter(v => v.status === 'failed').length

      const thisMonth = videos.filter(v => {
        const videoDate = new Date(v.created_at)
        const now = new Date()
        return videoDate.getMonth() === now.getMonth() &&
               videoDate.getFullYear() === now.getFullYear()
      }).length

      setStats({
        totalVideos: videos.length,
        completedVideos: completed,
        processingVideos: processing,
        failedVideos: failed,
        videosThisMonth: thisMonth,
        successRate: videos.length > 0 ? (completed / videos.length) * 100 : 0,
        averageProcessingTime: analytics?.reduce((acc, a) => acc + (a.processing_duration || 0), 0) / (analytics?.length || 1),
        totalCost: analytics?.reduce((acc, a) => acc + parseFloat(a.generation_cost || 0), 0),
      })
    }

    if (analytics) {
      setRecentAnalytics(analytics)
    }

    setLoading(false)
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-slate-400">Cargando analytics...</div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Analytics
        </h1>
        <p className="text-slate-400">
          Métricas y estadísticas de generación de vídeos
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-slate-900 border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-cyan-500/20 p-3 rounded-lg">
              <Video className="w-6 h-6 text-cyan-500" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">
            {stats.totalVideos}
          </h3>
          <p className="text-sm text-slate-400">Total Vídeos</p>
          <p className="text-xs text-slate-500 mt-2">
            {stats.videosThisMonth} este mes
          </p>
        </Card>

        <Card className="bg-slate-900 border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-500/20 p-3 rounded-lg">
              <Zap className="w-6 h-6 text-green-500" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">
            {stats.successRate.toFixed(1)}%
          </h3>
          <p className="text-sm text-slate-400">Tasa de Éxito</p>
          <p className="text-xs text-slate-500 mt-2">
            {stats.completedVideos} completados
          </p>
        </Card>

        <Card className="bg-slate-900 border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-500/20 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-blue-500" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">
            {Math.round(stats.averageProcessingTime)}s
          </h3>
          <p className="text-sm text-slate-400">Tiempo Promedio</p>
          <p className="text-xs text-slate-500 mt-2">
            {stats.processingVideos} procesando
          </p>
        </Card>

        <Card className="bg-slate-900 border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-500/20 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-purple-500" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">
            ${stats.totalCost.toFixed(2)}
          </h3>
          <p className="text-sm text-slate-400">Costo IA Total</p>
          <p className="text-xs text-slate-500 mt-2">
            Generación de vídeos
          </p>
        </Card>
      </div>

      <Card className="bg-slate-900 border-slate-800 p-6">
        <div className="flex items-center gap-3 mb-6">
          <BarChart3 className="w-6 h-6 text-cyan-500" />
          <h2 className="text-xl font-bold text-white">
            Vídeos Recientes
          </h2>
        </div>

        {recentAnalytics.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            No hay datos de analytics todavía
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800 text-left">
                  <th className="pb-3 text-sm font-medium text-slate-400">Vídeo</th>
                  <th className="pb-3 text-sm font-medium text-slate-400">Duración</th>
                  <th className="pb-3 text-sm font-medium text-slate-400">Archivos</th>
                  <th className="pb-3 text-sm font-medium text-slate-400">Tamaño</th>
                  <th className="pb-3 text-sm font-medium text-slate-400">Modelo IA</th>
                  <th className="pb-3 text-sm font-medium text-slate-400">Costo</th>
                  <th className="pb-3 text-sm font-medium text-slate-400">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {recentAnalytics.map((item) => (
                  <tr key={item.id} className="border-b border-slate-800/50">
                    <td className="py-4 text-sm text-white">
                      {item.videos.title || 'Sin título'}
                    </td>
                    <td className="py-4 text-sm text-slate-300">
                      {item.processing_duration}s
                    </td>
                    <td className="py-4 text-sm text-slate-300">
                      {item.file_count}
                    </td>
                    <td className="py-4 text-sm text-slate-300">
                      {(item.total_file_size / 1024 / 1024).toFixed(2)} MB
                    </td>
                    <td className="py-4 text-sm text-slate-300">
                      {item.ai_model_used || 'N/A'}
                    </td>
                    <td className="py-4 text-sm text-slate-300">
                      ${parseFloat(item.generation_cost || 0).toFixed(2)}
                    </td>
                    <td className="py-4 text-sm text-slate-400">
                      {new Date(item.created_at).toLocaleDateString('es-ES')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
