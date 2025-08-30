import React from 'react'
import { Target, Play, Pause, Settings, BarChart3 } from 'lucide-react'
import Button from '../components/Button'
import DashboardCard from '../components/DashboardCard'
import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'

function Campaigns() {
  const { state } = useApp()
  const { campaigns } = state

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-400/10 text-green-400 border-green-400/20'
      case 'Paused':
        return 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20'
      case 'Draft':
        return 'bg-gray-400/10 text-gray-400 border-gray-400/20'
      default:
        return 'bg-gray-400/10 text-gray-400 border-gray-400/20'
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Campaigns</h1>
          <p className="text-dark-muted mt-1">Manage and optimize your ad campaigns.</p>
        </div>
        <Link to="/new-campaign">
          <Button variant="primary">
            <Target className="w-4 h-4 mr-2" />
            New Campaign
          </Button>
        </Link>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Total Campaigns"
          value={campaigns.length}
          icon={Target}
        />
        <DashboardCard
          title="Active Campaigns"
          value={campaigns.filter(c => c.status === 'Active').length}
          icon={Play}
        />
        <DashboardCard
          title="Avg. ROAS"
          value={`${(campaigns.reduce((sum, c) => sum + c.performanceMetrics.roas, 0) / campaigns.length).toFixed(1)}x`}
          icon={BarChart3}
        />
      </div>

      {/* Campaigns List */}
      <DashboardCard>
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">All Campaigns</h2>
          
          <div className="space-y-4">
            {campaigns.map((campaign) => (
              <div key={campaign.campaignId} className="border border-dark-border rounded-lg p-6 hover:border-purple-400/50 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{campaign.name}</h3>
                      <p className="text-sm text-dark-muted">{campaign.platform}</p>
                      <p className="text-sm text-dark-muted">
                        {campaign.startDate} - {campaign.endDate}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(campaign.status)}`}>
                      {campaign.status}
                    </span>
                    <Button variant="ghost" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-white">${campaign.budget.toLocaleString()}</div>
                    <div className="text-xs text-dark-muted">Budget</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-white">{campaign.performanceMetrics.impressions.toLocaleString()}</div>
                    <div className="text-xs text-dark-muted">Impressions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-white">{campaign.performanceMetrics.clicks.toLocaleString()}</div>
                    <div className="text-xs text-dark-muted">Clicks</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-white">{campaign.performanceMetrics.ctr}%</div>
                    <div className="text-xs text-dark-muted">CTR</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-white">${campaign.performanceMetrics.cpc}</div>
                    <div className="text-xs text-dark-muted">CPC</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-green-400">{campaign.performanceMetrics.roas}x</div>
                    <div className="text-xs text-dark-muted">ROAS</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    {campaign.status === 'Active' ? (
                      <Button variant="outline" size="sm">
                        <Pause className="w-4 h-4 mr-2" />
                        Pause
                      </Button>
                    ) : (
                      <Button variant="primary" size="sm">
                        <Play className="w-4 h-4 mr-2" />
                        Start
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Analytics
                    </Button>
                  </div>
                  
                  <div className="text-sm text-dark-muted">
                    Created {new Date(campaign.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}

export default Campaigns