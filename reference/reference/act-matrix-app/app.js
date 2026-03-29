// ACT Matrix Application - Main JavaScript
(function() {
    'use strict';
    
    const { useState, useEffect, useCallback } = React;

    // Data Storage Manager
    const StorageManager = {
        saveData(key, data) {
            try {
                localStorage.setItem(key, JSON.stringify(data));
                return true;
            } catch (error) {
                console.error('Error saving data:', error);
                return false;
            }
        },
        
        loadData(key, defaultValue = null) {
            try {
                const data = localStorage.getItem(key);
                return data ? JSON.parse(data) : defaultValue;
            } catch (error) {
                console.error('Error loading data:', error);
                return defaultValue;
            }
        },
        
        exportData() {
            const data = {
                sessions: this.loadData('act_sessions', []),
                values: this.loadData('act_values', []),
                matrixItems: this.loadData('act_matrix_items', {}),
                homework: this.loadData('act_homework', []),
                exportDate: new Date().toISOString()
            };
            
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `act-matrix-backup-${new Date().toISOString().split('T')[0]}.json`;
            a.click();
            URL.revokeObjectURL(url);
        },
        
        importData(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const data = JSON.parse(e.target.result);
                        if (data.sessions) this.saveData('act_sessions', data.sessions);
                        if (data.values) this.saveData('act_values', data.values);
                        if (data.matrixItems) this.saveData('act_matrix_items', data.matrixItems);
                        if (data.homework) this.saveData('act_homework', data.homework);
                        resolve(data);
                    } catch (error) {
                        reject(error);
                    }
                };
                reader.readAsText(file);
            });
        }
    };

    // Matrix Diagram Component
    function MatrixDiagram({ items, onItemClick }) {
        return React.createElement('div', { className: 'matrix-container' },
            React.createElement('div', { className: 'card-header' },
                React.createElement('div', null,
                    React.createElement('h2', { className: 'card-title' }, 'ACT Matrix'),
                    React.createElement('p', { className: 'card-subtitle' }, 
                        'Notice the difference between your five-senses and mental experiencing, and between moving toward and away')
                )
            ),
            React.createElement('div', { className: 'matrix-diagram' },
                // Matrix axes and labels
                React.createElement('div', { className: 'matrix-label top' }, 'Observable Behavior'),
                React.createElement('div', { className: 'matrix-label bottom' }, 'Inner Experience'),
                React.createElement('div', { className: 'matrix-label left' }, 'Away'),
                React.createElement('div', { className: 'matrix-label right' }, 'Toward'),
                React.createElement('div', { className: 'matrix-center' }, 'Me\nNoticing'),
                
                // Lines
                React.createElement('div', { className: 'matrix-lines' },
                    React.createElement('div', { className: 'matrix-vertical-line' }),
                    React.createElement('div', { className: 'matrix-horizontal-line' })
                ),
                
                // Quadrants
                React.createElement('div', { className: 'quadrant q1' },
                    React.createElement('div', { className: 'quadrant-title' }, 'Away Moves (Observable)'),
                    (items.q1 || []).map((item, idx) =>
                        React.createElement('div', { 
                            key: idx, 
                            className: 'matrix-item away',
                            onClick: () => onItemClick && onItemClick('q1', idx)
                        }, item)
                    )
                ),
                
                React.createElement('div', { className: 'quadrant q2' },
                    React.createElement('div', { className: 'quadrant-title' }, 'Toward Moves (Observable)'),
                    (items.q2 || []).map((item, idx) =>
                        React.createElement('div', { 
                            key: idx, 
                            className: 'matrix-item toward',
                            onClick: () => onItemClick && onItemClick('q2', idx)
                        }, item)
                    )
                ),
                
                React.createElement('div', { className: 'quadrant q3' },
                    React.createElement('div', { className: 'quadrant-title' }, 'Inner Obstacles / Hooks'),
                    (items.q3 || []).map((item, idx) =>
                        React.createElement('div', { 
                            key: idx, 
                            className: 'matrix-item away',
                            onClick: () => onItemClick && onItemClick('q3', idx)
                        }, item)
                    )
                ),
                
                React.createElement('div', { className: 'quadrant q4' },
                    React.createElement('div', { className: 'quadrant-title' }, 'Who/What is Important'),
                    (items.q4 || []).map((item, idx) =>
                        React.createElement('div', { 
                            key: idx, 
                            className: 'matrix-item toward',
                            onClick: () => onItemClick && onItemClick('q4', idx)
                        }, item)
                    )
                )
            )
        );
    }

    // Session Form Component
    function SessionForm({ onSubmit, onCancel, initialData }) {
        const [formData, setFormData] = useState({
            date: initialData?.date || new Date().toISOString().split('T')[0],
            q1Items: initialData?.q1Items || [],
            q2Items: initialData?.q2Items || [],
            q3Items: initialData?.q3Items || [],
            q4Items: initialData?.q4Items || [],
            notes: initialData?.notes || '',
            towardMoves: initialData?.towardMoves || 0,
            awayMoves: initialData?.awayMoves || 0,
            flexibility: initialData?.flexibility || 5,
            ...initialData
        });

        const [newItem, setNewItem] = useState({ q1: '', q2: '', q3: '', q4: '' });

        const handleAddItem = (quadrant) => {
            if (newItem[quadrant].trim()) {
                setFormData(prev => ({
                    ...prev,
                    [`${quadrant}Items`]: [...(prev[`${quadrant}Items`] || []), newItem[quadrant].trim()]
                }));
                setNewItem(prev => ({ ...prev, [quadrant]: '' }));
            }
        };

        const handleRemoveItem = (quadrant, index) => {
            setFormData(prev => ({
                ...prev,
                [`${quadrant}Items`]: prev[`${quadrant}Items`].filter((_, i) => i !== index)
            }));
        };

        const handleSubmit = (e) => {
            e.preventDefault();
            onSubmit(formData);
        };

        return React.createElement('form', { onSubmit: handleSubmit, className: 'session-form' },
            React.createElement('div', { className: 'form-group' },
                React.createElement('label', { className: 'form-label' }, 'Session Date'),
                React.createElement('input', {
                    type: 'date',
                    className: 'form-input',
                    value: formData.date,
                    onChange: (e) => setFormData(prev => ({ ...prev, date: e.target.value })),
                    required: true
                })
            ),

            // Quadrant inputs
            ['q1', 'q2', 'q3', 'q4'].map(q => {
                const labels = {
                    q1: 'Away Moves (Observable Behaviors)',
                    q2: 'Toward Moves (Observable Behaviors)',
                    q3: 'Inner Obstacles / Hooks',
                    q4: 'Who/What is Important'
                };
                
                return React.createElement('div', { key: q, className: 'form-group' },
                    React.createElement('label', { className: 'form-label' }, labels[q]),
                    React.createElement('div', { className: 'flex gap-2' },
                        React.createElement('input', {
                            type: 'text',
                            className: 'form-input',
                            value: newItem[q],
                            onChange: (e) => setNewItem(prev => ({ ...prev, [q]: e.target.value })),
                            placeholder: `Add ${labels[q].toLowerCase()}...`,
                            onKeyPress: (e) => e.key === 'Enter' && (e.preventDefault(), handleAddItem(q))
                        }),
                        React.createElement('button', {
                            type: 'button',
                            className: 'btn btn-primary',
                            onClick: () => handleAddItem(q)
                        }, 'Add')
                    ),
                    React.createElement('div', { className: 'mt-1' },
                        (formData[`${q}Items`] || []).map((item, idx) =>
                            React.createElement('div', { 
                                key: idx, 
                                className: `matrix-item ${q === 'q2' || q === 'q4' ? 'toward' : 'away'} mt-1 flex-between`
                            },
                                React.createElement('span', null, item),
                                React.createElement('button', {
                                    type: 'button',
                                    className: 'btn btn-danger',
                                    style: { padding: '0.25rem 0.5rem', fontSize: '0.8rem' },
                                    onClick: () => handleRemoveItem(q, idx)
                                }, '×')
                            )
                        )
                    )
                );
            }),

            React.createElement('div', { className: 'form-group' },
                React.createElement('label', { className: 'form-label' }, 'Psychological Flexibility (1-10)'),
                React.createElement('input', {
                    type: 'range',
                    min: '1',
                    max: '10',
                    className: 'form-input',
                    value: formData.flexibility,
                    onChange: (e) => setFormData(prev => ({ ...prev, flexibility: parseInt(e.target.value) }))
                }),
                React.createElement('div', { className: 'text-center' }, formData.flexibility)
            ),

            React.createElement('div', { className: 'form-group' },
                React.createElement('label', { className: 'form-label' }, 'Session Notes'),
                React.createElement('textarea', {
                    className: 'form-textarea',
                    value: formData.notes,
                    onChange: (e) => setFormData(prev => ({ ...prev, notes: e.target.value })),
                    placeholder: 'Reflections, insights, homework assignments...'
                })
            ),

            React.createElement('div', { className: 'modal-footer' },
                React.createElement('button', { 
                    type: 'button', 
                    className: 'btn btn-secondary',
                    onClick: onCancel 
                }, 'Cancel'),
                React.createElement('button', { 
                    type: 'submit', 
                    className: 'btn btn-primary' 
                }, 'Save Session')
            )
        );
    }

    // Sessions Tab Component
    function SessionsTab({ sessions, onNewSession, onSelectSession }) {
        return React.createElement('div', null,
            React.createElement('div', { className: 'card' },
                React.createElement('div', { className: 'card-header' },
                    React.createElement('div', null,
                        React.createElement('h2', { className: 'card-title' }, 'Therapy Sessions'),
                        React.createElement('p', { className: 'card-subtitle' }, 
                            `${sessions.length} sessions recorded`)
                    ),
                    React.createElement('button', {
                        className: 'btn btn-primary',
                        onClick: onNewSession
                    }, '+ New Session')
                ),
                
                React.createElement('div', { className: 'session-list' },
                    sessions.length === 0 
                        ? React.createElement('p', { className: 'text-center', style: { color: 'var(--text-secondary)' } },
                            'No sessions yet. Click "New Session" to get started.')
                        : sessions.map((session, idx) =>
                            React.createElement('div', {
                                key: idx,
                                className: 'session-card',
                                onClick: () => onSelectSession(session, idx)
                            },
                                React.createElement('div', { className: 'session-header' },
                                    React.createElement('span', { className: 'session-date' }, 
                                        new Date(session.date).toLocaleDateString()),
                                    React.createElement('span', { className: 'session-number' }, 
                                        `Session ${idx + 1}`)
                                ),
                                React.createElement('div', { className: 'session-summary' },
                                    `Flexibility: ${session.flexibility}/10 • `,
                                    `${(session.q2Items || []).length} toward moves • `,
                                    `${(session.q1Items || []).length} away moves`
                                )
                            )
                        )
                )
            )
        );
    }

    // Progress Tab Component
    function ProgressTab({ sessions }) {
        const canvasRef = React.useRef(null);
        const chartRef = React.useRef(null);

        useEffect(() => {
            if (!canvasRef.current || sessions.length === 0) return;

            // Destroy existing chart
            if (chartRef.current) {
                chartRef.current.destroy();
            }

            const ctx = canvasRef.current.getContext('2d');
            const dates = sessions.map(s => new Date(s.date).toLocaleDateString());
            const flexibility = sessions.map(s => s.flexibility);

            chartRef.current = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: dates,
                    datasets: [{
                        label: 'Psychological Flexibility',
                        data: flexibility,
                        borderColor: 'rgb(74, 144, 226)',
                        backgroundColor: 'rgba(74, 144, 226, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top'
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 10,
                            title: {
                                display: true,
                                text: 'Flexibility Score'
                            }
                        }
                    }
                }
            });

            return () => {
                if (chartRef.current) {
                    chartRef.current.destroy();
                }
            };
        }, [sessions]);

        const avgFlexibility = sessions.length > 0 
            ? (sessions.reduce((sum, s) => sum + s.flexibility, 0) / sessions.length).toFixed(1)
            : 0;
        
        const totalToward = sessions.reduce((sum, s) => sum + (s.q2Items || []).length, 0);
        const totalAway = sessions.reduce((sum, s) => sum + (s.q1Items || []).length, 0);

        return React.createElement('div', null,
            React.createElement('div', { className: 'stats-grid' },
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value' }, sessions.length),
                    React.createElement('div', { className: 'stat-label' }, 'Total Sessions')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value' }, avgFlexibility),
                    React.createElement('div', { className: 'stat-label' }, 'Avg Flexibility')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value' }, totalToward),
                    React.createElement('div', { className: 'stat-label' }, 'Toward Moves')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value' }, totalAway),
                    React.createElement('div', { className: 'stat-label' }, 'Away Moves')
                )
            ),
            
            React.createElement('div', { className: 'card' },
                React.createElement('h2', { className: 'card-title' }, 'Flexibility Over Time'),
                React.createElement('div', { className: 'chart-container' },
                    React.createElement('canvas', { ref: canvasRef })
                )
            )
        );
    }

    // Main App Component
    function App() {
        const [activeTab, setActiveTab] = useState('matrix');
        const [sessions, setSessions] = useState([]);
        const [currentMatrix, setCurrentMatrix] = useState({});
        const [showSessionForm, setShowSessionForm] = useState(false);
        const [selectedSession, setSelectedSession] = useState(null);

        useEffect(() => {
            const loadedSessions = StorageManager.loadData('act_sessions', []);
            setSessions(loadedSessions);
            const loadedMatrix = StorageManager.loadData('act_matrix_items', {});
            setCurrentMatrix(loadedMatrix);
        }, []);

        const saveSession = (sessionData) => {
            const newSessions = [...sessions, { ...sessionData, id: Date.now() }];
            setSessions(newSessions);
            StorageManager.saveData('act_sessions', newSessions);
            setShowSessionForm(false);
        };

        const handleExport = () => {
            StorageManager.exportData();
        };

        const tabs = [
            { id: 'matrix', label: 'Matrix' },
            { id: 'sessions', label: 'Sessions' },
            { id: 'progress', label: 'Progress' },
            { id: 'resources', label: 'Resources' }
        ];

        return React.createElement('div', { className: 'app-container' },
            React.createElement('header', { className: 'app-header' },
                React.createElement('h1', null, 'ACT Matrix'),
                React.createElement('p', null, 'Psychological Flexibility Training for Valued Living')
            ),

            React.createElement('nav', { className: 'nav-tabs' },
                tabs.map(tab =>
                    React.createElement('button', {
                        key: tab.id,
                        className: `nav-tab ${activeTab === tab.id ? 'active' : ''}`,
                        onClick: () => setActiveTab(tab.id)
                    }, tab.label)
                )
            ),

            React.createElement('main', { className: 'main-content' },
                activeTab === 'matrix' && React.createElement(MatrixDiagram, { 
                    items: currentMatrix 
                }),
                
                activeTab === 'sessions' && React.createElement(SessionsTab, {
                    sessions,
                    onNewSession: () => setShowSessionForm(true),
                    onSelectSession: (session) => setSelectedSession(session)
                }),
                
                activeTab === 'progress' && React.createElement(ProgressTab, { sessions }),
                
                activeTab === 'resources' && React.createElement('div', { className: 'card' },
                    React.createElement('h2', { className: 'card-title' }, 'ACT Resources'),
                    React.createElement('div', { className: 'mb-2' },
                        React.createElement('h3', null, 'Understanding the Matrix'),
                        React.createElement('p', null, 
                            'The ACT Matrix is a simple diagram that helps you notice two key differences:'),
                        React.createElement('ul', null,
                            React.createElement('li', null, 
                                'The difference between five-senses experiencing and mental experiencing'),
                            React.createElement('li', null, 
                                'The difference between moving toward who/what is important and moving away from unwanted internal experiences')
                        )
                    ),
                    React.createElement('div', { className: 'flex gap-2' },
                        React.createElement('button', {
                            className: 'btn btn-primary',
                            onClick: handleExport
                        }, 'Export Data'),
                        React.createElement('button', {
                            className: 'btn btn-secondary',
                            onClick: () => {
                                if (confirm('This will clear all data. Are you sure?')) {
                                    localStorage.clear();
                                    setSessions([]);
                                    setCurrentMatrix({});
                                }
                            }
                        }, 'Clear All Data')
                    )
                )
            ),

            showSessionForm && React.createElement('div', { className: 'modal-overlay' },
                React.createElement('div', { className: 'modal' },
                    React.createElement('div', { className: 'modal-header' },
                        React.createElement('h2', { className: 'modal-title' }, 'New Session')
                    ),
                    React.createElement('div', { className: 'modal-body' },
                        React.createElement(SessionForm, {
                            onSubmit: saveSession,
                            onCancel: () => setShowSessionForm(false)
                        })
                    )
                )
            )
        );
    }

    // Initialize the app
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(React.createElement(App));
})();
