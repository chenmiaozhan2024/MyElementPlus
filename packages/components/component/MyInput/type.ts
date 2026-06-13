import { FormEventHandler } from 'react'

export interface MyInputProps {
  type?: string //input类型
  size?: 'large' | 'small'
  disabled?: boolean
  clearable?: boolean //是否支持一键清空
  showPassword?: boolean //是否展示密码
  preped?: React.ReactNode
  append?: React.ReactNode
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  modelValue?: string
  placeholder?: string
  readonly?: boolean
  autocomplete?: string
  autofocus?: boolean
  form?: string
  onUpdateModelValue?: (value: string) => void
  onInput?: FormEventHandler<HTMLInputElement>
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement | HTMLTextAreaElement>
}

export interface InputInstance {
  focus: () => void
  blur: () => void
  clear: () => void
  select: () => void
  input: HTMLInputElement | null
  textarea: HTMLTextAreaElement | null
}
