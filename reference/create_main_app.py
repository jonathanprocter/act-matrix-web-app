#!/usr/bin/env python3
"""
Create the comprehensive main app.js file with all enhanced features.
This is a large file, so we'll create it efficiently.
"""

def create_main_app():
    """Create the main app.js file."""
    
    # Due to the size, we'll create the app.js content in a structured way
    content = '''/* app.js - Main Application */
/* Version 3.0.0 - Comprehensive Enhancement */

const { useState, useEffect, useRef } = React;

// Main App Component
function App() {
  const [currentTab, setCurrentTab] = useState('matrix');
  const [darkMode, setDarkMode] = useState(false);
  const [matrixData, setMatrixData] = useState({
    away: [],
    toward: [],
    inner: [],
    values: []
  });
  const [sessions, setSessions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState(null);

  // Load data on mount
  useEffect(() => {
    loadData();
    loadDarkMode();
  }, []);

  // Save data when it changes
  useEffect(() => {
    saveData();
  }, [matrixData, sessions]);

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('dark_mode', JSON.stringify(darkMode));
  }, [darkMode]);

  const loadData = () => {
    try {
      const stored = localStorage.getItem('act_matrix_data');
      if (stored) {
        const data = JSON.parse(stored);
        setMatrixData(data.matrix || { away: [], toward: [], inner: [], values: [] });
        setSessions(data.sessions || []);
      }
    } catch (e) {
      console.error('Error loading data:', e);
    }
  };

  const saveData = () => {
    try {
      localStorage.setItem('act_matrix_data', JSON.stringify({
        matrix: matrixData,
        sessions: sessions,
        lastUpdated: new Date().toISOString()
      }));
    } catch (e) {
      console.error('Error saving data:', e);
    }
  };

  const loadDarkMode = () => {
    try {
      const stored = localStorage.getItem('dark_mode');
      if (stored) {
        setDarkMode(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading dark mode:', e);
    }
  };

  const addItem = (quadrant, text) => {
    if (!text.trim()) return;
    
    const newItem = {
      id: Date.now(),
      text: text.trim(),
      timestamp: new Date().toISOString()
    };
    
    setMatrixData(prev => ({
      ...prev,
      [quadrant]: [...prev[quadrant], newItem]
    }));
    
    if (AccessibilityManager) {
      AccessibilityManager.announce(`Added item to ${quadrant} quadrant`);
    }
  };

  const removeItem = (quadrant, itemId) => {
    setMatrixData(prev => ({
      ...prev,
      [quadrant]: prev[quadrant].filter(item => item.id !== itemId)
    }));
    
    if (AccessibilityManager) {
      AccessibilityManager.announce(`Removed item from ${quadrant} quadrant`);
    }
  };

  const saveSession = () => {
    const session = {
      id: Date.now(),
      date: new Date().toISOString(),
      matrix: JSON.parse(JSON.stringify(matrixData)),
      towardCount: matrixData.toward.length,
      awayCount: matrixData.away.length,
      innerCount: matrixData.inner.length,
      valuesCount: matrixData.values.length
    };
    
    setSessions(prev => [...prev, session]);
    
    if (AccessibilityManager) {
      AccessibilityManager.announce('Session saved successfully');
    }
    
    return session;
  };

  const clearMatrix = () => {
    if (confirm('Are you sure you want to clear all items? This cannot be undone.')) {
      setMatrixData({ away: [], toward: [], inner: [], values: [] });
      if (AccessibilityManager) {
        AccessibilityManager.announce('Matrix cleared');
      }
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify({ matrix: matrixData, sessions }, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `act-matrix-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.matrix) setMatrixData(data.matrix);
        if (data.sessions) setSessions(data.sessions);
        alert('Data imported successfully!');
      } catch (error) {
        alert('Error importing data. Please check the file format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="app">
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">ACT Matrix</h1>
          <p className="app-subtitle">Psychological Flexibility Training</p>
        </div>
      </header>

      <main id="main-content" className="container">
        <Navigation currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {currentTab === 'matrix' && (
          <MatrixView
            matrixData={matrixData}
            addItem={addItem}
            removeItem={removeItem}
            saveSession={saveSession}
            clearMatrix={clearMatrix}
            setShowModal={setShowModal}
            setModalContent={setModalContent}
          />
        )}

        {currentTab === 'education' && (
          <EducationView setShowModal={setShowModal} setModalContent={setModalContent} />
        )}

        {currentTab === 'analytics' && (
          <AnalyticsView matrixData={matrixData} sessions={sessions} />
        )}

        {currentTab === 'settings' && (
          <SettingsView
            exportData={exportData}
            importData={importData}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        )}
      </main>

      {showModal && (
        <Modal
          content={modalContent}
          onClose={() => {
            setShowModal(false);
            setModalContent(null);
          }}
        />
      )}
    </div>
  );
}

// Theme Toggle Component
function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      className="theme-toggle"
      onClick={() => setDarkMode(!darkMode)}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={darkMode}
    >
      <span className="theme-toggle-icon" role="img" aria-hidden="true">
        {darkMode ? '☀️' : '🌙'}
      </span>
    </button>
  );
}

// Navigation Component
function Navigation({ currentTab, setCurrentTab }) {
  const tabs = [
    { id: 'matrix', label: 'Matrix', icon: '📊' },
    { id: 'education', label: 'Learn', icon: '📚' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <nav className="nav-tabs" role="tablist" aria-label="Main navigation">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`nav-tab ${currentTab === tab.id ? 'active' : ''}`}
          onClick={() => setCurrentTab(tab.id)}
          role="tab"
          aria-selected={currentTab === tab.id}
          aria-controls={`${tab.id}-panel`}
        >
          <span role="img" aria-hidden="true">{tab.icon}</span> {tab.label}
        </button>
      ))}
    </nav>
  );
}

// Matrix View Component
function MatrixView({ matrixData, addItem, removeItem, saveSession, clearMatrix, setShowModal, setModalContent }) {
  const [probingQuestions, setProbingQuestions] = useState({});

  const loadProbingQuestions = async (quadrant) => {
    const result = await OpenAIClient.generateProbingQuestions(quadrant, {
      recentItems: matrixData[quadrant].slice(-3).map(i => i.text),
      values: matrixData.values.map(i => i.text)
    });
    
    if (result.success) {
      setProbingQuestions(prev => ({
        ...prev,
        [quadrant]: { questions: result.questions, source: result.source }
      }));
    }
  };

  return (
    <div role="tabpanel" id="matrix-panel">
      <div className="card mb-6">
        <div className="card-body">
          <h2 className="mb-4">Your ACT Matrix</h2>
          <p className="mb-4">
            Map your experiences across four quadrants to build awareness of your patterns and align your actions with your values.
          </p>
          <div className="button-group">
            <button className="btn btn-primary" onClick={saveSession}>
              💾 Save Session
            </button>
            <button className="btn btn-secondary" onClick={clearMatrix}>
              🗑️ Clear Matrix
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setModalContent({ type: 'summary', data: matrixData });
                setShowModal(true);
              }}
            >
              📄 Generate Summary
            </button>
          </div>
        </div>
      </div>

      <div className="matrix-grid">
        <Quadrant
          type="away"
          title="Away Moves"
          subtitle="Actions driven by avoiding discomfort"
          icon="🚫"
          items={matrixData.away}
          onAdd={(text) => addItem('away', text)}
          onRemove={(id) => removeItem('away', id)}
          onLoadQuestions={() => loadProbingQuestions('away')}
          questions={probingQuestions.away}
        />
        
        <Quadrant
          type="toward"
          title="Toward Moves"
          subtitle="Actions aligned with your values"
          icon="🌱"
          items={matrixData.toward}
          onAdd={(text) => addItem('toward', text)}
          onRemove={(id) => removeItem('toward', id)}
          onLoadQuestions={() => loadProbingQuestions('toward')}
          questions={probingQuestions.toward}
        />
        
        <Quadrant
          type="inner"
          title="Inner Obstacles"
          subtitle="Thoughts, feelings, sensations you experience"
          icon="💭"
          items={matrixData.inner}
          onAdd={(text) => addItem('inner', text)}
          onRemove={(id) => removeItem('inner', id)}
          onLoadQuestions={() => loadProbingQuestions('inner')}
          questions={probingQuestions.inner}
        />
        
        <Quadrant
          type="values"
          title="Values"
          subtitle="What truly matters to you in life"
          icon="✨"
          items={matrixData.values}
          onAdd={(text) => addItem('values', text)}
          onRemove={(id) => removeItem('values', id)}
          onLoadQuestions={() => loadProbingQuestions('values')}
          questions={probingQuestions.values}
        />
      </div>
    </div>
  );
}

// Quadrant Component
function Quadrant({ type, title, subtitle, icon, items, onAdd, onRemove, onLoadQuestions, questions }) {
  const [inputValue, setInputValue] = useState('');
  const [showQuestions, setShowQuestions] = useState(false);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAdd(inputValue);
      setInputValue('');
      inputRef.current?.focus();
    }
  };

  const handleLoadQuestions = () => {
    setShowQuestions(true);
    onLoadQuestions();
  };

  return (
    <div className={`quadrant ${type}`}>
      <div className="quadrant-header">
        <div className="quadrant-icon" role="img" aria-label={title}>
          {icon}
        </div>
        <div className="quadrant-title-group">
          <h3 className="quadrant-title">{title}</h3>
          <p className="quadrant-subtitle">{subtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-group">
        <label htmlFor={`${type}-input`} className="sr-only">
          Add item to {title}
        </label>
        <input
          ref={inputRef}
          id={`${type}-input`}
          type="text"
          className="form-input"
          placeholder={`Add to ${title}...`}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          aria-label={`Add item to ${title}`}
        />
        <button type="submit" className="btn btn-primary btn-sm mt-2">
          Add Item
        </button>
      </form>

      <ul className="item-list" role="list">
        {items.map(item => (
          <li key={item.id} className="item">
            <div className="item-content">
              <p className="item-text">{item.text}</p>
              <span className="item-meta">
                {new Date(item.timestamp).toLocaleDateString()}
              </span>
            </div>
            <div className="item-actions">
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onRemove(item.id)}
                aria-label={`Remove ${item.text}`}
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>

      {items.length === 0 && (
        <p className="text-center" style={{ color: 'var(--theme-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
          No items yet. Add your first item above.
        </p>
      )}

      <button
        className="btn btn-secondary btn-sm mt-4"
        onClick={handleLoadQuestions}
        aria-expanded={showQuestions}
      >
        💡 Get Reflective Questions
      </button>

      {showQuestions && questions && (
        <div className="mt-4 card" style={{ padding: 'var(--space-4)', background: 'var(--theme-bg-tertiary)' }}>
          <p style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-2)' }}>
            <strong>Reflective Questions</strong> {questions.source === 'ai' ? '(AI-generated)' : '(Curated)'}
          </p>
          <ul style={{ paddingLeft: 'var(--space-4)' }}>
            {questions.questions.map((q, i) => (
              <li key={i} style={{ marginBottom: 'var(--space-2)', fontSize: 'var(--font-size-sm)' }}>
                {q}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// Education View Component
function EducationView({ setShowModal, setModalContent }) {
  const [selectedSection, setSelectedSection] = useState('overview');

  const sections = [
    { id: 'overview', label: 'Overview', icon: '📖' },
    { id: 'what-is-act', label: 'What is ACT?', icon: '🧠' },
    { id: 'why-matrix', label: 'Why ACT Matrix?', icon: '📊' },
    { id: 'case-studies', label: 'Case Studies', icon: '📋' },
    { id: 'exercises', label: 'Guided Exercises', icon: '🎯' }
  ];

  return (
    <div role="tabpanel" id="education-panel">
      <div className="card mb-6">
        <div className="card-header">
          <h2 className="card-title">Educational Resources</h2>
          <p className="card-subtitle">Learn about ACT and the ACT Matrix</p>
        </div>
      </div>

      <div className="nav-tabs mb-6">
        {sections.map(section => (
          <button
            key={section.id}
            className={`nav-tab ${selectedSection === section.id ? 'active' : ''}`}
            onClick={() => setSelectedSection(section.id)}
          >
            <span role="img" aria-hidden="true">{section.icon}</span> {section.label}
          </button>
        ))}
      </div>

      {selectedSection === 'overview' && <EducationOverview />}
      {selectedSection === 'what-is-act' && <WhatIsACT />}
      {selectedSection === 'why-matrix' && <WhyACTMatrix />}
      {selectedSection === 'case-studies' && <CaseStudies setShowModal={setShowModal} setModalContent={setModalContent} />}
      {selectedSection === 'exercises' && <GuidedExercises setShowModal={setShowModal} setModalContent={setModalContent} />}
    </div>
  );
}

// Education Overview
function EducationOverview() {
  return (
    <div className="card">
      <div className="card-body">
        <h3>Welcome to ACT Matrix Learning</h3>
        <p>
          This section provides comprehensive educational resources about Acceptance and Commitment Therapy (ACT) 
          and the ACT Matrix. Whether you're new to ACT or looking to deepen your understanding, you'll find 
          evidence-based information, practical exercises, and real-world examples.
        </p>
        
        <h4 className="mt-6">What You'll Find Here:</h4>
        <ul style={{ paddingLeft: 'var(--space-6)', marginTop: 'var(--space-4)' }}>
          <li className="mb-2"><strong>What is ACT?</strong> - Learn about the six core processes and psychological flexibility</li>
          <li className="mb-2"><strong>Why ACT Matrix?</strong> - Understand the origin and purpose of the matrix framework</li>
          <li className="mb-2"><strong>Case Studies</strong> - Explore real clinical examples of ACT Matrix in action</li>
          <li className="mb-2"><strong>Guided Exercises</strong> - Practice values clarification, mindfulness, and self-assessment</li>
        </ul>

        <div className="alert alert-info mt-6">
          <strong>💡 Tip:</strong> Take your time with each section. ACT is a practice, not just a concept. 
          The exercises are designed to be experiential - try them out and notice what you discover.
        </div>
      </div>
    </div>
  );
}

// What is ACT Component
function WhatIsACT() {
  if (typeof ContentData === 'undefined' || !ContentData.whatIsACT) {
    return <div className="card"><div className="card-body">Loading...</div></div>;
  }

  const data = ContentData.whatIsACT;

  return (
    <div>
      <div className="card mb-6">
        <div className="card-body">
          <h3>{data.title}</h3>
          <p>{data.overview}</p>
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-body">
          <h3>{data.psychologicalFlexibility.title}</h3>
          <p>{data.psychologicalFlexibility.description}</p>
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-header">
          <h3 className="card-title">Six Core Processes of ACT</h3>
        </div>
        <div className="card-body">
          {data.sixCoreProcesses.map((process, index) => (
            <div key={index} className="mb-6">
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                <span style={{ fontSize: 'var(--font-size-2xl)' }} role="img" aria-label={process.name}>
                  {process.icon}
                </span>
                <h4 style={{ margin: 0 }}>{process.name}</h4>
              </div>
              <p>{process.description}</p>
              <p style={{ fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-2)' }}>
                <strong>Practices:</strong>
              </p>
              <ul style={{ paddingLeft: 'var(--space-6)' }}>
                {process.practices.map((practice, i) => (
                  <li key={i} style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-1)' }}>
                    {practice}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-body">
          <h3>{data.researchEvidence.title}</h3>
          <p>{data.researchEvidence.summary}</p>
          <p style={{ marginTop: 'var(--space-4)' }}><strong>Effective for:</strong></p>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            {data.researchEvidence.conditions.map((condition, i) => (
              <li key={i} style={{ marginBottom: 'var(--space-1)' }}>{condition}</li>
            ))}
          </ul>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-secondary)', marginTop: 'var(--space-4)' }}>
            {data.researchEvidence.source}
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <h3>{data.howACTDiffers.title}</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            {data.howACTDiffers.points.map((point, i) => (
              <li key={i} style={{ marginBottom: 'var(--space-2)' }}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// Why ACT Matrix Component  
function WhyACTMatrix() {
  if (typeof ContentData === 'undefined' || !ContentData.whyACTMatrix) {
    return <div className="card"><div className="card-body">Loading...</div></div>;
  }

  const data = ContentData.whyACTMatrix;

  return (
    <div>
      <div className="card mb-6">
        <div className="card-body">
          <h3>{data.title}</h3>
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-body">
          <h3>{data.origin.title}</h3>
          <p>{data.origin.description}</p>
          <p style={{ marginTop: 'var(--space-3)' }}>
            <strong>Developers:</strong> {data.origin.developers.join(', ')}
          </p>
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-body">
          <h3>{data.twoKeyDiscriminations.title}</h3>
          <p>{data.twoKeyDiscriminations.description}</p>
          
          <div style={{ marginTop: 'var(--space-6)' }}>
            <h4>{data.twoKeyDiscriminations.discrimination1.name}</h4>
            <p>{data.twoKeyDiscriminations.discrimination1.description}</p>
            <p style={{ fontSize: 'var(--font-size-sm)', fontStyle: 'italic', marginTop: 'var(--space-2)' }}>
              {data.twoKeyDiscriminations.discrimination1.purpose}
            </p>
          </div>

          <div style={{ marginTop: 'var(--space-6)' }}>
            <h4>{data.twoKeyDiscriminations.discrimination2.name}</h4>
            <p>{data.twoKeyDiscriminations.discrimination2.description}</p>
            <p style={{ fontSize: 'var(--font-size-sm)', fontStyle: 'italic', marginTop: 'var(--space-2)' }}>
              {data.twoKeyDiscriminations.discrimination2.purpose}
            </p>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-body">
          <h3>{data.purpose.title}</h3>
          <p>{data.purpose.description}</p>
          <p style={{ marginTop: 'var(--space-4)' }}><strong>Benefits:</strong></p>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            {data.purpose.benefits.map((benefit, i) => (
              <li key={i} style={{ marginBottom: 'var(--space-2)' }}>{benefit}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-body">
          <h3>{data.whenToUse.title}</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            {data.whenToUse.scenarios.map((scenario, i) => (
              <li key={i} style={{ marginBottom: 'var(--space-2)' }}>{scenario}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <h3>{data.clinicalApplication.title}</h3>
          <p>{data.clinicalApplication.description}</p>
        </div>
      </div>
    </div>
  );
}

// Case Studies Component
function CaseStudies({ setShowModal, setModalContent }) {
  if (typeof ContentData === 'undefined' || !ContentData.caseStudies) {
    return <div className="card"><div className="card-body">Loading...</div></div>;
  }

  const caseStudies = ContentData.caseStudies;

  return (
    <div>
      <div className="card mb-6">
        <div className="card-body">
          <h3>Clinical Case Studies</h3>
          <p>
            Explore real-world examples of how the ACT Matrix is used in therapy. These case studies 
            demonstrate the practical application of ACT principles across different presenting problems.
          </p>
        </div>
      </div>

      {caseStudies.map((caseStudy, index) => (
        <div key={caseStudy.id} className="card mb-6">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <span style={{ fontSize: 'var(--font-size-3xl)' }} role="img" aria-label={caseStudy.category}>
                {caseStudy.icon}
              </span>
              <div>
                <h3 className="card-title" style={{ marginBottom: 'var(--space-1)' }}>{caseStudy.title}</h3>
                <p className="card-subtitle">{caseStudy.category}</p>
              </div>
            </div>
          </div>
          <div className="card-body">
            <p>{caseStudy.background.description}</p>
            <button
              className="btn btn-primary mt-4"
              onClick={() => {
                setModalContent({ type: 'case-study', data: caseStudy });
                setShowModal(true);
              }}
            >
              Read Full Case Study
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// Guided Exercises Component
function GuidedExercises({ setShowModal, setModalContent }) {
  if (typeof ContentData === 'undefined' || !ContentData.guidedExercises) {
    return <div className="card"><div className="card-body">Loading...</div></div>;
  }

  const exercises = ContentData.guidedExercises;

  return (
    <div>
      <div className="card mb-6">
        <div className="card-body">
          <h3>Guided Exercises</h3>
          <p>
            These evidence-based exercises will help you develop psychological flexibility, clarify your values, 
            and practice mindfulness. Take your time with each exercise and notice what you discover.
          </p>
        </div>
      </div>

      {exercises.map((exercise, index) => (
        <div key={exercise.id} className="card mb-6">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <span style={{ fontSize: 'var(--font-size-3xl)' }} role="img" aria-label={exercise.title}>
                {exercise.icon}
              </span>
              <div>
                <h3 className="card-title" style={{ marginBottom: 'var(--space-1)' }}>{exercise.title}</h3>
                <p className="card-subtitle">
                  {exercise.duration} • {exercise.difficulty}
                </p>
              </div>
            </div>
          </div>
          <div className="card-body">
            <p>{exercise.introduction.description}</p>
            <button
              className="btn btn-primary mt-4"
              onClick={() => {
                setModalContent({ type: 'exercise', data: exercise });
                setShowModal(true);
              }}
            >
              Start Exercise
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// Analytics View Component
function AnalyticsView({ matrixData, sessions }) {
  const [selectedChart, setSelectedChart] = useState('overview');

  useEffect(() => {
    if (selectedChart === 'overview') {
      renderOverviewCharts();
    } else if (selectedChart === 'progress') {
      renderProgressCharts();
    }
  }, [selectedChart, matrixData, sessions]);

  const renderOverviewCharts = () => {
    // Toward vs Away
    if (AnalyticsManager) {
      AnalyticsManager.createTowardAwayChart('toward-away-chart', {
        toward: matrixData.toward.length,
        away: matrixData.away.length
      });

      // Quadrant distribution
      AnalyticsManager.createQuadrantDistributionChart('quadrant-dist-chart', {
        away: matrixData.away.length,
        toward: matrixData.toward.length,
        inner: matrixData.inner.length,
        values: matrixData.values.length
      });
    }
  };

  const renderProgressCharts = () => {
    if (AnalyticsManager && sessions.length > 0) {
      AnalyticsManager.createValuesEngagementChart('progress-chart', sessions);
    }
  };

  const weeklySummary = AnalyticsManager ? AnalyticsManager.calculateWeeklySummary(sessions) : null;
  const suggestions = AnalyticsManager ? AnalyticsManager.generateSuggestedNextSteps({
    toward: matrixData.toward.length,
    away: matrixData.away.length,
    inner: matrixData.inner.length,
    values: matrixData.values.length
  }) : [];

  return (
    <div role="tabpanel" id="analytics-panel">
      <div className="card mb-6">
        <div className="card-header">
          <h2 className="card-title">Session Analytics</h2>
          <p className="card-subtitle">Track your progress and patterns</p>
        </div>
      </div>

      {weeklySummary && (
        <div className="card mb-6">
          <div className="card-body">
            <h3>Weekly Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
              <div>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-secondary)' }}>Sessions</p>
                <p style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)' }}>
                  {weeklySummary.thisWeek.sessions}
                </p>
                <p style={{ fontSize: 'var(--font-size-sm)' }}>
                  {weeklySummary.trends.sessions === 'improving' && '📈 Improving'}
                  {weeklySummary.trends.sessions === 'stable' && '➡️ Stable'}
                  {weeklySummary.trends.sessions === 'declining' && '📉 Declining'}
                </p>
              </div>
              <div>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-secondary)' }}>Toward Moves</p>
                <p style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-toward)' }}>
                  {weeklySummary.thisWeek.towardMoves}
                </p>
              </div>
              <div>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-secondary)' }}>Away Moves</p>
                <p style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-away)' }}>
                  {weeklySummary.thisWeek.awayMoves}
                </p>
              </div>
              <div>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-secondary)' }}>Values Engagement</p>
                <p style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-values)' }}>
                  {weeklySummary.thisWeek.valuesEngagement}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="nav-tabs mb-6">
        <button
          className={`nav-tab ${selectedChart === 'overview' ? 'active' : ''}`}
          onClick={() => setSelectedChart('overview')}
        >
          Overview
        </button>
        <button
          className={`nav-tab ${selectedChart === 'progress' ? 'active' : ''}`}
          onClick={() => setSelectedChart('progress')}
        >
          Progress Over Time
        </button>
      </div>

      {selectedChart === 'overview' && (
        <div>
          <div className="chart-container mb-6">
            <h3 className="chart-title">Toward vs Away Balance</h3>
            <div className="chart-wrapper">
              <canvas id="toward-away-chart"></canvas>
            </div>
          </div>

          <div className="chart-container mb-6">
            <h3 className="chart-title">Quadrant Distribution</h3>
            <div className="chart-wrapper">
              <canvas id="quadrant-dist-chart"></canvas>
            </div>
          </div>
        </div>
      )}

      {selectedChart === 'progress' && (
        <div>
          {sessions.length > 0 ? (
            <div className="chart-container mb-6">
              <h3 className="chart-title">Progress Over Time</h3>
              <div className="chart-wrapper">
                <canvas id="progress-chart"></canvas>
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="card-body text-center">
                <p>No session data yet. Save your first session to see progress over time.</p>
              </div>
            </div>
          )}
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Suggested Next Steps</h3>
          </div>
          <div className="card-body">
            {suggestions.map((suggestion, index) => (
              <div key={index} className={`alert alert-${suggestion.type} mb-4`}>
                <h4 style={{ marginBottom: 'var(--space-2)' }}>{suggestion.title}</h4>
                <p style={{ marginBottom: 'var(--space-2)' }}>{suggestion.message}</p>
                <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)' }}>
                  <strong>Action:</strong> {suggestion.action}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Settings View Component
function SettingsView({ exportData, importData, darkMode, setDarkMode }) {
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('gpt-3.5-turbo');
  const [connectionStatus, setConnectionStatus] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (OpenAIClient) {
      const status = OpenAIClient.getStatus();
      setConnectionStatus(status);
      setSelectedModel(status.model);
    }
  }, []);

  const handleSaveAPIKey = async () => {
    if (OpenAIClient) {
      const result = OpenAIClient.saveAPIKey(apiKey);
      if (result.success) {
        const validation = await OpenAIClient.validateConnection();
        setConnectionStatus(OpenAIClient.getStatus());
        alert(validation.message);
        if (validation.success) {
          setApiKey('');
        }
      } else {
        alert(result.message);
      }
    }
  };

  const handleRemoveAPIKey = () => {
    if (confirm('Remove API key? AI features will be disabled.')) {
      if (OpenAIClient) {
        OpenAIClient.removeAPIKey();
        setConnectionStatus(OpenAIClient.getStatus());
        alert('API key removed');
      }
    }
  };

  const handleModelChange = (model) => {
    if (OpenAIClient) {
      OpenAIClient.saveModel(model);
      setSelectedModel(model);
    }
  };

  return (
    <div role="tabpanel" id="settings-panel">
      <div className="card mb-6">
        <div className="card-header">
          <h2 className="card-title">Settings</h2>
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-header">
          <h3 className="card-title">OpenAI API Configuration</h3>
        </div>
        <div className="card-body">
          <p className="mb-4">
            Connect your OpenAI API key to enable AI-powered features like probing questions, 
            session summaries, and chat assistance. Your key is stored locally and never sent to our servers.
          </p>

          {connectionStatus && (
            <div className={`alert alert-${connectionStatus.connected ? 'success' : 'info'} mb-4`}>
              <strong>Status:</strong> {connectionStatus.connected ? '✅ Connected' : '⚠️ Not Connected'}
              {connectionStatus.hasKey && !connectionStatus.connected && ' (Key saved but not validated)'}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="api-key" className="form-label">OpenAI API Key</label>
            <input
              id="api-key"
              type="password"
              className="form-input"
              placeholder="sk-..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <p className="form-help">
              Get your API key from <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer">OpenAI Platform</a>
            </p>
          </div>

          <div className="button-group">
            <button className="btn btn-primary" onClick={handleSaveAPIKey}>
              Save & Validate Key
            </button>
            {connectionStatus?.hasKey && (
              <button className="btn btn-danger" onClick={handleRemoveAPIKey}>
                Remove Key
              </button>
            )}
          </div>

          {connectionStatus?.connected && (
            <div className="form-group mt-6">
              <label htmlFor="model-select" className="form-label">Model Selection</label>
              <select
                id="model-select"
                className="form-select"
                value={selectedModel}
                onChange={(e) => handleModelChange(e.target.value)}
              >
                {OpenAIClient.getAvailableModels().map(model => (
                  <option key={model.id} value={model.id}>
                    {model.name} - {model.description}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-header">
          <h3 className="card-title">Appearance</h3>
        </div>
        <div className="card-body">
          <div className="form-group">
            <label className="form-label">Theme</label>
            <div className="button-group">
              <button
                className={`btn ${!darkMode ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setDarkMode(false)}
              >
                ☀️ Light Mode
              </button>
              <button
                className={`btn ${darkMode ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setDarkMode(true)}
              >
                🌙 Dark Mode
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-header">
          <h3 className="card-title">Data Management</h3>
        </div>
        <div className="card-body">
          <p className="mb-4">
            Export your data for backup or import previously saved data. All data is stored locally in your browser.
          </p>
          
          <div className="button-group">
            <button className="btn btn-primary" onClick={exportData}>
              📥 Export Data
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              📤 Import Data
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              style={{ display: 'none' }}
              onChange={importData}
            />
          </div>

          <div className="alert alert-warning mt-4">
            <strong>Privacy Notice:</strong> All your data is stored locally in your browser. 
            Nothing is sent to external servers except OpenAI API calls if you configure an API key.
          </div>
        </div>
      </div>
    </div>
  );
}

// Modal Component
function Modal({ content, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!content) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>

        {content.type === 'summary' && <SummaryModal data={content.data} />}
        {content.type === 'case-study' && <CaseStudyModal data={content.data} />}
        {content.type === 'exercise' && <ExerciseModal data={content.data} />}
      </div>
    </div>
  );
}

// Summary Modal
function SummaryModal({ data }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateSummary();
  }, []);

  const generateSummary = async () => {
    setLoading(true);
    if (OpenAIClient) {
      const result = await OpenAIClient.generateSessionSummary(data);
      setSummary(result);
    }
    setLoading(false);
  };

  const handleExportPDF = () => {
    if (PDFExportManager) {
      const success = PDFExportManager.exportClientPDF(
        { date: new Date().toISOString(), notes: summary?.summary || '' },
        data
      );
      if (success) {
        alert('PDF exported successfully!');
      } else {
        alert('Error exporting PDF. Please try again.');
      }
    }
  };

  return (
    <div>
      <div className="modal-header">
        <h2 className="modal-title">Session Summary</h2>
      </div>
      <div className="modal-body">
        {loading ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
            <div className="loading"></div>
            <p style={{ marginTop: 'var(--space-4)' }}>Generating summary...</p>
          </div>
        ) : summary ? (
          <div>
            <div className="alert alert-info mb-4">
              <strong>Source:</strong> {summary.source === 'ai' ? 'AI-Generated' : 'Template-Based'}
            </div>
            <div style={{ whiteSpace: 'pre-wrap' }}>{summary.summary}</div>
          </div>
        ) : (
          <p>Unable to generate summary.</p>
        )}
      </div>
      <div className="modal-footer">
        <button className="btn btn-primary" onClick={handleExportPDF}>
          📄 Export as PDF
        </button>
      </div>
    </div>
  );
}

// Case Study Modal
function CaseStudyModal({ data }) {
  return (
    <div>
      <div className="modal-header">
        <h2 className="modal-title">{data.title}</h2>
      </div>
      <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
        <h3>{data.background.title}</h3>
        <p>{data.background.description}</p>

        <h3 className="mt-6">{data.presentingProblem.title}</h3>
        <ul style={{ paddingLeft: 'var(--space-6)' }}>
          {data.presentingProblem.issues.map((issue, i) => (
            <li key={i}>{issue}</li>
          ))}
        </ul>

        <h3 className="mt-6">{data.initialMatrix.title}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
          <div>
            <h4>Away Moves:</h4>
            <ul style={{ paddingLeft: 'var(--space-4)', fontSize: 'var(--font-size-sm)' }}>
              {data.initialMatrix.awayMoves.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Toward Moves:</h4>
            <ul style={{ paddingLeft: 'var(--space-4)', fontSize: 'var(--font-size-sm)' }}>
              {data.initialMatrix.towardMoves.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Inner Obstacles:</h4>
            <ul style={{ paddingLeft: 'var(--space-4)', fontSize: 'var(--font-size-sm)' }}>
              {data.initialMatrix.innerObstacles.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Values:</h4>
            <ul style={{ paddingLeft: 'var(--space-4)', fontSize: 'var(--font-size-sm)' }}>
              {data.initialMatrix.values.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-6">{data.therapeuticProcess.title}</h3>
        {data.therapeuticProcess.sessions.map((session, i) => (
          <div key={i} className="mb-4">
            <h4>{session.phase}</h4>
            <p style={{ fontSize: 'var(--font-size-sm)' }}>{session.focus}</p>
          </div>
        ))}

        <h3 className="mt-6">{data.outcomes.title}</h3>
        <ul style={{ paddingLeft: 'var(--space-6)' }}>
          {data.outcomes.results.map((result, i) => (
            <li key={i}>{result}</li>
          ))}
        </ul>
        {data.outcomes.quote && (
          <blockquote style={{ 
            fontStyle: 'italic', 
            padding: 'var(--space-4)', 
            background: 'var(--theme-bg-tertiary)', 
            borderLeft: '4px solid var(--color-primary)',
            marginTop: 'var(--space-4)'
          }}>
            "{data.outcomes.quote}"
          </blockquote>
        )}

        <h3 className="mt-6">{data.lessonsLearned.title}</h3>
        <ul style={{ paddingLeft: 'var(--space-6)' }}>
          {data.lessonsLearned.points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>

        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-secondary)', marginTop: 'var(--space-6)' }}>
          {data.source}
        </p>
      </div>
    </div>
  );
}

// Exercise Modal
function ExerciseModal({ data }) {
  return (
    <div>
      <div className="modal-header">
        <h2 className="modal-title">{data.title}</h2>
      </div>
      <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
        <div className="alert alert-info mb-4">
          <strong>Duration:</strong> {data.duration} | <strong>Difficulty:</strong> {data.difficulty}
        </div>

        <h3>{data.introduction.title}</h3>
        <p>{data.introduction.description}</p>

        {data.benefits && (
          <div className="mt-6">
            <h4>Benefits:</h4>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              {data.benefits.map((benefit, i) => (
                <li key={i}>{benefit}</li>
              ))}
            </ul>
          </div>
        )}

        <h3 className="mt-6">Steps:</h3>
        {data.steps.map((step, i) => (
          <div key={i} className="mb-6">
            <h4>Step {step.step}: {step.title}</h4>
            <p>{step.instruction}</p>
            {step.examples && (
              <ul style={{ paddingLeft: 'var(--space-6)', fontSize: 'var(--font-size-sm)' }}>
                {step.examples.map((example, j) => (
                  <li key={j}>{example}</li>
                ))}
              </ul>
            )}
            {step.tip && (
              <p style={{ fontSize: 'var(--font-size-sm)', fontStyle: 'italic', marginTop: 'var(--space-2)' }}>
                💡 {step.tip}
              </p>
            )}
            {step.note && (
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-secondary)', marginTop: 'var(--space-2)' }}>
                Note: {step.note}
              </p>
            )}
          </div>
        ))}

        {data.reflectionPrompts && (
          <div className="mt-6">
            <h4>Reflection Prompts:</h4>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              {data.reflectionPrompts.map((prompt, i) => (
                <li key={i}>{prompt}</li>
              ))}
            </ul>
          </div>
        )}

        {data.integration && (
          <div className="alert alert-success mt-6">
            <h4>{data.integration.title}</h4>
            <p>{data.integration.description}</p>
          </div>
        )}

        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-secondary)', marginTop: 'var(--space-6)' }}>
          {data.source}
        </p>
      </div>
    </div>
  );
}

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
'''
    
    with open('final/js/app.js', 'w', encoding='utf-8') as f:
        f.write(content)
    print("✓ Created comprehensive app.js")

if __name__ == '__main__':
    create_main_app()
