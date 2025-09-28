'use client'

import { useState } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

interface FilterOption {
  value: string
  label: string
}

interface FilterDropdownProps {
  label: string
  options: FilterOption[]
  selectedValues: string[]
  onSelectionChange: (values: string[]) => void
  multiple?: boolean
}

export function FilterDropdown({
  label,
  options,
  selectedValues,
  onSelectionChange,
  multiple = false
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleOptionClick = (value: string) => {
    if (multiple) {
      const newValues = selectedValues.includes(value)
        ? selectedValues.filter(v => v !== value)
        : [...selectedValues, value]
      onSelectionChange(newValues)
    } else {
      onSelectionChange([value])
      setIsOpen(false)
    }
  }

  const displayText = selectedValues.length === 0
    ? label
    : selectedValues.length === 1
    ? options.find(opt => opt.value === selectedValues[0])?.label || label
    : `${selectedValues.length} selected`

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-full bg-white border border-gray-300 rounded-lg px-4 py-3
                 pl-3 pr-10 text-left cursor-default focus:outline-none focus:ring-2
                 focus:ring-blue-500 focus:border-blue-500 text-sm"
      >
        <span className="block truncate">{displayText}</span>
        <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
          <ChevronDownIcon className="h-5 w-5 text-gray-400" />
        </span>
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-lg py-1
                      ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none">
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => handleOptionClick(option.value)}
              className={`cursor-pointer select-none relative py-2 pl-3 pr-9 hover:bg-blue-50
                        ${selectedValues.includes(option.value)
                          ? 'bg-blue-100 text-blue-900'
                          : 'text-gray-900'}`}
            >
              <span className="block truncate font-normal">
                {option.label}
              </span>
              {selectedValues.includes(option.value) && (
                <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-blue-600">
                  ✓
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-5"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}