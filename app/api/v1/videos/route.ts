import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('Authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Missing or invalid authorization header' }, { status: 401 })
    }

    const apiKey = authHeader.substring(7)

    const { data: company } = await supabase
      .from('companies')
      .select('id')
      .eq('api_key', apiKey)
      .single()

    if (!company) {
      return NextResponse.json({ error: 'Invalid API key' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')
    const status = searchParams.get('status')

    let query = supabase
      .from('videos')
      .select('*')
      .eq('company_id', company.id)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (status) {
      query = query.eq('status', status)
    }

    const { data: videos, error } = await query

    if (error) throw error

    return NextResponse.json({
      data: videos,
      pagination: {
        limit,
        offset,
        total: videos.length,
      },
    })
  } catch (error: any) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('Authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Missing or invalid authorization header' }, { status: 401 })
    }

    const apiKey = authHeader.substring(7)

    const { data: company } = await supabase
      .from('companies')
      .select('id')
      .eq('api_key', apiKey)
      .single()

    if (!company) {
      return NextResponse.json({ error: 'Invalid API key' }, { status: 401 })
    }

    const { data: users } = await supabase
      .from('users')
      .select('id')
      .eq('company_id', company.id)
      .limit(1)

    if (!users || users.length === 0) {
      return NextResponse.json({ error: 'No user found for company' }, { status: 400 })
    }

    const body = await request.json()
    const { title, description, prompt, template_id } = body

    if (!title || !prompt) {
      return NextResponse.json(
        { error: 'Missing required fields: title, prompt' },
        { status: 400 }
      )
    }

    const { data: video, error } = await supabase
      .from('videos')
      .insert({
        title,
        description,
        inputs: { prompt },
        template_id,
        user_id: users[0].id,
        company_id: company.id,
        status: 'pending',
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(
      {
        data: video,
        message: 'Video created successfully',
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
