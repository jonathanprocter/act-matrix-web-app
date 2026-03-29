#!/usr/bin/env python3
"""
Analyze existing ACT Matrix application files to understand structure before refactoring.
"""

import os
import json

def analyze_file(filepath):
    """Read and return basic info about a file."""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
            return {
                'path': filepath,
                'size': len(content),
                'lines': len(content.splitlines()),
                'preview': content[:500] if len(content) > 500 else content
            }
    except Exception as e:
        return {'path': filepath, 'error': str(e)}

def main():
    base_dir = 'final'
    
    files_to_analyze = [
        'index.html',
        'README.md',
        'CHANGELOG.md',
        'css/styles.css',
        'js/app.js',
        'js/content-data.js',
        'js/openai-client.js'
    ]
    
    print("=" * 80)
    print("EXISTING ACT MATRIX APPLICATION ANALYSIS")
    print("=" * 80)
    
    for file_path in files_to_analyze:
        full_path = os.path.join(base_dir, file_path)
        print(f"\n{'=' * 80}")
        print(f"FILE: {file_path}")
        print('=' * 80)
        
        info = analyze_file(full_path)
        
        if 'error' in info:
            print(f"ERROR: {info['error']}")
        else:
            print(f"Size: {info['size']} bytes")
            print(f"Lines: {info['lines']}")
            print(f"\nFirst 500 characters:")
            print("-" * 80)
            print(info['preview'])
            print("-" * 80)
    
    print("\n" + "=" * 80)
    print("ANALYSIS COMPLETE")
    print("=" * 80)

if __name__ == '__main__':
    main()
