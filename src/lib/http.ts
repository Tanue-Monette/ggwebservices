import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
} from 'axios'

export type AppError = {
  status?: number
  message: string
  code?: string
}

function toAppError(error: unknown): AppError {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{
      message?: string
      code?: string
    }>
    const status = axiosError.response?.status
    const code =
      axiosError.response?.data?.code ?? axiosError.code ?? undefined
    const message =
      axiosError.response?.data?.message ??
      axiosError.message ??
      'Une erreur est survenue.'

    return { status, message, code }
  }

  if (error instanceof Error) {
    return { message: error.message }
  }

  return { message: 'Une erreur est survenue.' }
}

const http: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10_000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toAppError(error)),
)

export async function get<T>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await http.get<T>(url, config)
  return response.data
}

export async function post<T, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await http.post<T>(url, body, config)
  return response.data
}

export { http }
