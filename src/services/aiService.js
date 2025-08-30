import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateAdCreatives(campaignData) {
  const prompt = `
    Generate 3 different ad creative variations for this campaign:
    
    Product/Service: ${campaignData.productDescription}
    Target Audience: ${campaignData.targetAudience}
    Business Type: ${campaignData.businessType}
    Key Benefits: ${campaignData.keyBenefits}
    Tone: ${campaignData.tone}
    Platform: ${campaignData.platform}
    Objective: ${campaignData.objective}
    
    For each variation, provide:
    1. A compelling headline (max 60 characters)
    2. Body text (max 150 characters for social, max 300 for search)
    3. A creative image prompt for AI image generation
    
    Make each variation distinctly different in approach while maintaining the specified tone.
    Focus on the key benefits and target audience pain points.
    
    Return as JSON array with objects containing: headline, bodyText, imagePrompt
  `

  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert copywriter and advertising strategist. Generate high-converting ad creatives based on the provided campaign details. Always return valid JSON.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 2000
    })

    const content = response.choices[0].message.content
    
    // Try to parse JSON from the response
    let creatives
    try {
      creatives = JSON.parse(content)
    } catch (parseError) {
      // If JSON parsing fails, create fallback creatives
      console.warn('Failed to parse AI response, using fallback creatives')
      creatives = generateFallbackCreatives(campaignData)
    }

    return Array.isArray(creatives) ? creatives : [creatives]
  } catch (error) {
    console.error('Error generating creatives with AI:', error)
    return generateFallbackCreatives(campaignData)
  }
}

function generateFallbackCreatives(campaignData) {
  const { productDescription, targetAudience, tone } = campaignData
  
  return [
    {
      headline: "Transform Your Business Today",
      bodyText: `Discover ${productDescription} that delivers real results for ${targetAudience}. Start your journey now!`,
      imagePrompt: "Modern business transformation concept with clean professional design"
    },
    {
      headline: "Don't Miss Out - Limited Time",
      bodyText: `Join thousands who've already experienced the benefits of ${productDescription}. Perfect for ${targetAudience}.`,
      imagePrompt: "Urgency and exclusivity themed image with bold call-to-action elements"
    },
    {
      headline: "See The Difference Yourself",
      bodyText: `${productDescription} designed specifically for ${targetAudience}. Experience the change you've been looking for.`,
      imagePrompt: "Before and after comparison showing positive transformation and results"
    }
  ]
}

export async function generateOptimizationInsights(campaignData) {
  // This would typically analyze campaign performance and generate insights
  // For demo purposes, return mock insights
  return [
    {
      type: 'optimization',
      title: 'Budget Reallocation Opportunity',
      description: 'AI detected that reallocating 15% of budget from low-performing ad sets to high-performers could increase ROI by 23%.',
      confidence: 0.85
    },
    {
      type: 'audience',
      title: 'New Audience Segment Discovered',
      description: 'Based on conversion patterns, expand targeting to include "Tech-savvy professionals aged 28-35" segment.',
      confidence: 0.78
    },
    {
      type: 'creative',
      title: 'Creative Refresh Needed',
      description: 'Current ad creatives show 12% decline in engagement. Consider testing new variations.',
      confidence: 0.92
    }
  ]
}