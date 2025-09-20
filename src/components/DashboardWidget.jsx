import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const DashboardWidget = ({ title, value, icon, trend, trendUp }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary bg-opacity-20 rounded-md text-primary">
            {icon}
          </div>
          <div>
            <p className="text-sm text-text-secondary">{title}</p>
            <p className="text-2xl font-bold text-text-primary">{value}</p>
          </div>
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 ${trendUp ? 'text-success' : 'text-error'}`}>
            {trendUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span className="text-sm font-medium">{trend}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardWidget