import React, { useState, useEffect } from 'react'
import DashboardWidget from './DashboardWidget'
import DeploymentStatusBadge from './DeploymentStatusBadge'
import AlertNotification from './AlertNotification'
import AIStatusIndicator from './AIStatusIndicator'
import { TrendingUp, TrendingDown, Shield, Zap, AlertTriangle, CheckCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const Dashboard = () => {
  const [alerts, setAlerts] = useState([])
  const [aiStatus, setAiStatus] = useState('ready')
  
  // Mock deployment data
  const deploymentStats = {
    total: 342,
    successful: 327,
    failed: 15,
    recovering: 2,
    successRate: 95.6
  }

  const recentDeployments = [
    {
      id: 1,
      project: 'Frontend App',
      status: 'success',
      commit: 'abc123f',
      timestamp: '2 min ago',
      url: 'frontend-app.vercel.app'
    },
    {
      id: 2,
      project: 'API Service',
      status: 'recovering',
      commit: 'def456g',
      timestamp: '5 min ago',
      url: 'api.netlify.app'
    },
    {
      id: 3,
      project: 'Landing Page',
      status: 'failed',
      commit: 'ghi789h',
      timestamp: '12 min ago',
      url: 'landing.vercel.app'
    },
    {
      id: 4,
      project: 'Dashboard',
      status: 'success',
      commit: 'jkl012i',
      timestamp: '18 min ago',
      url: 'dashboard.amplify.aws'
    }
  ]

  const chartData = [
    { time: '00:00', deployments: 12, success: 11, failed: 1 },
    { time: '04:00', deployments: 8, success: 8, failed: 0 },
    { time: '08:00', deployments: 24, success: 22, failed: 2 },
    { time: '12:00', deployments: 18, success: 17, failed: 1 },
    { time: '16:00', deployments: 32, success: 30, failed: 2 },
    { time: '20:00', deployments: 15, success: 14, failed: 1 },
  ]

  // Simulate real-time alerts
  useEffect(() => {
    const interval = setInterval(() => {
      const alertTypes = [
        { type: 'error', message: 'Deployment failed for Frontend App - commit abc123f' },
        { type: 'warning', message: 'High error rate detected on API Service' },
        { type: 'info', message: 'Auto-recovery initiated for Landing Page' },
      ]
      
      if (Math.random() > 0.8) {
        const randomAlert = alertTypes[Math.floor(Math.random() * alertTypes.length)]
        setAlerts(prev => [{ id: Date.now(), ...randomAlert }, ...prev.slice(0, 4)])
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleAutoRecover = (deploymentId) => {
    setAiStatus('thinking')
    setTimeout(() => {
      setAiStatus('ready')
      setAlerts(prev => [
        { id: Date.now(), type: 'info', message: `Auto-recovery initiated for deployment ${deploymentId}` },
        ...prev.slice(0, 4)
      ])
    }, 2000)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Deployment Dashboard</h1>
          <p className="mt-1 text-text-secondary">Monitor and manage your deployment health</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <AIStatusIndicator status={aiStatus} />
        </div>
      </div>

      {/* Alert Notifications */}
      {alerts.length > 0 && (
        <div className="space-y-2">
          {alerts.slice(0, 3).map((alert) => (
            <AlertNotification key={alert.id} variant={alert.type} message={alert.message} />
          ))}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardWidget
          title="Total Deployments"
          value={deploymentStats.total}
          icon={<Shield className="w-6 h-6" />}
          trend="+12%"
          trendUp={true}
        />
        <DashboardWidget
          title="Success Rate"
          value={`${deploymentStats.successRate}%`}
          icon={<CheckCircle className="w-6 h-6" />}
          trend="+2.1%"
          trendUp={true}
        />
        <DashboardWidget
          title="Failed Deployments"
          value={deploymentStats.failed}
          icon={<AlertTriangle className="w-6 h-6" />}
          trend="-8%"
          trendUp={false}
        />
        <DashboardWidget
          title="Auto-Recoveries"
          value="24"
          icon={<Zap className="w-6 h-6" />}
          trend="+15%"
          trendUp={true}
        />
      </div>

      {/* Charts and Recent Deployments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Deployment Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Deployment Activity (24h)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(220 20% 15%)', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: 'hsl(220 15% 95%)'
                }} 
              />
              <Line type="monotone" dataKey="deployments" stroke="hsl(220 80% 50%)" strokeWidth={2} />
              <Line type="monotone" dataKey="success" stroke="hsl(130 60% 45%)" strokeWidth={2} />
              <Line type="monotone" dataKey="failed" stroke="hsl(0 70% 50%)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Deployments */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Deployments</h3>
          <div className="space-y-4">
            {recentDeployments.map((deployment) => (
              <div key={deployment.id} className="flex items-center justify-between p-3 bg-bg rounded-md">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <DeploymentStatusBadge variant={deployment.status} />
                    <div>
                      <p className="font-medium text-text-primary">{deployment.project}</p>
                      <p className="text-sm text-text-secondary">{deployment.commit} • {deployment.timestamp}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {deployment.status === 'failed' && (
                    <button 
                      onClick={() => handleAutoRecover(deployment.id)}
                      className="btn-primary text-xs"
                    >
                      Auto-Recover
                    </button>
                  )}
                  <button className="btn-secondary text-xs">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard