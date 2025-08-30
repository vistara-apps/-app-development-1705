import React, { useState } from 'react'
import { Sparkles, Target, Users, DollarSign, Calendar, Wand2 } from 'lucide-react'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import DashboardCard from '../components/DashboardCard'
import AIResultsDisplay from '../components/AIResultsDisplay'
import { useApp } from '../context/AppContext'
import { generateAdCreatives } from '../services/aiService'

function NewCampaign() {
  const { dispatch } = useApp()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [generatedCreatives, setGeneratedCreatives] = useState([])
  
  const [campaignData, setCampaignData] = useState({
    name: '',
    objective: '',
    platform: 'Google Ads',
    budget: '',
    startDate: '',
    endDate: '',
    targetAudience: '',
    productDescription: '',
    businessType: '',
    keyBenefits: '',
    tone: 'professional'
  })

  const handleInputChange = (field, value) => {
    setCampaignData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleGenerateCreatives = async () => {
    setLoading(true)
    try {
      const creatives = await generateAdCreatives(campaignData)
      setGeneratedCreatives(creatives)
      setCurrentStep(3)
    } catch (error) {
      console.error('Error generating creatives:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCampaign = () => {
    const newCampaign = {
      campaignId: Date.now().toString(),
      userId: '1',
      name: campaignData.name,
      platform: campaignData.platform,
      budget: parseInt(campaignData.budget),
      startDate: campaignData.startDate,
      endDate: campaignData.endDate,
      status: 'Draft',
      performanceMetrics: {
        impressions: 0,
        clicks: 0,
        conversions: 0,
        ctr: 0,
        cpc: 0,
        roas: 0
      },
      createdAt: new Date().toISOString()
    }
    
    dispatch({ type: 'ADD_CAMPAIGN', payload: newCampaign })
    alert('Campaign created successfully!')
    
    // Reset form
    setCampaignData({
      name: '',
      objective: '',
      platform: 'Google Ads',
      budget: '',
      startDate: '',
      endDate: '',
      targetAudience: '',
      productDescription: '',
      businessType: '',
      keyBenefits: '',
      tone: 'professional'
    })
    setCurrentStep(1)
    setGeneratedCreatives([])
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextInput
                label="Campaign Name"
                value={campaignData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter campaign name"
              />
              
              <div>
                <label className="block text-sm font-medium text-dark-text mb-2">Platform</label>
                <select
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={campaignData.platform}
                  onChange={(e) => handleInputChange('platform', e.target.value)}
                >
                  <option value="Google Ads">Google Ads</option>
                  <option value="Facebook Ads">Facebook Ads</option>
                  <option value="Instagram Ads">Instagram Ads</option>
                  <option value="LinkedIn Ads">LinkedIn Ads</option>
                </select>
              </div>

              <TextInput
                label="Campaign Objective"
                value={campaignData.objective}
                onChange={(e) => handleInputChange('objective', e.target.value)}
                placeholder="e.g., Drive sales, Increase brand awareness"
              />
              
              <TextInput
                label="Budget ($)"
                type="number"
                value={campaignData.budget}
                onChange={(e) => handleInputChange('budget', e.target.value)}
                placeholder="5000"
                icon={DollarSign}
                variant="withIcon"
              />

              <TextInput
                label="Start Date"
                type="date"
                value={campaignData.startDate}
                onChange={(e) => handleInputChange('startDate', e.target.value)}
                icon={Calendar}
                variant="withIcon"
              />
              
              <TextInput
                label="End Date"
                type="date"
                value={campaignData.endDate}
                onChange={(e) => handleInputChange('endDate', e.target.value)}
                icon={Calendar}
                variant="withIcon"
              />
            </div>

            <div className="flex justify-end">
              <Button 
                variant="primary" 
                onClick={() => setCurrentStep(2)}
                disabled={!campaignData.name || !campaignData.budget}
              >
                Next: Target Audience
                <Target className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-dark-text mb-2">Target Audience</label>
                <textarea
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  rows={3}
                  value={campaignData.targetAudience}
                  onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                  placeholder="Describe your target audience (age, interests, demographics, etc.)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-text mb-2">Product/Service Description</label>
                <textarea
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  rows={3}
                  value={campaignData.productDescription}
                  onChange={(e) => handleInputChange('productDescription', e.target.value)}
                  placeholder="Describe what you're advertising"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextInput
                  label="Business Type"
                  value={campaignData.businessType}
                  onChange={(e) => handleInputChange('businessType', e.target.value)}
                  placeholder="e.g., E-commerce, SaaS, Local service"
                />
                
                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">Tone</label>
                  <select
                    className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    value={campaignData.tone}
                    onChange={(e) => handleInputChange('tone', e.target.value)}
                  >
                    <option value="professional">Professional</option>
                    <option value="friendly">Friendly</option>
                    <option value="urgent">Urgent</option>
                    <option value="playful">Playful</option>
                    <option value="authoritative">Authoritative</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-text mb-2">Key Benefits</label>
                <textarea
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  rows={2}
                  value={campaignData.keyBenefits}
                  onChange={(e) => handleInputChange('keyBenefits', e.target.value)}
                  placeholder="List 2-3 key benefits or features"
                />
              </div>
            </div>

            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep(1)}
              >
                Back
              </Button>
              <Button 
                variant="primary" 
                onClick={handleGenerateCreatives}
                loading={loading}
                disabled={!campaignData.targetAudience || !campaignData.productDescription}
              >
                <Wand2 className="w-4 h-4 mr-2" />
                Generate Ad Creatives
              </Button>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <AIResultsDisplay 
              variant="creatives" 
              data={generatedCreatives}
              onSelect={(creative) => console.log('Selected creative:', creative)}
            />

            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep(2)}
              >
                Back to Edit
              </Button>
              <div className="space-x-2">
                <Button 
                  variant="outline" 
                  onClick={handleGenerateCreatives}
                  loading={loading}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Regenerate
                </Button>
                <Button 
                  variant="primary" 
                  onClick={handleCreateCampaign}
                >
                  Create Campaign
                </Button>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const steps = [
    { number: 1, title: 'Campaign Setup', icon: Target },
    { number: 2, title: 'Audience & Content', icon: Users },
    { number: 3, title: 'AI Creatives', icon: Sparkles }
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Create New Campaign</h1>
        <p className="text-dark-muted mt-1">Set up your campaign and let AI generate optimized creatives.</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-8 mb-8">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isActive = currentStep === step.number
          const isCompleted = currentStep > step.number
          
          return (
            <div key={step.number} className="flex items-center">
              <div className={`flex items-center space-x-3 ${
                isActive ? 'text-primary' : isCompleted ? 'text-green-400' : 'text-dark-muted'
              }`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                  isActive ? 'border-primary bg-primary/10' : 
                  isCompleted ? 'border-green-400 bg-green-400/10' : 
                  'border-dark-border'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="hidden sm:block">
                  <div className="font-medium">{step.title}</div>
                  <div className="text-xs">Step {step.number}</div>
                </div>
              </div>
              
              {index < steps.length - 1 && (
                <div className={`w-16 h-px ml-4 ${
                  isCompleted ? 'bg-green-400' : 'bg-dark-border'
                }`} />
              )}
            </div>
          )
        })}
      </div>

      {/* Content */}
      <DashboardCard>
        {renderStep()}
      </DashboardCard>
    </div>
  )
}

export default NewCampaign