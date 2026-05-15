import { z } from 'zod'
import { env } from '@/lib/env/env'
import { AppError, UnauthorizedError, ForbiddenError, NotFoundError, ValidationError } from '@/lib/errors/app-error'

export interface FetchOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>
  accessToken?: string
  next?: NextFetchRequestConfig
}

export async function apiClient<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  const { params, headers, accessToken, ...init } = options

  // Construct URL
  const baseUrl = env.NEXT_PUBLIC_API_URL.replace(/\/$/, '')
  let url = endpoint.startsWith('http') ? endpoint : `${baseUrl}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`

  // Add query parameters
  if (params) {
    const searchParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, String(value))
      }
    })
    const queryString = searchParams.toString()
    if (queryString) {
      url += (url.includes('?') ? '&' : '?') + queryString
    }
  }

  const finalHeaders = new Headers(headers)
  
  if (!finalHeaders.has('Content-Type')) {
    finalHeaders.set('Content-Type', 'application/json')
  }

  if (accessToken) {
    finalHeaders.set('Authorization', `Bearer ${accessToken}`)
  }

  const response = await fetch(url, {
    ...init,
    headers: finalHeaders,
  })

  if (!response.ok) {
    let errorData
    try {
      errorData = await response.json()
    } catch {
      errorData = { message: response.statusText }
    }

    const message = errorData.message || response.statusText
    const status = response.status
    const code = errorData.code
    const details = errorData.details

    switch (status) {
      case 401:
        throw new UnauthorizedError(message)
      case 403:
        throw new ForbiddenError(message)
      case 404:
        throw new NotFoundError(message)
      case 422:
        throw new ValidationError(details || {})
      default:
        throw new AppError(message, status, code, details)
    }
  }

  if (response.status === 204) {
    return {} as T
  }

  const contentType = response.headers.get('content-type')
  if (contentType && contentType.includes('application/json')) {
    return response.json()
  }

  return {} as T
}

/**
 * Type-safe API client that validates the response using a Zod schema.
 */
export async function parsedApiClient<T>(
  schema: z.Schema<T>,
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  const data = await apiClient<unknown>(endpoint, options)
  const result = schema.safeParse(data)

  if (!result.success) {
    throw result.error
  }

  return result.data
}
