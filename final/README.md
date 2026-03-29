# ACT Matrix Application

A complete, production-ready web application for Acceptance and Commitment Therapy (ACT) Matrix work, built with React 18 and modern web technologies.

## 📦 Package Contents

This ZIP file contains a fully functional, client-side web application:

```
act-matrix-app/
├── index.html          # Main entry point
├── styles.css          # Complete stylesheet
└── js/                 # JavaScript modules
    ├── app.js          # Main application
    ├── utils.js        # Utility functions
    ├── sessions.js     # Session management
    ├── matrix.js       # ACT Matrix interface
    ├── charts.js       # Progress tracking
    ├── content.js      # Educational content
    ├── therapist.js    # Therapist mode
    ├── openai.js       # AI assistant
    └── export.js       # PDF export
```

## 🚀 Quick Start

### Option 1: Direct Browser Access
1. Extract the ZIP file to a folder
2. Open `index.html` in a modern web browser
3. Start using the application immediately

### Option 2: Local Web Server (Recommended)
```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## ✨ Features

### 🎯 ACT Matrix Interface
- Interactive 4-quadrant matrix system
- Add, edit, and delete entries
- Undo/redo functionality
- Real-time data persistence

### 📊 Progress Tracking
- Visual charts and analytics
- Track psychological flexibility over time
- Filter by time periods
- Detailed statistics

### 📚 Educational Content
- Comprehensive ACT principles
- Guided exercises
- Searchable content library
- Progress tracking

### 🤖 AI Assistant (Optional)
- OpenAI integration
- Personalized insights
- Requires your own API key
- Privacy-focused design

### 👨‍⚕️ Therapist Mode
- PIN-protected access
- Clinical notes management
- Client session tracking
- Audit logging

### 💾 Export & Backup
- PDF export of sessions
- JSON data export/import
- Date range filtering
- Complete data portability

### ⚙️ Settings
- Light/dark theme toggle
- Customizable preferences
- Data management tools
- Privacy controls

## 🔧 Technical Requirements

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Dependencies (Loaded from CDN)
- React 18
- ReactDOM 18
- Chart.js
- jsPDF

All dependencies are automatically loaded from reliable CDNs. No installation required.

## 💾 Data Storage

### Local Storage
All data is stored locally in your browser using localStorage:
- Session data
- Matrix entries
- Settings and preferences
- Educational progress

### Privacy
- No data is sent to external servers (except optional OpenAI features)
- All processing happens in your browser
- You have complete control over your data
- Export and delete data at any time

## 🎨 Customization

### Themes
The application supports light and dark themes. Toggle between them using the theme button in the header or in Settings.

### Settings
Access Settings to customize:
- Appearance (light/dark mode)
- Notifications
- Auto-save behavior
- Helpful tips display

## 🔐 Security Features

### Therapist Mode
- Protected by PIN authentication
- Secure storage of clinical notes
- Session isolation
- Audit trail for compliance

### Data Privacy
- Client-side only (no server communication)
- Optional OpenAI integration (user-controlled)
- Clear data management options
- Export for backup purposes

## 📖 User Guide

### Getting Started
1. **Home**: Read the introduction and overview
2. **Matrix**: Start adding entries to your ACT Matrix
3. **Learn**: Explore educational content about ACT
4. **Progress**: Track your psychological flexibility over time

### Using the ACT Matrix
1. Click on any quadrant to add an entry
2. Type your observation or action
3. Edit or delete entries as needed
4. Use undo/redo to manage changes

### Tracking Progress
1. Navigate to the Progress tab
2. View charts showing your activity over time
3. Filter by time period (week, month, year)
4. Review detailed statistics

### Educational Content
1. Browse content categories
2. Use search to find specific topics
3. Read sections and complete exercises
4. Track your learning progress

### AI Assistant (Optional)
1. Navigate to AI Assistant
2. Enter your OpenAI API key
3. Ask questions about ACT
4. Get personalized insights

### Exporting Data
1. Go to Export tab
2. Choose export format (PDF or JSON)
3. Select date range if needed
4. Download your data

## 🛠️ Troubleshooting

### Application Won't Load
- Ensure you're using a modern browser
- Check browser console for errors
- Try opening in a different browser
- Verify all files were extracted correctly

### Data Not Saving
- Check browser localStorage is enabled
- Verify you haven't exceeded storage quota
- Try clearing old data and re-importing
- Check browser privacy settings

### Charts Not Displaying
- Ensure Chart.js CDN is accessible
- Check browser console for errors
- Verify you have data to display
- Try refreshing the page

### Theme Not Changing
- Clear browser cache
- Check localStorage permissions
- Try toggling theme multiple times
- Reload the application

## 🔄 Updates and Maintenance

### Backing Up Data
Regularly export your data:
1. Go to Settings or Export
2. Click "Export Data"
3. Save the JSON file securely
4. Import when needed

### Clearing Data
To start fresh:
1. Go to Settings
2. Click "Clear All Data"
3. Confirm the action
4. Application will reload

## 📱 Mobile Support

The application is fully responsive and works on:
- Smartphones (iOS, Android)
- Tablets
- Desktop computers
- Touch and mouse input

## ⚡ Performance

### Optimization Tips
- Regularly export and archive old sessions
- Clear browser cache periodically
- Use modern browser versions
- Close unused browser tabs

### Storage Limits
- Browser localStorage typically allows 5-10MB
- Monitor storage usage in Settings
- Export data before reaching limits
- Delete old sessions if needed

## 🤝 Support

### Common Questions

**Q: Is my data private?**
A: Yes, all data is stored locally in your browser. Nothing is sent to external servers unless you use the optional OpenAI features.

**Q: Can I use this offline?**
A: Yes, after the initial load (which requires internet for CDN resources), the app works offline.

**Q: How do I backup my data?**
A: Use the Export feature to download a JSON file with all your data.

**Q: Can multiple people use this?**
A: Yes, but each browser/device has separate data. Use export/import to transfer data between devices.

**Q: Is this HIPAA compliant?**
A: The application stores data locally and doesn't transmit it, but consult with your compliance officer for specific requirements.

## 📄 License

This application is provided as-is for personal and professional use.

## 🔖 Version

**Version**: 3.0.0  
**Release Date**: November 2025  
**Build**: Production

## 📞 Technical Details

### Architecture
- Single-page application (SPA)
- Client-side only (no backend)
- Modular JavaScript architecture
- React 18 with hooks
- CSS custom properties for theming

### Code Quality
- Pure React.createElement (no JSX)
- Comprehensive error handling
- Accessible (WCAG compliant)
- Responsive design
- Modern ES6+ JavaScript

### Browser APIs Used
- localStorage (data persistence)
- Fetch API (OpenAI integration)
- Canvas API (charts)
- Blob API (file downloads)
- FileReader API (file imports)

## 🎯 Use Cases

### For Individuals
- Personal ACT practice
- Self-reflection and growth
- Tracking psychological flexibility
- Learning ACT principles

### For Therapists
- Client session management
- Clinical notes and documentation
- Progress tracking
- Educational resource

### For Educators
- Teaching ACT concepts
- Demonstrating the matrix
- Student exercises
- Progress monitoring

## 🌟 Best Practices

1. **Regular Backups**: Export your data weekly
2. **Consistent Use**: Update your matrix regularly
3. **Explore Content**: Read educational materials
4. **Track Progress**: Review charts monthly
5. **Secure Access**: Use PIN for therapist mode
6. **Privacy First**: Keep API keys secure

## 📚 Additional Resources

### Learn More About ACT
- The educational content section includes comprehensive information
- Search for specific topics using the search feature
- Complete exercises to deepen understanding

### Technical Documentation
- All code is well-commented
- Modular architecture for easy understanding
- Standard React patterns throughout

---

**Ready to begin?** Simply open `index.html` in your browser and start your ACT journey!

For the best experience, use a modern browser and enable JavaScript.
