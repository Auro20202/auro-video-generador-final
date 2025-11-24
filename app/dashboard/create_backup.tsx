'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client' // Usar cliente estándar
import { Upload, X, Loader2, FileText, Play } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function CreateVideoPage() {
  const [files, setFiles] = useState<File[]>([])
  const [prompt, setPrompt] = useState('')
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      if (files.length + newFiles.length > 7) {
        alert('Máximo 7 archivos permitidos')
        return
      }
      setFiles([...files, ...newFiles])
    }
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('No autenticado')

      // 1. Subir archivos al Storage
      const fileUrls = []
      for (const file of files) {
        const fileName = `${user.id}/${Date.now()}-${file.name}`
        const { data, error } = await supabase.storage
          .from('video-inputs')
          .upload(fileName, file)
        
        if (error) throw error
        fileUrls.push(data.path)
      }

      // 2. Crear registro en Base de Datos
      const { error: dbError } = await supabase
        .from('videos')
        .insert({
          title: title,
          inputs: { 
            prompt: prompt, 
            files: fileUrls 
          },
          user_id: user.id,
          status: 'pending'
        })

      if (dbError) throw dbError

      router.push('/dashboard')
      
    } catch (error: any) {
      console.error(error)
      alert('Error al crear vídeo: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Nuevo Vídeo</h1>
        <p className="text-slate-400 mb-8">Sube tus manuales y describe qué necesitas.</p>

        <form onSubmit={handleSubmit} className="space-y-6 bg-slate-900 p-6 rounded-xl border border-slate-800">
          
          <div>
            <label className="block text-sm font-medium mb-2">Título del Proyecto</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="Ej: Formación Carretilla Elevadora"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Instrucciones para la IA</label>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 h-32 focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="Describe los puntos clave de seguridad..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Archivos de Referencia (Máx 7)</label>
            <div className="border-2 border-dashed border-slate-700 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer relative">
              <input 
                type="file" 
                multiple 
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
                accept=".pdf,.jpg,.png,.doc,.docx"
              />
              <Upload className="w-8 h-8 mx-auto mb-2 text-slate-500" />
              <p className="text-sm text-slate-400">Arrastra tus PDFs o imágenes aquí</p>
            </div>

            {/* Lista de archivos */}
            {files.length > 0 && (
              <div className="mt-4 space-y-2">
                {files.map((file, i) => (
                  <div key={i} className="flex items-center justify-between bg-slate-950 p-3 rounded border border-slate-800">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <FileText className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      <span className="text-sm truncate">{file.name}</span>
                    </div>
                    <button type="button" onClick={() => removeFile(i)} className="text-slate-500 hover:text-red-500">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Subiendo archivos y creando...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Generar Vídeo
              </>
            )}
          </button>

        </form>
      </div>
    </div>
  )
}