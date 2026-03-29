# Changelog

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
