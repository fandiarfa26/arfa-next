'use client'

import { Controller } from 'react-hook-form'

import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import type { InputHTMLAttributes } from 'react'

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'

type FormTextareaProps<TFieldValues extends FieldValues> =
  InputHTMLAttributes<HTMLTextAreaElement> & {
    control: Control<TFieldValues>
    name: FieldPath<TFieldValues>
    label?: string
  }

export function FormTextarea<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  ...props
}: FormTextareaProps<TFieldValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field>
          {label ? <FieldLabel>{label}</FieldLabel> : null}

          <FieldContent>
            <Textarea {...field} {...props} />

            {fieldState.error ? (
              <FieldError>{fieldState.error.message}</FieldError>
            ) : null}
          </FieldContent>
        </Field>
      )}
    />
  )
}
