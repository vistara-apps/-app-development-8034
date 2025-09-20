import React from 'react'
import { CheckCircle, AlertCircle, Clock, RefreshCw } from 'lucide-react'

const DeploymentStatusBadge = ({ variant }) => {
  const variants = {
    success: {
      icon: CheckCircle,
      text: 'Success',
      className: 'status-badge bg-success bg-opacity-20 text-success'
    },
    failed: {
      icon: AlertCircle,
      text: 'Failed',
      className: 'status-badge bg-error bg-opacity-20 text-error'
    },
    pending: {
      icon: Clock,
      text: 'Pending',
      className: 'status-badge bg-yellow-500 bg-opacity-20 text-yellow-400'
    },
    recovering: {
      icon: RefreshCw,
      text: 'Recovering',
      className: 'status-badge bg-accent bg-opacity-20 text-accent'
    }
  }

  const config = variants[variant] || variants.pending
  const Icon = config.icon

  return (
    <span className={config.className}>
      <Icon className="w-4 h-4 inline mr-1" />
      {config.text}
    </span>
  )
}

export default DeploymentStatusBadge