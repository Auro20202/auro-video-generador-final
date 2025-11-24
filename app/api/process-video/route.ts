import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getSupabaseAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl) {
    throw new Error('supabaseUrl is required - check NEXT_PUBLIC_SUPABASE_URL or SUPABASE_URL env variable')
  }

  if (!supabaseServiceKey) {
    throw new Error('supabaseServiceKey is required - check SUPABASE_SERVICE_ROLE_KEY env variable')
  }

  return createClient(
    supabaseUrl,
    supabaseServiceKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  )
}

const supabase = getSupabaseAdmin()

/**
 * API Endpoint for Make.com automation
 * Receives video generation requests and updates video status
 */
export async function POST(request: Request) {
  try {
    const apiKey = request.headers.get('x-api-key')

    // Validate API key
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key required' },
        { status: 401 }
      )
    }

    // Get company by API key
    const { data: company } = await supabase
      .from('companies')
      .select('id, subscription_tier')
      .eq('api_key', apiKey)
      .maybeSingle()

    if (!company) {
      return NextResponse.json(
        { error: 'Invalid API key' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { video_id, status, result_url, thumbnail_url, error_message } = body

    if (!video_id) {
      return NextResponse.json(
        { error: 'video_id is required' },
        { status: 400 }
      )
    }

    // Update video status
    const updateData: any = {
      status: status || 'processing',
      updated_at: new Date().toISOString(),
    }

    if (result_url) updateData.result_url = result_url
    if (thumbnail_url) updateData.thumbnail_url = thumbnail_url
    if (error_message) updateData.error_message = error_message

    const { data: video, error } = await supabase
      .from('videos')
      .update(updateData)
      .eq('id', video_id)
      .eq('company_id', company.id) // Security: only update own videos
      .select()
      .single()

    if (error) {
      console.error('[Process Video Error]', error)
      return NextResponse.json(
        { error: 'Failed to update video' },
        { status: 500 }
      )
    }

    console.log(`✅ Video ${video_id} updated to status: ${status}`)

    return NextResponse.json({
      success: true,
      video: {
        id: video.id,
        status: video.status,
        result_url: video.result_url,
      },
    })

  } catch (error: any) {
    console.error('[Process Video Exception]', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * GET endpoint to check video status
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const videoId = searchParams.get('video_id')
    const apiKey = request.headers.get('x-api-key')

    if (!apiKey || !videoId) {
      return NextResponse.json(
        { error: 'API key and video_id required' },
        { status: 400 }
      )
    }

    // Get company by API key
    const { data: company } = await supabase
      .from('companies')
      .select('id')
      .eq('api_key', apiKey)
      .maybeSingle()

    if (!company) {
      return NextResponse.json(
        { error: 'Invalid API key' },
        { status: 401 }
      )
    }

    // Get video status
    const { data: video, error } = await supabase
      .from('videos')
      .select('id, status, result_url, thumbnail_url, created_at, updated_at')
      .eq('id', videoId)
      .eq('company_id', company.id)
      .maybeSingle()

    if (error || !video) {
      return NextResponse.json(
        { error: 'Video not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      video,
    })

  } catch (error: any) {
    console.error('[Get Video Status Exception]', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
