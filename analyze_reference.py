#!/usr/bin/env python3
"""
Comprehensive analysis of the reference ACT Matrix application.
Analyzes structure, code patterns, features, and design elements.
"""

import os
import json
import re
from pathlib import Path

def analyze_html_file(filepath):
    """Analyze HTML file for structure, CDN links, and patterns."""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    analysis = {
        'cdn_links': [],
        'meta_tags': [],
        'structure': []
    }
    
    # Extract CDN links
    cdn_pattern = r'<(?:script|link)[^>]*(?:src|href)="(https?://[^"]+)"[^>]*>'
    analysis['cdn_links'] = re.findall(cdn_pattern, content)
    
    # Extract meta tags
    meta_pattern = r'<meta[^>]+>'
    analysis['meta_tags'] = re.findall(meta_pattern, content)
    
    # Check for React usage
    if 'react' in content.lower():
        analysis['uses_react'] = True
        analysis['react_version'] = 'React 18' if 'react@18' in content or 'react/18' in content else 'Unknown'
    
    # Check for Chart.js
    if 'chart.js' in content.lower():
        analysis['uses_chartjs'] = True
    
    return analysis

def analyze_css_file(filepath):
    """Analyze CSS file for design system, colors, and patterns."""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    analysis = {
        'colors': set(),
        'fonts': set(),
        'custom_properties': [],
        'media_queries': [],
        'classes': []
    }
    
    # Extract color values
    color_pattern = r'(?:color|background|border)[^:]*:\s*([#a-zA-Z0-9(),.\s]+);'
    colors = re.findall(color_pattern, content)
    for color in colors:
        if '#' in color or 'rgb' in color or 'hsl' in color:
            analysis['colors'].add(color.strip())
    
    # Extract CSS custom properties
    custom_prop_pattern = r'(--[a-zA-Z0-9-]+):\s*([^;]+);'
    analysis['custom_properties'] = re.findall(custom_prop_pattern, content)
    
    # Extract font families
    font_pattern = r'font-family:\s*([^;]+);'
    fonts = re.findall(font_pattern, content)
    analysis['fonts'] = set(fonts)
    
    # Extract media queries
    media_pattern = r'@media[^{]+{'
    analysis['media_queries'] = re.findall(media_pattern, content)
    
    # Extract class names
    class_pattern = r'\.([a-zA-Z0-9_-]+)\s*{'
    analysis['classes'] = list(set(re.findall(class_pattern, content)))[:50]  # Limit to 50
    
    return analysis

def analyze_js_file(filepath):
    """Analyze JavaScript file for React patterns, functions, and features."""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    analysis = {
        'uses_react_createelement': False,
        'uses_jsx': False,
        'functions': [],
        'components': [],
        'hooks': [],
        'imports': [],
        'exports': [],
        'api_calls': [],
        'local_storage': False,
        'event_handlers': []
    }
    
    # Check for React.createElement
    if 'React.createElement' in content:
        analysis['uses_react_createelement'] = True
    
    # Check for JSX (should not be present)
    if re.search(r'<[A-Z][a-zA-Z0-9]*[^>]*>', content):
        analysis['uses_jsx'] = True
    
    # Extract function definitions
    func_pattern = r'(?:function|const|let|var)\s+([a-zA-Z0-9_]+)\s*(?:=\s*(?:async\s*)?\([^)]*\)\s*=>|=\s*function|\([^)]*\)\s*{)'
    analysis['functions'] = list(set(re.findall(func_pattern, content)))[:30]
    
    # Extract React hooks
    hook_pattern = r'(use[A-Z][a-zA-Z0-9]*)\s*\('
    analysis['hooks'] = list(set(re.findall(hook_pattern, content)))
    
    # Check for localStorage
    if 'localStorage' in content:
        analysis['local_storage'] = True
    
    # Check for API calls
    if 'fetch(' in content or 'axios' in content:
        analysis['api_calls'].append('HTTP requests detected')
    
    if 'openai' in content.lower():
        analysis['api_calls'].append('OpenAI API integration')
    
    # Extract event handlers
    event_pattern = r'on([A-Z][a-zA-Z]+):\s*'
    analysis['event_handlers'] = list(set(re.findall(event_pattern, content)))[:20]
    
    return analysis

def analyze_markdown_file(filepath):
    """Analyze markdown documentation files."""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    analysis = {
        'headings': [],
        'sections': 0,
        'code_blocks': 0,
        'links': []
    }
    
    # Extract headings
    heading_pattern = r'^#+\s+(.+)$'
    analysis['headings'] = re.findall(heading_pattern, content, re.MULTILINE)
    analysis['sections'] = len(analysis['headings'])
    
    # Count code blocks
    analysis['code_blocks'] = content.count('```')
    
    # Extract links
    link_pattern = r'\[([^\]]+)\]\(([^)]+)\)'
    analysis['links'] = re.findall(link_pattern, content)
    
    return analysis

def get_file_info(filepath):
    """Get basic file information."""
    stat = os.stat(filepath)
    return {
        'size': stat.st_size,
        'size_kb': round(stat.st_size / 1024, 2)
    }

def main():
    """Main analysis function."""
    reference_dir = Path('./reference')
    
    # Initialize analysis structure
    full_analysis = {
        'directory_structure': {},
        'html_files': {},
        'css_files': {},
        'js_files': {},
        'markdown_files': {},
        'other_files': {},
        'summary': {
            'total_files': 0,
            'file_types': {},
            'key_features': [],
            'design_patterns': [],
            'technologies': []
        }
    }
    
    # Walk through all files
    for filepath in reference_dir.rglob('*'):
        if filepath.is_file():
            full_analysis['summary']['total_files'] += 1
            rel_path = str(filepath.relative_to(reference_dir))
            file_ext = filepath.suffix.lower()
            
            # Count file types
            full_analysis['summary']['file_types'][file_ext] = \
                full_analysis['summary']['file_types'].get(file_ext, 0) + 1
            
            file_info = get_file_info(filepath)
            
            try:
                if file_ext == '.html':
                    analysis = analyze_html_file(filepath)
                    analysis.update(file_info)
                    full_analysis['html_files'][rel_path] = analysis
                    
                elif file_ext == '.css':
                    analysis = analyze_css_file(filepath)
                    analysis.update(file_info)
                    full_analysis['css_files'][rel_path] = analysis
                    
                elif file_ext == '.js':
                    analysis = analyze_js_file(filepath)
                    analysis.update(file_info)
                    full_analysis['js_files'][rel_path] = analysis
                    
                elif file_ext == '.md':
                    analysis = analyze_markdown_file(filepath)
                    analysis.update(file_info)
                    full_analysis['markdown_files'][rel_path] = analysis
                    
                else:
                    full_analysis['other_files'][rel_path] = file_info
                    
            except Exception as e:
                print(f"Error analyzing {rel_path}: {e}")
    
    # Generate summary insights
    generate_summary(full_analysis)
    
    # Write detailed analysis to file
    write_analysis_report(full_analysis)
    
    print("Analysis complete! Check reference_analysis.txt for details.")

def generate_summary(analysis):
    """Generate high-level summary and insights."""
    summary = analysis['summary']
    
    # Detect technologies
    for html_file, data in analysis['html_files'].items():
        if data.get('uses_react'):
            summary['technologies'].append(f"React {data.get('react_version', 'Unknown')}")
        if data.get('uses_chartjs'):
            summary['technologies'].append('Chart.js')
    
    # Detect features from JS files
    for js_file, data in analysis['js_files'].items():
        if 'openai' in js_file.lower() or any('openai' in str(api).lower() for api in data.get('api_calls', [])):
            summary['key_features'].append('OpenAI API Integration')
        if 'therapist' in js_file.lower():
            summary['key_features'].append('Therapist Mode')
        if 'pdf' in js_file.lower() or 'export' in js_file.lower():
            summary['key_features'].append('PDF Export')
        if 'analytics' in js_file.lower():
            summary['key_features'].append('Analytics & Charts')
        if 'accessibility' in js_file.lower():
            summary['key_features'].append('Accessibility Features')
        if data.get('uses_react_createelement'):
            summary['design_patterns'].append('React.createElement (No JSX)')
        if data.get('local_storage'):
            summary['design_patterns'].append('LocalStorage for persistence')
    
    # Detect design patterns from CSS
    for css_file, data in analysis['css_files'].items():
        if data.get('custom_properties'):
            summary['design_patterns'].append('CSS Custom Properties')
        if data.get('media_queries'):
            summary['design_patterns'].append('Responsive Design')
    
    # Remove duplicates
    summary['technologies'] = list(set(summary['technologies']))
    summary['key_features'] = list(set(summary['key_features']))
    summary['design_patterns'] = list(set(summary['design_patterns']))

def write_analysis_report(analysis):
    """Write comprehensive analysis report to text file."""
    with open('./reference_analysis.txt', 'w', encoding='utf-8') as f:
        f.write("=" * 80 + "\n")
        f.write("ACT MATRIX APPLICATION - REFERENCE ANALYSIS\n")
        f.write("=" * 80 + "\n\n")
        
        # Executive Summary
        f.write("EXECUTIVE SUMMARY\n")
        f.write("-" * 80 + "\n")
        f.write(f"Total Files Analyzed: {analysis['summary']['total_files']}\n")
        f.write(f"HTML Files: {len(analysis['html_files'])}\n")
        f.write(f"CSS Files: {len(analysis['css_files'])}\n")
        f.write(f"JavaScript Files: {len(analysis['js_files'])}\n")
        f.write(f"Markdown Documentation: {len(analysis['markdown_files'])}\n")
        f.write(f"Other Files: {len(analysis['other_files'])}\n\n")
        
        # Technologies
        f.write("TECHNOLOGIES USED\n")
        f.write("-" * 80 + "\n")
        for tech in analysis['summary']['technologies']:
            f.write(f"  • {tech}\n")
        f.write("\n")
        
        # Key Features
        f.write("KEY FEATURES IDENTIFIED\n")
        f.write("-" * 80 + "\n")
        for feature in analysis['summary']['key_features']:
            f.write(f"  • {feature}\n")
        f.write("\n")
        
        # Design Patterns
        f.write("DESIGN PATTERNS & CONVENTIONS\n")
        f.write("-" * 80 + "\n")
        for pattern in analysis['summary']['design_patterns']:
            f.write(f"  • {pattern}\n")
        f.write("\n")
        
        # Directory Structure
        f.write("DIRECTORY STRUCTURE\n")
        f.write("-" * 80 + "\n")
        write_directory_tree(f)
        f.write("\n")
        
        # HTML Files Analysis
        f.write("HTML FILES ANALYSIS\n")
        f.write("=" * 80 + "\n")
        for filepath, data in analysis['html_files'].items():
            f.write(f"\nFile: {filepath}\n")
            f.write(f"Size: {data['size_kb']} KB\n")
            if data.get('cdn_links'):
                f.write("CDN Links:\n")
                for link in data['cdn_links']:
                    f.write(f"  • {link}\n")
            if data.get('uses_react'):
                f.write(f"React Version: {data.get('react_version', 'Unknown')}\n")
            if data.get('uses_chartjs'):
                f.write("Uses Chart.js: Yes\n")
            f.write("\n")
        
        # CSS Files Analysis
        f.write("CSS FILES ANALYSIS\n")
        f.write("=" * 80 + "\n")
        for filepath, data in analysis['css_files'].items():
            f.write(f"\nFile: {filepath}\n")
            f.write(f"Size: {data['size_kb']} KB\n")
            
            if data.get('custom_properties'):
                f.write(f"CSS Custom Properties: {len(data['custom_properties'])} found\n")
                f.write("Sample Custom Properties:\n")
                for prop, value in list(data['custom_properties'])[:10]:
                    f.write(f"  {prop}: {value}\n")
            
            if data.get('colors'):
                f.write(f"\nColor Palette ({len(data['colors'])} unique colors):\n")
                for color in list(data['colors'])[:15]:
                    f.write(f"  • {color}\n")
            
            if data.get('fonts'):
                f.write("\nFont Families:\n")
                for font in data['fonts']:
                    f.write(f"  • {font}\n")
            
            if data.get('media_queries'):
                f.write(f"\nResponsive Design: {len(data['media_queries'])} media queries\n")
            
            if data.get('classes'):
                f.write(f"\nSample CSS Classes ({len(data['classes'])} total):\n")
                for cls in data['classes'][:20]:
                    f.write(f"  • .{cls}\n")
            f.write("\n")
        
        # JavaScript Files Analysis
        f.write("JAVASCRIPT FILES ANALYSIS\n")
        f.write("=" * 80 + "\n")
        for filepath, data in analysis['js_files'].items():
            f.write(f"\nFile: {filepath}\n")
            f.write(f"Size: {data['size_kb']} KB\n")
            f.write(f"Uses React.createElement: {data.get('uses_react_createelement', False)}\n")
            f.write(f"Uses JSX: {data.get('uses_jsx', False)}\n")
            f.write(f"Uses LocalStorage: {data.get('local_storage', False)}\n")
            
            if data.get('hooks'):
                f.write(f"React Hooks: {', '.join(data['hooks'])}\n")
            
            if data.get('api_calls'):
                f.write("API Integration:\n")
                for api in data['api_calls']:
                    f.write(f"  • {api}\n")
            
            if data.get('functions'):
                f.write(f"\nFunctions/Components ({len(data['functions'])} total):\n")
                for func in data['functions'][:15]:
                    f.write(f"  • {func}\n")
            
            if data.get('event_handlers'):
                f.write(f"\nEvent Handlers: {', '.join(data['event_handlers'][:10])}\n")
            f.write("\n")
        
        # Markdown Documentation Analysis
        f.write("DOCUMENTATION FILES\n")
        f.write("=" * 80 + "\n")
        for filepath, data in analysis['markdown_files'].items():
            f.write(f"\nFile: {filepath}\n")
            f.write(f"Size: {data['size_kb']} KB\n")
            f.write(f"Sections: {data['sections']}\n")
            f.write(f"Code Blocks: {data['code_blocks']}\n")
            if data.get('headings'):
                f.write("Main Sections:\n")
                for heading in data['headings'][:10]:
                    f.write(f"  • {heading}\n")
            f.write("\n")
        
        # Recommendations
        f.write("RECOMMENDATIONS FOR EXPANSION\n")
        f.write("=" * 80 + "\n")
        f.write("""
1. MAINTAIN EXISTING PATTERNS:
   • Continue using React.createElement (no JSX)
   • Keep modular JavaScript file structure
   • Maintain CSS custom properties for theming
   • Preserve localStorage-based persistence
   • Keep CDN-based dependencies (React 18, Chart.js)

2. CODE ORGANIZATION:
   • Follow existing naming conventions
   • Maintain separation of concerns (UI, logic, data)
   • Keep components pure and reusable
   • Document complex functions

3. DESIGN CONSISTENCY:
   • Use existing color palette and custom properties
   • Follow established spacing and typography patterns
   • Maintain responsive design breakpoints
   • Ensure accessibility standards are met

4. FEATURE INTEGRATION:
   • Integrate new features with existing state management
   • Maintain compatibility with therapist mode
   • Ensure PDF export includes new content
   • Update analytics to track new interactions

5. TESTING & VALIDATION:
   • Test across all device sizes
   • Verify accessibility with screen readers
   • Validate OpenAI API integration
   • Test offline functionality
   • Verify PDF export quality

6. DOCUMENTATION:
   • Update README with new features
   • Document API changes
   • Update therapist guide if needed
   • Maintain changelog
        """)
        
        f.write("\n" + "=" * 80 + "\n")
        f.write("END OF ANALYSIS\n")
        f.write("=" * 80 + "\n")

def write_directory_tree(f):
    """Write directory tree structure."""
    reference_dir = Path('./reference')
    
    # Build tree structure
    tree_lines = []
    for root, dirs, files in os.walk(reference_dir):
        level = root.replace(str(reference_dir), '').count(os.sep)
        indent = '  ' * level
        folder_name = os.path.basename(root)
        if level == 0:
            tree_lines.append('reference/')
        else:
            tree_lines.append(f'{indent}├── {folder_name}/')
        
        sub_indent = '  ' * (level + 1)
        for file in sorted(files)[:10]:  # Limit files per directory
            tree_lines.append(f'{sub_indent}├── {file}')
        if len(files) > 10:
            tree_lines.append(f'{sub_indent}└── ... ({len(files) - 10} more files)')
    
    for line in tree_lines[:100]:  # Limit total lines
        f.write(line + '\n')

if __name__ == '__main__':
    main()
