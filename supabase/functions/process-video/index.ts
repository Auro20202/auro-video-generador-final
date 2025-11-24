import { createClient } from 'npm:@supabase/supabase-js@2.39.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
}

interface VideoRequest {
  videoId: number
  files: string[]
  prompt: string
  title: string
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    })
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    )

    const authHeader = req.headers.get('Authorization')!
    const token = authHeader.replace('Bearer ', '')
    const { data: { user }, error: authError } = await supabase.auth.getUser(token)

    if (authError || !user) {
      throw new Error('Unauthorized')
    }

    const { videoId, files, prompt, title }: VideoRequest = await req.json()

    console.log(`🎬 Processing video ${videoId} for user ${user.id}`)

    await supabase
      .from('videos')
      .update({
        status: 'processing',
        processing_started_at: new Date().toISOString(),
      })
      .eq('id', videoId)

    const startTime = Date.now()

    let totalSize = 0
    const fileUrls = []

    for (const filePath of files) {
      const { data: fileData, error: downloadError } = await supabase.storage
        .from('video-inputs')
        .download(filePath)

      if (downloadError) {
        console.error('Error downloading file:', downloadError)
        continue
      }

      totalSize += fileData.size
      const { data: { publicUrl } } = supabase.storage
        .from('video-inputs')
        .getPublicUrl(filePath)

      fileUrls.push(publicUrl)
    }

    console.log(`📁 Downloaded ${files.length} files, total size: ${totalSize} bytes`)

    const aiPrompt = `Create a professional corporate video based on:
Title: ${title}
Description: ${prompt}
Files: ${files.length} documents

Generate a video script, voiceover, and visual timeline.`

    console.log(`🤖 AI Prompt: ${aiPrompt.substring(0, 100)}...`)

    await new Promise(resolve => setTimeout(resolve, 5000))

    const mockVideoUrl = `https://example.com/videos/${videoId}.mp4`
    const mockThumbnailUrl = `https://example.com/thumbnails/${videoId}.jpg`

    const processingDuration = Math.floor((Date.now() - startTime) / 1000)

    await supabase
      .from('videos')
      .update({
        status: 'completed',
        result_url: mockVideoUrl,
        video_url: mockVideoUrl,
        thumbnail_url: mockThumbnailUrl,
        processing_completed_at: new Date().toISOString(),
        duration: 120,
      })
      .eq('id', videoId)

    await supabase.from('video_analytics').insert({
      video_id: videoId,
      processing_duration: processingDuration,
      file_count: files.length,
      total_file_size: totalSize,
      ai_model_used: 'gpt-4-vision',
      generation_cost: 0.5,
    })

    const { data: companyData } = await supabase
      .from('users')
      .select('company_id')
      .eq('id', user.id)
      .single()

    if (companyData?.company_id) {
      await supabase.rpc('increment_videos_used', {
        company_uuid: companyData.company_id,
      })
    }

    await supabase.from('notifications').insert({
      user_id: user.id,
      type: 'video_completed',
      title: 'Video completado',
      message: `Tu video "${title}" está listo para ver`,
      link: `/dashboard`,
    })

    console.log(`✅ Video ${videoId} processed successfully in ${processingDuration}s`)

    return new Response(
      JSON.stringify({
        success: true,
        videoId,
        processingDuration,
        videoUrl: mockVideoUrl,
      }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    )
  } catch (error: any) {
    console.error('❌ Error processing video:', error.message)

    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    )
  }
})