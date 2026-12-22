import { resolveMovedPair } from '../../../src/config/movedToHub'

interface Env {
  ASSETS: {
    fetch: (request: Request | string | URL) => Promise<Response>
  }
}

interface EventContext {
  request: Request
  env: Env
  params: { category?: string; pair?: string }
}

export async function onRequest({ request, env, params }: EventContext): Promise<Response> {
  const moved = resolveMovedPair(params.category ?? '', params.pair ?? '')
  if (moved?.type === 'redirect') return Response.redirect(moved.url, 301)
  if (moved?.type === 'gone') {
    const notFound = await env.ASSETS.fetch(new URL('/404', request.url))
    return new Response(notFound.body, { status: 404, headers: notFound.headers })
  }

  const res = await env.ASSETS.fetch(request)
  if (res.status !== 404) return res
  return env.ASSETS.fetch(new URL('/spa', request.url))
}
