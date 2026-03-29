#!/usr/bin/env python3
"""
Create enhanced openai-client.js with improved BYOK and fallback mechanisms.
"""

def create_openai_client():
    """Create the enhanced openai-client.js file."""
    content = '''/* openai-client.js - Enhanced OpenAI Integration with Fallbacks */
/* Version 3.0.0 - Improved BYOK Implementation */

const OpenAIClient = {
  
  apiKey: null,
  model: 'gpt-3.5-turbo',
  isConnected: false,
  lastError: null,
  
  /**
   * Initialize OpenAI client
   */
  init() {
    this.loadAPIKey();
    this.loadModel();
    if (this.apiKey) {
      this.validateConnection();
    }
    console.log('✓ OpenAI client initialized');
  },
  
  /**
   * Load API key from localStorage
   */
  loadAPIKey() {
    const stored = localStorage.getItem('openai_api_key');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        this.apiKey = data.key;
        this.isConnected = data.validated || false;
      } catch (e) {
        console.error('Error loading API key:', e);
      }
    }
  },
  
  /**
   * Load selected model from localStorage
   */
  loadModel() {
    const stored = localStorage.getItem('openai_model');
    if (stored) {
      this.model = stored;
    }
  },
  
  /**
   * Save API key to localStorage
   */
  saveAPIKey(key) {
    if (!key || !key.startsWith('sk-')) {
      return { success: false, message: 'Invalid API key format. Key should start with "sk-"' };
    }
    
    this.apiKey = key;
    localStorage.setItem('openai_api_key', JSON.stringify({
      key: key,
      validated: false,
      timestamp: Date.now()
    }));
    
    return { success: true, message: 'API key saved. Validating connection...' };
  },
  
  /**
   * Save selected model
   */
  saveModel(model) {
    this.model = model;
    localStorage.setItem('openai_model', model);
  },
  
  /**
   * Remove API key
   */
  removeAPIKey() {
    this.apiKey = null;
    this.isConnected = false;
    localStorage.removeItem('openai_api_key');
  },
  
  /**
   * Validate API key and connection
   */
  async validateConnection() {
    if (!this.apiKey) {
      return { success: false, message: 'No API key configured' };
    }
    
    try {
      const response = await fetch('https://api.openai.com/v1/models', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      });
      
      if (response.ok) {
        this.isConnected = true;
        localStorage.setItem('openai_api_key', JSON.stringify({
          key: this.apiKey,
          validated: true,
          timestamp: Date.now()
        }));
        return { success: true, message: 'Connection validated successfully' };
      } else {
        this.isConnected = false;
        const error = await response.json();
        return { success: false, message: error.error?.message || 'Invalid API key' };
      }
    } catch (error) {
      this.isConnected = false;
      return { success: false, message: 'Network error. Please check your connection.' };
    }
  },
  
  /**
   * Generate probing questions with AI (with fallback)
   */
  async generateProbingQuestions(quadrant, context = {}) {
    // Try AI generation if connected
    if (this.isConnected && this.apiKey) {
      try {
        const aiQuestions = await this.generateAIQuestions(quadrant, context);
        if (aiQuestions.success) {
          return {
            success: true,
            questions: aiQuestions.questions,
            source: 'ai'
          };
        }
      } catch (error) {
        console.warn('AI generation failed, falling back to static prompts:', error);
      }
    }
    
    // Fallback to static prompts
    return {
      success: true,
      questions: this.getStaticPrompts(quadrant),
      source: 'static'
    };
  },
  
  /**
   * Generate AI-powered questions
   */
  async generateAIQuestions(quadrant, context) {
    const systemPrompt = this.getSystemPrompt(quadrant);
    const userPrompt = this.getUserPrompt(quadrant, context);
    
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.7,
          max_tokens: 300
        })
      });
      
      if (!response.ok) {
        throw new Error('API request failed');
      }
      
      const data = await response.json();
      const content = data.choices[0].message.content;
      
      // Parse questions from response
      const questions = content
        .split('\\n')
        .filter(line => line.trim().length > 0 && (line.includes('?') || line.match(/^\\d+\\./)))
        .map(q => q.replace(/^\\d+\\.\\s*/, '').trim())
        .slice(0, 5);
      
      return { success: true, questions };
    } catch (error) {
      this.lastError = error.message;
      return { success: false, error: error.message };
    }
  },
  
  /**
   * Get system prompt for quadrant
   */
  getSystemPrompt(quadrant) {
    const prompts = {
      away: "You are an ACT therapist helping clients explore their avoidance behaviors. Generate 3-5 compassionate, open-ended questions that help clients understand what they're trying to avoid and the workability of their away moves.",
      toward: "You are an ACT therapist helping clients identify values-aligned actions. Generate 3-5 encouraging questions that help clients connect their behaviors to their values and explore toward moves.",
      inner: "You are an ACT therapist helping clients notice their inner experiences. Generate 3-5 mindful questions that help clients observe thoughts, feelings, and sensations without judgment.",
      values: "You are an ACT therapist helping clients clarify their values. Generate 3-5 deep questions that help clients explore what truly matters to them and who they want to be."
    };
    
    return prompts[quadrant] || prompts.values;
  },
  
  /**
   * Get user prompt with context
   */
  getUserPrompt(quadrant, context) {
    let prompt = `Generate reflective questions for the ${quadrant} quadrant of the ACT Matrix.`;
    
    if (context.recentItems && context.recentItems.length > 0) {
      prompt += `\\n\\nRecent items in this quadrant: ${context.recentItems.join(', ')}`;
    }
    
    if (context.values && context.values.length > 0) {
      prompt += `\\n\\nClient's values: ${context.values.join(', ')}`;
    }
    
    return prompt;
  },
  
  /**
   * Get static prompts as fallback
   */
  getStaticPrompts(quadrant) {
    // Use prompts from ContentData if available
    if (typeof ContentData !== 'undefined' && ContentData.reflectivePrompts) {
      const prompts = ContentData.reflectivePrompts[quadrant === 'away' ? 'awayMoves' : 
                                                     quadrant === 'toward' ? 'towardMoves' :
                                                     quadrant === 'inner' ? 'innerObstacles' :
                                                     'values'];
      
      // Return random selection of 3-5 prompts
      const shuffled = [...prompts].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, 5);
    }
    
    // Fallback prompts if ContentData not available
    const fallbackPrompts = {
      away: [
        "What are you trying to avoid by doing this?",
        "What discomfort drives this action?",
        "What's the short-term relief you get?",
        "How does this keep you stuck?",
        "What's the cost of this avoidance?"
      ],
      toward: [
        "How does this align with your values?",
        "What matters most here?",
        "What's the long-term benefit?",
        "Who do you want to be in this moment?",
        "How does this move you closer to what you care about?"
      ],
      inner: [
        "What thoughts are showing up?",
        "What feelings are you experiencing?",
        "What physical sensations do you notice?",
        "What's the story your mind is telling?",
        "Can you make room for this experience?"
      ],
      values: [
        "What kind of person do you want to be?",
        "What legacy do you want to leave?",
        "What brings meaning to your life?",
        "What would you stand for if nothing could stop you?",
        "What matters most deeply to you?"
      ]
    };
    
    return fallbackPrompts[quadrant] || fallbackPrompts.values;
  },
  
  /**
   * Generate session summary with AI (with fallback)
   */
  async generateSessionSummary(sessionData) {
    // Try AI generation if connected
    if (this.isConnected && this.apiKey) {
      try {
        const aiSummary = await this.generateAISummary(sessionData);
        if (aiSummary.success) {
          return {
            success: true,
            summary: aiSummary.summary,
            source: 'ai'
          };
        }
      } catch (error) {
        console.warn('AI summary generation failed, using template:', error);
      }
    }
    
    // Fallback to template-based summary
    return {
      success: true,
      summary: this.generateTemplateSummary(sessionData),
      source: 'template'
    };
  },
  
  /**
   * Generate AI-powered session summary
   */
  async generateAISummary(sessionData) {
    const systemPrompt = "You are an ACT therapist creating a session summary. Provide a compassionate, insightful summary that highlights patterns, progress, and recommendations based on the ACT Matrix framework.";
    
    const userPrompt = `Create a session summary based on this ACT Matrix data:
    
Away Moves: ${sessionData.away?.map(i => i.text || i).join(', ') || 'None'}
Toward Moves: ${sessionData.toward?.map(i => i.text || i).join(', ') || 'None'}
Inner Obstacles: ${sessionData.inner?.map(i => i.text || i).join(', ') || 'None'}
Values: ${sessionData.values?.map(i => i.text || i).join(', ') || 'None'}

Include: 1) Key patterns observed, 2) Progress indicators, 3) Recommendations for continued growth.`;
    
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      });
      
      if (!response.ok) {
        throw new Error('API request failed');
      }
      
      const data = await response.json();
      return { success: true, summary: data.choices[0].message.content };
    } catch (error) {
      this.lastError = error.message;
      return { success: false, error: error.message };
    }
  },
  
  /**
   * Generate template-based summary
   */
  generateTemplateSummary(sessionData) {
    const awayCount = sessionData.away?.length || 0;
    const towardCount = sessionData.toward?.length || 0;
    const innerCount = sessionData.inner?.length || 0;
    const valuesCount = sessionData.values?.length || 0;
    
    let summary = `Session Summary\\n\\n`;
    
    // Overview
    summary += `Overview:\\n`;
    summary += `You identified ${awayCount} away moves, ${towardCount} toward moves, ${innerCount} inner obstacles, and ${valuesCount} values.\\n\\n`;
    
    // Patterns
    summary += `Key Patterns:\\n`;
    if (towardCount > awayCount) {
      summary += `• Positive pattern: More toward moves than away moves, indicating good values alignment.\\n`;
    } else if (awayCount > towardCount * 1.5) {
      summary += `• High avoidance pattern: Consider exploring what you're trying to avoid and practice acceptance.\\n`;
    }
    
    if (valuesCount < 3) {
      summary += `• Limited values identified: Consider spending time on values clarification exercises.\\n`;
    }
    
    if (innerCount > 5) {
      summary += `• Good awareness of inner obstacles: You're noticing your thoughts and feelings effectively.\\n`;
    }
    
    summary += `\\n`;
    
    // Recommendations
    summary += `Recommendations:\\n`;
    if (awayCount > towardCount) {
      summary += `• Focus on increasing toward moves aligned with your values.\\n`;
      summary += `• Practice acceptance of uncomfortable inner experiences.\\n`;
    }
    if (valuesCount < 3) {
      summary += `• Complete the Values Clarification Exercise.\\n`;
    }
    summary += `• Continue daily matrix mapping to build awareness.\\n`;
    summary += `• Practice the Five Senses Noticing Exercise for mindfulness.\\n`;
    
    return summary;
  },
  
  /**
   * Chat with ACT assistant (with fallback)
   */
  async chat(message, conversationHistory = []) {
    // Try AI chat if connected
    if (this.isConnected && this.apiKey) {
      try {
        const aiResponse = await this.generateAIChat(message, conversationHistory);
        if (aiResponse.success) {
          return {
            success: true,
            response: aiResponse.response,
            source: 'ai'
          };
        }
      } catch (error) {
        console.warn('AI chat failed, using FAQ fallback:', error);
      }
    }
    
    // Fallback to FAQ-based responses
    return {
      success: true,
      response: this.getFAQResponse(message),
      source: 'faq'
    };
  },
  
  /**
   * Generate AI chat response
   */
  async generateAIChat(message, conversationHistory) {
    const systemPrompt = "You are a compassionate ACT therapist assistant. Provide helpful, evidence-based guidance using ACT principles. Be warm, non-judgmental, and focus on psychological flexibility, values, and acceptance.";
    
    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: message }
    ];
    
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: this.model,
          messages: messages,
          temperature: 0.7,
          max_tokens: 400
        })
      });
      
      if (!response.ok) {
        throw new Error('API request failed');
      }
      
      const data = await response.json();
      return { success: true, response: data.choices[0].message.content };
    } catch (error) {
      this.lastError = error.message;
      return { success: false, error: error.message };
    }
  },
  
  /**
   * Get FAQ-based response
   */
  getFAQResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Check for common questions
    if (lowerMessage.includes('what is act') || lowerMessage.includes('what\'s act')) {
      return "ACT (Acceptance and Commitment Therapy) is an evidence-based therapy that helps you develop psychological flexibility through six core processes: acceptance, cognitive defusion, being present, self as context, values, and committed action. Would you like to learn more about any of these?";
    }
    
    if (lowerMessage.includes('matrix') && lowerMessage.includes('how')) {
      return "The ACT Matrix has four quadrants: Away Moves (avoidance behaviors), Toward Moves (values-aligned actions), Inner Obstacles (thoughts/feelings), and Values (what matters to you). You map your experiences to build awareness of patterns. What would you like to know more about?";
    }
    
    if (lowerMessage.includes('value') || lowerMessage.includes('values')) {
      return "Values are your heart's deepest desires for how you want to behave. They're directions, not destinations. Try the Values Clarification Exercise in the Educational section to explore what truly matters to you.";
    }
    
    if (lowerMessage.includes('away') && lowerMessage.includes('toward')) {
      return "Away moves are actions driven by avoiding discomfort, while toward moves are actions aligned with your values. The key question is: 'Am I doing this to move toward what I value, or away from discomfort?' The same behavior can be either, depending on your motivation.";
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('stuck')) {
      return "It's normal to feel stuck sometimes. Try: 1) Clarify your values, 2) Notice what you're avoiding, 3) Take one small toward move, 4) Practice acceptance of discomfort. The Five Senses Exercise can help ground you in the present moment.";
    }
    
    // Default response
    return "I'm here to help you with ACT and the Matrix. You can ask me about ACT principles, how to use the matrix, values clarification, or specific challenges you're facing. You can also explore the Educational section for detailed guides and exercises.";
  },
  
  /**
   * Get available models
   */
  getAvailableModels() {
    return [
      { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast and cost-effective' },
      { id: 'gpt-4', name: 'GPT-4', description: 'Most capable, higher cost' },
      { id: 'gpt-4-turbo-preview', name: 'GPT-4 Turbo', description: 'Latest GPT-4 with improved performance' }
    ];
  },
  
  /**
   * Check if AI is available
   */
  isAIAvailable() {
    return this.isConnected && this.apiKey !== null;
  },
  
  /**
   * Get connection status
   */
  getStatus() {
    return {
      connected: this.isConnected,
      hasKey: this.apiKey !== null,
      model: this.model,
      lastError: this.lastError
    };
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => OpenAIClient.init());
} else {
  OpenAIClient.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = OpenAIClient;
}
'''
    
    with open('final/js/openai-client.js', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created enhanced openai-client.js")

if __name__ == '__main__':
    create_openai_client()
