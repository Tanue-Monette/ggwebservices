import { post, type AppError } from '@/lib/http'

export type ContactPayload = {
  name: string
  email: string
  service: string
  message: string
  consent: true
}

/**
 * Contact form submission.
 * - Dev without `VITE_API_URL`: resolves after a short delay (manual UI test).
 * - Production without `VITE_API_URL`: rejects — never fake success.
 */
export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const apiUrl = import.meta.env.VITE_API_URL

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

  await post<unknown, ContactPayload>('/contact', payload)
}
