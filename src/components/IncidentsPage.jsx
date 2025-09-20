import React, { useState } from 'react'
import DeploymentStatusBadge from './DeploymentStatusBadge'
import { AlertTriangle, Clock, CheckCircle, ExternalLink } from 'lucide-react'

const IncidentsPage = () => {
  const [incidents] = useState([
    {
      id: 1,
      title: 'Frontend App Deployment Failure',
      project: 'Frontend App',
      status: 'resolved',
      severity: 'high',
      startTime: '2024-01-15 14:30:00',
      resolveTime: '2024-01-15 14:45:00',
      duration: '15 min',
      affectedUsers: 1250,
      rootCause: 'Build process failed due to dependency conflict',
      actions: ['Auto-rollback initiated', 'Dependencies updated', 'Redeploy successful']
    },
    {
      id: 2,
      title: 'API Service High Error Rate',
      project: 'API Service',
      status: 'investigating',
      severity: 'medium',
      startTime: '2024-01-15 16:20:00',
      resolveTime: null,
      duration: '45 min',
      affectedUsers: 500,
      rootCause: 'Under investigation',
      actions: ['Alert triggered', 'Team notified', 'Monitoring increased']
    },
    {
      id: 3,
      title: 'Landing Page 404 Errors',
      project: 'Landing Page',
      status: 'resolved',
      severity: 'low',
      startTime: '2024-01-15 12:15:00',
      resolveTime: '2024-01-15 12:25:00',
      duration: '10 min',
      affectedUsers: 75,
      rootCause: 'Routing configuration error',
      actions: ['Configuration fixed', 'Cache cleared', 'Deployment verified']
    }
  ])

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-error'
      case 'medium': return 'text-yellow-400'
      case 'low': return 'text-success'
      default: return 'text-text-secondary'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved': return <CheckCircle className="w-5 h-5 text-success" />
      case 'investigating': return <Clock className="w-5 h-5 text-yellow-400" />
      case 'critical': return <AlertTriangle className="w-5 h-5 text-error" />
      default: return <AlertTriangle className="w-5 h-5 text-text-secondary" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Incidents</h1>
          <p className="mt-1 text-text-secondary">View and manage deployment incidents and their resolutions</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-4">
          <select className="bg-surface border border-gray-600 rounded-md px-3 py-2 text-text-primary">
            <option>All Incidents</option>
            <option>Open</option>
            <option>Resolved</option>
          </select>
          <select className="bg-surface border border-gray-600 rounded-md px-3 py-2 text-text-primary">
            <option>All Severity</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </div>

      {/* Incidents List */}
      <div className="space-y-4">
        {incidents.map((incident) => (
          <div key={incident.id} className="card">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  {getStatusIcon(incident.status)}
                  <h3 className="font-semibold text-text-primary">{incident.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full bg-opacity-20 ${getSeverityColor(incident.severity)}`}>
                    {incident.severity.toUpperCase()}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-text-secondary">Project:</span>
                    <p className="text-text-primary font-medium">{incident.project}</p>
                  </div>
                  <div>
                    <span className="text-text-secondary">Duration:</span>
                    <p className="text-text-primary font-medium">{incident.duration}</p>
                  </div>
                  <div>
                    <span className="text-text-secondary">Affected Users:</span>
                    <p className="text-text-primary font-medium">{incident.affectedUsers.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-text-secondary">Started:</span>
                    <p className="text-text-primary font-medium">{new Date(incident.startTime).toLocaleTimeString()}</p>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div>
                    <span className="text-text-secondary text-sm">Root Cause:</span>
                    <p className="text-text-primary">{incident.rootCause}</p>
                  </div>
                  <div>
                    <span className="text-text-secondary text-sm">Actions Taken:</span>
                    <ul className="text-text-primary space-y-1">
                      {incident.actions.map((action, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-3 h-3 text-success flex-shrink-0" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button className="btn-secondary flex items-center space-x-2">
                  <ExternalLink className="w-4 h-4" />
                  <span>View Details</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default IncidentsPage