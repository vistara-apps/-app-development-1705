import React from 'react'

function TextInput({ 
  label, 
  error, 
  icon: Icon, 
  variant = 'default',
  className = '',
  ...props 
}) {
  const inputClasses = `w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
    variant === 'withIcon' ? 'pl-10' : ''
  } ${error ? 'border-red-500 focus:ring-red-500' : ''}`

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-dark-text mb-2">
          {label}
        </label>
      )}
      
      <div className="relative">
        {Icon && variant === 'withIcon' && (
          <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-muted" />
        )}
        <input
          className={inputClasses}
          {...props}
        />
      </div>
      
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  )
}

export default TextInput