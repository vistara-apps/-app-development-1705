import React from 'react'

function DashboardCard({ 
  title, 
  value, 
  change, 
  changeType = 'positive', 
  icon: Icon, 
  className = '',
  variant = 'default',
  children 
}) {
  const baseClasses = "bg-dark-surface border border-dark-border rounded-lg p-6 shadow-card"
  
  const variantClasses = {
    default: baseClasses,
    compact: `${baseClasses} p-4`,
    gradient: `${baseClasses} gradient-card text-white border-0`
  }

  return (
    <div className={`${variantClasses[variant]} ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            {Icon && <Icon className="w-5 h-5 text-dark-muted" />}
            <h3 className="text-sm font-medium text-dark-muted">{title}</h3>
          </div>
          {change && (
            <span className={`text-xs font-medium ${
              changeType === 'positive' ? 'text-green-400' : 'text-red-400'
            }`}>
              {changeType === 'positive' ? '+' : ''}{change}
            </span>
          )}
        </div>
      )}
      
      {value && (
        <div className="text-2xl font-bold text-white mb-2">
          {value}
        </div>
      )}
      
      {children}
    </div>
  )
}

export default DashboardCard