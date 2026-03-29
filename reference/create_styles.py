#!/usr/bin/env python3
"""
Create the comprehensive enhanced styles.css with modern design system.
"""

def create_enhanced_styles():
    """Create the complete enhanced styles.css file."""
    content = '''/* styles.css - Enhanced ACT Matrix Application Styles */
/* Version 3.0.0 - Comprehensive UI/UX Enhancement */

/* ============================================================================
   CSS CUSTOM PROPERTIES - DESIGN SYSTEM
   ============================================================================ */

:root {
  /* Color Palette - Calm, Soft Tones */
  --color-primary: #4C6EF5;
  --color-primary-light: #748FFC;
  --color-primary-dark: #3B5BDB;
  
  /* Quadrant Colors - Distinct Visual Identity */
  --color-away: #FF6B6B;
  --color-away-light: #FFA8A8;
  --color-away-dark: #FA5252;
  --color-away-bg: #FFF5F5;
  
  --color-toward: #51CF66;
  --color-toward-light: #8CE99A;
  --color-toward-dark: #37B24D;
  --color-toward-bg: #F4FCF7;
  
  --color-inner: #9775FA;
  --color-inner-light: #B197FC;
  --color-inner-dark: #7950F2;
  --color-inner-bg: #F8F5FF;
  
  --color-values: #FFD43B;
  --color-values-light: #FFE066;
  --color-values-dark: #FCC419;
  --color-values-bg: #FFFBF0;
  
  /* Neutral Colors */
  --color-gray-50: #F8F9FA;
  --color-gray-100: #F1F3F5;
  --color-gray-200: #E9ECEF;
  --color-gray-300: #DEE2E6;
  --color-gray-400: #CED4DA;
  --color-gray-500: #ADB5BD;
  --color-gray-600: #868E96;
  --color-gray-700: #495057;
  --color-gray-800: #343A40;
  --color-gray-900: #212529;
  
  /* Semantic Colors */
  --color-success: #51CF66;
  --color-warning: #FFD43B;
  --color-error: #FF6B6B;
  --color-info: #4C6EF5;
  
  /* Typography Scale */
  --font-family-base: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  --font-family-mono: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace;
  
  --font-size-xs: 0.75rem;      /* 12px */
  --font-size-sm: 0.875rem;     /* 14px */
  --font-size-base: 1rem;       /* 16px */
  --font-size-lg: 1.125rem;     /* 18px */
  --font-size-xl: 1.25rem;      /* 20px */
  --font-size-2xl: 1.5rem;      /* 24px */
  --font-size-3xl: 1.875rem;    /* 30px */
  --font-size-4xl: 2.25rem;     /* 36px */
  
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  
  --line-height-tight: 1.25;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;
  
  /* Spacing System */
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  
  /* Border Radius */
  --radius-sm: 0.25rem;   /* 4px */
  --radius-md: 0.5rem;    /* 8px */
  --radius-lg: 0.75rem;   /* 12px */
  --radius-xl: 1rem;      /* 16px */
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-xs: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;
  --transition-slow: 350ms ease;
  
  /* Z-index Scale */
  --z-dropdown: 1000;
  --z-sticky: 1020;
  --z-fixed: 1030;
  --z-modal-backdrop: 1040;
  --z-modal: 1050;
  --z-popover: 1060;
  --z-tooltip: 1070;
  
  /* Breakpoints (for reference in media queries) */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}

/* ============================================================================
   RESET & BASE STYLES
   ============================================================================ */

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  font-family: var(--font-family-base);
  font-size: var(--font-size-base);
  line-height: var(--line-height-normal);
  color: var(--theme-text-primary);
  background-color: var(--theme-bg-primary);
  min-height: 100vh;
}

/* ============================================================================
   ACCESSIBILITY
   ============================================================================ */

/* Skip to main content link */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--color-primary);
  color: white;
  padding: var(--space-2) var(--space-4);
  text-decoration: none;
  border-radius: 0 0 var(--radius-md) 0;
  z-index: 9999;
  font-weight: var(--font-weight-semibold);
}

.skip-link:focus {
  top: 0;
  outline: 3px solid var(--color-primary-dark);
  outline-offset: 2px;
}

/* Focus indicators - WCAG 2.1 compliant */
*:focus {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

*:focus:not(:focus-visible) {
  outline: none;
}

*:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

/* Screen reader only content */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* ============================================================================
   TYPOGRAPHY
   ============================================================================ */

h1, h2, h3, h4, h5, h6 {
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  margin-bottom: var(--space-4);
  color: var(--theme-text-primary);
}

h1 {
  font-size: var(--font-size-4xl);
  margin-bottom: var(--space-6);
}

h2 {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--space-5);
}

h3 {
  font-size: var(--font-size-2xl);
}

h4 {
  font-size: var(--font-size-xl);
}

h5 {
  font-size: var(--font-size-lg);
}

h6 {
  font-size: var(--font-size-base);
}

p {
  margin-bottom: var(--space-4);
  color: var(--theme-text-secondary);
}

a {
  color: var(--color-primary);
  text-decoration: none;
  transition: color var(--transition-fast);
}

a:hover {
  color: var(--color-primary-dark);
  text-decoration: underline;
}

strong, b {
  font-weight: var(--font-weight-bold);
}

em, i {
  font-style: italic;
}

code {
  font-family: var(--font-family-mono);
  font-size: 0.875em;
  background: var(--theme-bg-tertiary);
  padding: 0.125rem 0.25rem;
  border-radius: var(--radius-sm);
}

/* ============================================================================
   LAYOUT
   ============================================================================ */

.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: var(--space-4);
}

@media (min-width: 768px) {
  .container {
    padding: var(--space-6);
  }
}

@media (min-width: 1024px) {
  .container {
    padding: var(--space-8);
  }
}

.app-header {
  background: var(--theme-bg-secondary);
  border-bottom: 1px solid var(--theme-border);
  padding: var(--space-4) 0;
  margin-bottom: var(--space-6);
  box-shadow: var(--shadow-sm);
}

.app-title {
  text-align: center;
  margin-bottom: var(--space-2);
}

.app-subtitle {
  text-align: center;
  color: var(--theme-text-secondary);
  font-size: var(--font-size-lg);
  margin-bottom: 0;
}

/* ============================================================================
   NAVIGATION TABS
   ============================================================================ */

.nav-tabs {
  display: flex;
  gap: var(--space-2);
  border-bottom: 2px solid var(--theme-border);
  margin-bottom: var(--space-6);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.nav-tab {
  padding: var(--space-3) var(--space-4);
  background: transparent;
  border: none;
  border-bottom: 3px solid transparent;
  color: var(--theme-text-secondary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
  min-height: 44px;
}

.nav-tab:hover {
  color: var(--theme-text-primary);
  background: var(--theme-bg-tertiary);
}

.nav-tab.active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}

.nav-tab:focus {
  outline: 3px solid var(--color-primary);
  outline-offset: -3px;
}

/* ============================================================================
   CARDS
   ============================================================================ */

.card {
  background: var(--theme-bg-primary);
  border: 1px solid var(--theme-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-base);
}

.card:hover {
  box-shadow: var(--shadow-md);
}

.card-header {
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--theme-border);
}

.card-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--space-2);
}

.card-subtitle {
  font-size: var(--font-size-sm);
  color: var(--theme-text-secondary);
  margin-bottom: 0;
}

.card-body {
  margin-bottom: var(--space-4);
}

.card-footer {
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--theme-border);
}

/* ============================================================================
   ACT MATRIX GRID
   ============================================================================ */

.matrix-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
  margin-bottom: var(--space-8);
}

@media (min-width: 768px) {
  .matrix-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-6);
  }
}

@media (min-width: 1024px) {
  .matrix-grid {
    gap: var(--space-8);
  }
}

/* ============================================================================
   QUADRANTS - DISTINCT VISUAL IDENTITY
   ============================================================================ */

.quadrant {
  background: var(--theme-bg-primary);
  border: 2px solid var(--theme-border);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
}

.quadrant::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  transition: height var(--transition-base);
}

.quadrant:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.quadrant:hover::before {
  height: 6px;
}

/* Away Moves - Red Theme 🚫 */
.quadrant.away {
  border-color: var(--color-away-light);
  background: var(--color-away-bg);
}

.quadrant.away::before {
  background: linear-gradient(90deg, var(--color-away), var(--color-away-light));
}

.quadrant.away .quadrant-header {
  color: var(--color-away-dark);
}

.quadrant.away .quadrant-icon {
  background: var(--color-away-light);
  color: var(--color-away-dark);
}

/* Toward Moves - Green Theme 🌱 */
.quadrant.toward {
  border-color: var(--color-toward-light);
  background: var(--color-toward-bg);
}

.quadrant.toward::before {
  background: linear-gradient(90deg, var(--color-toward), var(--color-toward-light));
}

.quadrant.toward .quadrant-header {
  color: var(--color-toward-dark);
}

.quadrant.toward .quadrant-icon {
  background: var(--color-toward-light);
  color: var(--color-toward-dark);
}

/* Inner Obstacles - Purple Theme 💭 */
.quadrant.inner {
  border-color: var(--color-inner-light);
  background: var(--color-inner-bg);
}

.quadrant.inner::before {
  background: linear-gradient(90deg, var(--color-inner), var(--color-inner-light));
}

.quadrant.inner .quadrant-header {
  color: var(--color-inner-dark);
}

.quadrant.inner .quadrant-icon {
  background: var(--color-inner-light);
  color: var(--color-inner-dark);
}

/* Values - Gold Theme ✨ */
.quadrant.values {
  border-color: var(--color-values-light);
  background: var(--color-values-bg);
}

.quadrant.values::before {
  background: linear-gradient(90deg, var(--color-values), var(--color-values-light));
}

.quadrant.values .quadrant-header {
  color: var(--color-values-dark);
}

.quadrant.values .quadrant-icon {
  background: var(--color-values-light);
  color: var(--color-values-dark);
}

.quadrant-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.quadrant-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-2xl);
  flex-shrink: 0;
}

.quadrant-title-group {
  flex: 1;
}

.quadrant-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-1);
}

.quadrant-subtitle {
  font-size: var(--font-size-sm);
  color: var(--theme-text-secondary);
  font-style: italic;
  margin-bottom: 0;
}

/* ============================================================================
   BUTTONS
   ============================================================================ */

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  line-height: 1;
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-decoration: none;
  min-height: 44px;
  min-width: 44px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
}

.btn-primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
  border-color: var(--color-primary-dark);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-secondary {
  background: var(--theme-bg-secondary);
  color: var(--theme-text-primary);
  border-color: var(--theme-border);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--theme-bg-tertiary);
  border-color: var(--theme-text-secondary);
}

.btn-success {
  background: var(--color-success);
  color: white;
  border-color: var(--color-success);
}

.btn-danger {
  background: var(--color-error);
  color: white;
  border-color: var(--color-error);
}

.btn-sm {
  padding: var(--space-2) var(--space-3);
  font-size: var(--font-size-sm);
  min-height: 36px;
}

.btn-lg {
  padding: var(--space-4) var(--space-6);
  font-size: var(--font-size-lg);
  min-height: 52px;
}

.btn-icon {
  padding: var(--space-3);
  min-width: 44px;
}

.button-group {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

/* ============================================================================
   FORMS
   ============================================================================ */

.form-group {
  margin-bottom: var(--space-4);
}

.form-label {
  display: block;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--theme-text-primary);
  margin-bottom: var(--space-2);
}

.form-input,
.form-textarea,
.form-select {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  font-size: var(--font-size-base);
  font-family: var(--font-family-base);
  color: var(--theme-text-primary);
  background: var(--theme-bg-primary);
  border: 2px solid var(--theme-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  min-height: 44px;
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(76, 110, 245, 0.1);
}

.form-textarea {
  min-height: 120px;
  resize: vertical;
}

.form-help {
  display: block;
  font-size: var(--font-size-sm);
  color: var(--theme-text-secondary);
  margin-top: var(--space-2);
}

.form-error {
  display: block;
  font-size: var(--font-size-sm);
  color: var(--color-error);
  margin-top: var(--space-2);
}

/* ============================================================================
   TOOLTIPS
   ============================================================================ */

.tooltip-container {
  position: relative;
  display: inline-block;
}

.tooltip-trigger {
  cursor: help;
  border-bottom: 1px dotted var(--theme-text-secondary);
}

.tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(-8px);
  background: var(--theme-text-primary);
  color: var(--theme-bg-primary);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  white-space: nowrap;
  z-index: var(--z-tooltip);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--transition-fast);
  box-shadow: var(--shadow-lg);
}

.tooltip::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 6px solid transparent;
  border-top-color: var(--theme-text-primary);
}

.tooltip-container:hover .tooltip,
.tooltip-container:focus-within .tooltip {
  opacity: 1;
}

/* ============================================================================
   MODALS
   ============================================================================ */

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--theme-overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal-backdrop);
  padding: var(--space-4);
  animation: fadeIn var(--transition-base);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal-content {
  background: var(--theme-bg-primary);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp var(--transition-base);
  position: relative;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-header {
  padding: var(--space-6);
  border-bottom: 1px solid var(--theme-border);
}

.modal-title {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: 0;
}

.modal-body {
  padding: var(--space-6);
}

.modal-footer {
  padding: var(--space-6);
  border-top: 1px solid var(--theme-border);
  display: flex;
  gap: var(--space-3);
  justify-content: flex-end;
}

.modal-close {
  position: absolute;
  top: var(--space-4);
  right: var(--space-4);
  background: transparent;
  border: none;
  font-size: var(--font-size-2xl);
  color: var(--theme-text-secondary);
  cursor: pointer;
  padding: var(--space-2);
  line-height: 1;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.modal-close:hover {
  background: var(--theme-bg-tertiary);
  color: var(--theme-text-primary);
}

/* ============================================================================
   LISTS
   ============================================================================ */

.item-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.item {
  background: var(--theme-bg-secondary);
  border: 1px solid var(--theme-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  margin-bottom: var(--space-3);
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  transition: all var(--transition-fast);
}

.item:hover {
  box-shadow: var(--shadow-md);
  transform: translateX(4px);
}

.item-content {
  flex: 1;
  min-width: 0;
}

.item-text {
  color: var(--theme-text-primary);
  margin-bottom: var(--space-2);
  word-wrap: break-word;
}

.item-meta {
  font-size: var(--font-size-sm);
  color: var(--theme-text-secondary);
}

.item-actions {
  display: flex;
  gap: var(--space-2);
  flex-shrink: 0;
}

/* ============================================================================
   ALERTS & NOTIFICATIONS
   ============================================================================ */

.alert {
  padding: var(--space-4);
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  margin-bottom: var(--space-4);
}

.alert-info {
  background: rgba(76, 110, 245, 0.1);
  border-color: var(--color-info);
  color: var(--color-primary-dark);
}

.alert-success {
  background: rgba(81, 207, 102, 0.1);
  border-color: var(--color-success);
  color: var(--color-toward-dark);
}

.alert-warning {
  background: rgba(255, 212, 59, 0.1);
  border-color: var(--color-warning);
  color: var(--color-values-dark);
}

.alert-error {
  background: rgba(255, 107, 107, 0.1);
  border-color: var(--color-error);
  color: var(--color-away-dark);
}

/* ============================================================================
   CHARTS & ANALYTICS
   ============================================================================ */

.chart-container {
  background: var(--theme-bg-primary);
  border: 1px solid var(--theme-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  margin-bottom: var(--space-6);
}

.chart-wrapper {
  position: relative;
  height: 300px;
  margin-top: var(--space-4);
}

@media (min-width: 768px) {
  .chart-wrapper {
    height: 400px;
  }
}

.chart-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--space-2);
}

.chart-description {
  font-size: var(--font-size-sm);
  color: var(--theme-text-secondary);
  margin-bottom: var(--space-4);
}

/* ============================================================================
   LOADING STATES
   ============================================================================ */

.loading {
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 3px solid var(--theme-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
}

/* ============================================================================
   UTILITY CLASSES
   ============================================================================ */

.text-center {
  text-align: center;
}

.text-right {
  text-align: right;
}

.mt-0 { margin-top: 0; }
.mt-2 { margin-top: var(--space-2); }
.mt-4 { margin-top: var(--space-4); }
.mt-6 { margin-top: var(--space-6); }
.mt-8 { margin-top: var(--space-8); }

.mb-0 { margin-bottom: 0; }
.mb-2 { margin-bottom: var(--space-2); }
.mb-4 { margin-bottom: var(--space-4); }
.mb-6 { margin-bottom: var(--space-6); }
.mb-8 { margin-bottom: var(--space-8); }

.hidden {
  display: none !important;
}

.flex {
  display: flex;
}

.flex-col {
  flex-direction: column;
}

.items-center {
  align-items: center;
}

.justify-between {
  justify-content: space-between;
}

.gap-2 { gap: var(--space-2); }
.gap-4 { gap: var(--space-4); }
.gap-6 { gap: var(--space-6); }

/* ============================================================================
   RESPONSIVE UTILITIES
   ============================================================================ */

@media (max-width: 767px) {
  .hide-mobile {
    display: none !important;
  }
}

@media (min-width: 768px) {
  .hide-desktop {
    display: none !important;
  }
}

/* ============================================================================
   ANIMATIONS
   ============================================================================ */

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.5s ease;
}

/* ============================================================================
   PRINT OPTIMIZATIONS
   ============================================================================ */

@media print {
  .no-print {
    display: none !important;
  }
}
'''
    
    with open('final/css/styles.css', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created enhanced styles.css")

if __name__ == '__main__':
    create_enhanced_styles()
