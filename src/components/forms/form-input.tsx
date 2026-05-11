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

import { Input } from '@/components/ui/input'

type FormInputProps<TFieldValues extends FieldValues> =
  InputHTMLAttributes<HTMLInputElement> & {
    control: Control<TFieldValues>
    name: FieldPath<TFieldValues>
    label?: string
  }

export function FormInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  ...props
}: FormInputProps<TFieldValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field>
          {label ? <FieldLabel>{label}</FieldLabel> : null}

          <FieldContent>
            <Input {...field} {...props} />

            {fieldState.error ? (
              <FieldError>{fieldState.error.message}</FieldError>
            ) : null}
          </FieldContent>
        </Field>
      )}
    />
  )
}
