import React from 'react'
import { Bot, Brain, AlertTriangle, CheckCircle } from 'lucide-react'

const AIStatusIndicator = ({ status }) => {
  const variants = {
    typing: {
      icon: Bot,
      text: 'AI Analyzing...',
      className: 'text-accent',
      animated: true
    },
    thinking: {
      icon: Brain,
      text: 'AI Processing...',
      className: 'text-primary',
      animated: true
    },
    error: {
      icon: AlertTriangle,
      text: 'AI Unavailable',
      className: 'text-error',
      animated: false
    },
    ready: {
      icon: CheckCircle,
      text: 'AI Ready',
      className: 'text-success',
      animated: false
    }
  }

  const config = variants[status] || variants.ready
  const Icon = config.icon

  return (
    <div className="flex items-center space-x-2">
      <Icon className={`w-5 h-5 ${config.className} ${config.animated ? 'animate-pulse' : ''}`} />
      <span className={`text-sm ${config.className}`}>{config.text}</span>
    </div>
  )
}

export default AIStatusIndicator