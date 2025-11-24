"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Loader2, AlertCircle, Upload, X } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

export default function SignupPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const supabase = createClient()

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      setError("El logo no puede superar 5MB")
      return
    }

    setLogoFile(file)
    const reader = new FileReader()
    reader.onloadend = () => setLogoPreview(reader.result as string)
    reader.readAsDataURL(file)
    setError("")
  }

  const removeLogo = () => {
    setLogoFile(null)
    setLogoPreview(null)
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (password.length < 6) {
        throw new Error("La contraseña debe tener al menos 6 caracteres")
      }

      if (!companyName.trim()) {
        throw new Error("El nombre de la empresa es obligatorio")
      }

      const formData = new FormData()
      formData.append('email', email)
      formData.append('password', password)
      formData.append('companyName', companyName)
      if (logoFile) {
        formData.append('logo', logoFile)
      }

      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error al crear la cuenta')
      }

      window.location.href = '/dashboard/onboarding'

    } catch (err: any) {
      console.error("Error signup:", err)
      if (err.message?.includes('already registered')) {
        setError("Este email ya está registrado. Por favor, inicia sesión.")
      } else {
        setError(err.message || "Error al crear la cuenta. Por favor, inténtalo de nuevo.")
      }
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-transparent to-transparent blur-3xl"></div>
      <div className="w-full max-w-lg relative z-10">
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-3 mb-2 group">
            <div className="relative">
              <Shield className="w-12 h-12 text-blue-500" />
              <div className="absolute inset-0 bg-blue-500/20 blur-xl group-hover:blur-2xl transition-all"></div>
            </div>
            <span className="text-4xl font-bold text-white tracking-tight">AUro</span>
          </Link>
          <p className="text-slate-500 mt-2">Crea tu cuenta en segundos</p>
        </div>

        <Card className="bg-slate-900 border-slate-800 shadow-2xl backdrop-blur-sm">
          <CardHeader className="space-y-2">
            <CardTitle className="text-3xl text-white font-bold">Crear Cuenta</CardTitle>
            <CardDescription className="text-slate-400 text-base">
              Comienza a crear vídeos de seguridad con IA
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignup} className="space-y-4">
              {error && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 flex items-center gap-2 text-red-400">
                  <AlertCircle className="w-4 h-4" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@empresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  className="bg-slate-950 border-slate-800 text-white h-12 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-300">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  disabled={loading}
                  className="bg-slate-950 border-slate-800 text-white h-12 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-slate-300">Nombre de la Empresa</Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Mi Empresa S.L."
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                  disabled={loading}
                  className="bg-slate-950 border-slate-800 text-white h-12 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="logo" className="text-slate-300">Logo de la Empresa (opcional)</Label>
                {logoPreview ? (
                  <div className="relative">
                    <div className="flex items-center gap-4 bg-slate-800 border border-slate-700 rounded-lg p-4">
                      <img
                        src={logoPreview}
                        alt="Logo preview"
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="text-sm text-white font-medium">{logoFile?.name}</p>
                        <p className="text-xs text-slate-400">Logo seleccionado</p>
                      </div>
                      <button
                        type="button"
                        onClick={removeLogo}
                        disabled={loading}
                        className="p-2 hover:bg-slate-700 rounded-lg transition"
                      >
                        <X className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <label htmlFor="logo" className="cursor-pointer block">
                    <div className="flex items-center justify-center gap-2 bg-slate-800 border border-slate-700 rounded-lg p-4 hover:bg-slate-700 transition">
                      <Upload className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-400">Subir logo (PNG, JPG, SVG - Máx 5MB)</span>
                    </div>
                    <Input
                      id="logo"
                      type="file"
                      accept="image/*"
                      onChange={handleLogoChange}
                      disabled={loading}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white h-12 rounded-lg font-semibold text-base shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40 transition-all hover:scale-[1.02]"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Creando cuenta...
                  </>
                ) : (
                  "Crear Cuenta Gratis"
                )}
              </Button>

              <div className="text-center text-sm text-slate-400 pt-4">
                ¿Ya tienes cuenta?{" "}
                <Link href="/login" className="text-blue-500 hover:text-blue-400 font-semibold transition-colors">
                  Iniciar sesión
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
