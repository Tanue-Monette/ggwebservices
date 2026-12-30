import { post, type AppError } from '@/lib/http'

export type NewsletterPayload = {
  email: string
}

/**
 * Newsletter signup.
 * - Dev without `API_URL`: resolves after a short delay (manual UI test).
 * - Production without `API_URL`: rejects — never fake success.
 */
export async function subscribeNewsletter(payload: NewsletterPayload): Promise<void> {
  const apiUrl = import.meta.env.API_URL

  if (!apiUrl) {
    if (import.meta.env.DEV) {
      await new Promise<void>((resolve) => {
        window.setTimeout(resolve, 600)
      })
      return
    }

    const error: AppError = {
      message: "L'envoi n'est pas disponible pour le moment",
      code: 'API_UNAVAILABLE',
    }
    throw error
  }

  await post<unknown, NewsletterPayload>('/newsletter', payload)
}
