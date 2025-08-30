import React from 'react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Target, DollarSign, Users, ArrowUp, ArrowDown } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import { useApp } from '../context/AppContext'

const performanceData = [
  { name: 'Mon', clicks: 1200, conversions: 48, spend: 580 },
  { name: 'Tue', clicks: 1400, conversions: 62, spend: 720 },
  { name: 'Wed', clicks: 1100, conversions: 41, spend: 530 },
  { name: 'Thu', clicks: 1600, conversions: 78, spend: 890 },
  { name: 'Fri', clicks: 1800, conversions: 95, spend: 1020 },
  { name: 'Sat', clicks: 1350, conversions: 58, spend: 640 },
  { name: 'Sun', clicks: 1250, conversions: 52, spend: 600 }
]

const audienceData = [
  { name: '18-24', value: 25, color: '#8884d8' },
  { name: '25-34', value: 35, color: '#82ca9d' },
  { name: '35-44', value: 25, color: '#ffc658' },
  { name: '45+', value: 15, color: '#ff7c7c' }
]

function Dashboard() {
  const { state } = useApp()
  const { campaigns, insights } = state

  const activeCampaigns = campaigns.filter(c => c.status === 'Active')
  const totalSpend = campaigns.reduce((sum, c) => sum + (c.performanceMetrics?.clicks * c.performanceMetrics?.cpc || 0), 0)
  const totalRevenue = totalSpend * insights.totalROAS

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-dark-muted mt-1">Welcome back! Here's your campaign overview.</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-dark-muted">
          <span>Last updated: Just now</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          change="12.3%"
          changeType="positive"
          icon={DollarSign}
          variant="gradient"
        />
        <DashboardCard
          title="Active Campaigns"
          value={activeCampaigns.length}
          change="2"
          changeType="positive"
          icon={Target}
        />
        <DashboardCard
          title="Total Spend"
          value={`$${totalSpend.toLocaleString()}`}
          change="8.1%"
          changeType="positive"
          icon={TrendingUp}
        />
        <DashboardCard
          title="ROAS"
          value={`${insights.totalROAS}x`}
          change="15.2%"
          changeType="positive"
          icon={ArrowUp}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <DashboardCard title="Performance Overview" className="col-span-1">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4facfe" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4facfe" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="clicks" 
                  stroke="#4facfe" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorClicks)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>

        {/* Audience Breakdown */}
        <DashboardCard title="Audience Demographics">
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={audienceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {audienceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {audienceData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-dark-text">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>

      {/* Active Campaigns */}
      <DashboardCard title="Active Campaigns">
        <div className="space-y-4">
          {activeCampaigns.map((campaign) => (
            <div key={campaign.campaignId} className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-dark-border">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-medium text-white">{campaign.name}</h3>
                  <p className="text-sm text-dark-muted">{campaign.platform} • ${campaign.budget.toLocaleString()} budget</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm">
                <div className="text-center">
                  <div className="text-white font-medium">{campaign.performanceMetrics.clicks.toLocaleString()}</div>
                  <div className="text-dark-muted">Clicks</div>
                </div>
                <div className="text-center">
                  <div className="text-white font-medium">{campaign.performanceMetrics.ctr}%</div>
                  <div className="text-dark-muted">CTR</div>
                </div>
                <div className="text-center">
                  <div className="text-white font-medium">{campaign.performanceMetrics.roas}x</div>
                  <div className="text-dark-muted">ROAS</div>
                </div>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
                  campaign.status === 'Active' ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    campaign.status === 'Active' ? 'bg-green-400' : 'bg-red-400'
                  }`}></div>
                  <span>{campaign.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>
    </div>
  )
}

export default Dashboard