import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { createClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const formData = await request.formData()

  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const companyName = formData.get('companyName') as string
  const logoFile = formData.get('logo') as File | null

  if (!email || !password || !companyName) {
    return NextResponse.json(
      { error: 'Email, contraseña y nombre de empresa son obligatorios' },
      { status: 400 }
    )
  }

  if (password.length < 6) {
    return NextResponse.json(
      { error: 'La contraseña debe tener al menos 6 caracteres' },
      { status: 400 }
    )
  }

  // Admin client to bypass RLS
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  )

  // Regular client for auth and cookies
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          cookieStore.set({ name, value, ...options })
        },
        remove(name: string, options: CookieOptions) {
          cookieStore.set({ name, value: '', ...options })
        },
      },
    }
  )

  let authUserId: string | null = null
  let companyId: string | null = null
  let logoFileName: string | null = null

  try {
    // 1. Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/callback`,
      },
    })

    if (authError) {
      console.error('[Signup Auth Error]', authError)
      return NextResponse.json(
        {
          error: authError.message.includes('already registered')
            ? 'Este email ya está registrado'
            : authError.message
        },
        { status: 400 }
      )
    }

    if (!authData.user) {
      throw new Error('No se pudo crear el usuario de autenticación')
    }

    authUserId = authData.user.id

    // 2. Upload logo if provided
    let logoUrl: string | null = null

    if (logoFile && logoFile.size > 0) {
      const fileExt = logoFile.name.split('.').pop()
      logoFileName = `${authUserId}-${Date.now()}.${fileExt}`

      const arrayBuffer = await logoFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)

      const { error: uploadError } = await supabaseAdmin.storage
        .from('company-logos')
        .upload(logoFileName, buffer, {
          contentType: logoFile.type,
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) {
        console.error('[Logo Upload Error]', uploadError)
      } else {
        const { data: { publicUrl } } = supabaseAdmin.storage
          .from('company-logos')
          .getPublicUrl(logoFileName)
        logoUrl = publicUrl
      }
    }

    // 3. Create company (using admin client to bypass RLS)
    const { data: company, error: companyError } = await supabaseAdmin
      .from('companies')
      .insert({
        name: companyName.trim(),
        logo_url: logoUrl,
        subscription_tier: 'free', // Start with free tier
      })
      .select()
      .single()

    if (companyError) {
      console.error('[Company Creation Error]', companyError)
      throw new Error('Error al crear la empresa: ' + companyError.message)
    }

    companyId = company.id

    // 4. Create user profile (using admin client)
    const { error: userError } = await supabaseAdmin
      .from('users')
      .insert({
        id: authUserId,
        email: email,
        role: 'admin',
        company_id: companyId,
      })

    if (userError) {
      console.error('[User Record Error]', userError)
      throw new Error('Error al crear el perfil de usuario: ' + userError.message)
    }

    // 5. Create free subscription (1 video demo)
    const { error: subError } = await supabaseAdmin
      .from('subscriptions')
      .insert({
        company_id: companyId,
        plan: 'free',
        videos_limit: 1,
        start_date: new Date().toISOString(),
        end_date: null, // No expiry for free plan
      })

    if (subError) {
      console.error('[Subscription Error]', subError)
      // Non-critical, continue
    }

    // 6. Auto sign-in with regular client (sets cookies)
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (signInError) {
      console.warn('[Auto Sign-In Warning]', signInError.message)
    }

    return NextResponse.json({
      success: true,
      user: {
        id: authUserId,
        email: email,
      },
      company: {
        id: companyId,
        name: companyName,
      },
    })

  } catch (error: any) {
    console.error('[Signup Rollback Triggered]', error)

    // Rollback: Clean up created resources
    if (companyId) {
      await supabaseAdmin.from('subscriptions').delete().eq('company_id', companyId)
      await supabaseAdmin.from('companies').delete().eq('id', companyId)
    }

    if (logoFileName) {
      await supabaseAdmin.storage.from('company-logos').remove([logoFileName])
    }

    if (authUserId) {
      await supabaseAdmin.auth.admin.deleteUser(authUserId).catch(() => {
        console.error('[Cleanup Warning] Could not delete auth user')
      })
    }

    return NextResponse.json(
      { error: error.message || 'Error al crear la cuenta' },
      { status: 500 }
    )
  }
}
