#!/usr/bin/env python3
"""
Comprehensive refactoring and enhancement of ACT Matrix therapy application.
This script creates all new files and updates existing ones based on verified ACT therapy information.
"""

import os
import json
from datetime import datetime

# Base directory
BASE_DIR = 'final'

def ensure_directory(path):
    """Ensure directory exists."""
    os.makedirs(path, exist_ok=True)

def write_file(filepath, content):
    """Write content to file."""
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"✓ Created/Updated: {filepath}")

def create_directory_structure():
    """Create the enhanced directory structure."""
    directories = [
        f'{BASE_DIR}/css',
        f'{BASE_DIR}/js',
        f'{BASE_DIR}/assets',
        f'{BASE_DIR}/assets/icons'
    ]
    for directory in directories:
        ensure_directory(directory)
    print("✓ Directory structure created")

def create_index_html():
    """Create enhanced index.html with accessibility features."""
    content = '''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="ACT Matrix - A comprehensive psychological flexibility training tool based on Acceptance and Commitment Therapy">
    <meta name="keywords" content="ACT, Acceptance and Commitment Therapy, ACT Matrix, psychological flexibility, mental health">
    <title>ACT Matrix - Psychological Flexibility Training</title>
    <link rel="stylesheet" href="css/styles.css">
    <link rel="stylesheet" href="css/themes.css">
    <link rel="stylesheet" href="css/print.css" media="print">
</head>
<body>
    <!-- Skip to main content for accessibility -->
    <a href="#main-content" class="skip-link">Skip to main content</a>
    
    <div id="root"></div>
    
    <!-- React and ReactDOM from CDN -->
    <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    
    <!-- Chart.js for visualizations -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
    
    <!-- jsPDF for PDF export -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
    
    <!-- Application Modules -->
    <script src="js/content-data.js"></script>
    <script src="js/openai-client.js"></script>
    <script src="js/accessibility.js"></script>
    <script src="js/analytics.js"></script>
    <script src="js/pdf-export.js"></script>
    <script src="js/therapist-mode.js"></script>
    
    <!-- Main Application -->
    <script src="js/app.js"></script>
</body>
</html>'''
    write_file(f'{BASE_DIR}/index.html', content)

def create_themes_css():
    """Create themes.css for dark mode support."""
    content = '''/* themes.css - Dark Mode and Theme Support */

/* Light Theme (Default) */
:root {
  --theme-bg-primary: #FFFFFF;
  --theme-bg-secondary: #F8F9FA;
  --theme-bg-tertiary: #E9ECEF;
  --theme-text-primary: #212529;
  --theme-text-secondary: #6C757D;
  --theme-text-tertiary: #ADB5BD;
  --theme-border: #DEE2E6;
  --theme-shadow: rgba(0, 0, 0, 0.1);
  --theme-shadow-hover: rgba(0, 0, 0, 0.15);
  --theme-overlay: rgba(0, 0, 0, 0.5);
}

/* Dark Theme */
[data-theme="dark"] {
  --theme-bg-primary: #1A1D23;
  --theme-bg-secondary: #25282E;
  --theme-bg-tertiary: #2F3339;
  --theme-text-primary: #E9ECEF;
  --theme-text-secondary: #ADB5BD;
  --theme-text-tertiary: #6C757D;
  --theme-border: #495057;
  --theme-shadow: rgba(0, 0, 0, 0.3);
  --theme-shadow-hover: rgba(0, 0, 0, 0.4);
  --theme-overlay: rgba(0, 0, 0, 0.7);
  
  /* Adjust quadrant colors for dark mode */
  --color-away: #E03131;
  --color-toward: #2F9E44;
  --color-inner: #7950F2;
  --color-values: #F59F00;
}

/* Theme transition */
body {
  transition: background-color 0.3s ease, color 0.3s ease;
}

/* Dark mode adjustments for specific elements */
[data-theme="dark"] .card {
  background-color: var(--theme-bg-secondary);
  border-color: var(--theme-border);
}

[data-theme="dark"] input,
[data-theme="dark"] textarea,
[data-theme="dark"] select {
  background-color: var(--theme-bg-tertiary);
  border-color: var(--theme-border);
  color: var(--theme-text-primary);
}

[data-theme="dark"] input::placeholder,
[data-theme="dark"] textarea::placeholder {
  color: var(--theme-text-tertiary);
}

[data-theme="dark"] .modal-content {
  background-color: var(--theme-bg-secondary);
  color: var(--theme-text-primary);
}

[data-theme="dark"] .chart-container {
  background-color: var(--theme-bg-secondary);
}

/* Theme toggle button */
.theme-toggle {
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 1000;
  background: var(--theme-bg-secondary);
  border: 2px solid var(--theme-border);
  border-radius: var(--radius-full);
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px var(--theme-shadow);
}

.theme-toggle:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px var(--theme-shadow-hover);
}

.theme-toggle:focus {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

.theme-toggle-icon {
  font-size: 1.5rem;
}

/* Print styles override */
@media print {
  [data-theme="dark"] {
    --theme-bg-primary: #FFFFFF;
    --theme-bg-secondary: #F8F9FA;
    --theme-text-primary: #212529;
    --theme-text-secondary: #6C757D;
  }
}
'''
    write_file(f'{BASE_DIR}/css/themes.css', content)

def create_print_css():
    """Create print.css for PDF export styling."""
    content = '''/* print.css - Print and PDF Export Styles */

@media print {
  /* Hide non-essential elements */
  .theme-toggle,
  .nav-tabs,
  .button-group,
  .modal-overlay,
  .tooltip,
  .no-print {
    display: none !important;
  }
  
  /* Reset colors for print */
  body {
    background: white;
    color: black;
  }
  
  /* Page breaks */
  .page-break {
    page-break-after: always;
  }
  
  .avoid-break {
    page-break-inside: avoid;
  }
  
  /* Optimize layout for print */
  .container {
    max-width: 100%;
    padding: 0;
  }
  
  .matrix-grid {
    page-break-inside: avoid;
  }
  
  .quadrant {
    border: 2px solid #000;
    page-break-inside: avoid;
  }
  
  /* Chart sizing for print */
  .chart-container {
    max-height: 400px;
    page-break-inside: avoid;
  }
  
  /* Typography adjustments */
  h1 {
    font-size: 24pt;
  }
  
  h2 {
    font-size: 20pt;
  }
  
  h3 {
    font-size: 16pt;
  }
  
  p, li {
    font-size: 12pt;
    line-height: 1.5;
  }
  
  /* Links */
  a[href]:after {
    content: " (" attr(href) ")";
    font-size: 10pt;
    color: #666;
  }
  
  /* Ensure proper margins */
  @page {
    margin: 2cm;
  }
}
'''
    write_file(f'{BASE_DIR}/css/print.css', content)

print("Starting ACT Matrix Application Refactoring...")
print("=" * 80)

# Create directory structure
create_directory_structure()

# Create HTML file
create_index_html()

# Create CSS files
create_themes_css()
create_print_css()

print("\n" + "=" * 80)
print("Phase 1 Complete: Basic structure and theme files created")
print("=" * 80)
