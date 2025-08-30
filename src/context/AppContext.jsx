import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: '1',
    email: 'user@example.com',
    subscriptionTier: 'Pro',
    createdAt: new Date().toISOString()
  },
  campaigns: [
    {
      campaignId: '1',
      userId: '1',
      name: 'Holiday Sale Campaign',
      platform: 'Google Ads',
      budget: 5000,
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      status: 'Active',
      performanceMetrics: {
        impressions: 125000,
        clicks: 3200,
        conversions: 145,
        ctr: 2.56,
        cpc: 1.25,
        roas: 4.2
      },
      createdAt: '2024-01-10'
    },
    {
      campaignId: '2',
      userId: '1',
      name: 'Brand Awareness Drive',
      platform: 'Facebook Ads',
      budget: 3000,
      startDate: '2024-01-20',
      endDate: '2024-02-20',
      status: 'Active',
      performanceMetrics: {
        impressions: 89000,
        clicks: 1800,
        conversions: 67,
        ctr: 2.02,
        cpc: 1.67,
        roas: 3.1
      },
      createdAt: '2024-01-18'
    }
  ],
  adCreatives: [],
  insights: {
    totalSpend: 8000,
    totalRevenue: 29600,
    totalROAS: 3.7,
    activeAudiences: 12,
    topPerformingCreative: 'Holiday Banner A'
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_CAMPAIGN':
      return {
        ...state,
        campaigns: [...state.campaigns, action.payload]
      }
    case 'UPDATE_CAMPAIGN':
      return {
        ...state,
        campaigns: state.campaigns.map(campaign =>
          campaign.campaignId === action.payload.campaignId
            ? { ...campaign, ...action.payload }
            : campaign
        )
      }
    case 'ADD_AD_CREATIVE':
      return {
        ...state,
        adCreatives: [...state.adCreatives, action.payload]
      }
    case 'UPDATE_INSIGHTS':
      return {
        ...state,
        insights: { ...state.insights, ...action.payload }
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}