import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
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

    const { data: video, error } = await supabase
      .from('videos')
      .select('*')
      .eq('id', params.id)
      .eq('company_id', company.id)
      .single()

    if (error || !video) {
      return NextResponse.json({ error: 'Video not found' }, { status: 404 })
    }

    return NextResponse.json({ data: video })
  } catch (error: any) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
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

    const { error } = await supabase
      .from('videos')
      .delete()
      .eq('id', params.id)
      .eq('company_id', company.id)

    if (error) throw error

    return NextResponse.json({ message: 'Video deleted successfully' })
  } catch (error: any) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
