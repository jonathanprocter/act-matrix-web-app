# Accessibility Documentation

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
