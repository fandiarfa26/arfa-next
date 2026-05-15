import 'server-only'
import { auth } from '@/lib/auth/auth'
import { apiClient, FetchOptions } from './client'

/**
 * Server-side API client that automatically includes the user's access token
 * if they are authenticated.
 */
export async function serverClient<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  const session = await auth()
  const accessToken = session?.user?.accessToken

  return apiClient<T>(endpoint, {
    ...options,
    accessToken: accessToken || options.accessToken,
  })
}
