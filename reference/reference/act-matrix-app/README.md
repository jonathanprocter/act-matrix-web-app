# ACT Matrix - Psychological Flexibility Web Application

## Overview

This web application implements the Acceptance and Commitment Therapy (ACT) Matrix for use in weekly counseling sessions. Based on the comprehensive ACT Matrix framework developed by Kevin Polk and colleagues, this tool helps clients and counselors work together to build psychological flexibility and valued living.

## Features

### Core Functionality
- **Interactive ACT Matrix Diagram**: Visual representation of the four quadrants
  - Q1: Away Moves (Observable Behaviors)
  - Q2: Toward Moves (Observable Behaviors)  
  - Q3: Inner Obstacles / Hooks
  - Q4: Who/What is Important (Values)

### Session Management
- Create and track therapy sessions
- Date-stamped session records
- Session-by-session matrix items
- Clinical notes and reflections
- Psychological flexibility ratings (1-10 scale)

### Progress Tracking
- Visual charts showing flexibility trends over time
- Statistics dashboard with key metrics
- Session count and averages
- Toward vs. Away move tracking

### Data Management
- Client-side data storage (local browser storage)
- Export functionality for backup
- Import capability for data restoration
- Privacy-first design (no server required)

## ACT Matrix Concepts

### The Two Key Discriminations

1. **D1: Five-Senses vs. Mental Experiencing**
   - Helps clients distinguish between direct sensory experience and mental content
   - Trains present-moment awareness

2. **D2: Toward vs. Away Moves**
   - Identifies behaviors moving toward values
   - Recognizes behaviors moving away from unwanted internal experiences

### The Four Quadrants

**Upper Left (Q1) - Away Moves (Observable)**
- Behaviors done to escape/avoid unwanted internal experiences
- Observable actions that may provide short-term relief but long-term ineffectiveness

**Upper Right (Q2) - Toward Moves (Observable)**
- Behaviors that move the client toward who/what is important
- Value-aligned actions that promote psychological flexibility

**Lower Left (Q3) - Inner Obstacles/Hooks**
- Thoughts, feelings, memories, sensations that show up as obstacles
- Internal experiences that can trigger away moves

**Lower Right (Q4) - Who/What is Important**
- Values, important people, meaningful activities
- The compass for toward moves

### "Me Noticing" - The Observer Self
- Central position in the matrix
- Represents self-as-context
- The perspective from which all sorting and noticing occurs

## Clinical Use Guidelines

### Weekly Session Workflow

1. **Settling-In (5 min)**
   - Brief mindfulness exercise
   - Check-in on what's showing up
   - Identify session focus

2. **Matrix Review (10-15 min)**
   - Review previous week's matrix
   - Notice new toward/away moves
   - Identify hooks and patterns

3. **Session Work (20-30 min)**
   - Update matrix with new items
   - Rate psychological flexibility
   - Discuss workability of behaviors
   - Add clinical notes

4. **Homework/Practice (5-10 min)**
   - Assign noticing exercises
   - Set valued action goals
   - Plan between-session practices

### Best Practices

- **Start with Values**: Always begin by identifying who/what is important
- **Yes, And...**: Use verbal aikido to redirect stuck stories
- **Reinforce Noticing**: Celebrate any noticing, even of not noticing
- **Successive Approximations**: Shape sorting behavior gradually
- **Avoid Pliance**: Don't seek "correct" answers; honor client experience
- **Present Moment Focus**: Emphasize learning in the moment

### Key Therapeutic Principles

1. **Workability Over Truth**: Focus on what works, not what's "right"
2. **Appetitive Control**: Moving toward values vs. away from discomfort
3. **Psychological Flexibility**: Choosing toward moves in presence of obstacles
4. **Observer Perspective**: Cultivating self-as-context through sorting

## Technical Requirements

### Browser Compatibility
- Modern browsers with ES6 support
- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

### Dependencies (Loaded via CDN)
- React 18
- ReactDOM 18
- Chart.js 4.4.0

### Storage
- Uses browser LocalStorage
- No server required
- Data persists between sessions
- Export/import for backup

## Installation & Deployment

### Option 1: Simple File Hosting
1. Upload all files to a web server
2. Ensure files are in the same directory
3. Access via `index.html`

### Option 2: Local Use
1. Open `index.html` directly in a web browser
2. All features work without internet (after initial CDN loads)

### Option 3: HTTPS Hosting (Recommended for Clinical Use)
1. Use HTTPS hosting for security
2. Consider password protection
3. Regular backups using export feature

## Privacy & Security Considerations

### Data Storage
- All data stored locally in browser
- No data sent to external servers
- Client controls all data

### Recommendations for Clinical Use
1. Use on dedicated, password-protected devices
2. Regular data exports for backup
3. Clear browser data when using shared devices
4. Consider using in private browsing mode for extra privacy
5. Follow HIPAA guidelines for electronic PHI

### Client Anonymization
- Can use client codes instead of names
- No personally identifiable information required
- Export files should be stored securely

## Therapeutic Documentation Integration

### Session Notes
- Structured note-taking within each session
- Track toward/away moves
- Document flexibility ratings
- Clinical observations and insights

### Progress Reports
- Visual charts for client review
- Statistical summaries
- Trend analysis over time

## Customization Options

### Styling
- Edit `styles.css` to customize colors and layout
- CSS variables at the top of the file for easy theme changes

### Functionality
- Modify `app.js` to add/remove features
- Adjust flexibility rating scale
- Add custom assessment measures

## Support & Resources

### ACT Matrix Resources
- "The Essential Guide to the ACT Matrix" by Kevin Polk et al.
- "The ACT Matrix" by Kevin Polk & Benjamin Schoendorff
- ACBS (Association for Contextual Behavioral Science) website

### Training
- Matrix warm-up exercises
- Six-step approach to introducing the matrix
- Therapeutic relationship-focused work

## Troubleshooting

### Data Not Saving
- Check if LocalStorage is enabled in browser
- Ensure not in private/incognito mode (unless intentional)
- Try clearing cache and reloading

### Charts Not Displaying
- Verify internet connection for Chart.js CDN
- Check browser console for errors
- Ensure sessions have been recorded

### Export Not Working
- Check browser pop-up blocker settings
- Verify file download permissions
- Try different browser if issues persist

## Version History

### Version 1.0.0 (Current)
- Initial release
- Core matrix functionality
- Session tracking
- Progress visualization
- Export/import features

## License

© 2024 - Based on ACT Matrix concepts by Kevin Polk and colleagues
For educational and clinical use

## Contact & Contributions

This application is designed as a clinical tool. For questions about ACT Matrix therapy, consult trained ACT therapists or the original ACT Matrix literature.

---

**Remember**: The matrix is about noticing, not judging. Every sort is an opportunity for psychological flexibility.
