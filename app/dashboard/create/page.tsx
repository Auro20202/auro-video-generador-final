'use client'

import { useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Upload, X, Loader2, FileText, Image as ImageIcon, FileIcon } from 'lucide-react'

export default function CreateVideoPage() {
  const [files, setFiles] = useState<File[]>([])
  const [prompt, setPrompt] = useState('')
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const droppedFiles = Array.from(e.dataTransfer.files)
    addFiles(droppedFiles)
  }, [files])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      addFiles(newFiles)
    }
  }

  const addFiles = (newFiles: File[]) => {
    const remainingSlots = 7 - files.length
    if (remainingSlots <= 0) {
      alert('Máximo 7 archivos permitidos')
      return
    }

    const filesToAdd = newFiles.slice(0, remainingSlots)
    const validFiles = filesToAdd.filter(file => {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg']
      return validTypes.includes(file.type)
    })

    if (validFiles.length < filesToAdd.length) {
      alert('Solo se permiten archivos PDF, JPG y PNG')
    }

    setFiles([...files, ...validFiles])
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const getFileIcon = (file: File) => {
    if (file.type === 'application/pdf') {
      return <FileText className="w-8 h-8 text-red-500" />
    } else if (file.type.startsWith('image/')) {
      return <ImageIcon className="w-8 h-8 text-cyan-500" />
    }
    return <FileIcon className="w-8 h-8 text-slate-500" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) {
      alert('Por favor, ingresa un título')
      return
    }

    if (!prompt.trim()) {
      alert('Por favor, ingresa una descripción del vídeo')
      return
    }

    setLoading(true)

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('No autenticado')

      const fileUrls = []
      for (const file of files) {
        const fileName = `${user.id}/${Date.now()}-${file.name}`
        const { data, error } = await supabase.storage
          .from('video-inputs')
          .upload(fileName, file)

        if (error) throw error
        fileUrls.push(data.path)
      }

      const { data: videoData, error: dbError } = await supabase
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
        .select()
        .single()

      if (dbError) throw dbError

      const { data: { session } } = await supabase.auth.getSession()

      fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/process-video`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session?.access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          videoId: videoData.id,
          files: fileUrls,
          prompt: prompt,
          title: title,
        }),
      }).catch(err => console.error('Error starting video processing:', err))

      router.push('/dashboard')
    } catch (error: any) {
      alert('Error al crear el vídeo: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Crear Nuevo Vídeo
        </h1>
        <p className="text-slate-400">
          Sube tus archivos y describe el vídeo que quieres crear
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="bg-slate-900 border-slate-800 p-6">
          <label className="block text-sm font-medium text-white mb-2">
            Título del Vídeo *
          </label>
          <Input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ej: Procedimiento de seguridad en máquina X"
            className="bg-slate-800 border-slate-700 text-white"
            required
          />
        </Card>

        <Card
          className={`bg-slate-900 border-2 p-8 transition-all ${
            dragActive
              ? 'border-cyan-500 bg-slate-800/50'
              : 'border-slate-800 border-dashed'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="text-center">
            <Upload className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">
              Arrastra archivos aquí
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              o haz clic para seleccionar (máximo 7 archivos)
            </p>
            <input
              type="file"
              id="file-upload"
              multiple
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
            />
            <label htmlFor="file-upload">
              <Button type="button" variant="outline" className="cursor-pointer" asChild>
                <span>Seleccionar Archivos</span>
              </Button>
            </label>
            <p className="text-xs text-slate-500 mt-2">
              PDF, JPG, PNG - {files.length}/7 archivos
            </p>
          </div>
        </Card>

        {files.length > 0 && (
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">
              Archivos Seleccionados
            </h3>
            <div className="space-y-3">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-slate-800 rounded-lg"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    {getFileIcon(file)}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="text-slate-400 hover:text-red-500 transition-colors ml-2"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        )}

        <Card className="bg-slate-900 border-slate-800 p-6">
          <label className="block text-sm font-medium text-white mb-2">
            Descripción del Vídeo *
          </label>
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe qué quieres que contenga el vídeo. Ej: Explicar paso a paso el procedimiento de arranque de la máquina X, incluyendo medidas de seguridad..."
            className="bg-slate-800 border-slate-700 text-white min-h-[150px]"
            required
          />
          <p className="text-xs text-slate-500 mt-2">
            Sé específico. La IA usará esta descripción para generar el vídeo.
          </p>
        </Card>

        <div className="flex gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push('/dashboard')}
            className="flex-1"
            disabled={loading}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-black font-medium"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Subiendo y procesando...
              </>
            ) : (
              'Crear Vídeo'
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
