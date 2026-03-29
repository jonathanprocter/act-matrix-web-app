import zipfile
import os
import json
from pathlib import Path

# Create directory structure
os.makedirs('./reference', exist_ok=True)
os.makedirs('./analysis', exist_ok=True)

# Extract the zip file
zip_path = './files (1).zip'
extract_path = './reference/'

print("Extracting zip file...")
with zipfile.ZipFile(zip_path, 'r') as zip_ref:
    zip_ref.extractall(extract_path)
    print(f"Extracted {len(zip_ref.namelist())} files")
    print("\nExtracted files:")
    for name in zip_ref.namelist():
        print(f"  - {name}")

# Recursively list all extracted files
print("\n" + "="*80)
print("Complete file structure:")
print("="*80)

all_files = []
for root, dirs, files in os.walk(extract_path):
    level = root.replace(extract_path, '').count(os.sep)
    indent = ' ' * 2 * level
    print(f'{indent}{os.path.basename(root)}/')
    subindent = ' ' * 2 * (level + 1)
    for file in files:
        file_path = os.path.join(root, file)
        all_files.append(file_path)
        file_size = os.path.getsize(file_path)
        print(f'{subindent}{file} ({file_size} bytes)')

print(f"\nTotal files extracted: {len(all_files)}")
