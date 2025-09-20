import React, { useState } from 'react'
import DeploymentStatusBadge from './DeploymentStatusBadge'
import { FolderOpen, Plus, ExternalLink, Settings, Trash2 } from 'lucide-react'

const ProjectsPage = () => {
  const [projects] = useState([
    {
      id: 1,
      name: 'Frontend App',
      provider: 'Vercel',
      url: 'frontend-app.vercel.app',
      status: 'success',
      lastDeployment: '2 min ago',
      deploymentCount: 145,
      successRate: 98.2
    },
    {
      id: 2,
      name: 'API Service',
      provider: 'Netlify',
      url: 'api.netlify.app',
      status: 'recovering',
      lastDeployment: '5 min ago',
      deploymentCount: 89,
      successRate: 94.5
    },
    {
      id: 3,
      name: 'Landing Page',
      provider: 'Vercel',
      url: 'landing.vercel.app',
      status: 'failed',
      lastDeployment: '12 min ago',
      deploymentCount: 67,
      successRate: 96.8
    },
    {
      id: 4,
      name: 'Dashboard',
      provider: 'AWS Amplify',
      url: 'dashboard.amplify.aws',
      status: 'success',
      lastDeployment: '18 min ago',
      deploymentCount: 203,
      successRate: 97.1
    }
  ])

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Projects</h1>
          <p className="mt-1 text-text-secondary">Manage your monitored projects and their configurations</p>
        </div>
        <button className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary bg-opacity-20 rounded-md">
                  <FolderOpen className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{project.name}</h3>
                  <p className="text-sm text-text-secondary">{project.provider}</p>
                </div>
              </div>
              <DeploymentStatusBadge variant={project.status} />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">URL</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-text-primary">{project.url}</span>
                  <ExternalLink className="w-4 h-4 text-text-secondary" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Last Deployment</span>
                <span className="text-sm text-text-primary">{project.lastDeployment}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Total Deployments</span>
                <span className="text-sm text-text-primary">{project.deploymentCount}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Success Rate</span>
                <span className="text-sm text-success font-medium">{project.successRate}%</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-700">
              <button className="btn-secondary flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Configure</span>
              </button>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-text-secondary hover:text-text-primary">
                  <ExternalLink className="w-4 h-4" />
                </button>
                <button className="p-2 text-text-secondary hover:text-error">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage