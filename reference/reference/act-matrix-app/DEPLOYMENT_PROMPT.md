# ACT MATRIX WEB APPLICATION - AI DEPLOYMENT PROMPT

## OVERVIEW
This zip file contains a complete, production-ready web application for Acceptance and Commitment Therapy (ACT) Matrix work in clinical counseling sessions. The application is based on the comprehensive ACT Matrix framework by Kevin Polk, Benjamin Schoendorff, and colleagues.

## WHAT THIS APPLICATION DOES
This is a therapeutic web application designed for weekly use between counselors and clients during therapy sessions. It implements the ACT Matrix - a powerful tool for building psychological flexibility through two key discriminations:
1. Five-senses experiencing vs. mental experiencing
2. Moving toward who/what is important vs. moving away from unwanted internal experiences

## FILE STRUCTURE
```
act-matrix-app/
├── index.html          # Main application entry point
├── styles.css          # Complete styling and responsive design
├── app.js              # Full React application logic
└── README.md           # Comprehensive documentation
```

## DEPLOYMENT INSTRUCTIONS FOR AI

### METHOD 1: Direct Web Hosting
1. Extract all files from the zip
2. Upload to any web server or hosting platform
3. Ensure all 4 files are in the same directory
4. Access via index.html through a web browser
5. Application works immediately - no build process needed

### METHOD 2: Local Development Server
```bash
# Extract files
unzip act-matrix-app.zip
cd act-matrix-app

# Option A: Python server
python -m http.server 8000

# Option B: Node.js server
npx http-server -p 8000

# Access at: http://localhost:8000
```

### METHOD 3: Static Site Deployment
Compatible with:
- Netlify (drag & drop the folder)
- Vercel (import from GitHub or upload)
- GitHub Pages (push to gh-pages branch)
- AWS S3 + CloudFront
- Any static hosting service

## TECHNICAL ARCHITECTURE

### Frontend Stack
- **React 18**: UI components and state management
- **Vanilla JavaScript**: No build tools required
- **Chart.js 4.4**: Data visualization
- **CSS3**: Modern, responsive styling

### Data Management
- **LocalStorage**: Client-side persistence
- **JSON Export/Import**: Data portability
- **No Backend Required**: Privacy-first design

### Browser Requirements
- Modern ES6+ browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- JavaScript enabled
- LocalStorage enabled

## KEY FEATURES TO HIGHLIGHT

### 1. Interactive ACT Matrix
- Visual four-quadrant diagram
- Away moves (Q1) vs. Toward moves (Q2)
- Inner obstacles (Q3) vs. Values (Q4)
- "Me Noticing" center point (observer self)

### 2. Session Tracking
- Weekly session recording
- Date-stamped entries
- Psychological flexibility ratings
- Clinical notes

### 3. Progress Visualization
- Line charts showing flexibility over time
- Statistics dashboard
- Trend analysis

### 4. Clinical Utility
- Based on evidence-based ACT Matrix framework
- Follows Kevin Polk's six-step approach
- Implements relational frame theory principles
- Supports therapeutic relationship work

## CUSTOMIZATION GUIDE

### Styling Customization
Edit CSS variables in styles.css:
```css
:root {
    --primary-color: #4A90E2;      /* Main brand color */
    --toward-color: #4CAF50;        /* Toward moves color */
    --away-color: #FF6B6B;          /* Away moves color */
    --bg-color: #F5F7FA;            /* Background */
}
```

### Feature Additions
The modular structure allows easy additions:
- Add new assessment tools in app.js
- Create additional tabs for homework tracking
- Integrate values clarification exercises
- Add export to PDF functionality

## PRIVACY & SECURITY NOTES

### For Clinical Use
1. **HIPAA Considerations**: 
   - All data stored locally in browser
   - No server transmission
   - Recommend HTTPS hosting
   - Use on secured, password-protected devices

2. **Data Security**:
   - Client controls all data
   - Export for backup
   - Can use client codes instead of names
   - Clear browser data option available

3. **Recommended Setup**:
   - Dedicated therapy room computer
   - Password protection
   - Regular data exports
   - Private browsing for shared devices

## CLINICAL IMPLEMENTATION WORKFLOW

### Week 1: Introduction
1. Explain the two discriminations
2. Complete first matrix together
3. Assign noticing homework

### Weeks 2-12: Building Flexibility
1. Review previous week's matrix
2. Update with new items
3. Rate flexibility
4. Assign practices

### Ongoing: Maintenance
1. Monitor progress charts
2. Refine sorting skills
3. Increase complexity
4. Generalize to life contexts

## TROUBLESHOOTING COMMON ISSUES

### Data Not Persisting
- Check LocalStorage is enabled
- Not in incognito/private mode
- Clear cache and retry

### Charts Not Showing
- Verify internet for Chart.js CDN
- Check browser console errors
- Need at least 2 sessions for charts

### Export Not Working
- Disable pop-up blockers
- Check file download permissions
- Try different browser

## TESTING CHECKLIST

Before clinical use, verify:
- [ ] All files load correctly
- [ ] Can create new session
- [ ] Data persists after page reload
- [ ] Charts display with multiple sessions
- [ ] Export downloads JSON file
- [ ] Import restores data
- [ ] Mobile responsive design works
- [ ] All buttons functional
- [ ] No console errors

## TRAINING RESOURCES

The application is based on these foundational texts:
1. "The Essential Guide to the ACT Matrix" - Kevin Polk et al.
2. "The ACT Matrix: A New Approach to Building Psychological Flexibility"
3. ACT Matrix research and clinical protocols

### Core Concepts Implemented
- Functional contextualism
- Relational frame theory
- Derived relational responding
- Perspective-taking (deictic framing)
- Appetitive vs. aversive control
- Workability as truth criterion

## SUPPORT FOR DEVELOPERS

### Code Structure
- **index.html**: Entry point, CDN links
- **styles.css**: Complete styling system with utility classes
- **app.js**: React components in vanilla JS
  - StorageManager: Data persistence
  - MatrixDiagram: Visual matrix component
  - SessionForm: Session creation/editing
  - SessionsTab: Session list view
  - ProgressTab: Charts and statistics
  - App: Main application shell

### Extension Points
```javascript
// Add new tab
const tabs = [
    { id: 'matrix', label: 'Matrix' },
    { id: 'sessions', label: 'Sessions' },
    { id: 'progress', label: 'Progress' },
    { id: 'your-new-tab', label: 'New Feature' }  // Add here
];

// Add new session field
const sessionSchema = {
    date, q1Items, q2Items, q3Items, q4Items, 
    notes, flexibility,
    yourNewField: value  // Add here
};
```

## PERFORMANCE NOTES

### Optimization
- Pure client-side = instant loading
- No API calls = no latency
- LocalStorage = fast read/write
- Minimal dependencies = small footprint

### Scaling
- Handles hundreds of sessions efficiently
- Charts may slow with 100+ data points
- Consider pagination if needed
- Export large datasets for archiving

## ACCESSIBILITY FEATURES

- Semantic HTML structure
- Keyboard navigation support
- High contrast color options
- Responsive touch targets (44px minimum)
- Screen reader compatible
- Clear focus indicators

## FUTURE ENHANCEMENT IDEAS

Potential additions (not included in v1.0):
- PDF report generation
- Homework assignment tracking
- Values clarification exercises
- Assessment questionnaire integration
- Multi-client management
- Cloud sync (encrypted)
- Mobile app wrapper
- Printable worksheets

## DEPLOYMENT VERIFICATION

After deployment, test this sequence:
1. Load application → Should show Matrix tab
2. Create session → Fill all fields, save
3. Reload page → Session should persist
4. View progress → Chart should display
5. Export data → JSON file downloads
6. Clear data → Confirm deletion works
7. Import data → Restores previous state

## SUPPORT & MAINTENANCE

### Regular Updates Needed
- Browser compatibility checks
- CDN library version updates
- Security patches if hosting
- Backup procedures validation

### Monitoring
- Check browser console for errors
- Monitor LocalStorage usage
- Track user feedback
- Update documentation as needed

## CONCLUSION

This is a complete, production-ready therapeutic web application requiring no additional setup or dependencies. Simply deploy the files to any web hosting service and it's immediately usable for clinical ACT Matrix work.

The application embodies 20+ years of ACT research and clinical practice, making evidence-based psychological flexibility training accessible through an intuitive, privacy-focused web interface.

---

**Ready to Deploy**: All files are complete and functional. No compilation, building, or configuration required. Just upload and use.

**Clinical Validation**: Based on published ACT Matrix protocols by Kevin Polk, Benjamin Schoendorff, and the ACBS community.

**Privacy First**: Zero data transmission. Complete client control. HIPAA-compatible architecture.
