'use client'

import { useState } from 'react'
import {
  BLOG_BUTTON_COLORS,
  DEFAULT_BLOG_BUTTON,
  blogButtonStyle,
  normalizeButtonUrl,
  type BlogButton,
} from '@/lib/blogButton'

interface BlogButtonDialogProps {
  /** The button being edited, or null when adding a new one. */
  initial: BlogButton | null
  onSubmit: (button: BlogButton) => void
  onRemove: () => void
  onClose: () => void
}

const fieldClass =
  'w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#075E54] focus:outline-none focus:ring-2 focus:ring-[#25D366]/40'

function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { v: T; l: string }[]
  onChange: (value: T) => void
}) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-1.5 text-xs font-bold text-gray-500">{label}</p>
      <div className="flex rounded-lg bg-[#f0f2f5] p-1">
        {options.map((o) => (
          <button
            key={o.v}
            type="button"
            aria-pressed={value === o.v}
            onClick={() => onChange(o.v)}
            className={`flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition ${
              value === o.v ? 'bg-white text-[#075E54] shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            {o.l}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function BlogButtonDialog({ initial, onSubmit, onRemove, onClose }: BlogButtonDialogProps) {
  const [button, setButton] = useState<BlogButton>(initial ?? DEFAULT_BLOG_BUTTON)
  const [error, setError] = useState('')

  const update = (patch: Partial<BlogButton>) => {
    setButton((prev) => ({ ...prev, ...patch }))
    setError('')
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = button.text.trim()
    const url = normalizeButtonUrl(button.url)
    if (!text) return setError('Please enter the button text.')
    if (!url) return setError('Please enter a valid link, for example https://www.example.com')
    onSubmit({ ...button, text, url })
  }

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="blog-button-title"
        noValidate
        onSubmit={submit}
        className="max-h-full w-full max-w-md space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
      >
        <h3 id="blog-button-title" className="text-lg font-bold text-gray-900">
          {initial ? 'Edit button' : 'Add button'}
        </h3>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-gray-500">Button text</span>
          <input
            autoFocus
            value={button.text}
            onChange={(e) => update({ text: e.target.value })}
            placeholder="Book a free demo"
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-gray-500">Link</span>
          <input
            type="url"
            value={button.url}
            onChange={(e) => update({ url: e.target.value })}
            placeholder="https://www.example.com"
            className={fieldClass}
          />
        </label>

        {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}

        <div role="group" aria-label="Color">
          <p className="mb-1.5 text-xs font-bold text-gray-500">Color</p>
          <div className="flex flex-wrap items-center gap-2">
            {BLOG_BUTTON_COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                title={c.name}
                aria-label={c.name}
                aria-pressed={button.color.toLowerCase() === c.value.toLowerCase()}
                onClick={() => update({ color: c.value })}
                className={`h-8 w-8 rounded-full border border-black/10 ${
                  button.color.toLowerCase() === c.value.toLowerCase() ? 'ring-2 ring-gray-900 ring-offset-2' : ''
                }`}
                style={{ background: c.value }}
              />
            ))}
            <label className="ml-1 flex items-center gap-2 text-xs font-medium text-gray-500">
              Custom
              <input
                type="color"
                value={button.color}
                onChange={(e) => update({ color: e.target.value })}
                className="h-8 w-10 cursor-pointer rounded border border-gray-300 bg-white p-0.5"
              />
            </label>
          </div>
        </div>

        <Choice
          label="Style"
          value={button.variant}
          onChange={(variant) => update({ variant })}
          options={[{ v: 'filled', l: 'Filled' }, { v: 'outline', l: 'Outline' }]}
        />
        <Choice
          label="Size"
          value={button.size}
          onChange={(size) => update({ size })}
          options={[{ v: 'small', l: 'Small' }, { v: 'medium', l: 'Medium' }, { v: 'large', l: 'Large' }, { v: 'full', l: 'Full width' }]}
        />
        <Choice
          label="Position"
          value={button.align}
          onChange={(align) => update({ align })}
          options={[{ v: 'left', l: 'Left' }, { v: 'center', l: 'Center' }, { v: 'right', l: 'Right' }]}
        />

        {/* Preview uses the same CSS as the published article */}
        <div className="blog-prose rounded-xl border border-gray-200 bg-[#FBFBF8] px-4 py-5">
          <p className="blog-btn-row" data-align={button.align}>
            <span
              className="blog-btn"
              data-variant={button.variant}
              data-size={button.size}
              style={blogButtonStyle(button.color) as React.CSSProperties}
            >
              {button.text.trim() || 'Button text'}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          {initial && (
            <button type="button" onClick={onRemove} className="rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
              Remove
            </button>
          )}
          <button type="button" onClick={onClose} className="ml-auto rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-[#f0f2f5]">
            Cancel
          </button>
          <button type="submit" className="rounded-lg bg-[#075E54] px-5 py-2 text-sm font-bold text-white hover:bg-[#064c44]">
            {initial ? 'Save changes' : 'Add button'}
          </button>
        </div>
      </form>
    </div>
  )
}
