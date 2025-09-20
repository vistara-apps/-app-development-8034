import React, { useState } from 'react'
import { Bell, Webhook, Shield, Zap, Save } from 'lucide-react'

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      slack: true,
      webhook: false,
      slackChannel: '#deployments',
      emailAddress: 'team@company.com',
      webhookUrl: ''
    },
    autoRecovery: {
      enabled: true,
      maxAttempts: 3,
      rollbackThreshold: 5,
      autoRollback: true
    },
    monitoring: {
      checkInterval: 60,
      healthCheckTimeout: 30,
      errorThreshold: 10
    }
  })

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }))
  }

  const handleSave = () => {
    console.log('Settings saved:', settings)
    // Here you would typically save to your backend
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
          <p className="mt-1 text-text-secondary">Configure your deployment monitoring and recovery preferences</p>
        </div>
        <button onClick={handleSave} className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2">
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications Settings */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-6">
            <Bell className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold text-text-primary">Notifications</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-text-primary">Email Notifications</label>
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={(e) => handleSettingChange('notifications', 'email', e.target.checked)}
                className="w-4 h-4 text-primary"
              />
            </div>

            {settings.notifications.email && (
              <div>
                <label className="block text-sm text-text-secondary mb-1">Email Address</label>
                <input
                  type="email"
                  value={settings.notifications.emailAddress}
                  onChange={(e) => handleSettingChange('notifications', 'emailAddress', e.target.value)}
                  className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
                />
              </div>
            )}

            <div className="flex items-center justify-between">
              <label className="text-text-primary">Slack Notifications</label>
              <input
                type="checkbox"
                checked={settings.notifications.slack}
                onChange={(e) => handleSettingChange('notifications', 'slack', e.target.checked)}
                className="w-4 h-4 text-primary"
              />
            </div>

            {settings.notifications.slack && (
              <div>
                <label className="block text-sm text-text-secondary mb-1">Slack Channel</label>
                <input
                  type="text"
                  value={settings.notifications.slackChannel}
                  onChange={(e) => handleSettingChange('notifications', 'slackChannel', e.target.value)}
                  className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
                />
              </div>
            )}

            <div className="flex items-center justify-between">
              <label className="text-text-primary">Webhook Notifications</label>
              <input
                type="checkbox"
                checked={settings.notifications.webhook}
                onChange={(e) => handleSettingChange('notifications', 'webhook', e.target.checked)}
                className="w-4 h-4 text-primary"
              />
            </div>

            {settings.notifications.webhook && (
              <div>
                <label className="block text-sm text-text-secondary mb-1">Webhook URL</label>
                <input
                  type="url"
                  value={settings.notifications.webhookUrl}
                  onChange={(e) => handleSettingChange('notifications', 'webhookUrl', e.target.value)}
                  className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
                  placeholder="https://your-webhook-url.com"
                />
              </div>
            )}
          </div>
        </div>

        {/* Auto-Recovery Settings */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-6">
            <Zap className="w-6 h-6 text-accent" />
            <h2 className="text-xl font-semibold text-text-primary">Auto-Recovery</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-text-primary">Enable Auto-Recovery</label>
              <input
                type="checkbox"
                checked={settings.autoRecovery.enabled}
                onChange={(e) => handleSettingChange('autoRecovery', 'enabled', e.target.checked)}
                className="w-4 h-4 text-primary"
              />
            </div>

            {settings.autoRecovery.enabled && (
              <>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Max Recovery Attempts</label>
                  <input
                    type="number"
                    value={settings.autoRecovery.maxAttempts}
                    onChange={(e) => handleSettingChange('autoRecovery', 'maxAttempts', parseInt(e.target.value))}
                    className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
                    min="1"
                    max="10"
                  />
                </div>

                <div>
                  <label className="block text-sm text-text-secondary mb-1">Rollback Threshold (% error rate)</label>
                  <input
                    type="number"
                    value={settings.autoRecovery.rollbackThreshold}
                    onChange={(e) => handleSettingChange('autoRecovery', 'rollbackThreshold', parseInt(e.target.value))}
                    className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
                    min="1"
                    max="100"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-text-primary">Enable Auto-Rollback</label>
                  <input
                    type="checkbox"
                    checked={settings.autoRecovery.autoRollback}
                    onChange={(e) => handleSettingChange('autoRecovery', 'autoRollback', e.target.checked)}
                    className="w-4 h-4 text-primary"
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Monitoring Settings */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-6">
            <Shield className="w-6 h-6 text-success" />
            <h2 className="text-xl font-semibold text-text-primary">Monitoring</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-1">Check Interval (seconds)</label>
              <input
                type="number"
                value={settings.monitoring.checkInterval}
                onChange={(e) => handleSettingChange('monitoring', 'checkInterval', parseInt(e.target.value))}
                className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
                min="30"
                max="600"
              />
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-1">Health Check Timeout (seconds)</label>
              <input
                type="number"
                value={settings.monitoring.healthCheckTimeout}
                onChange={(e) => handleSettingChange('monitoring', 'healthCheckTimeout', parseInt(e.target.value))}
                className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
                min="5"
                max="120"
              />
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-1">Error Rate Threshold (%)</label>
              <input
                type="number"
                value={settings.monitoring.errorThreshold}
                onChange={(e) => handleSettingChange('monitoring', 'errorThreshold', parseInt(e.target.value))}
                className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
                min="1"
                max="100"
              />
            </div>
          </div>
        </div>

        {/* API Integration */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-6">
            <Webhook className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold text-text-primary">API Integration</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-1">Vercel API Token</label>
              <input
                type="password"
                placeholder="••••••••••••••••"
                className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
              />
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-1">Netlify API Token</label>
              <input
                type="password"
                placeholder="••••••••••••••••"
                className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
              />
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-1">AWS Access Key</label>
              <input
                type="password"
                placeholder="••••••••••••••••"
                className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
              />
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-1">OpenAI API Key</label>
              <input
                type="password"
                placeholder="••••••••••••••••"
                className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage