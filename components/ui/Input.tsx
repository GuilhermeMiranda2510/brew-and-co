'use client'

import React from 'react'

/* ─── Base Input ─── */

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helperText?: string
  error?: string
  success?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      success,
      leftIcon,
      rightIcon,
      fullWidth = true,
      required,
      id,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? `input-${Math.random().toString(36).slice(2, 9)}`
    const helpId = helperText ? `${inputId}-help` : undefined
    const errorId = error ? `${inputId}-error` : undefined
    const successId = success ? `${inputId}-success` : undefined
    const describedBy = [helpId, errorId, successId].filter(Boolean).join(' ') || undefined

    return (
      <div className={['flex flex-col gap-1.5', fullWidth ? 'w-full' : '', className].filter(Boolean).join(' ')}>
        {label && (
          <label
            htmlFor={inputId}
            className="font-body text-sm font-medium text-espresso-800 dark:text-cream-300"
          >
            {label}
            {required && (
              <span className="text-gold-500 ml-1" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-espresso-400 pointer-events-none"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            required={required}
            disabled={disabled}
            aria-required={required}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className={[
              'h-11 w-full rounded-md border bg-input-bg text-espresso-950 dark:text-cream-100',
              'font-body text-base placeholder:text-espresso-300 dark:placeholder:text-cream-600',
              'transition-[border-color,box-shadow] duration-fast ease-default',
              'outline-none',
              error
                ? 'border-red-500 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(220,38,38,0.12)]'
                : success
                ? 'border-green-500 focus:border-green-500 focus:shadow-[0_0_0_3px_rgba(5,150,105,0.12)]'
                : 'border-input-border hover:border-espresso-300 focus:border-gold-500 focus:shadow-[0_0_0_3px_rgba(212,168,67,0.15)]',
              leftIcon ? 'pl-10' : 'px-4',
              rightIcon ? 'pr-10' : 'pr-4',
              disabled ? 'opacity-50 cursor-not-allowed bg-cream-100 dark:bg-espresso-900' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            {...props}
          />

          {rightIcon && (
            <span
              className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso-400 pointer-events-none"
              aria-hidden="true"
            >
              {rightIcon}
            </span>
          )}
        </div>

        {error && (
          <p id={errorId} role="alert" className="flex items-center gap-1 text-xs text-red-600 font-medium">
            <span aria-hidden="true">⚠</span>
            {error}
          </p>
        )}

        {success && !error && (
          <p id={successId} className="flex items-center gap-1 text-xs text-green-700 font-medium">
            <span aria-hidden="true">✓</span>
            {success}
          </p>
        )}

        {helperText && !error && !success && (
          <p id={helpId} className="text-xs text-espresso-400 dark:text-cream-500">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)
Input.displayName = 'Input'

/* ─── Textarea ─── */

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  error?: string
  showCount?: boolean
  fullWidth?: boolean
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { label, helperText, error, showCount = false, maxLength, fullWidth = true, required, id, className = '', ...props },
    ref
  ) => {
    const [count, setCount] = React.useState(0)
    const textareaId = id ?? `textarea-${Math.random().toString(36).slice(2, 9)}`
    const errorId = error ? `${textareaId}-error` : undefined
    const helpId = helperText ? `${textareaId}-help` : undefined

    return (
      <div className={['flex flex-col gap-1.5', fullWidth ? 'w-full' : '', className].filter(Boolean).join(' ')}>
        {label && (
          <div className="flex items-center justify-between">
            <label htmlFor={textareaId} className="font-body text-sm font-medium text-espresso-800 dark:text-cream-300">
              {label}
              {required && <span className="text-gold-500 ml-1" aria-hidden="true">*</span>}
            </label>
            {showCount && maxLength && (
              <span className="text-xs text-espresso-400">
                {count} / {maxLength}
              </span>
            )}
          </div>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          required={required}
          maxLength={maxLength}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={[errorId, helpId].filter(Boolean).join(' ') || undefined}
          onChange={(e) => {
            setCount(e.target.value.length)
            props.onChange?.(e)
          }}
          className={[
            'w-full rounded-md border bg-input-bg px-4 py-3',
            'font-body text-base text-espresso-950 dark:text-cream-100',
            'placeholder:text-espresso-300 dark:placeholder:text-cream-600',
            'resize-y min-h-[120px]',
            'transition-[border-color,box-shadow] duration-fast ease-default outline-none',
            error
              ? 'border-red-500 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(220,38,38,0.12)]'
              : 'border-input-border hover:border-espresso-300 focus:border-gold-500 focus:shadow-[0_0_0_3px_rgba(212,168,67,0.15)]',
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />

        {error && (
          <p id={errorId} role="alert" className="flex items-center gap-1 text-xs text-red-600 font-medium">
            <span aria-hidden="true">⚠</span>
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={helpId} className="text-xs text-espresso-400 dark:text-cream-500">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)
Textarea.displayName = 'Textarea'
