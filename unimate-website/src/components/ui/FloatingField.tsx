'use client'

import {
  useCallback, useEffect, useId, useRef, useState,
  type InputHTMLAttributes, type TextareaHTMLAttributes,
} from 'react'

type Shared = {
  label: string
  /** Optional id override; otherwise a stable one is generated. */
  id?: string
  /** Pass through to the native element. */
  required?: boolean
  name: string
}

type InputProps = Shared &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'placeholder' | 'name'> & {
    multiline?: false
    rows?: never
  }

type TextareaProps = Shared &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'placeholder' | 'name'> & {
    multiline: true
    rows?: number
  }

type Props = InputProps | TextareaProps

/**
 * Themed form field with a floating label. Tracks focus + value in React state
 * (no placeholder-hack), and listens for Chrome's `-webkit-autofill` animation
 * so autofilled fields are treated as "filled" and the label stays floated.
 */
export function FloatingField(props: Props) {
  const generatedId = useId()
  const id = props.id ?? generatedId
  const { label, name, required, multiline, ...rest } = props as Props & { multiline?: boolean }

  const [focused, setFocused] = useState(false)
  const [hasValue, setHasValue] = useState(false)
  const ref = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null)

  // Chrome applies a `background-color` change on autofill, which we can detect
  // via a zero-length CSS animation (defined in globals.css: @keyframes onAutoFillStart).
  const onAnimStart = useCallback((e: React.AnimationEvent) => {
    if (e.animationName === 'onAutoFillStart') setHasValue(true)
    if (e.animationName === 'onAutoFillCancel') setHasValue(!!(ref.current && ref.current.value))
  }, [])

  // Keep hasValue in sync when the field mounts / value changes externally.
  useEffect(() => {
    if (ref.current) setHasValue(!!ref.current.value)
  }, [])

  const floated = focused || hasValue
  const borderColor = focused ? 'var(--accent)' : 'var(--border)'

  const wrap: React.CSSProperties = { position: 'relative', display: 'block' }
  const base: React.CSSProperties = {
    width: '100%',
    padding: multiline ? '22px 14px 10px' : '20px 14px 6px',
    borderRadius: 13,
    border: `1px solid ${borderColor}`,
    background: 'var(--solid)',
    color: 'var(--text)',
    fontSize: 15,
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color .18s',
    ...(multiline ? { resize: 'vertical' as const } : {}),
  }
  const labelStyle: React.CSSProperties = {
    position: 'absolute',
    left: 14,
    top: floated ? 6 : 15,
    fontSize: floated ? 11 : 15,
    color: floated ? 'var(--accent)' : 'var(--muted)',
    pointerEvents: 'none',
    transition: 'top .18s, font-size .18s, color .18s',
    background: 'transparent',
  }

  const commonHandlers = {
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFocused(true)
      ;(rest as { onFocus?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void }).onFocus?.(e)
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFocused(false)
      setHasValue(!!e.currentTarget.value)
      ;(rest as { onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void }).onBlur?.(e)
    },
    onInput: (e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setHasValue(!!e.currentTarget.value)
      ;(rest as { onInput?: (e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => void }).onInput?.(e)
    },
    onAnimationStart: onAnimStart,
  }

  return (
    <label htmlFor={id} style={wrap}>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          required={required}
          ref={(el) => { ref.current = el }}
          rows={(rest as TextareaProps).rows ?? 4}
          style={base}
          data-autofill-detect
          {...(rest as Omit<TextareaProps, 'multiline' | 'rows' | 'label' | 'name' | 'required'>)}
          {...commonHandlers}
        />
      ) : (
        <input
          id={id}
          name={name}
          required={required}
          ref={(el) => { ref.current = el }}
          style={base}
          data-autofill-detect
          {...(rest as Omit<InputProps, 'multiline' | 'label' | 'name' | 'required'>)}
          {...commonHandlers}
        />
      )}
      <span style={labelStyle}>{label}{required ? ' *' : ''}</span>
    </label>
  )
}
