import React from 'react'
import { AlertTriangle, Info, AlertCircle, X } from 'lucide-react'

const AlertNotification = ({ variant = 'info', message, onDismiss }) => {
  const variants = {
    info: {
      icon: Info,
      className: 'bg-primary bg-opacity-20 border-primary text-primary'
    },
    warning: {
      icon: AlertTriangle,
      className: 'bg-yellow-500 bg-opacity-20 border-yellow-500 text-yellow-400'
    },
    error: {
      icon: AlertCircle,
      className: 'bg-error bg-opacity-20 border-error text-error'
    }
  }

  const config = variants[variant] || variants.info
  const Icon = config.icon

  return (
    <div className={`flex items-center justify-between p-4 border rounded-md ${config.className}`}>
      <div className="flex items-center space-x-3">
        <Icon className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm">{message}</p>
      </div>
      {onDismiss && (
        <button onClick={onDismiss} className="flex-shrink-0 ml-4">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}

export default AlertNotification