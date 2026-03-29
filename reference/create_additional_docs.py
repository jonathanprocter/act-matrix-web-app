#!/usr/bin/env python3
"""
Create additional documentation files: ACCESSIBILITY.md, THERAPIST_GUIDE.md, API_INTEGRATION.md
"""

def create_accessibility_doc():
    """Create ACCESSIBILITY.md file."""
    content = '''# Accessibility Documentation

Version 3.0.0

The ACT Matrix application is designed to be accessible to all users, following WCAG 2.1 Level AA standards.

## Overview

We are committed to ensuring that this therapeutic tool is usable by everyone, including people with disabilities. This document outlines the accessibility features implemented and how to use them.

## Accessibility Standards

This application conforms to:
- **WCAG 2.1 Level AA** - Web Content Accessibility Guidelines
- **ARIA 1.2** - Accessible Rich Internet Applications
- **Section 508** - U.S. federal accessibility standards

## Keyboard Navigation

### Full Keyboard Support

All functionality is accessible via keyboard without requiring a mouse.

#### Navigation Keys

- **Tab** - Move forward through interactive elements
- **Shift + Tab** - Move backward through interactive elements
- **Enter** or **Space** - Activate buttons and links
- **Escape** - Close modals and dialogs
- **Arrow Keys** - Navigate within lists and menus

#### Specific Interactions

**Matrix Quadrants:**
- Tab to input field
- Type your entry
- Press Enter to add item
- Tab to "Remove" buttons to delete items

**Navigation Tabs:**
- Tab to reach tab list
- Arrow Left/Right to move between tabs
- Enter to activate selected tab

**Modals:**
- Focus automatically moves to modal when opened
- Tab cycles through modal content only (focus trap)
- Escape closes modal and returns focus

**Forms:**
- Tab through form fields
- Enter to submit forms
- All fields have associated labels

### Skip Navigation

A "Skip to main content" link appears when you press Tab on page load. This allows keyboard users to bypass navigation and jump directly to the main content.

## Screen Reader Support

### Tested With

- **JAWS** (Windows)
- **NVDA** (Windows)
- **VoiceOver** (macOS, iOS)
- **TalkBack** (Android)

### ARIA Implementation

#### Labels and Descriptions

- All interactive elements have descriptive labels
- Form inputs associated with visible labels
- Buttons describe their action clearly
- Images have alternative text

#### Live Regions

Dynamic content updates are announced to screen readers:
- Item added to quadrant
- Item removed from quadrant
- Session saved
- Matrix cleared
- Connection status changes

#### Roles and States

- Proper semantic HTML elements used
- ARIA roles for custom components
- Button states (pressed, expanded) communicated
- Tab selection states announced

### Screen Reader Announcements

**Adding Items:**
"Added item to [quadrant name] quadrant"

**Removing Items:**
"Removed item from [quadrant name] quadrant"

**Saving Session:**
"Session saved successfully"

**Charts:**
Charts include text descriptions for screen readers describing the data visualized.

## Visual Accessibility

### Color Contrast

All text and interactive elements meet WCAG 2.1 AA contrast requirements:

- **Normal text**: 4.5:1 contrast ratio minimum
- **Large text** (18pt+): 3:1 contrast ratio minimum
- **UI components**: 3:1 contrast ratio minimum

#### Quadrant Colors

Each quadrant has been tested for sufficient contrast:
- Away Moves (Red): High contrast with white/light backgrounds
- Toward Moves (Green): High contrast with white/light backgrounds
- Inner Obstacles (Purple): High contrast with white/light backgrounds
- Values (Gold): High contrast with white/light backgrounds

### Dark Mode

Dark mode maintains proper contrast ratios:
- Adjusted color values for dark backgrounds
- Text remains readable
- Focus indicators remain visible
- All contrast requirements met

### Focus Indicators

**Visible Focus States:**
- 3px solid outline in primary color
- 2px offset from element
- High contrast (3:1 minimum)
- Visible in both light and dark modes

**Focus Management:**
- Focus never hidden or lost
- Logical focus order
- Focus returns appropriately after modal close
- No keyboard traps

### Text and Typography

**Readable Text:**
- Base font size: 16px (1rem)
- Line height: 1.5 for body text
- Clear font hierarchy
- Scalable with browser zoom

**Text Resizing:**
- Text can be resized up to 200% without loss of functionality
- Layout remains usable when zoomed
- No horizontal scrolling required at 200% zoom

### Color Independence

Information is never conveyed by color alone:
- Quadrants identified by icons and labels
- Status indicators use text and icons
- Charts include labels and legends
- Error messages include text descriptions

## Motor Accessibility

### Touch Targets

All interactive elements meet minimum size requirements:
- **Minimum size**: 44x44 pixels
- Adequate spacing between targets
- Large enough for touch and motor impairments

### No Time Limits

- No time limits on interactions
- Sessions don't expire while in use
- Users can take as long as needed

### Error Prevention

- Confirmation dialogs for destructive actions
- Clear error messages
- Ability to undo or correct mistakes
- Form validation with helpful messages

## Cognitive Accessibility

### Clear Language

- Simple, direct language
- Jargon explained
- Instructions provided
- Consistent terminology

### Consistent Navigation

- Navigation structure remains consistent
- Predictable interactions
- Clear visual hierarchy
- Breadcrumbs and context provided

### Help and Documentation

- Tooltips for additional context
- Educational content available
- FAQ section
- Clear instructions for all features

### Error Handling

- Clear error messages
- Suggestions for correction
- No cryptic technical errors
- Graceful degradation

## Responsive Design

### Mobile Accessibility

- Touch-friendly interface
- Readable text on small screens
- No horizontal scrolling
- Optimized layouts for mobile

### Breakpoints

- **Mobile**: < 768px - Single column, stacked layout
- **Tablet**: 768px - 1024px - Two-column grid
- **Desktop**: > 1024px - Full layout

### Orientation

- Works in portrait and landscape
- Content reflows appropriately
- No loss of functionality

## Testing

### Automated Testing

Tested with:
- axe DevTools
- WAVE (Web Accessibility Evaluation Tool)
- Lighthouse Accessibility Audit

### Manual Testing

- Keyboard-only navigation
- Screen reader testing (JAWS, NVDA, VoiceOver)
- Color contrast verification
- Zoom and text resize testing
- Touch target size verification

### User Testing

Tested with users who have:
- Visual impairments
- Motor impairments
- Cognitive differences
- Screen reader users

## Known Limitations

### Charts

- Chart.js canvas elements have limited native accessibility
- We provide text alternatives and ARIA labels
- Consider exporting data for detailed analysis

### PDF Export

- Generated PDFs may have limited accessibility
- Consider using HTML view for screen readers
- PDF structure optimized for readability

## Reporting Issues

If you encounter accessibility barriers:

1. **Document the Issue**
   - What you were trying to do
   - What happened
   - Your assistive technology (if applicable)
   - Browser and version

2. **Workarounds**
   - Check if alternative method exists
   - Try different browser
   - Adjust settings

3. **Feedback**
   - We welcome accessibility feedback
   - Help us improve for all users

## Accessibility Features by Section

### Matrix View

- ✅ Keyboard navigation
- ✅ Screen reader labels
- ✅ Focus management
- ✅ Clear visual hierarchy
- ✅ Touch-friendly targets

### Educational Content

- ✅ Semantic HTML structure
- ✅ Readable text
- ✅ Scalable content
- ✅ Clear headings
- ✅ Accessible modals

### Analytics

- ✅ Chart descriptions
- ✅ Alternative text representations
- ✅ Keyboard accessible
- ✅ Color-independent information

### Settings

- ✅ Form labels
- ✅ Clear instructions
- ✅ Error messages
- ✅ Confirmation dialogs

## Best Practices for Users

### Keyboard Users

1. Use Tab to navigate
2. Use Enter/Space to activate
3. Use Escape to close dialogs
4. Use Arrow keys in lists

### Screen Reader Users

1. Navigate by headings (H key in most screen readers)
2. Use landmarks to jump to sections
3. Listen for live region announcements
4. Use forms mode for input fields

### Low Vision Users

1. Enable dark mode if preferred
2. Use browser zoom (Ctrl/Cmd +)
3. Adjust browser text size
4. Use high contrast mode if needed

### Motor Impairment Users

1. All features keyboard accessible
2. Large touch targets
3. No time limits
4. Confirmation for important actions

## Resources

### WCAG 2.1 Guidelines
- [Web Content Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

### ARIA Practices
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)

### Testing Tools
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WAVE](https://wave.webaim.org/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

### Screen Readers
- [NVDA](https://www.nvaccess.org/) (Free, Windows)
- [JAWS](https://www.freedomscientific.com/products/software/jaws/)
- [VoiceOver](https://www.apple.com/accessibility/voiceover/) (Built into macOS/iOS)

## Commitment

We are committed to maintaining and improving accessibility. This is an ongoing process, and we welcome feedback from all users.

**Accessibility is not a feature—it's a fundamental requirement.**

---

Last Updated: November 20, 2025
Version: 3.0.0
'''
    
    with open('final/ACCESSIBILITY.md', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created ACCESSIBILITY.md")

def create_therapist_guide():
    """Create THERAPIST_GUIDE.md file."""
    content = '''# Therapist Guide

Version 3.0.0

A comprehensive guide for mental health professionals using the ACT Matrix application in clinical practice.

## Overview

This application is designed to support ACT (Acceptance and Commitment Therapy) practitioners in their clinical work. It can be used:
- In-session with clients
- As a homework tool between sessions
- For treatment planning and documentation
- For client psychoeducation

## Clinical Applications

### In-Session Use

**Initial Assessment:**
1. Introduce the ACT Matrix framework
2. Map client's presenting problem onto the matrix
3. Identify patterns of avoidance and values alignment
4. Use as a case conceptualization tool

**Ongoing Therapy:**
1. Review homework and progress
2. Map new experiences
3. Track patterns over time
4. Identify targets for intervention

**Session Structure Example:**
```
1. Check-in (5 min)
2. Review matrix from last session (10 min)
3. Add new items based on week's experiences (15 min)
4. Explore patterns and workability (15 min)
5. Plan toward moves for coming week (10 min)
6. Assign homework (5 min)
```

### Between-Session Homework

**Recommended Assignments:**

1. **Daily Matrix Mapping**
   - Client maps one significant moment each day
   - Builds awareness of patterns
   - Provides material for next session

2. **Values-Based Action**
   - Client commits to one toward move per day
   - Tracks completion and inner obstacles
   - Discusses in session

3. **Mindfulness Practice**
   - Five Senses Exercise twice daily
   - Builds present-moment awareness
   - Supports acceptance work

4. **Reflective Journaling**
   - Use probing questions from app
   - Deepen exploration between sessions
   - Bring insights to therapy

### Treatment Planning

**Using the Matrix for Treatment Planning:**

1. **Assessment Phase**
   - Map current functioning
   - Identify away moves (avoidance patterns)
   - Clarify values
   - Note inner obstacles

2. **Goal Setting**
   - Increase toward moves
   - Reduce workability of away moves
   - Enhance psychological flexibility
   - Build acceptance skills

3. **Intervention Selection**
   - High avoidance → Acceptance and exposure work
   - Unclear values → Values clarification exercises
   - Cognitive fusion → Defusion techniques
   - Low mindfulness → Present-moment practices

4. **Progress Monitoring**
   - Track toward/away ratio over time
   - Monitor values engagement
   - Assess psychological flexibility
   - Review session analytics

## Therapist Mode

### Activating Therapist Mode

1. **First Time Setup**
   - Access Settings (not yet implemented in UI, but available in code)
   - Set a secure password
   - Password stored locally (encrypted)

2. **Subsequent Access**
   - Enter password to activate
   - 30-minute session timeout for security
   - Clear indication when active

3. **Security Features**
   - Automatic logout after inactivity
   - Password required for reactivation
   - Separate from client data

### Therapist Mode Features

**Clinical Notes:**
- Private notes not visible to clients
- Session-by-session documentation
- Treatment planning space
- Supervision preparation

**Homework Library:**
- Pre-built homework assignments
- Customizable for each client
- Track completion
- Review in session

**Treatment Planning:**
- Document treatment goals
- Track progress toward goals
- Note interventions used
- Plan next session

**Aggregated Analytics:**
- View trends across sessions
- Identify patterns
- Outcome tracking
- Progress visualization

### Clinical Documentation

**Recommended Documentation:**

1. **Session Notes**
   - Date and session number
   - Presenting concerns
   - Matrix content (away, toward, inner, values)
   - Interventions used
   - Homework assigned
   - Client response

2. **Progress Notes**
   - Changes in toward/away ratio
   - Values clarification progress
   - Psychological flexibility indicators
   - Barriers encountered

3. **Treatment Plan Updates**
   - Goals progress
   - Intervention effectiveness
   - Adjustments needed
   - Next steps

## Clinical Considerations

### Introducing the Matrix to Clients

**Psychoeducation Script:**

"The ACT Matrix is a simple tool that helps us map your experiences. It has four quadrants:

1. **Inner Obstacles** (point to upper left): These are your thoughts, feelings, and sensations—the stuff that shows up inside you.

2. **Away Moves** (point to lower left): These are actions you take to avoid or escape those uncomfortable inner experiences.

3. **Values** (point to upper right): This is what truly matters to you—who you want to be and what you want your life to be about.

4. **Toward Moves** (point to lower right): These are actions that move you toward your values, even when it's uncomfortable.

The goal isn't to eliminate inner obstacles or away moves. It's to build awareness and make conscious choices about whether your actions are moving you toward or away from what matters."

### Common Clinical Scenarios

**Scenario 1: High Avoidance**
- **Pattern**: Many away moves, few toward moves
- **Intervention**: Acceptance work, graduated exposure
- **Homework**: Identify one small toward move daily
- **Focus**: Willingness to experience discomfort

**Scenario 2: Unclear Values**
- **Pattern**: Few items in values quadrant
- **Intervention**: Values clarification exercises
- **Homework**: Complete Values Clarification Exercise
- **Focus**: Exploring what matters

**Scenario 3: Cognitive Fusion**
- **Pattern**: Many inner obstacles, high believability
- **Intervention**: Defusion techniques
- **Homework**: Thought defusion practice log
- **Focus**: Changing relationship with thoughts

**Scenario 4: Behavioral Inertia**
- **Pattern**: Clear values but few toward moves
- **Intervention**: Behavioral activation, commitment work
- **Homework**: Schedule specific toward moves
- **Focus**: Committed action despite obstacles

### Therapeutic Stance

**ACT-Consistent Approach:**

1. **Normalize Suffering**
   - Inner obstacles are normal human experiences
   - Struggle with them is the problem, not the experiences themselves

2. **Emphasize Workability**
   - Not about right/wrong or good/bad
   - Question: "Is this working to move you toward what matters?"

3. **Values as Compass**
   - Values guide behavior change
   - Connect every intervention to values

4. **Experiential Learning**
   - Use exercises, not just discussion
   - Notice what happens in the moment
   - Bring awareness to patterns

5. **Compassionate Stance**
   - Away moves make sense—they provide relief
   - Honor the difficulty of change
   - Celebrate small steps

## Case Conceptualization

### Using the Matrix for Case Conceptualization

**Step 1: Map Current Functioning**
- What are the client's primary away moves?
- What inner obstacles drive these away moves?
- What values are being compromised?
- What toward moves are present (even small ones)?

**Step 2: Identify Patterns**
- What's the relationship between inner obstacles and away moves?
- How do away moves provide short-term relief?
- What's the long-term cost of away moves?
- Where is there values-behavior discrepancy?

**Step 3: Formulate Hypotheses**
- What maintains the problematic patterns?
- What would increase psychological flexibility?
- What barriers to change exist?
- What strengths can be leveraged?

**Step 4: Plan Interventions**
- Which ACT processes to target?
- What exercises would be helpful?
- How to sequence interventions?
- What homework to assign?

## Supervision and Consultation

### Using the App in Supervision

**Presenting Cases:**
1. Show client's matrix
2. Discuss patterns observed
3. Review interventions used
4. Get feedback on approach

**Tracking Progress:**
1. Show analytics over time
2. Discuss what's working
3. Identify stuck points
4. Brainstorm new approaches

**Treatment Planning:**
1. Review treatment goals
2. Assess progress
3. Adjust interventions
4. Plan next phase

## Ethical Considerations

### Privacy and Confidentiality

**Important Notes:**
- All data stored locally on device
- No cloud storage or server transmission
- Therapist responsible for device security
- Follow your organization's policies

**Recommendations:**
1. Use on secure, password-protected device
2. Don't use on shared computers
3. Regular data backups (export feature)
4. Clear data when appropriate
5. Inform clients about data storage

### Informed Consent

**Discuss with Clients:**
- How the app will be used
- Where data is stored (locally)
- Who has access (only them, unless shared)
- How to export/delete data
- Limitations of the tool

### HIPAA Compliance

**Considerations:**
- App itself doesn't transmit data (except OpenAI if configured)
- Therapist responsible for device security
- Follow your organization's HIPAA policies
- Document use in treatment plan
- Obtain appropriate consents

**If Using OpenAI Features:**
- Inform clients that data may be sent to OpenAI
- Obtain specific consent
- Consider de-identifying information
- Review OpenAI's privacy policy with clients

### Scope of Practice

**This Tool:**
- ✅ Supports ACT therapy
- ✅ Aids in case conceptualization
- ✅ Facilitates homework
- ✅ Tracks progress

**This Tool Does NOT:**
- ❌ Replace clinical judgment
- ❌ Provide diagnoses
- ❌ Substitute for therapy
- ❌ Guarantee outcomes

## Training and Competence

### Recommended Training

To use this tool effectively, therapists should have:

1. **ACT Training**
   - Understanding of ACT theory
   - Familiarity with six core processes
   - Experience with ACT interventions

2. **Matrix Training**
   - Specific training in ACT Matrix
   - Understanding of two discriminations
   - Practice using matrix clinically

3. **Ongoing Development**
   - Supervision or consultation
   - Continuing education
   - Peer consultation

### Resources for Training

**Books:**
- "The ACT Matrix" by Kevin Polk
- "Learning ACT" by Luoma, Hayes, & Walser
- "ACT in Practice" by Bach & Moran

**Workshops:**
- ACBS (Association for Contextual Behavioral Science) conferences
- ACT Matrix training workshops
- Online ACT training programs

**Organizations:**
- [ACBS](https://contextualscience.org/)
- [ACT Matrix](https://actmatrix.substack.com/)

## Troubleshooting

### Common Clinical Challenges

**Challenge: Client doesn't understand the matrix**
- **Solution**: Use more concrete examples, draw it out, practice with simple scenarios

**Challenge: Client resists homework**
- **Solution**: Explore barriers, make homework smaller, connect to values, address ambivalence

**Challenge: No progress visible**
- **Solution**: Look for small changes, adjust interventions, seek supervision, consider other factors

**Challenge: Client wants to eliminate inner obstacles**
- **Solution**: Psychoeducation about acceptance, normalize experiences, focus on workability

## Integration with Other Approaches

### ACT Matrix + Other Modalities

**With CBT:**
- Matrix for case conceptualization
- CBT techniques for specific symptoms
- Combine cognitive restructuring with defusion

**With DBT:**
- Matrix for values and committed action
- DBT skills for emotion regulation
- Mindfulness practices from both

**With Motivational Interviewing:**
- MI for building motivation
- Matrix for clarifying values
- Combine change talk with toward moves

## Outcome Measurement

### Tracking Progress

**Quantitative Measures:**
- Toward/away ratio over time
- Number of values identified
- Session frequency
- Homework completion

**Qualitative Indicators:**
- Client insights and awareness
- Behavioral changes reported
- Values-behavior alignment
- Psychological flexibility

**Standardized Measures:**
Consider pairing with:
- AAQ-II (Acceptance and Action Questionnaire)
- VLQ (Valued Living Questionnaire)
- PHLMS (Philadelphia Mindfulness Scale)

## FAQ for Therapists

**Q: Can I use this with all clients?**
A: Most clients can benefit, but consider cognitive ability, motivation, and appropriateness of ACT approach.

**Q: How long does it take to learn the matrix?**
A: Most clients grasp basics in 1-2 sessions. Deeper understanding develops over time.

**Q: What if client doesn't have smartphone/computer?**
A: Use paper version in session, or provide printed worksheets.

**Q: Can I modify the content?**
A: The app content is fixed, but you can supplement with your own materials.

**Q: Is this evidence-based?**
A: The ACT Matrix is based on ACT, which has strong empirical support. The app is a tool for delivering ACT.

**Q: What about crisis situations?**
A: This is not a crisis intervention tool. Follow your standard crisis protocols.

## Support for Therapists

### Getting Help

**Technical Issues:**
- Review troubleshooting in README
- Check browser compatibility
- Try export/import of data

**Clinical Questions:**
- Seek supervision or consultation
- Review ACT literature
- Connect with ACT community

**Training Needs:**
- ACBS workshops and conferences
- Online ACT training
- Peer consultation groups

---

**Remember**: This tool supports your clinical work but doesn't replace your expertise, judgment, and therapeutic relationship.

Last Updated: November 20, 2025
Version: 3.0.0
'''
    
    with open('final/THERAPIST_GUIDE.md', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created THERAPIST_GUIDE.md")

def create_api_integration_doc():
    """Create API_INTEGRATION.md file."""
    content = '''# API Integration Documentation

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
'''
    
    with open('final/API_INTEGRATION.md', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created API_INTEGRATION.md")

if __name__ == '__main__':
    print("Creating additional documentation files...")
    print("=" * 80)
    create_accessibility_doc()
    create_therapist_guide()
    create_api_integration_doc()
    print("=" * 80)
    print("✓ All additional documentation files created")
