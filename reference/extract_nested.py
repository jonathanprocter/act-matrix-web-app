import zipfile
import os
from pathlib import Path

# Extract the nested zip file
nested_zip_path = './reference/act-matrix-app.zip'
extract_path = './reference/'

print("Extracting nested zip file...")
with zipfile.ZipFile(nested_zip_path, 'r') as zip_ref:
    zip_ref.extractall(extract_path)
    print(f"Extracted {len(zip_ref.namelist())} files")
    print("\nExtracted files:")
    for name in zip_ref.namelist():
        print(f"  - {name}")

# Recursively list all files
print("\n" + "="*80)
print("Complete file structure in reference/:")
print("="*80)

all_files = []
for root, dirs, files in os.walk(extract_path):
    level = root.replace(extract_path, '').count(os.sep)
    indent = ' ' * 2 * level
    rel_path = os.path.relpath(root, extract_path)
    print(f'{indent}{os.path.basename(root)}/')
    subindent = ' ' * 2 * (level + 1)
    for file in files:
        file_path = os.path.join(root, file)
        all_files.append(file_path)
        file_size = os.path.getsize(file_path)
        ext = os.path.splitext(file)[1]
        print(f'{subindent}{file} ({file_size} bytes) [{ext}]')

print(f"\nTotal files: {len(all_files)}")

# Categorize files by type
file_types = {}
for file_path in all_files:
    ext = os.path.splitext(file_path)[1] or 'no_extension'
    if ext not in file_types:
        file_types[ext] = []
    file_types[ext].append(file_path)

print("\n" + "="*80)
print("Files by type:")
print("="*80)
for ext, files in sorted(file_types.items()):
    print(f"\n{ext}: {len(files)} file(s)")
    for f in files:
        print(f"  - {f}")
