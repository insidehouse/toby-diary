import type { APIRoute } from 'astro'

export const prerender = false

export const GET: APIRoute = async ({ request }) => {
  const cronSecret = import.meta.env.CRON_SECRET
  const deployHookUrl = import.meta.env.VERCEL_DEPLOY_HOOK_URL

  // Verify the request is from Vercel Cron or an authorized caller
  const vercelCronHeader = request.headers.get('x-vercel-cron')
  const authHeader = request.headers.get('authorization')
  const isVercelCron = vercelCronHeader === '1'
  const isAuthorized =
    cronSecret && authHeader === `Bearer ${cronSecret}`

  if (!isVercelCron && !isAuthorized) {
    return new Response(
      JSON.stringify({ success: false, error: 'Unauthorized' }),
      { status: 401, headers: { 'Content-Type': 'application/json' } }
    )
  }

  if (!deployHookUrl) {
    return new Response(
      JSON.stringify({ success: false, error: 'VERCEL_DEPLOY_HOOK_URL not configured' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }

  try {
    const response = await fetch(deployHookUrl, { method: 'POST' })

    if (!response.ok) {
      throw new Error(`Deploy hook responded with status ${response.status}`)
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Rebuild triggered' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return new Response(
      JSON.stringify({ success: false, error: message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
