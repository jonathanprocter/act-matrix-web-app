/**
 * Automated Testing Script for ACT Matrix Application
 * Tests application structure, component loading, and basic functionality
 */

const fs = require('fs');
const path = require('path');

// ANSI color codes for output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function testResult(testName, passed, details = '') {
  if (passed) {
    log(`✓ ${testName}`, 'green');
    if (details) log(`  ${details}`, 'cyan');
  } else {
    log(`✗ ${testName}`, 'red');
    if (details) log(`  ${details}`, 'yellow');
  }
  return passed;
}

// Test counters
let totalTests = 0;
let passedTests = 0;

function runTest(testName, testFn) {
  totalTests++;
  try {
    const result = testFn();
    if (result.passed) {
      passedTests++;
      testResult(testName, true, result.details);
    } else {
      testResult(testName, false, result.details);
    }
  } catch (error) {
    testResult(testName, false, `Error: ${error.message}`);
  }
}

// Test 1: Verify all required files exist
runTest('All required files exist', () => {
  const requiredFiles = [
    './development/index.html',
    './development/styles.css',
    './development/js/app.js',
    './development/js/utils.js',
    './development/js/sessions.js',
    './development/js/matrix.js',
    './development/js/charts.js',
    './development/js/content.js',
    './development/js/therapist.js',
    './development/js/openai.js',
    './development/js/export.js'
  ];
  
  const missingFiles = requiredFiles.filter(file => !fs.existsSync(file));
  
  return {
    passed: missingFiles.length === 0,
    details: missingFiles.length === 0 
      ? `All ${requiredFiles.length} required files present`
      : `Missing files: ${missingFiles.join(', ')}`
  };
});

// Test 2: Verify index.html structure
runTest('index.html has correct structure', () => {
  const html = fs.readFileSync('./development/index.html', 'utf8');
  
  const checks = [
    { name: 'React CDN', pattern: /react\.development\.js|react\.production\.min\.js/ },
    { name: 'ReactDOM CDN', pattern: /react-dom\.development\.js|react-dom\.production\.min\.js/ },
    { name: 'Chart.js CDN', pattern: /chart\.js/ },
    { name: 'jsPDF CDN', pattern: /jspdf/ },
    { name: 'Root div', pattern: /<div id="root"><\/div>/ },
    { name: 'Styles link', pattern: /<link rel="stylesheet" href="styles\.css">/ }
  ];
  
  const failed = checks.filter(check => !check.pattern.test(html));
  
  return {
    passed: failed.length === 0,
    details: failed.length === 0
      ? `All ${checks.length} structure checks passed`
      : `Failed checks: ${failed.map(c => c.name).join(', ')}`
  };
});

// Test 3: Verify all JS modules load correctly
runTest('All JS modules have correct script tags', () => {
  const html = fs.readFileSync('./development/index.html', 'utf8');
  
  const modules = [
    'utils.js',
    'sessions.js',
    'matrix.js',
    'charts.js',
    'content.js',
    'therapist.js',
    'openai.js',
    'export.js',
    'app.js'
  ];
  
  const missing = modules.filter(module => !html.includes(`js/${module}`));
  
  return {
    passed: missing.length === 0,
    details: missing.length === 0
      ? `All ${modules.length} modules referenced`
      : `Missing module references: ${missing.join(', ')}`
  };
});

// Test 4: Verify React.createElement usage (no JSX)
runTest('All JS files use React.createElement (no JSX)', () => {
  const jsFiles = [
    './development/js/app.js',
    './development/js/matrix.js',
    './development/js/charts.js',
    './development/js/content.js',
    './development/js/therapist.js',
    './development/js/openai.js',
    './development/js/export.js'
  ];
  
  const filesWithJSX = [];
  
  jsFiles.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    // Check for JSX patterns (< followed by uppercase letter, which is typical JSX)
    // Exclude comments and strings
    const withoutComments = content.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*/g, '');
    const withoutStrings = withoutComments.replace(/'[^']*'/g, '').replace(/"[^"]*"/g, '').replace(/`[^`]*`/g, '');
    
    // Look for JSX-like patterns: <ComponentName or </ComponentName
    if (/<[A-Z][a-zA-Z]*[\s>\/]/.test(withoutStrings) || /<\/[A-Z][a-zA-Z]*>/.test(withoutStrings)) {
      filesWithJSX.push(path.basename(file));
    }
  });
  
  return {
    passed: filesWithJSX.length === 0,
    details: filesWithJSX.length === 0
      ? `All ${jsFiles.length} files use React.createElement`
      : `Files with potential JSX: ${filesWithJSX.join(', ')}`
  };
});

// Test 5: Verify CSS file is comprehensive
runTest('styles.css is comprehensive', () => {
  const css = fs.readFileSync('./development/styles.css', 'utf8');
  const lines = css.split('\n').length;
  
  const checks = [
    { name: 'Root variables', pattern: /:root\s*{/ },
    { name: 'Responsive breakpoints', pattern: /@media.*max-width/ },
    { name: 'Matrix styles', pattern: /\.matrix-/ },
    { name: 'Button styles', pattern: /\.btn/ },
    { name: 'Card styles', pattern: /\.card/ }
  ];
  
  const failed = checks.filter(check => !check.pattern.test(css));
  
  return {
    passed: failed.length === 0 && lines > 1000,
    details: failed.length === 0 && lines > 1000
      ? `${lines} lines, all key styles present`
      : `Issues: ${failed.map(c => c.name).join(', ')} or insufficient lines (${lines})`
  };
});

// Test 6: Verify component exports
runTest('All components properly export', () => {
  const componentFiles = [
    { file: './development/js/app.js', exports: ['App'] },
    { file: './development/js/matrix.js', exports: ['MatrixView'] },
    { file: './development/js/charts.js', exports: ['ChartsView'] },
    { file: './development/js/content.js', exports: ['ContentView'] },
    { file: './development/js/therapist.js', exports: ['TherapistView'] },
    { file: './development/js/openai.js', exports: ['OpenAIView'] },
    { file: './development/js/export.js', exports: ['ExportView'] }
  ];
  
  const issues = [];
  
  componentFiles.forEach(({ file, exports }) => {
    const content = fs.readFileSync(file, 'utf8');
    exports.forEach(exportName => {
      if (!content.includes(`window.${exportName}`)) {
        issues.push(`${path.basename(file)}: ${exportName}`);
      }
    });
  });
  
  return {
    passed: issues.length === 0,
    details: issues.length === 0
      ? 'All components properly exported to window'
      : `Missing exports: ${issues.join(', ')}`
  };
});

// Test 7: Verify utility functions
runTest('utils.js has required functions', () => {
  const utils = fs.readFileSync('./development/js/utils.js', 'utf8');
  
  const requiredFunctions = [
    'formatDate',
    'generateId',
    'debounce',
    'validateEmail',
    'sanitizeInput'
  ];
  
  const missing = requiredFunctions.filter(fn => !utils.includes(`function ${fn}`) && !utils.includes(`const ${fn}`));
  
  return {
    passed: missing.length === 0,
    details: missing.length === 0
      ? `All ${requiredFunctions.length} utility functions present`
      : `Missing functions: ${missing.join(', ')}`
  };
});

// Test 8: Verify sessions.js has storage functions
runTest('sessions.js has storage management', () => {
  const sessions = fs.readFileSync('./development/js/sessions.js', 'utf8');
  
  const requiredFeatures = [
    'localStorage',
    'saveSession',
    'loadSessions',
    'deleteSession'
  ];
  
  const missing = requiredFeatures.filter(feature => !sessions.includes(feature));
  
  return {
    passed: missing.length === 0,
    details: missing.length === 0
      ? 'All storage management features present'
      : `Missing features: ${missing.join(', ')}`
  };
});

// Test 9: Verify therapist.js has PIN protection
runTest('therapist.js has PIN protection', () => {
  const therapist = fs.readFileSync('./development/js/therapist.js', 'utf8');
  
  const requiredFeatures = [
    'PIN',
    'password',
    'authenticate',
    'login'
  ];
  
  const present = requiredFeatures.filter(feature => 
    therapist.toLowerCase().includes(feature.toLowerCase())
  );
  
  return {
    passed: present.length >= 3,
    details: present.length >= 3
      ? 'PIN protection features present'
      : `Only ${present.length}/4 security features found`
  };
});

// Test 10: Verify OpenAI integration
runTest('openai.js has API integration', () => {
  const openai = fs.readFileSync('./development/js/openai.js', 'utf8');
  
  const requiredFeatures = [
    'API',
    'fetch',
    'apiKey',
    'openai'
  ];
  
  const present = requiredFeatures.filter(feature => 
    openai.toLowerCase().includes(feature.toLowerCase())
  );
  
  return {
    passed: present.length >= 3,
    details: present.length >= 3
      ? 'API integration features present'
      : `Only ${present.length}/4 API features found`
  };
});

// Test 11: Verify export.js has PDF functionality
runTest('export.js has PDF export', () => {
  const exportFile = fs.readFileSync('./development/js/export.js', 'utf8');
  
  const requiredFeatures = [
    'jsPDF',
    'pdf',
    'download',
    'export'
  ];
  
  const present = requiredFeatures.filter(feature => 
    exportFile.toLowerCase().includes(feature.toLowerCase())
  );
  
  return {
    passed: present.length >= 3,
    details: present.length >= 3
      ? 'PDF export features present'
      : `Only ${present.length}/4 export features found`
  };
});

// Test 12: Verify responsive design in CSS
runTest('CSS has responsive breakpoints', () => {
  const css = fs.readFileSync('./development/styles.css', 'utf8');
  
  const breakpoints = [
    { name: 'Mobile (480px)', pattern: /@media.*max-width:\s*480px/ },
    { name: 'Tablet (768px)', pattern: /@media.*max-width:\s*768px/ },
    { name: 'Desktop (1024px)', pattern: /@media.*min-width:\s*769px|max-width:\s*1024px/ }
  ];
  
  const present = breakpoints.filter(bp => bp.pattern.test(css));
  
  return {
    passed: present.length >= 2,
    details: present.length >= 2
      ? `${present.length} responsive breakpoints found`
      : `Only ${present.length}/3 breakpoints found`
  };
});

// Test 13: Verify accessibility features
runTest('HTML has accessibility features', () => {
  const html = fs.readFileSync('./development/index.html', 'utf8');
  
  const features = [
    { name: 'Lang attribute', pattern: /<html[^>]*lang=/ },
    { name: 'Viewport meta', pattern: /<meta[^>]*viewport/ },
    { name: 'Charset', pattern: /<meta[^>]*charset/ }
  ];
  
  const present = features.filter(f => f.pattern.test(html));
  
  return {
    passed: present.length === features.length,
    details: present.length === features.length
      ? 'All accessibility features present'
      : `Missing: ${features.filter(f => !f.pattern.test(html)).map(f => f.name).join(', ')}`
  };
});

// Test 14: Verify file sizes are reasonable
runTest('File sizes are reasonable', () => {
  const files = [
    { path: './development/index.html', maxSize: 50000 },
    { path: './development/styles.css', maxSize: 200000 },
    { path: './development/js/app.js', maxSize: 100000 },
    { path: './development/js/therapist.js', maxSize: 150000 }
  ];
  
  const oversized = files.filter(({ path, maxSize }) => {
    const stats = fs.statSync(path);
    return stats.size > maxSize;
  });
  
  return {
    passed: oversized.length === 0,
    details: oversized.length === 0
      ? 'All files within size limits'
      : `Oversized: ${oversized.map(f => path.basename(f.path)).join(', ')}`
  };
});

// Test 15: Verify no placeholder content
runTest('No placeholder content in files', () => {
  const files = [
    './development/index.html',
    './development/js/app.js',
    './development/js/content.js'
  ];
  
  const placeholderPatterns = [
    /TODO:/i,
    /FIXME:/i,
    /placeholder/i,
    /lorem ipsum/i,
    /\[INSERT.*\]/i
  ];
  
  const filesWithPlaceholders = [];
  
  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    if (placeholderPatterns.some(pattern => pattern.test(content))) {
      filesWithPlaceholders.push(path.basename(file));
    }
  });
  
  return {
    passed: filesWithPlaceholders.length === 0,
    details: filesWithPlaceholders.length === 0
      ? 'No placeholder content found'
      : `Files with placeholders: ${filesWithPlaceholders.join(', ')}`
  };
});

// Print summary
console.log('\n' + '='.repeat(60));
log(`Test Summary: ${passedTests}/${totalTests} tests passed`, passedTests === totalTests ? 'green' : 'yellow');
console.log('='.repeat(60));

if (passedTests === totalTests) {
  log('\n✓ All tests passed! Application is ready for packaging.', 'green');
  process.exit(0);
} else {
  log(`\n✗ ${totalTests - passedTests} test(s) failed. Please review and fix issues.`, 'red');
  process.exit(1);
}
