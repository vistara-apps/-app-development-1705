import React, { useState } from 'react'
import { User, CreditCard, Bell, Shield, Key, Trash2 } from 'lucide-react'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import DashboardCard from '../components/DashboardCard'
import { useApp } from '../context/AppContext'

function Settings() {
  const { state } = useApp()
  const { user } = state
  
  const [activeTab, setActiveTab] = useState('profile')
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: user.email,
    company: 'AdSpark Demo',
    phone: '+1 (555) 123-4567'
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'api', label: 'API Keys', icon: Key }
  ]

  const handleProfileUpdate = () => {
    alert('Profile updated successfully!')
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextInput
                label="First Name"
                value={profileData.firstName}
                onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
              />
              <TextInput
                label="Last Name"
                value={profileData.lastName}
                onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
              />
              <TextInput
                label="Email"
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
              />
              <TextInput
                label="Company"
                value={profileData.company}
                onChange={(e) => setProfileData(prev => ({ ...prev, company: e.target.value }))}
              />
              <TextInput
                label="Phone"
                value={profileData.phone}
                onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
            
            <div className="flex justify-end">
              <Button variant="primary" onClick={handleProfileUpdate}>
                Save Changes
              </Button>
            </div>
          </div>
        )

      case 'billing':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">Current Plan: Pro</h3>
              <p className="text-purple-100 mb-4">$49/month • 5 campaigns • $5k ad spend cap</p>
              <Button variant="outline" className="text-white border-white hover:bg-white hover:text-purple-500">
                Upgrade to Premium
              </Button>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Payment Method</h4>
              <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">VISA</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">•••• •••• •••• 4242</p>
                      <p className="text-dark-muted text-sm">Expires 12/2025</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Update</Button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Billing History</h4>
              <div className="space-y-2">
                {[
                  { date: '2024-01-01', amount: '$49.00', status: 'Paid' },
                  { date: '2023-12-01', amount: '$49.00', status: 'Paid' },
                  { date: '2023-11-01', amount: '$49.00', status: 'Paid' }
                ].map((invoice, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-dark-bg border border-dark-border rounded-lg">
                    <div>
                      <p className="text-white font-medium">{invoice.amount}</p>
                      <p className="text-dark-muted text-sm">{invoice.date}</p>
                    </div>
                    <span className="px-2 py-1 bg-green-400/10 text-green-400 text-xs rounded-full">
                      {invoice.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 'notifications':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              {[
                { title: 'Campaign Performance Alerts', description: 'Get notified when campaigns exceed or drop below performance thresholds', enabled: true },
                { title: 'Budget Alerts', description: 'Receive notifications when campaigns reach 80% of budget', enabled: true },
                { title: 'AI Recommendations', description: 'Get AI-powered optimization suggestions via email', enabled: false },
                { title: 'Weekly Reports', description: 'Receive weekly performance summaries', enabled: true },
                { title: 'Marketing Updates', description: 'Stay updated with new features and tips', enabled: false }
              ].map((setting, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-dark-bg border border-dark-border rounded-lg">
                  <div className="flex-1">
                    <h4 className="text-white font-medium">{setting.title}</h4>
                    <p className="text-dark-muted text-sm mt-1">{setting.description}</p>
                  </div>
                  <div className="ml-4">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        defaultChecked={setting.enabled}
                      />
                      <div className="w-11 h-6 bg-dark-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'security':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <TextInput
                label="Current Password"
                type="password"
                placeholder="Enter current password"
              />
              <TextInput
                label="New Password"
                type="password"
                placeholder="Enter new password"
              />
              <TextInput
                label="Confirm New Password"
                type="password"
                placeholder="Confirm new password"
              />
            </div>
            
            <Button variant="primary">Update Password</Button>

            <div className="border-t border-dark-border pt-6">
              <h4 className="text-lg font-semibold text-white mb-4">Two-Factor Authentication</h4>
              <div className="flex items-center justify-between p-4 bg-dark-bg border border-dark-border rounded-lg">
                <div>
                  <p className="text-white font-medium">Two-Factor Authentication</p>
                  <p className="text-dark-muted text-sm">Add an extra layer of security to your account</p>
                </div>
                <Button variant="outline">Enable 2FA</Button>
              </div>
            </div>
          </div>
        )

      case 'api':
        return (
          <div className="space-y-6">
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
              <p className="text-yellow-400 text-sm">
                <strong>Important:</strong> Keep your API keys secure and never share them publicly.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-white">API Keys</h4>
                <Button variant="primary">Generate New Key</Button>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Production Key', key: 'sk_live_••••••••••••••••••••••••••••4242', created: '2024-01-15' },
                  { name: 'Development Key', key: 'sk_test_••••••••••••••••••••••••••••5678', created: '2024-01-10' }
                ].map((apiKey, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-dark-bg border border-dark-border rounded-lg">
                    <div className="flex-1">
                      <p className="text-white font-medium">{apiKey.name}</p>
                      <p className="text-dark-muted text-sm font-mono">{apiKey.key}</p>
                      <p className="text-dark-muted text-xs mt-1">Created on {apiKey.created}</p>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <Button variant="ghost" size="sm">Copy</Button>
                      <Button variant="ghost" size="sm" className="text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-dark-muted mt-1">Manage your account preferences and configuration.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-dark-muted hover:text-white hover:bg-dark-border'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          <DashboardCard>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-white">
                {tabs.find(tab => tab.id === activeTab)?.label}
              </h2>
            </div>
            {renderTabContent()}
          </DashboardCard>
        </div>
      </div>
    </div>
  )
}

export default Settings