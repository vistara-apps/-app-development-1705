import React from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Target, Users, Clock } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import AIResultsDisplay from '../components/AIResultsDisplay'

const performanceData = [
  { date: '2024-01-01', impressions: 15000, clicks: 450, conversions: 23, spend: 567 },
  { date: '2024-01-02', impressions: 18000, clicks: 540, conversions: 31, spend: 675 },
  { date: '2024-01-03', impressions: 12000, clicks: 380, conversions: 19, spend: 475 },
  { date: '2024-01-04', impressions: 22000, clicks: 660, conversions: 41, spend: 825 },
  { date: '2024-01-05', impressions: 25000, clicks: 750, conversions: 52, spend: 937 },
  { date: '2024-01-06', impressions: 19000, clicks: 570, conversions: 34, spend: 712 },
  { date: '2024-01-07', impressions: 21000, clicks: 630, conversions: 38, spend: 787 }
]

const deviceData = [
  { name: 'Desktop', value: 45, color: '#4facfe' },
  { name: 'Mobile', value: 40, color: '#f093fb' },
  { name: 'Tablet', value: 15, color: '#43e97b' }
]

const insights = [
  {
    type: 'optimization',
    title: 'Budget Reallocation Opportunity',
    description: 'Your "Holiday Sale" campaign is performing 23% better than average. Consider increasing its budget by $500.',
    actionText: 'Increase Budget'
  },
  {
    type: 'warning',
    title: 'Declining Performance Alert',
    description: 'Brand Awareness campaign CTR has dropped 15% in the last 3 days. Review ad creative performance.',
    actionText: 'Review Creatives'
  },
  {
    type: 'success',
    title: 'High-Performing Audience Segment',
    description: 'The "Tech Enthusiasts 25-34" audience shows 3.2x higher conversion rate. Consider expanding targeting.',
    actionText: 'Expand Targeting'
  }
]

function Analytics() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Analytics</h1>
        <p className="text-dark-muted mt-1">Deep insights into your campaign performance and AI-powered recommendations.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Impressions"
          value="1.2M"
          change="18.5%"
          changeType="positive"
          icon={TrendingUp}
        />
        <DashboardCard
          title="Click-Through Rate"
          value="2.84%"
          change="12.3%"
          changeType="positive"
          icon={Target}
        />
        <DashboardCard
          title="Conversion Rate"
          value="4.2%"
          change="8.7%"
          changeType="positive"
          icon={Users}
        />
        <DashboardCard
          title="Avg. Session Duration"
          value="3:45"
          change="25.1%"
          changeType="positive"
          icon={Clock}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trend */}
        <DashboardCard title="Performance Trends" className="lg:col-span-2">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9CA3AF" />
                <YAxis yAxisId="left" stroke="#9CA3AF" />
                <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }} 
                />
                <Line yAxisId="left" type="monotone" dataKey="clicks" stroke="#4facfe" strokeWidth={3} dot={false} />
                <Line yAxisId="left" type="monotone" dataKey="conversions" stroke="#f093fb" strokeWidth={3} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="spend" stroke="#43e97b" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>

        {/* Device Breakdown */}
        <DashboardCard title="Traffic by Device">
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {deviceData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-dark-text">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </DashboardCard>

        {/* Conversion Funnel */}
        <DashboardCard title="Conversion Funnel">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={[
                  { stage: 'Impressions', value: 100000 },
                  { stage: 'Clicks', value: 2500 },
                  { stage: 'Visits', value: 2200 },
                  { stage: 'Conversions', value: 145 }
                ]}
                layout="horizontal"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis type="number" stroke="#9CA3AF" />
                <YAxis type="category" dataKey="stage" stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="value" fill="url(#gradient)" />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="5%" stopColor="#4facfe" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f093fb" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>
      </div>

      {/* AI Insights */}
      <AIResultsDisplay 
        variant="insights" 
        data={insights}
      />
    </div>
  )
}

export default Analytics