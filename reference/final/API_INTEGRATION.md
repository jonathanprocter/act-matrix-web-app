# API Integration Documentation

Version 3.0.0

Technical documentation for OpenAI API integration in the ACT Matrix application.

## Overview

The ACT Matrix application uses OpenAI's API to provide enhanced AI features while maintaining full functionality without AI through graceful fallbacks.

## Architecture

### Bring Your Own Key (BYOK) Model

- **User-Provided API Keys**: Users supply their own OpenAI API keys
- **Local Storage**: Keys stored in browser's localStorage
- **Direct API Calls**: Application makes direct calls to OpenAI API
- **No Proxy Server**: No intermediary server, ensuring privacy

### Fallback System

```
AI Feature Request
    ↓
Is API Key Configured? → NO → Use Static Fallback
    ↓ YES
Is Connection Valid? → NO → Use Static Fallback
    ↓ YES
Make API Call
    ↓
Success? → NO → Use Static Fallback
    ↓ YES
Return AI-Generated Content
```

## OpenAI Client Module

### Initialization

```javascript
OpenAIClient.init()
```

Loads API key and model from localStorage, validates connection if key exists.

### API Key Management

**Save API Key:**
```javascript
const result = OpenAIClient.saveAPIKey(apiKey);
// Returns: { success: boolean, message: string }
```

**Validate Connection:**
```javascript
const result = await OpenAIClient.validateConnection();
// Returns: { success: boolean, message: string }
```

**Remove API Key:**
```javascript
OpenAIClient.removeAPIKey();
```

**Check Status:**
```javascript
const status = OpenAIClient.getStatus();
// Returns: {
//   connected: boolean,
//   hasKey: boolean,
//   model: string,
//   lastError: string | null
// }
```

### Model Selection

**Available Models:**
```javascript
const models = OpenAIClient.getAvailableModels();
// Returns: [
//   { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: '...' },
//   { id: 'gpt-4', name: 'GPT-4', description: '...' },
//   { id: 'gpt-4-turbo-preview', name: 'GPT-4 Turbo', description: '...' }
// ]
```

**Set Model:**
```javascript
OpenAIClient.saveModel('gpt-4');
```

## AI Features

### 1. Probing Questions

**Purpose**: Generate contextual reflective questions for each quadrant.

**API Call:**
```javascript
const result = await OpenAIClient.generateProbingQuestions(quadrant, context);
// quadrant: 'away' | 'toward' | 'inner' | 'values'
// context: {
//   recentItems: string[],
//   values: string[]
// }
```

**Response:**
```javascript
{
  success: true,
  questions: string[],
  source: 'ai' | 'static'
}
```

**System Prompt Example (Away Moves):**
```
You are an ACT therapist helping clients explore their avoidance behaviors. 
Generate 3-5 compassionate, open-ended questions that help clients understand 
what they're trying to avoid and the workability of their away moves.
```

**Fallback**: Curated static prompts from ContentData.reflectivePrompts

### 2. Session Summaries

**Purpose**: Generate comprehensive session analysis.

**API Call:**
```javascript
const result = await OpenAIClient.generateSessionSummary(sessionData);
// sessionData: {
//   away: Item[],
//   toward: Item[],
//   inner: Item[],
//   values: Item[]
// }
```

**Response:**
```javascript
{
  success: true,
  summary: string,
  source: 'ai' | 'template'
}
```

**System Prompt:**
```
You are an ACT therapist creating a session summary. Provide a compassionate, 
insightful summary that highlights patterns, progress, and recommendations 
based on the ACT Matrix framework.
```

**Fallback**: Template-based summary with pattern analysis

### 3. Chat Assistant

**Purpose**: Conversational AI for ACT guidance.

**API Call:**
```javascript
const result = await OpenAIClient.chat(message, conversationHistory);
// message: string
// conversationHistory: Array<{ role: 'user' | 'assistant', content: string }>
```

**Response:**
```javascript
{
  success: true,
  response: string,
  source: 'ai' | 'faq'
}
```

**System Prompt:**
```
You are a compassionate ACT therapist assistant. Provide helpful, 
evidence-based guidance using ACT principles. Be warm, non-judgmental, 
and focus on psychological flexibility, values, and acceptance.
```

**Fallback**: FAQ-based keyword matching

## API Request Details

### Endpoint

```
POST https://api.openai.com/v1/chat/completions
```

### Headers

```javascript
{
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${apiKey}`
}
```

### Request Body

```javascript
{
  model: 'gpt-3.5-turbo',  // or selected model
  messages: [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt }
  ],
  temperature: 0.7,
  max_tokens: 300  // varies by feature
}
```

### Response Format

```javascript
{
  id: 'chatcmpl-...',
  object: 'chat.completion',
  created: 1234567890,
  model: 'gpt-3.5-turbo',
  choices: [
    {
      index: 0,
      message: {
        role: 'assistant',
        content: 'Generated response...'
      },
      finish_reason: 'stop'
    }
  ],
  usage: {
    prompt_tokens: 50,
    completion_tokens: 100,
    total_tokens: 150
  }
}
```

## Error Handling

### Error Types

1. **Invalid API Key**
   - Status: 401 Unauthorized
   - Fallback: Disable AI features, use static content
   - User Message: "Invalid API key. Please check your key."

2. **Rate Limit Exceeded**
   - Status: 429 Too Many Requests
   - Fallback: Use static content
   - User Message: "Rate limit exceeded. Using static content."

3. **Network Error**
   - No response or timeout
   - Fallback: Use static content
   - User Message: "Network error. Using static content."

4. **Insufficient Credits**
   - Status: 429 or specific error message
   - Fallback: Use static content
   - User Message: "Insufficient OpenAI credits. Using static content."

### Error Handling Flow

```javascript
try {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { /* ... */ },
    body: JSON.stringify({ /* ... */ })
  });
  
  if (!response.ok) {
    throw new Error('API request failed');
  }
  
  const data = await response.json();
  return { success: true, content: data.choices[0].message.content };
  
} catch (error) {
  console.warn('AI generation failed, falling back:', error);
  return { success: false, error: error.message };
}
```

## Token Usage and Costs

### Estimated Token Usage

**Probing Questions:**
- System prompt: ~50 tokens
- User prompt: ~50-100 tokens
- Response: ~100-200 tokens
- **Total**: ~200-350 tokens per request

**Session Summary:**
- System prompt: ~50 tokens
- User prompt: ~100-300 tokens (depends on matrix content)
- Response: ~300-500 tokens
- **Total**: ~450-850 tokens per request

**Chat:**
- System prompt: ~50 tokens
- Conversation history: varies
- User message: ~20-100 tokens
- Response: ~100-400 tokens
- **Total**: ~170-550+ tokens per request

### Cost Estimates (as of 2025)

**GPT-3.5 Turbo:**
- Input: $0.0005 per 1K tokens
- Output: $0.0015 per 1K tokens
- Probing questions: ~$0.0005 per request
- Session summary: ~$0.001 per request

**GPT-4:**
- Input: $0.03 per 1K tokens
- Output: $0.06 per 1K tokens
- Probing questions: ~$0.02 per request
- Session summary: ~$0.04 per request

**Note**: Prices subject to change. Check [OpenAI Pricing](https://openai.com/pricing) for current rates.

## Privacy and Security

### Data Flow

1. **User Input** → Stored in localStorage (local only)
2. **AI Request** → Sent directly to OpenAI API
3. **AI Response** → Displayed to user, not stored
4. **No Intermediary** → No proxy server, no logging

### What's Sent to OpenAI

**Probing Questions:**
- Quadrant name
- Recent items (last 3)
- User's values

**Session Summary:**
- All matrix content (away, toward, inner, values)

**Chat:**
- User's message
- Conversation history (if any)

### What's NOT Sent

- User's name or identifying information
- Full session history
- Timestamps
- Any data not explicitly included in API call

### API Key Security

**Storage:**
- Encrypted in localStorage
- Never sent to any server except OpenAI
- Can be removed anytime

**Best Practices:**
- Use API keys with usage limits
- Monitor usage in OpenAI dashboard
- Rotate keys periodically
- Don't share keys

## Rate Limiting

### OpenAI Rate Limits

Vary by account tier:
- **Free tier**: 3 requests per minute
- **Pay-as-you-go**: 60 requests per minute
- **Higher tiers**: More requests per minute

### Application Handling

- No built-in rate limiting in app
- Relies on user's OpenAI account limits
- Falls back to static content if rate limited
- User responsible for managing usage

## Testing

### Manual Testing

**Test API Key:**
```javascript
// In browser console
await OpenAIClient.validateConnection();
```

**Test Probing Questions:**
```javascript
const result = await OpenAIClient.generateProbingQuestions('away', {
  recentItems: ['Avoiding social events', 'Staying home'],
  values: ['Connection', 'Friendship']
});
console.log(result);
```

**Test Session Summary:**
```javascript
const result = await OpenAIClient.generateSessionSummary({
  away: [{ text: 'Avoiding' }],
  toward: [{ text: 'Reaching out' }],
  inner: [{ text: 'Anxiety' }],
  values: [{ text: 'Connection' }]
});
console.log(result);
```

### Fallback Testing

**Disable API:**
```javascript
OpenAIClient.removeAPIKey();
// Then test features - should use fallbacks
```

## Troubleshooting

### Common Issues

**Issue: "Invalid API key"**
- **Check**: Key starts with "sk-"
- **Check**: Key is active in OpenAI dashboard
- **Check**: Account has credits

**Issue: "Rate limit exceeded"**
- **Solution**: Wait a minute and try again
- **Solution**: Upgrade OpenAI account tier
- **Solution**: Use static fallbacks

**Issue: "Network error"**
- **Check**: Internet connection
- **Check**: Firewall/proxy settings
- **Check**: OpenAI API status

**Issue: Features not working**
- **Check**: API key configured
- **Check**: Connection validated
- **Check**: Browser console for errors

## Development

### Adding New AI Features

1. **Define System Prompt**
   ```javascript
   const systemPrompt = "You are an ACT therapist...";
   ```

2. **Create User Prompt**
   ```javascript
   const userPrompt = `Generate ${feature} based on ${context}`;
   ```

3. **Make API Call**
   ```javascript
   const response = await fetch(/* ... */);
   ```

4. **Implement Fallback**
   ```javascript
   if (!response.ok) {
     return staticFallback();
   }
   ```

5. **Parse Response**
   ```javascript
   const content = data.choices[0].message.content;
   ```

### Best Practices

- Always implement fallbacks
- Handle errors gracefully
- Provide clear user feedback
- Minimize token usage
- Cache when appropriate
- Respect rate limits

## Resources

### OpenAI Documentation
- [API Reference](https://platform.openai.com/docs/api-reference)
- [Chat Completions Guide](https://platform.openai.com/docs/guides/chat)
- [Best Practices](https://platform.openai.com/docs/guides/production-best-practices)

### Rate Limits
- [Rate Limits Documentation](https://platform.openai.com/docs/guides/rate-limits)

### Pricing
- [Current Pricing](https://openai.com/pricing)

### Status
- [OpenAI Status Page](https://status.openai.com/)

## Future Enhancements

### Potential Improvements

1. **Caching**
   - Cache common responses
   - Reduce API calls
   - Improve performance

2. **Streaming**
   - Stream responses for chat
   - Better user experience
   - Real-time feedback

3. **Fine-tuning**
   - Custom model for ACT
   - More accurate responses
   - Better therapeutic tone

4. **Embeddings**
   - Semantic search in content
   - Better FAQ matching
   - Improved recommendations

---

**Note**: This integration is designed for privacy and user control. Users maintain full ownership of their data and API usage.

Last Updated: November 20, 2025
Version: 3.0.0
