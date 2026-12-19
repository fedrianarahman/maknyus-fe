/**
 * SelectInput — custom select bergaya Mantine.
 * Fitur: dropdown panel rapi, tombol × clear, chevron, keyboard navigation.
 */
import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'

export interface SelectOption {
  value: string
  label: string
}

interface SelectInputProps {
  label?: string
  placeholder?: string
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  /** Jika true, tampilkan tombol × untuk clear value */
  clearable?: boolean
  disabled?: boolean
  required?: boolean
}

export default function SelectInput({
  label,
  placeholder = 'Pilih...',
  options,
  value,
  onChange,
  clearable = true,
  disabled = false,
}: SelectInputProps) {
  const [open, setOpen] = useState(false)
  const [focused, setFocused] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const selectedOption = options.find((o) => o.value === value) ?? null

  // close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
        setFocused(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // scroll active option into view when dropdown opens
  useEffect(() => {
    if (!open || !listRef.current) return
    const active = listRef.current.querySelector('[data-active="true"]') as HTMLElement | null
    active?.scrollIntoView({ block: 'nearest' })
  }, [open])

  const handleToggle = () => {
    if (disabled) return
    setOpen((o) => !o)
    setFocused(true)
  }

  const handleSelect = (optionValue: string) => {
    onChange(optionValue)
    setOpen(false)
    triggerRef.current?.focus()
  }

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation()
    onChange('')
    setOpen(false)
    triggerRef.current?.focus()
  }

  // keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return
    const currentIndex = options.findIndex((o) => o.value === value)

    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (!open) { setOpen(true); break }
        // if open and something highlighted, select it — handled per-item
        break
      case 'ArrowDown':
        e.preventDefault()
        if (!open) { setOpen(true); break }
        if (currentIndex < options.length - 1) onChange(options[currentIndex + 1].value)
        break
      case 'ArrowUp':
        e.preventDefault()
        if (currentIndex > 0) onChange(options[currentIndex - 1].value)
        break
      case 'Escape':
        setOpen(false)
        triggerRef.current?.focus()
        break
      case 'Tab':
        setOpen(false)
        break
    }
  }

  const isFocusRing = focused || open

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* Label */}
      {label && (
        <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">{label}</label>
      )}

      {/* Trigger */}
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => { if (!open) setFocused(false) }}
        className={[
          'flex w-full items-center justify-between gap-2 rounded-md border bg-[#F8F9FB]',
          'px-3 py-2.5 text-sm transition-colors outline-none',
          'disabled:cursor-not-allowed disabled:opacity-50',
          isFocusRing
            ? 'border-[#EE761D] ring-2 ring-[#EE761D]/20'
            : 'border-[#E0E0E0] hover:border-[#CCCCCC]',
        ].join(' ')}
      >
        {/* Selected value or placeholder */}
        <span className={selectedOption ? 'text-[#1A1A1A]' : 'text-[#BBBBBB]'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        {/* Right side: clear button + chevron */}
        <span className="flex shrink-0 items-center gap-1">
          {clearable && selectedOption && (
            <span
              role="button"
              aria-label="Hapus pilihan"
              tabIndex={0}
              onClick={handleClear}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChange(''); setOpen(false) } }}
              className="flex size-4 items-center justify-center rounded-full bg-[#CCCCCC] text-white hover:bg-[#AAAAAA] transition-colors"
            >
              <X className="size-2.5" />
            </span>
          )}
          <ChevronDown
            className={[
              'size-4 text-[#AAAAAA] transition-transform duration-200',
              open ? 'rotate-180' : '',
            ].join(' ')}
          />
        </span>
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-md border border-[#E8E8E8] bg-white shadow-lg">
          <ul
            ref={listRef}
            role="listbox"
            className="max-h-52 overflow-y-auto py-1"
          >
            {options.length === 0 ? (
              <li className="px-3 py-2.5 text-xs text-[#AAAAAA]">Tidak ada opsi.</li>
            ) : (
              options.map((opt) => {
                const isSelected = opt.value === value
                return (
                  <li
                    key={opt.value}
                    role="option"
                    aria-selected={isSelected}
                    data-active={isSelected}
                    onClick={() => handleSelect(opt.value)}
                    className={[
                      'flex cursor-pointer items-center justify-between px-3 py-2.5 text-sm',
                      'transition-colors select-none',
                      isSelected
                        ? 'bg-orange-50 text-[#EE761D] font-medium'
                        : 'text-[#1A1A1A] hover:bg-[#F8F9FB]',
                    ].join(' ')}
                  >
                    <span>{opt.label}</span>
                    {isSelected && <Check className="size-3.5 text-[#EE761D]" />}
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
