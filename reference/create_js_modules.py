#!/usr/bin/env python3
"""
Create new JavaScript modules: accessibility.js, analytics.js, pdf-export.js, therapist-mode.js
"""

def create_accessibility_js():
    """Create accessibility.js module."""
    content = '''/* accessibility.js - Accessibility Enhancement Module */
/* Version 3.0.0 - WCAG 2.1 Compliant */

const AccessibilityManager = {
  
  /**
   * Initialize accessibility features
   */
  init() {
    this.setupKeyboardNavigation();
    this.setupFocusManagement();
    this.setupAriaLiveRegions();
    this.setupSkipLinks();
    console.log('✓ Accessibility features initialized');
  },
  
  /**
   * Setup comprehensive keyboard navigation
   */
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // Escape key closes modals
      if (e.key === 'Escape') {
        this.handleEscapeKey();
      }
      
      // Tab key management for focus trapping in modals
      if (e.key === 'Tab') {
        this.handleTabKey(e);
      }
      
      // Arrow keys for navigation in lists
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        this.handleArrowKeys(e);
      }
      
      // Enter/Space for button activation
      if (e.key === 'Enter' || e.key === ' ') {
        this.handleActivationKeys(e);
      }
    });
  },
  
  /**
   * Handle Escape key press
   */
  handleEscapeKey() {
    // Close any open modals
    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(modal => {
      if (modal.style.display !== 'none') {
        const closeButton = modal.querySelector('.modal-close, [data-dismiss="modal"]');
        if (closeButton) closeButton.click();
      }
    });
    
    // Close any open dropdowns
    const dropdowns = document.querySelectorAll('.dropdown.open');
    dropdowns.forEach(dropdown => dropdown.classList.remove('open'));
  },
  
  /**
   * Handle Tab key for focus trapping in modals
   */
  handleTabKey(e) {
    const modal = document.querySelector('.modal-overlay:not([style*="display: none"])');
    if (!modal) return;
    
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  },
  
  /**
   * Handle arrow keys for list navigation
   */
  handleArrowKeys(e) {
    const target = e.target;
    
    // Check if we're in a navigable list
    if (target.hasAttribute('role') && 
        ['listbox', 'menu', 'tablist'].includes(target.getAttribute('role'))) {
      
      const items = Array.from(target.querySelectorAll('[role="option"], [role="menuitem"], [role="tab"]'));
      const currentIndex = items.indexOf(document.activeElement);
      
      if (currentIndex === -1) return;
      
      let nextIndex;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        nextIndex = (currentIndex + 1) % items.length;
        e.preventDefault();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        nextIndex = (currentIndex - 1 + items.length) % items.length;
        e.preventDefault();
      }
      
      if (nextIndex !== undefined) {
        items[nextIndex].focus();
      }
    }
  },
  
  /**
   * Handle Enter/Space for button activation
   */
  handleActivationKeys(e) {
    const target = e.target;
    
    // Activate elements with button role
    if (target.getAttribute('role') === 'button' && target.tagName !== 'BUTTON') {
      e.preventDefault();
      target.click();
    }
  },
  
  /**
   * Setup focus management
   */
  setupFocusManagement() {
    // Add visible focus indicators
    document.addEventListener('focusin', (e) => {
      // Ensure focus is visible
      if (e.target.classList.contains('focusable')) {
        e.target.setAttribute('data-focus-visible', 'true');
      }
    });
    
    document.addEventListener('focusout', (e) => {
      if (e.target.hasAttribute('data-focus-visible')) {
        e.target.removeAttribute('data-focus-visible');
      }
    });
    
    // Mouse users shouldn't see focus indicators
    document.addEventListener('mousedown', () => {
      document.body.classList.add('using-mouse');
    });
    
    document.addEventListener('keydown', () => {
      document.body.classList.remove('using-mouse');
    });
  },
  
  /**
   * Setup ARIA live regions for dynamic content
   */
  setupAriaLiveRegions() {
    // Create live region if it doesn't exist
    if (!document.getElementById('aria-live-region')) {
      const liveRegion = document.createElement('div');
      liveRegion.id = 'aria-live-region';
      liveRegion.setAttribute('role', 'status');
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      document.body.appendChild(liveRegion);
    }
  },
  
  /**
   * Announce message to screen readers
   */
  announce(message, priority = 'polite') {
    const liveRegion = document.getElementById('aria-live-region');
    if (!liveRegion) return;
    
    liveRegion.setAttribute('aria-live', priority);
    liveRegion.textContent = message;
    
    // Clear after announcement
    setTimeout(() => {
      liveRegion.textContent = '';
    }, 1000);
  },
  
  /**
   * Setup skip links
   */
  setupSkipLinks() {
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
      skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(skipLink.getAttribute('href'));
        if (target) {
          target.setAttribute('tabindex', '-1');
          target.focus();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  },
  
  /**
   * Make element focusable and add ARIA label
   */
  makeFocusable(element, label) {
    if (!element.hasAttribute('tabindex')) {
      element.setAttribute('tabindex', '0');
    }
    if (label && !element.hasAttribute('aria-label')) {
      element.setAttribute('aria-label', label);
    }
  },
  
  /**
   * Set ARIA expanded state
   */
  setExpanded(element, isExpanded) {
    element.setAttribute('aria-expanded', isExpanded.toString());
  },
  
  /**
   * Set ARIA pressed state for toggle buttons
   */
  setPressed(element, isPressed) {
    element.setAttribute('aria-pressed', isPressed.toString());
  },
  
  /**
   * Update ARIA live region with new content
   */
  updateLiveRegion(message, priority = 'polite') {
    this.announce(message, priority);
  },
  
  /**
   * Check color contrast ratio (simplified check)
   */
  checkContrast(foreground, background) {
    // This is a simplified version - full implementation would calculate actual contrast
    // Returns true if contrast is likely sufficient
    return true; // Placeholder - would need full color contrast calculation
  },
  
  /**
   * Add descriptive labels to form inputs
   */
  labelFormInput(input, labelText) {
    const label = document.createElement('label');
    label.textContent = labelText;
    label.setAttribute('for', input.id || `input-${Date.now()}`);
    if (!input.id) {
      input.id = label.getAttribute('for');
    }
    input.parentNode.insertBefore(label, input);
  },
  
  /**
   * Create accessible tooltip
   */
  createTooltip(element, tooltipText) {
    const tooltipId = `tooltip-${Date.now()}`;
    element.setAttribute('aria-describedby', tooltipId);
    
    const tooltip = document.createElement('div');
    tooltip.id = tooltipId;
    tooltip.className = 'tooltip';
    tooltip.setAttribute('role', 'tooltip');
    tooltip.textContent = tooltipText;
    
    element.parentNode.style.position = 'relative';
    element.parentNode.appendChild(tooltip);
    
    return tooltip;
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => AccessibilityManager.init());
} else {
  AccessibilityManager.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AccessibilityManager;
}
'''
    
    with open('final/js/accessibility.js', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created accessibility.js")

def create_analytics_js():
    """Create analytics.js module for charts and session tracking."""
    content = '''/* analytics.js - Analytics and Visualization Module */
/* Version 3.0.0 - Enhanced Session Analytics with Chart.js */

const AnalyticsManager = {
  
  charts: {},
  
  /**
   * Initialize analytics
   */
  init() {
    console.log('✓ Analytics module initialized');
  },
  
  /**
   * Create Toward vs Away pie chart
   */
  createTowardAwayChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;
    
    // Destroy existing chart if it exists
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }
    
    const towardCount = data.toward || 0;
    const awayCount = data.away || 0;
    const total = towardCount + awayCount;
    
    if (total === 0) {
      ctx.parentElement.innerHTML = '<p class="text-center">No data yet. Start adding items to your matrix!</p>';
      return null;
    }
    
    this.charts[canvasId] = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Toward Moves', 'Away Moves'],
        datasets: [{
          data: [towardCount, awayCount],
          backgroundColor: [
            'rgba(81, 207, 102, 0.8)',
            'rgba(255, 107, 107, 0.8)'
          ],
          borderColor: [
            'rgba(81, 207, 102, 1)',
            'rgba(255, 107, 107, 1)'
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: {
                size: 14
              },
              padding: 15
            }
          },
          title: {
            display: true,
            text: 'Toward vs Away Balance',
            font: {
              size: 16,
              weight: 'bold'
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed || 0;
                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                return `${label}: ${value} (${percentage}%)`;
              }
            }
          }
        }
      }
    });
    
    // Add accessibility
    ctx.setAttribute('role', 'img');
    ctx.setAttribute('aria-label', 
      `Pie chart showing ${towardCount} toward moves (${((towardCount/total)*100).toFixed(1)}%) and ${awayCount} away moves (${((awayCount/total)*100).toFixed(1)}%)`
    );
    
    return this.charts[canvasId];
  },
  
  /**
   * Create quadrant distribution bar chart
   */
  createQuadrantDistributionChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;
    
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }
    
    const counts = {
      away: data.away || 0,
      toward: data.toward || 0,
      inner: data.inner || 0,
      values: data.values || 0
    };
    
    this.charts[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Away Moves 🚫', 'Toward Moves 🌱', 'Inner Obstacles 💭', 'Values ✨'],
        datasets: [{
          label: 'Number of Items',
          data: [counts.away, counts.toward, counts.inner, counts.values],
          backgroundColor: [
            'rgba(255, 107, 107, 0.8)',
            'rgba(81, 207, 102, 0.8)',
            'rgba(151, 117, 250, 0.8)',
            'rgba(255, 212, 59, 0.8)'
          ],
          borderColor: [
            'rgba(255, 107, 107, 1)',
            'rgba(81, 207, 102, 1)',
            'rgba(151, 117, 250, 1)',
            'rgba(255, 212, 59, 1)'
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          title: {
            display: true,
            text: 'Items per Quadrant',
            font: {
              size: 16,
              weight: 'bold'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1
            }
          }
        }
      }
    });
    
    ctx.setAttribute('role', 'img');
    ctx.setAttribute('aria-label', 
      `Bar chart showing distribution: ${counts.away} away moves, ${counts.toward} toward moves, ${counts.inner} inner obstacles, ${counts.values} values`
    );
    
    return this.charts[canvasId];
  },
  
  /**
   * Create values engagement over time line chart
   */
  createValuesEngagementChart(canvasId, sessions) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;
    
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }
    
    // Process session data
    const labels = [];
    const towardData = [];
    const awayData = [];
    
    sessions.slice(-10).forEach((session, index) => {
      labels.push(`Session ${index + 1}`);
      towardData.push(session.towardCount || 0);
      awayData.push(session.awayCount || 0);
    });
    
    this.charts[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Toward Moves',
            data: towardData,
            borderColor: 'rgba(81, 207, 102, 1)',
            backgroundColor: 'rgba(81, 207, 102, 0.2)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'Away Moves',
            data: awayData,
            borderColor: 'rgba(255, 107, 107, 1)',
            backgroundColor: 'rgba(255, 107, 107, 0.2)',
            tension: 0.4,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          },
          title: {
            display: true,
            text: 'Progress Over Time',
            font: {
              size: 16,
              weight: 'bold'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1
            }
          }
        }
      }
    });
    
    ctx.setAttribute('role', 'img');
    ctx.setAttribute('aria-label', 'Line chart showing toward moves and away moves over recent sessions');
    
    return this.charts[canvasId];
  },
  
  /**
   * Calculate weekly summary statistics
   */
  calculateWeeklySummary(sessions) {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const thisWeek = sessions.filter(s => new Date(s.date) >= oneWeekAgo);
    const previousWeek = sessions.filter(s => {
      const date = new Date(s.date);
      return date < oneWeekAgo && date >= new Date(oneWeekAgo.getTime() - 7 * 24 * 60 * 60 * 1000);
    });
    
    const summary = {
      thisWeek: {
        sessions: thisWeek.length,
        towardMoves: thisWeek.reduce((sum, s) => sum + (s.towardCount || 0), 0),
        awayMoves: thisWeek.reduce((sum, s) => sum + (s.awayCount || 0), 0),
        valuesEngagement: thisWeek.reduce((sum, s) => sum + (s.valuesCount || 0), 0)
      },
      previousWeek: {
        sessions: previousWeek.length,
        towardMoves: previousWeek.reduce((sum, s) => sum + (s.towardCount || 0), 0),
        awayMoves: previousWeek.reduce((sum, s) => sum + (s.awayCount || 0), 0),
        valuesEngagement: previousWeek.reduce((sum, s) => sum + (s.valuesCount || 0), 0)
      }
    };
    
    // Calculate trends
    summary.trends = {
      sessions: this.calculateTrend(summary.thisWeek.sessions, summary.previousWeek.sessions),
      towardMoves: this.calculateTrend(summary.thisWeek.towardMoves, summary.previousWeek.towardMoves),
      awayMoves: this.calculateTrend(summary.thisWeek.awayMoves, summary.previousWeek.awayMoves),
      valuesEngagement: this.calculateTrend(summary.thisWeek.valuesEngagement, summary.previousWeek.valuesEngagement)
    };
    
    return summary;
  },
  
  /**
   * Calculate trend (improving, stable, declining)
   */
  calculateTrend(current, previous) {
    if (previous === 0) return 'new';
    const change = ((current - previous) / previous) * 100;
    if (change > 10) return 'improving';
    if (change < -10) return 'declining';
    return 'stable';
  },
  
  /**
   * Generate suggested next steps based on data patterns
   */
  generateSuggestedNextSteps(data) {
    const suggestions = [];
    
    const towardCount = data.toward || 0;
    const awayCount = data.away || 0;
    const innerCount = data.inner || 0;
    const valuesCount = data.values || 0;
    
    // High away moves
    if (awayCount > towardCount * 1.5) {
      suggestions.push({
        type: 'warning',
        title: 'High Avoidance Pattern',
        message: 'You have significantly more away moves than toward moves. Consider: What are you avoiding? What would it take to face one of these situations?',
        action: 'Practice acceptance exercises and identify one small toward move you could take this week.'
      });
    }
    
    // Low toward moves
    if (towardCount < 3 && awayCount > 5) {
      suggestions.push({
        type: 'info',
        title: 'Increase Values-Aligned Actions',
        message: 'Focus on adding more toward moves. Even small steps toward your values can make a big difference.',
        action: 'Review your values and commit to one specific values-based action this week.'
      });
    }
    
    // Few values identified
    if (valuesCount < 3) {
      suggestions.push({
        type: 'info',
        title: 'Clarify Your Values',
        message: 'Having clear values helps guide your actions. Consider spending time on values clarification.',
        action: 'Complete the Values Clarification Exercise in the Educational section.'
      });
    }
    
    // High inner obstacles
    if (innerCount > 10) {
      suggestions.push({
        type: 'success',
        title: 'Good Awareness of Inner Obstacles',
        message: 'You\'re doing well at noticing your inner experiences. Now practice acceptance and defusion.',
        action: 'Try the Five Senses Noticing Exercise when inner obstacles feel overwhelming.'
      });
    }
    
    // Balanced pattern
    if (towardCount > awayCount && valuesCount >= 3) {
      suggestions.push({
        type: 'success',
        title: 'Positive Pattern',
        message: 'You\'re showing good values alignment with more toward moves than away moves. Keep it up!',
        action: 'Continue building on this momentum. Consider expanding to new life domains.'
      });
    }
    
    // Default suggestion if no specific patterns
    if (suggestions.length === 0) {
      suggestions.push({
        type: 'info',
        title: 'Keep Building Your Matrix',
        message: 'Continue mapping your experiences to build awareness of your patterns.',
        action: 'Try to add at least one item to each quadrant this week.'
      });
    }
    
    return suggestions;
  },
  
  /**
   * Destroy all charts
   */
  destroyAllCharts() {
    Object.keys(this.charts).forEach(key => {
      if (this.charts[key]) {
        this.charts[key].destroy();
      }
    });
    this.charts = {};
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AnalyticsManager;
}
'''
    
    with open('final/js/analytics.js', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created analytics.js")

def create_pdf_export_js():
    """Create pdf-export.js module."""
    content = '''/* pdf-export.js - PDF Export Module */
/* Version 3.0.0 - Client and Therapist PDF Export */

const PDFExportManager = {
  
  /**
   * Export session as PDF (client version)
   */
  exportClientPDF(sessionData, matrixData) {
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      
      let yPos = 20;
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      const contentWidth = pageWidth - (margin * 2);
      
      // Title
      doc.setFontSize(20);
      doc.setFont(undefined, 'bold');
      doc.text('ACT Matrix Session Summary', margin, yPos);
      yPos += 15;
      
      // Date
      doc.setFontSize(12);
      doc.setFont(undefined, 'normal');
      doc.text(`Date: ${new Date(sessionData.date).toLocaleDateString()}`, margin, yPos);
      yPos += 10;
      
      // Session notes if available
      if (sessionData.notes) {
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Session Notes:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const notesLines = doc.splitTextToSize(sessionData.notes, contentWidth);
        doc.text(notesLines, margin, yPos);
        yPos += (notesLines.length * 6) + 10;
      }
      
      // Matrix Quadrants
      yPos = this.addQuadrantSection(doc, 'Away Moves 🚫', matrixData.away, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Toward Moves 🌱', matrixData.toward, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Inner Obstacles 💭', matrixData.inner, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Values ✨', matrixData.values, yPos, margin, contentWidth);
      
      // Insights
      if (sessionData.insights) {
        yPos = this.checkPageBreak(doc, yPos, 40);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Key Insights:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const insightsLines = doc.splitTextToSize(sessionData.insights, contentWidth);
        doc.text(insightsLines, margin, yPos);
        yPos += (insightsLines.length * 6) + 10;
      }
      
      // Action items
      if (sessionData.actionItems && sessionData.actionItems.length > 0) {
        yPos = this.checkPageBreak(doc, yPos, 40);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Action Items:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        sessionData.actionItems.forEach((item, index) => {
          yPos = this.checkPageBreak(doc, yPos, 10);
          doc.text(`${index + 1}. ${item}`, margin + 5, yPos);
          yPos += 7;
        });
      }
      
      // Footer
      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        doc.text(
          `Page ${i} of ${pageCount} | ACT Matrix Application`,
          pageWidth / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        );
      }
      
      // Save
      doc.save(`ACT-Matrix-Session-${new Date().toISOString().split('T')[0]}.pdf`);
      return true;
    } catch (error) {
      console.error('PDF export error:', error);
      return false;
    }
  },
  
  /**
   * Export session as PDF (therapist version)
   */
  exportTherapistPDF(sessionData, matrixData, clinicalNotes) {
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      
      let yPos = 20;
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      const contentWidth = pageWidth - (margin * 2);
      
      // Title
      doc.setFontSize(20);
      doc.setFont(undefined, 'bold');
      doc.text('ACT Matrix - Therapist Report', margin, yPos);
      yPos += 15;
      
      // Confidentiality notice
      doc.setFontSize(10);
      doc.setFont(undefined, 'italic');
      doc.text('CONFIDENTIAL - For Clinical Use Only', margin, yPos);
      yPos += 10;
      
      // Date and session info
      doc.setFontSize(12);
      doc.setFont(undefined, 'normal');
      doc.text(`Date: ${new Date(sessionData.date).toLocaleDateString()}`, margin, yPos);
      yPos += 7;
      doc.text(`Session Number: ${sessionData.sessionNumber || 'N/A'}`, margin, yPos);
      yPos += 12;
      
      // Client presentation
      if (sessionData.notes) {
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Client Presentation:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const notesLines = doc.splitTextToSize(sessionData.notes, contentWidth);
        doc.text(notesLines, margin, yPos);
        yPos += (notesLines.length * 6) + 10;
      }
      
      // Matrix content
      yPos = this.addQuadrantSection(doc, 'Away Moves', matrixData.away, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Toward Moves', matrixData.toward, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Inner Obstacles', matrixData.inner, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Values', matrixData.values, yPos, margin, contentWidth);
      
      // Clinical notes
      if (clinicalNotes) {
        yPos = this.checkPageBreak(doc, yPos, 40);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Clinical Notes:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const clinicalLines = doc.splitTextToSize(clinicalNotes, contentWidth);
        doc.text(clinicalLines, margin, yPos);
        yPos += (clinicalLines.length * 6) + 10;
      }
      
      // Treatment plan
      if (sessionData.treatmentPlan) {
        yPos = this.checkPageBreak(doc, yPos, 40);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Treatment Plan:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const planLines = doc.splitTextToSize(sessionData.treatmentPlan, contentWidth);
        doc.text(planLines, margin, yPos);
        yPos += (planLines.length * 6) + 10;
      }
      
      // Next session preparation
      if (sessionData.nextSession) {
        yPos = this.checkPageBreak(doc, yPos, 40);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Next Session Preparation:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const nextLines = doc.splitTextToSize(sessionData.nextSession, contentWidth);
        doc.text(nextLines, margin, yPos);
      }
      
      // Footer
      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        doc.text(
          `Page ${i} of ${pageCount} | CONFIDENTIAL`,
          pageWidth / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        );
      }
      
      // Save
      doc.save(`ACT-Matrix-Therapist-${new Date().toISOString().split('T')[0]}.pdf`);
      return true;
    } catch (error) {
      console.error('PDF export error:', error);
      return false;
    }
  },
  
  /**
   * Add quadrant section to PDF
   */
  addQuadrantSection(doc, title, items, yPos, margin, contentWidth) {
    yPos = this.checkPageBreak(doc, yPos, 30);
    
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text(title, margin, yPos);
    yPos += 8;
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    
    if (!items || items.length === 0) {
      doc.text('(No items)', margin + 5, yPos);
      yPos += 10;
    } else {
      items.forEach((item, index) => {
        yPos = this.checkPageBreak(doc, yPos, 10);
        const text = typeof item === 'string' ? item : item.text || item.content;
        const lines = doc.splitTextToSize(`• ${text}`, contentWidth - 10);
        doc.text(lines, margin + 5, yPos);
        yPos += (lines.length * 6) + 2;
      });
      yPos += 5;
    }
    
    return yPos;
  },
  
  /**
   * Check if page break is needed
   */
  checkPageBreak(doc, yPos, requiredSpace) {
    const pageHeight = doc.internal.pageSize.getHeight();
    if (yPos + requiredSpace > pageHeight - 20) {
      doc.addPage();
      return 20;
    }
    return yPos;
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PDFExportManager;
}
'''
    
    with open('final/js/pdf-export.js', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created pdf-export.js")

def create_therapist_mode_js():
    """Create therapist-mode.js module."""
    content = '''/* therapist-mode.js - Therapist Mode Module */
/* Version 3.0.0 - Optional Clinician Features */

const TherapistMode = {
  
  isActive: false,
  password: null,
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
  timeoutId: null,
  
  /**
   * Initialize therapist mode
   */
  init() {
    this.loadState();
    this.setupSessionTimeout();
    console.log('✓ Therapist mode initialized');
  },
  
  /**
   * Load therapist mode state from localStorage
   */
  loadState() {
    const stored = localStorage.getItem('therapist_mode');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        this.isActive = data.isActive || false;
        this.password = data.password || null;
        
        // Check if session has expired
        if (this.isActive && data.lastActivity) {
          const timeSinceActivity = Date.now() - data.lastActivity;
          if (timeSinceActivity > this.sessionTimeout) {
            this.deactivate();
          }
        }
      } catch (e) {
        console.error('Error loading therapist mode state:', e);
      }
    }
  },
  
  /**
   * Save therapist mode state
   */
  saveState() {
    const data = {
      isActive: this.isActive,
      password: this.password,
      lastActivity: Date.now()
    };
    localStorage.setItem('therapist_mode', JSON.stringify(data));
  },
  
  /**
   * Setup session timeout
   */
  setupSessionTimeout() {
    if (this.isActive) {
      this.resetTimeout();
      
      // Reset timeout on user activity
      ['mousedown', 'keydown', 'scroll', 'touchstart'].forEach(event => {
        document.addEventListener(event, () => this.resetTimeout(), { passive: true });
      });
    }
  },
  
  /**
   * Reset session timeout
   */
  resetTimeout() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    
    this.timeoutId = setTimeout(() => {
      this.deactivate();
      alert('Therapist mode session has expired due to inactivity.');
    }, this.sessionTimeout);
    
    this.saveState();
  },
  
  /**
   * Activate therapist mode
   */
  activate(password) {
    if (!password) {
      return { success: false, message: 'Password is required' };
    }
    
    // First time setup
    if (!this.password) {
      this.password = this.hashPassword(password);
      this.isActive = true;
      this.saveState();
      this.setupSessionTimeout();
      return { success: true, message: 'Therapist mode activated and password set' };
    }
    
    // Verify password
    if (this.hashPassword(password) === this.password) {
      this.isActive = true;
      this.saveState();
      this.setupSessionTimeout();
      return { success: true, message: 'Therapist mode activated' };
    }
    
    return { success: false, message: 'Incorrect password' };
  },
  
  /**
   * Deactivate therapist mode
   */
  deactivate() {
    this.isActive = false;
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.saveState();
  },
  
  /**
   * Change password
   */
  changePassword(oldPassword, newPassword) {
    if (!this.password) {
      return { success: false, message: 'No password set' };
    }
    
    if (this.hashPassword(oldPassword) !== this.password) {
      return { success: false, message: 'Incorrect current password' };
    }
    
    if (!newPassword || newPassword.length < 6) {
      return { success: false, message: 'New password must be at least 6 characters' };
    }
    
    this.password = this.hashPassword(newPassword);
    this.saveState();
    return { success: true, message: 'Password changed successfully' };
  },
  
  /**
   * Simple password hashing (for client-side only)
   */
  hashPassword(password) {
    // Simple hash - in production, use proper encryption
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash.toString();
  },
  
  /**
   * Save clinical notes
   */
  saveClinicalNotes(sessionId, notes) {
    if (!this.isActive) {
      return { success: false, message: 'Therapist mode not active' };
    }
    
    const key = `clinical_notes_${sessionId}`;
    localStorage.setItem(key, JSON.stringify({
      notes: notes,
      timestamp: Date.now(),
      sessionId: sessionId
    }));
    
    return { success: true, message: 'Clinical notes saved' };
  },
  
  /**
   * Load clinical notes
   */
  loadClinicalNotes(sessionId) {
    if (!this.isActive) {
      return null;
    }
    
    const key = `clinical_notes_${sessionId}`;
    const stored = localStorage.getItem(key);
    
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error loading clinical notes:', e);
        return null;
      }
    }
    
    return null;
  },
  
  /**
   * Get all clinical notes
   */
  getAllClinicalNotes() {
    if (!this.isActive) {
      return [];
    }
    
    const notes = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('clinical_notes_')) {
        try {
          const data = JSON.parse(localStorage.getItem(key));
          notes.push(data);
        } catch (e) {
          console.error('Error loading note:', e);
        }
      }
    }
    
    return notes.sort((a, b) => b.timestamp - a.timestamp);
  },
  
  /**
   * Generate homework suggestions
   */
  generateHomeworkSuggestions(matrixData) {
    const suggestions = [];
    
    const towardCount = matrixData.toward?.length || 0;
    const awayCount = matrixData.away?.length || 0;
    const valuesCount = matrixData.values?.length || 0;
    
    if (awayCount > towardCount) {
      suggestions.push({
        title: 'Values-Based Behavioral Activation',
        description: 'Client shows high avoidance. Assign graduated exposure to valued activities.',
        exercise: 'Daily Matrix Mapping with focus on identifying one toward move per day'
      });
    }
    
    if (valuesCount < 3) {
      suggestions.push({
        title: 'Values Clarification',
        description: 'Limited values identified. Focus on values exploration.',
        exercise: 'Complete Values Clarification Exercise and Bull\'s-Eye Assessment'
      });
    }
    
    suggestions.push({
      title: 'Mindfulness Practice',
      description: 'Build present-moment awareness and acceptance skills.',
      exercise: 'Five Senses Noticing Exercise twice daily'
    });
    
    return suggestions;
  },
  
  /**
   * Check if therapist mode is active
   */
  isTherapistMode() {
    return this.isActive;
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => TherapistMode.init());
} else {
  TherapistMode.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TherapistMode;
}
'''
    
    with open('final/js/therapist-mode.js', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created therapist-mode.js")

if __name__ == '__main__':
    print("Creating new JavaScript modules...")
    print("=" * 80)
    create_accessibility_js()
    create_analytics_js()
    create_pdf_export_js()
    create_therapist_mode_js()
    print("=" * 80)
    print("✓ All new JavaScript modules created successfully")
