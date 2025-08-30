import React from 'react'
import { Copy, Check, Sparkles } from 'lucide-react'
import Button from './Button'

function AIResultsDisplay({ variant = 'creatives', data = [], onSelect, onCopy }) {
  const [copiedIndex, setCopiedIndex] = React.useState(null)

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
    if (onCopy) onCopy(text, index)
  }

  if (variant === 'creatives') {
    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-semibold text-white">AI-Generated Ad Creatives</h3>
        </div>
        
        <div className="grid gap-4">
          {data.map((creative, index) => (
            <div 
              key={index} 
              className="bg-dark-surface border border-dark-border rounded-lg p-4 hover:border-purple-400 transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-medium text-purple-400 bg-purple-400/10 px-2 py-1 rounded">
                  Variation {index + 1}
                </span>
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(`${creative.headline}\n\n${creative.bodyText}`, index)}
                  >
                    {copiedIndex === index ? (
                      <Check className="w-4 h-4 text-green-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                  {onSelect && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => onSelect(creative)}
                    >
                      Select
                    </Button>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <div>
                  <label className="text-xs font-medium text-dark-muted">Headline</label>
                  <p className="text-white font-medium">{creative.headline}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-dark-muted">Body Text</label>
                  <p className="text-dark-text text-sm">{creative.bodyText}</p>
                </div>
                {creative.imagePrompt && (
                  <div>
                    <label className="text-xs font-medium text-dark-muted">Image Prompt</label>
                    <p className="text-dark-text text-sm italic">{creative.imagePrompt}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 'insights') {
    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="w-5 h-5 text-green-400" />
          <h3 className="text-lg font-semibold text-white">AI Insights & Recommendations</h3>
        </div>
        
        <div className="space-y-3">
          {data.map((insight, index) => (
            <div 
              key={index}
              className="bg-dark-surface border border-dark-border rounded-lg p-4"
            >
              <div className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  insight.type === 'optimization' ? 'bg-blue-400' :
                  insight.type === 'warning' ? 'bg-yellow-400' :
                  insight.type === 'success' ? 'bg-green-400' : 'bg-purple-400'
                }`} />
                <div className="flex-1">
                  <h4 className="font-medium text-white mb-1">{insight.title}</h4>
                  <p className="text-sm text-dark-text">{insight.description}</p>
                  {insight.action && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      onClick={insight.action}
                    >
                      {insight.actionText || 'Apply Recommendation'}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return null
}

export default AIResultsDisplay