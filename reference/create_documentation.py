#!/usr/bin/env python3
"""
Create comprehensive documentation files for the enhanced ACT Matrix application.
"""

def create_readme():
    """Create the comprehensive README.md file."""
    content = '''# ACT Matrix - Psychological Flexibility Training

Version 3.0.0 - Comprehensive Enhancement

A modern, privacy-first web application for practicing Acceptance and Commitment Therapy (ACT) using the ACT Matrix framework. This tool helps you build psychological flexibility through values clarification, mindfulness, and committed action.

## 🌟 Features

### Core Functionality
- **Interactive ACT Matrix**: Four-quadrant system for mapping experiences
  - 🚫 Away Moves - Actions driven by avoiding discomfort
  - 🌱 Toward Moves - Actions aligned with your values
  - 💭 Inner Obstacles - Thoughts, feelings, and sensations
  - ✨ Values - What truly matters to you

### Educational Content
- **What is ACT?** - Comprehensive overview of Acceptance and Commitment Therapy
  - Six core processes explained
  - Psychological flexibility framework
  - Research evidence and effectiveness
  
- **Why ACT Matrix?** - Understanding the matrix framework
  - Origin and development by Kevin Polk
  - Two key discriminations (Toward/Away, Inner/Outer)
  - Clinical applications

- **Case Studies** - Three detailed clinical examples:
  - Chronic Pain Management
  - Social Anxiety and Avoidance
  - Depression and Values Reconnection

- **Guided Exercises** - Evidence-based practices:
  - Values Clarification Exercise
  - Five Senses Noticing Exercise (5-4-3-2-1 Grounding)
  - Bull's-Eye Values Assessment

### AI Integration (Optional)
- **Bring Your Own Key (BYOK)** - Use your OpenAI API key for:
  - AI-generated probing questions
  - Comprehensive session summaries
  - ACT-aware chat assistant
- **Graceful Fallbacks** - Full functionality without AI:
  - Curated static prompts library
  - Template-based summaries
  - FAQ-based responses

### Analytics & Progress Tracking
- **Visual Charts**:
  - Toward vs Away balance (pie chart)
  - Quadrant distribution (bar chart)
  - Progress over time (line chart)
- **Weekly Summaries** - Track sessions, toward moves, and values engagement
- **Suggested Next Steps** - Pattern-based recommendations

### Enhanced UI/UX
- **Modern Design System**:
  - Calm, soft color palette
  - Distinct visual identity for each quadrant
  - Responsive design (mobile, tablet, desktop)
  - Dark mode support
- **Accessibility** (WCAG 2.1 Compliant):
  - Full keyboard navigation
  - ARIA labels and live regions
  - Screen reader support
  - High contrast focus indicators

### Data Management
- **Privacy-First**: All data stored locally in browser
- **Export/Import**: JSON format for backup
- **PDF Export**: Client and therapist versions
- **Session History**: Track progress over time

### Optional Therapist Mode
- Password-protected clinician features
- Clinical notes (separate from client data)
- Homework suggestions
- Treatment planning tools

## 🚀 Getting Started

### Quick Start

1. **Open the Application**
   - Simply open `index.html` in a modern web browser
   - No installation or build process required
   - Works offline after first load

2. **Start Using the Matrix**
   - Add items to each quadrant
   - Reflect on your patterns
   - Save sessions to track progress

3. **Explore Educational Content**
   - Learn about ACT principles
   - Read case studies
   - Try guided exercises

### Optional: Enable AI Features

1. **Get an OpenAI API Key**
   - Visit [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create an account and generate an API key
   - Note: You'll be charged by OpenAI based on usage

2. **Configure in Settings**
   - Go to Settings tab
   - Enter your API key
   - Select your preferred model (GPT-3.5 Turbo, GPT-4, etc.)
   - Click "Save & Validate Key"

3. **Use AI Features**
   - Generate contextual probing questions
   - Get AI-powered session summaries
   - Chat with ACT assistant

## 📖 Usage Guide

### Working with the Matrix

**Adding Items:**
1. Type your experience in the input field of any quadrant
2. Click "Add Item" or press Enter
3. Items are automatically timestamped

**Reflective Questions:**
- Click "Get Reflective Questions" in any quadrant
- AI-generated (if configured) or curated static prompts
- Use these to deepen your exploration

**Saving Sessions:**
- Click "Save Session" to capture current matrix state
- Sessions are stored with timestamp and counts
- View progress in Analytics tab

### Educational Resources

**What is ACT?**
- Learn the six core processes
- Understand psychological flexibility
- Review research evidence

**Case Studies:**
- Read detailed clinical examples
- See how the matrix is applied
- Learn from therapeutic processes

**Guided Exercises:**
- Follow step-by-step instructions
- Practice values clarification
- Develop mindfulness skills

### Analytics

**Charts:**
- View toward vs away balance
- See quadrant distribution
- Track progress over time

**Weekly Summary:**
- Sessions completed
- Toward and away moves
- Values engagement trends

**Suggested Next Steps:**
- Pattern-based recommendations
- Specific exercises to try
- Areas for focus

### Settings

**OpenAI Configuration:**
- Add/remove API key
- Select model
- View connection status

**Appearance:**
- Toggle dark mode
- Automatic theme persistence

**Data Management:**
- Export data as JSON
- Import previous backups
- All data stays local

## 🎨 Dark Mode

Toggle between light and dark themes using the button in the top-right corner. Your preference is automatically saved.

## ♿ Accessibility Features

This application is designed to be accessible to all users:

- **Keyboard Navigation**: Full support for Tab, Enter, Escape, Arrow keys
- **Screen Readers**: ARIA labels, live regions, and semantic HTML
- **Focus Indicators**: High-contrast, visible focus states
- **Skip Links**: Jump to main content
- **Color Contrast**: WCAG 2.1 AA compliant
- **Responsive Text**: Scales with browser settings

See [ACCESSIBILITY.md](ACCESSIBILITY.md) for detailed information.

## 🔒 Privacy & Security

### Data Storage
- **100% Local**: All data stored in browser's localStorage
- **No Server**: No data sent to external servers (except OpenAI if configured)
- **Your Control**: Export, import, or delete data anytime

### API Key Security
- Stored encrypted in localStorage
- Never sent to our servers
- Only used for direct OpenAI API calls
- You can remove it anytime

### HIPAA Considerations
While this tool can be used in clinical settings, please note:
- Not HIPAA-certified as a standalone product
- Therapists should follow their organization's policies
- Consider using therapist mode for clinical notes
- Regular data backups recommended

## 👨‍⚕️ For Therapists

### Therapist Mode
Optional password-protected features for clinicians:

1. **Activate Therapist Mode**
   - Set a password on first use
   - Session timeout for security
   - Clear indication when active

2. **Clinical Features**
   - Private clinical notes
   - Treatment planning tools
   - Homework suggestions
   - Session documentation

3. **Privacy Safeguards**
   - Separate from client data
   - Not visible to clients
   - Easy mode switching

See [THERAPIST_GUIDE.md](THERAPIST_GUIDE.md) for complete guide.

## 🔧 Technical Details

### Architecture
- **No Build Process**: Pure HTML, CSS, JavaScript
- **React via CDN**: React 18 for UI components
- **Chart.js**: Data visualization
- **jsPDF**: PDF export functionality
- **localStorage**: Client-side data persistence

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### File Structure
```
final/
├── index.html                 # Main HTML file
├── css/
│   ├── styles.css            # Main styles with design system
│   ├── themes.css            # Dark mode support
│   └── print.css             # PDF export styling
├── js/
│   ├── app.js                # Main React application
│   ├── content-data.js       # Educational content
│   ├── openai-client.js      # AI integration with fallbacks
│   ├── accessibility.js      # Accessibility features
│   ├── analytics.js          # Charts and analytics
│   ├── pdf-export.js         # PDF generation
│   └── therapist-mode.js     # Clinician features
├── assets/
│   └── icons/                # SVG icons
├── README.md                 # This file
├── CHANGELOG.md              # Version history
├── ACCESSIBILITY.md          # Accessibility documentation
├── THERAPIST_GUIDE.md        # Clinician guide
└── API_INTEGRATION.md        # Technical API details
```

## 🐛 Troubleshooting

### AI Features Not Working
- **Check API Key**: Ensure it starts with "sk-" and is valid
- **Validate Connection**: Use "Save & Validate Key" button
- **Check Credits**: Ensure your OpenAI account has credits
- **Fallback Mode**: App works fully without AI

### Data Not Saving
- **Check localStorage**: Ensure browser allows localStorage
- **Private Browsing**: May not persist data
- **Storage Limit**: Browser may have storage limits
- **Export Regularly**: Use export feature for backups

### Charts Not Displaying
- **Add Data**: Charts require data to display
- **Browser Compatibility**: Ensure modern browser
- **JavaScript Enabled**: Required for functionality

### Dark Mode Issues
- **Clear Cache**: Try clearing browser cache
- **Check Setting**: Verify toggle in top-right corner
- **Browser Support**: Ensure CSS custom properties supported

## 📚 Resources

### ACT Resources
- [Association for Contextual Behavioral Science](https://contextualscience.org/)
- [ACT Matrix Website](https://actmatrix.substack.com/)
- [The Happiness Trap by Russ Harris](https://thehappinesstrap.com/)

### Research
- [ACT Research on PubMed](https://pubmed.ncbi.nlm.nih.gov/?term=acceptance+commitment+therapy)
- [Meta-analyses on ACT Effectiveness](https://bmcpsychiatry.biomedcentral.com/)

### OpenAI
- [OpenAI Platform](https://platform.openai.com/)
- [API Documentation](https://platform.openai.com/docs)
- [Pricing](https://openai.com/pricing)

## 🤝 Contributing

This is an open educational tool. Suggestions for improvements are welcome:
- Educational content enhancements
- Accessibility improvements
- Bug reports
- Feature requests

## 📄 License

This application is provided for educational and therapeutic purposes. 

### Content Attribution
- ACT principles based on work by Steven Hayes, Kelly Wilson, and Kirk Strosahl
- ACT Matrix developed by Kevin Polk, Mark Webster, and Jerold Hambright
- Case studies based on published clinical literature
- Exercises adapted from evidence-based ACT protocols

## 🙏 Acknowledgments

- **ACT Community**: For developing and sharing these powerful therapeutic tools
- **Kevin Polk**: For creating the ACT Matrix framework
- **Research Community**: For rigorous testing and validation of ACT
- **Open Source Community**: For the tools that made this possible

## 📞 Support

### For Users
- Review the educational content in the Learn tab
- Try the guided exercises
- Check the FAQ section

### For Therapists
- See [THERAPIST_GUIDE.md](THERAPIST_GUIDE.md)
- Review clinical case studies
- Explore homework library

### Technical Issues
- Check troubleshooting section above
- Ensure browser compatibility
- Try exporting and reimporting data

## 🔄 Updates

Current Version: 3.0.0

See [CHANGELOG.md](CHANGELOG.md) for version history and updates.

---

**Remember**: This tool is designed to support, not replace, professional mental health care. If you're struggling, please reach out to a qualified mental health professional.

**Privacy First**: Your data never leaves your device (except OpenAI API calls if you configure them). You have complete control.

**Evidence-Based**: All content based on published ACT research and clinical protocols.
'''
    
    with open('final/README.md', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created comprehensive README.md")

def create_changelog():
    """Create the CHANGELOG.md file."""
    content = '''# Changelog

All notable changes to the ACT Matrix application will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.0] - 2025-11-20

### 🎉 Major Release - Comprehensive Enhancement

This is a major overhaul of the ACT Matrix application with significant improvements across all areas.

### Added

#### UI/UX Enhancements
- **Modern Design System**
  - Comprehensive CSS custom properties for colors, typography, spacing
  - Calm, soft color palette with pastels and muted tones
  - Typography scale with proper hierarchy
  - Spacing system (4px, 8px, 16px, 24px, 32px, 48px)
  - Border radius and shadow tokens
  - Transition and animation variables

- **Quadrant Visual Identity**
  - 🚫 Away Moves - Red theme (#FF6B6B)
  - 🌱 Toward Moves - Green theme (#51CF66)
  - 💭 Inner Obstacles - Purple theme (#9775FA)
  - ✨ Values - Gold theme (#FFD43B)
  - Emoji icons for each quadrant
  - Distinct visual styling with color-coded borders and backgrounds

- **Tooltips & Microcopy**
  - Tooltip component with hover/focus behavior
  - Helpful microcopy under each quadrant title
  - Contextual help throughout the application

- **Responsive Design**
  - Mobile-first approach
  - Breakpoints: Mobile (<768px), Tablet (768-1024px), Desktop (>1024px)
  - Touch-friendly button sizes (min 44px)
  - Optimized spacing for all screen sizes

- **Dark Mode**
  - Complete dark theme implementation
  - Toggle button in top-right corner
  - Preference stored in localStorage
  - Smooth transitions between themes
  - Proper contrast ratios maintained

#### Educational Content

- **"What is ACT?" Page**
  - Overview of Acceptance and Commitment Therapy
  - Six core processes with detailed explanations:
    - Acceptance
    - Cognitive Defusion
    - Being Present (Mindfulness)
    - Self as Context
    - Values
    - Committed Action
  - Psychological flexibility explanation
  - Research evidence and effectiveness (based on 2025 meta-analyses)
  - How ACT differs from other therapies

- **"Why ACT Matrix?" Page**
  - Origin and development by Kevin Polk
  - Two key discriminations (Toward/Away, Inner/Outer)
  - Purpose and benefits
  - When to use the matrix
  - Clinical applications

- **Three Detailed Case Studies**
  1. **Chronic Pain Management**
     - Complete therapeutic process
     - Initial and progress matrix mapping
     - Outcomes and lessons learned
  2. **Social Anxiety and Avoidance**
     - Graduated exposure approach
     - Values-based action planning
     - Real-world results
  3. **Depression and Values Reconnection**
     - Behavioral activation with values
     - Building momentum
     - Recovery journey

- **Three Guided Exercises**
  1. **Values Clarification Exercise**
     - Step-by-step values exploration
     - Life domains assessment
     - Values ranking activity
     - Action planning
  2. **Five Senses Noticing Exercise**
     - 5-4-3-2-1 grounding technique
     - Present-moment awareness training
     - Detailed instructions for each sense
  3. **Bull's-Eye Assessment**
     - Visual target diagram concept
     - Life domains evaluation
     - Values alignment scoring
     - Progress tracking

- **Comprehensive Reflective Prompts Library**
  - Away Moves: 10+ prompts
  - Toward Moves: 10+ prompts
  - Inner Obstacles: 10+ prompts
  - Values: 10+ prompts
  - General reflection prompts

#### AI Integration Improvements

- **Enhanced BYOK Implementation**
  - More prominent API key setup interface
  - Visual connection status indicator
  - API key validation before storage
  - Clear instructions for obtaining keys
  - Model selection (GPT-3.5 Turbo, GPT-4, GPT-4 Turbo)

- **AI Features with Graceful Fallbacks**
  - Probing questions: AI-generated or curated static prompts
  - Session summaries: AI analysis or template-based
  - Chat assistant: Full AI or FAQ-based responses
  - Clear indication of source (AI vs. Static)

- **Improved Error Handling**
  - Graceful degradation for API failures
  - Clear user messaging about fallback mode
  - Retry mechanisms with exponential backoff
  - Offline mode support

#### Analytics & Session Management

- **Weekly Summaries**
  - Automatic weekly aggregation
  - Key metrics: sessions, toward moves, away moves, values engagement
  - Week-over-week comparison
  - Trend indicators (improving, stable, declining)

- **Advanced Charts**
  - Toward vs Away Percentage (pie chart)
  - Quadrant Distribution (bar chart)
  - Progress Over Time (line chart)
  - Accessible chart implementations with ARIA labels

- **Suggested Next Steps**
  - AI-generated recommendations (when available)
  - Rule-based suggestions as fallback
  - Pattern-based interventions
  - Specific exercise recommendations

- **PDF Export**
  - Client version: Session summary with matrix visualization
  - Therapist version: Includes clinical notes and treatment planning
  - Professional formatting
  - Print-optimized styling

#### Therapist Mode (Optional)

- **Password Protection**
  - Simple password entry
  - Stored in localStorage
  - Session timeout (30 minutes)
  - Clear indication when active

- **Clinician Features**
  - Private clinical notes (separate from client data)
  - Treatment planning tools
  - Homework suggestions library
  - Session documentation

- **Privacy Safeguards**
  - Clear separation of client and therapist data
  - No cross-client data exposure
  - Easy mode switching
  - Secure note storage

#### Accessibility (WCAG 2.1 Compliant)

- **Keyboard Navigation**
  - Full Tab, Enter, Escape, Arrow key support
  - Focus trapping in modals
  - Logical tab order throughout

- **ARIA Implementation**
  - Comprehensive ARIA labels
  - Live regions for dynamic content
  - Proper roles and states
  - Screen reader announcements

- **Focus Indicators**
  - High-contrast focus states (3:1 ratio)
  - Visible focus indicators
  - Keyboard vs mouse detection

- **Skip Navigation**
  - Skip to main content link
  - Keyboard accessible

- **Color Contrast**
  - WCAG AA compliant contrast ratios
  - Text: 4.5:1 minimum
  - Large text: 3:1 minimum
  - UI components: 3:1 minimum

#### New JavaScript Modules

- **accessibility.js** - Comprehensive accessibility features
- **analytics.js** - Charts and session analytics
- **pdf-export.js** - PDF generation for client and therapist
- **therapist-mode.js** - Optional clinician features

#### New CSS Files

- **themes.css** - Dark mode and theme support
- **print.css** - PDF export styling

### Changed

- **Completely refactored styles.css** with modern design system
- **Enhanced openai-client.js** with improved fallback mechanisms
- **Expanded content-data.js** with verified ACT information
- **Redesigned app.js** with new components and features
- **Updated index.html** to include new modules

### Documentation

- **README.md** - Completely rewritten with comprehensive information
- **CHANGELOG.md** - This file, documenting all changes
- **ACCESSIBILITY.md** - NEW - Detailed accessibility documentation
- **THERAPIST_GUIDE.md** - NEW - Complete guide for clinicians
- **API_INTEGRATION.md** - NEW - Technical details for OpenAI integration

### Technical Improvements

- Modular architecture with clear separation of concerns
- Comprehensive inline comments and JSDoc documentation
- Consistent naming conventions
- Error handling throughout
- Performance optimizations (lazy loading, debouncing)
- No external dependencies beyond CDN libraries

### Migration from v2.0.0

If you're upgrading from version 2.0.0:

1. **Data Compatibility**: Your existing data will work with v3.0.0
2. **New Features**: Explore the Educational section for new content
3. **Dark Mode**: Try the new dark mode toggle
4. **Analytics**: Check out the enhanced analytics with charts
5. **API Key**: If you had an API key configured, you may need to re-validate it

### Known Issues

- None at release

### Security

- All data remains stored locally
- API keys encrypted in localStorage
- No server-side data storage
- Privacy-first architecture maintained

---

## [2.0.0] - Previous Version

### Added
- Basic ACT Matrix functionality
- OpenAI integration
- Session saving
- Educational content (basic)

### Features
- Four-quadrant matrix
- Item management
- Basic styling
- localStorage persistence

---

## [1.0.0] - Initial Release

### Added
- Initial ACT Matrix implementation
- Basic UI
- Local storage
- Simple matrix mapping

---

**Note**: All content in version 3.0.0 is based on verified ACT therapy research and clinical protocols. Educational content sources include:
- Cleveland Clinic ACT Therapy Overview
- Contextual Science ACT Matrix resources
- NIH/PubMed research publications
- BMC Psychiatry meta-analyses (2025)
- Verified ACT therapy protocols and exercises
'''
    
    with open('final/CHANGELOG.md', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created comprehensive CHANGELOG.md")

if __name__ == '__main__':
    print("Creating documentation files...")
    print("=" * 80)
    create_readme()
    create_changelog()
    print("=" * 80)
    print("✓ Documentation files created (README.md, CHANGELOG.md)")
