// ACT Matrix Application - Main Application Component
(function() {
    'use strict';
    
    /* global React, ReactDOM */
    const { useState, useEffect } = React;
    const e = React.createElement;

    // ============================================================================
    // Main Application Component
    // ============================================================================
    function App() {
        // State Management
        const [currentView, setCurrentView] = useState('landing');
        const [theme, setTheme] = useState(() => {
            return localStorage.getItem('act_theme') || 'light';
        });
        const [settings, setSettings] = useState(() => {
            const saved = localStorage.getItem('act_settings');
            return saved ? JSON.parse(saved) : {
                notifications: true,
                autoSave: true,
                showTips: true
            };
        });

        // Theme Effect
        useEffect(() => {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('act_theme', theme);
        }, [theme]);

        // Settings Effect
        useEffect(() => {
            localStorage.setItem('act_settings', JSON.stringify(settings));
        }, [settings]);

        // Toggle Theme
        const toggleTheme = () => {
            setTheme(prev => prev === 'light' ? 'dark' : 'light');
        };

        // Update Settings
        const updateSettings = (key, value) => {
            setSettings(prev => ({
                ...prev,
                [key]: value
            }));
        };

        // Navigation Handler
        const navigateTo = (view) => {
            setCurrentView(view);
            window.scrollTo(0, 0);
        };

        // Render Current View
        const renderView = () => {
            switch (currentView) {
                case 'landing':
                    return e(LandingView, { onNavigate: navigateTo });
                case 'matrix':
                    return window.MatrixView ? e(window.MatrixView, { onNavigate: navigateTo }) : e(LandingView, { onNavigate: navigateTo });
                case 'charts':
                    return window.ChartsView ? e(window.ChartsView, { onNavigate: navigateTo }) : e(LandingView, { onNavigate: navigateTo });
                case 'content':
                    return window.ContentView ? e(window.ContentView, { onNavigate: navigateTo }) : e(LandingView, { onNavigate: navigateTo });
                case 'openai':
                    return window.OpenAIView ? e(window.OpenAIView, { onNavigate: navigateTo }) : e(LandingView, { onNavigate: navigateTo });
                case 'export':
                    return window.ExportView ? e(window.ExportView, { onNavigate: navigateTo }) : e(LandingView, { onNavigate: navigateTo });
                case 'settings':
                    return e(SettingsView, { 
                        settings: settings,
                        theme: theme,
                        onToggleTheme: toggleTheme,
                        onUpdateSettings: updateSettings,
                        onNavigate: navigateTo
                    });
                case 'therapist':
                    return window.TherapistView ? e(window.TherapistView, { onNavigate: navigateTo }) : e(LandingView, { onNavigate: navigateTo });
                default:
                    return e(LandingView, { onNavigate: navigateTo });
            }
        };

        // Main App Structure
        return e('div', { className: 'app-container' },
            // Header
            e(Header, { 
                currentView: currentView,
                theme: theme,
                onToggleTheme: toggleTheme
            }),
            
            // Navigation
            e(Navigation, { 
                currentView: currentView,
                onNavigate: navigateTo
            }),
            
            // Main Content
            e('main', { className: 'main-content', role: 'main' },
                renderView()
            ),
            
            // Footer
            e(Footer)
        );
    }

    // ============================================================================
    // Header Component
    // ============================================================================
    function Header({ theme, onToggleTheme }) {
        return e('header', { className: 'app-header', role: 'banner' },
            e('div', { className: 'flex-between' },
                e('div', null,
                    e('h1', null, 'ACT Matrix'),
                    e('p', null, 'Psychological Flexibility Training')
                ),
                e('button', {
                    className: 'btn btn-outline',
                    onClick: onToggleTheme,
                    'aria-label': `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`,
                    title: `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`
                }, theme === 'light' ? '🌙 Dark' : '☀️ Light')
            )
        );
    }

    // ============================================================================
    // Navigation Component
    // ============================================================================
    function Navigation({ currentView, onNavigate }) {
        const navItems = [
            { id: 'landing', label: 'Home', icon: '🏠' },
            { id: 'matrix', label: 'Matrix', icon: '📊' },
            { id: 'charts', label: 'Progress', icon: '📈' },
            { id: 'content', label: 'Learn', icon: '📚' },
            { id: 'openai', label: 'AI Assistant', icon: '🤖' },
            { id: 'export', label: 'Export', icon: '📥' },
            { id: 'settings', label: 'Settings', icon: '⚙️' },
            { id: 'therapist', label: 'Therapist', icon: '👨‍⚕️' }
        ];

        return e('nav', { className: 'nav-tabs', role: 'navigation', 'aria-label': 'Main navigation' },
            navItems.map(item =>
                e('button', {
                    key: item.id,
                    className: `nav-tab ${currentView === item.id ? 'active' : ''}`,
                    onClick: () => onNavigate(item.id),
                    'aria-current': currentView === item.id ? 'page' : undefined,
                    'aria-label': item.label
                }, `${item.icon} ${item.label}`)
            )
        );
    }

    // ============================================================================
    // Footer Component
    // ============================================================================
    function Footer() {
        return e('footer', { className: 'app-footer', role: 'contentinfo' },
            e('p', null, 
                '© 2025 ACT Matrix Application. Built with React 18 and Chart.js. ',
                e('span', null, 'All data stored locally in your browser.')
            )
        );
    }

    // ============================================================================
    // Landing View Component
    // ============================================================================
    function LandingView({ onNavigate }) {
        return e('div', { className: 'landing-view' },
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' }, 'Welcome to ACT Matrix'),
                    e('p', { className: 'card-subtitle' }, 
                        'A comprehensive tool for Acceptance and Commitment Therapy practice'
                    )
                ),
                e('div', { className: 'card-body' },
                    e('p', { style: { marginBottom: 'var(--spacing-lg)' } },
                        'The ACT Matrix is a simple visual tool that helps you clarify what matters to you and notice patterns in your behavior. It helps distinguish between actions that move you toward what you value and those that move you away.'
                    ),
                    
                    e('div', { className: 'flex gap-4', style: { flexWrap: 'wrap' } },
                        e('button', {
                            className: 'btn btn-primary btn-lg',
                            onClick: () => onNavigate('matrix')
                        }, '📊 Start with Matrix'),
                        
                        e('button', {
                            className: 'btn btn-secondary btn-lg',
                            onClick: () => onNavigate('content')
                        }, '📚 Learn About ACT')
                    )
                )
            ),
            
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'Key Features')
                ),
                e('div', { className: 'card-body' },
                    e('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-lg)' } },
                        e(FeatureCard, {
                            icon: '📊',
                            title: 'Interactive Matrix',
                            description: 'Visual tool to map your behaviors and inner experiences'
                        }),
                        e(FeatureCard, {
                            icon: '📈',
                            title: 'Progress Tracking',
                            description: 'Charts and analytics to monitor your psychological flexibility'
                        }),
                        e(FeatureCard, {
                            icon: '📚',
                            title: 'Educational Content',
                            description: 'Learn ACT principles and guided exercises'
                        }),
                        e(FeatureCard, {
                            icon: '🤖',
                            title: 'AI Integration',
                            description: 'Optional OpenAI support for personalized insights'
                        }),
                        e(FeatureCard, {
                            icon: '👨‍⚕️',
                            title: 'Therapist Mode',
                            description: 'Professional features for clinical practice'
                        }),
                        e(FeatureCard, {
                            icon: '💾',
                            title: 'Data Management',
                            description: 'Export, import, and backup your progress'
                        })
                    )
                )
            ),
            
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'About ACT')
                ),
                e('div', { className: 'card-body' },
                    e('p', { style: { marginBottom: 'var(--spacing-md)' } },
                        'Acceptance and Commitment Therapy (ACT) is an evidence-based psychological intervention that uses acceptance and mindfulness strategies, together with commitment and behavior change strategies, to increase psychological flexibility.'
                    ),
                    e('p', null,
                        'The ACT Matrix helps you identify patterns in your behavior and make conscious choices about how to respond to difficult thoughts and feelings while moving toward what truly matters to you.'
                    )
                )
            )
        );
    }

    // ============================================================================
    // Feature Card Component
    // ============================================================================
    function FeatureCard({ icon, title, description }) {
        return e('div', { 
            style: { 
                padding: 'var(--spacing-lg)',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                textAlign: 'center'
            }
        },
            e('div', { style: { fontSize: '2.5rem', marginBottom: 'var(--spacing-md)' } }, icon),
            e('h4', { 
                style: { 
                    fontSize: 'var(--font-size-lg)',
                    fontWeight: 'var(--font-weight-semibold)',
                    marginBottom: 'var(--spacing-sm)'
                }
            }, title),
            e('p', { 
                style: { 
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--text-secondary)'
                }
            }, description)
        );
    }



    // ============================================================================
    // Settings View Component
    // ============================================================================
    function SettingsView({ settings, theme, onToggleTheme, onUpdateSettings }) {
        return e('div', { className: 'settings-view' },
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' }, 'Settings'),
                    e('p', { className: 'card-subtitle' }, 
                        'Customize your ACT Matrix experience'
                    )
                ),
                e('div', { className: 'card-body' },
                    // Theme Settings
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'Appearance'),
                        e('div', { className: 'flex gap-4' },
                            e('button', {
                                className: `btn ${theme === 'light' ? 'btn-primary' : 'btn-outline'}`,
                                onClick: () => theme !== 'light' && onToggleTheme()
                            }, '☀️ Light Mode'),
                            e('button', {
                                className: `btn ${theme === 'dark' ? 'btn-primary' : 'btn-outline'}`,
                                onClick: () => theme !== 'dark' && onToggleTheme()
                            }, '🌙 Dark Mode')
                        )
                    ),
                    
                    // Notification Settings
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' },
                            e('input', {
                                type: 'checkbox',
                                checked: settings.notifications,
                                onChange: (e) => onUpdateSettings('notifications', e.target.checked),
                                style: { marginRight: 'var(--spacing-sm)' }
                            }),
                            'Enable notifications'
                        )
                    ),
                    
                    // Auto-save Settings
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' },
                            e('input', {
                                type: 'checkbox',
                                checked: settings.autoSave,
                                onChange: (e) => onUpdateSettings('autoSave', e.target.checked),
                                style: { marginRight: 'var(--spacing-sm)' }
                            }),
                            'Auto-save changes'
                        )
                    ),
                    
                    // Tips Settings
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' },
                            e('input', {
                                type: 'checkbox',
                                checked: settings.showTips,
                                onChange: (e) => onUpdateSettings('showTips', e.target.checked),
                                style: { marginRight: 'var(--spacing-sm)' }
                            }),
                            'Show helpful tips'
                        )
                    ),
                    
                    // Data Management
                    e('div', { className: 'form-group', style: { marginTop: 'var(--spacing-xl)' } },
                        e('label', { className: 'form-label' }, 'Data Management'),
                        e('div', { className: 'flex gap-4', style: { flexWrap: 'wrap' } },
                            e('button', {
                                className: 'btn btn-secondary',
                                onClick: () => {
                                    if (window.StorageManager) {
                                        window.StorageManager.exportData();
                                    } else {
                                        alert('Export functionality will be available in the export.js module');
                                    }
                                }
                            }, '💾 Export Data'),
                            e('button', {
                                className: 'btn btn-secondary',
                                onClick: () => {
                                    alert('Import functionality will be available in the export.js module');
                                }
                            }, '📥 Import Data'),
                            e('button', {
                                className: 'btn btn-danger',
                                onClick: () => {
                                    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
                                        localStorage.clear();
                                        alert('All data cleared. Reloading...');
                                        window.location.reload();
                                    }
                                }
                            }, '🗑️ Clear All Data')
                        )
                    )
                )
            ),
            
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'About')
                ),
                e('div', { className: 'card-body' },
                    e('p', { style: { marginBottom: 'var(--spacing-md)' } },
                        'ACT Matrix Application v3.0.0'
                    ),
                    e('p', { style: { marginBottom: 'var(--spacing-md)' } },
                        'Built with React 18, Chart.js, and jsPDF'
                    ),
                    e('p', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' } },
                        'All data is stored locally in your browser. No information is sent to external servers unless you explicitly enable AI features with your own API key.'
                    )
                )
            )
        );
    }



    // ============================================================================
    // Error Boundary Component
    // ============================================================================
    class ErrorBoundary extends React.Component {
        constructor(props) {
            super(props);
            this.state = { hasError: false, error: null };
        }

        static getDerivedStateFromError(error) {
            return { hasError: true, error };
        }

        componentDidCatch(error, errorInfo) {
            console.error('Error caught by boundary:', error, errorInfo);
        }

        render() {
            if (this.state.hasError) {
                return e('div', { className: 'app-container' },
                    e('div', { className: 'main-content' },
                        e('div', { className: 'card' },
                            e('div', { className: 'card-header' },
                                e('h2', { className: 'card-title' }, '⚠️ Something went wrong')
                            ),
                            e('div', { className: 'card-body' },
                                e('p', { style: { marginBottom: 'var(--spacing-md)' } },
                                    'An error occurred while rendering the application.'
                                ),
                                e('p', { 
                                    style: { 
                                        fontSize: 'var(--font-size-sm)',
                                        color: 'var(--text-secondary)',
                                        fontFamily: 'var(--font-family-mono)',
                                        padding: 'var(--spacing-md)',
                                        background: 'var(--bg-secondary)',
                                        borderRadius: 'var(--radius-md)',
                                        marginBottom: 'var(--spacing-md)'
                                    }
                                }, this.state.error?.toString()),
                                e('button', {
                                    className: 'btn btn-primary',
                                    onClick: () => window.location.reload()
                                }, 'Reload Application')
                            )
                        )
                    )
                );
            }

            return this.props.children;
        }
    }

    // ============================================================================
    // Initialize Application
    // ============================================================================
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(
        e(React.StrictMode, null,
            e(ErrorBoundary, null,
                e(App)
            )
        )
    );

})();
