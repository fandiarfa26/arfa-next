import { AppError, ValidationError } from './app-error'
import { ZodError } from 'zod'

export function mapError(error: unknown): string {
  if (error instanceof ValidationError) {
    const firstError = Object.values(error.details).flat()[0]
    return firstError || error.message
  }

  if (error instanceof AppError) {
    return error.message
  }

  if (error instanceof ZodError) {
    return error.issues[0]?.message || 'Invalid input'
  }

  if (error instanceof Error) {
    return error.message
  }

  if (typeof error === 'string') {
    return error
  }

  return 'An unexpected error occurred'
}
