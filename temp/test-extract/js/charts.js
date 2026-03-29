// ACT Matrix Application - Charts and Analytics Module
(function() {
    'use strict';
    
    /* global React */
    const { useState, useEffect, useRef } = React;
    const e = React.createElement;
    
    // ============================================================================
    // Charts Manager - Chart.js lifecycle and data management
    // ============================================================================
    window.ChartsManager = {
        /**
         * Create chart instance with proper lifecycle management
         * @param {HTMLCanvasElement} canvas - Canvas element
         * @param {Object} config - Chart.js configuration
         * @returns {Chart|null} Chart instance or null
         */
        createChart(canvas, config) {
            if (typeof Chart === 'undefined') {
                console.error('Chart.js not loaded');
                return null;
            }
            
            if (!canvas) {
                console.error('Canvas element not provided');
                return null;
            }
            
            // Destroy existing chart on this canvas
            const existingChart = Chart.getChart(canvas);
            if (existingChart) {
                existingChart.destroy();
            }
            
            return new Chart(canvas, config);
        },
        
        /**
         * Destroy chart instance safely
         * @param {Chart} chart - Chart instance to destroy
         */
        destroyChart(chart) {
            if (chart && typeof chart.destroy === 'function') {
                chart.destroy();
            }
        },
        
        /**
         * Get comprehensive analytics data from sessions
         * @returns {Object} Analytics data object
         */
        getAnalyticsData() {
            const sessions = window.SessionManager?.getAllSessions() || [];
            
            // Calculate quadrant distribution
            const quadrantCounts = { q1: 0, q2: 0, q3: 0, q4: 0 };
            const sessionDates = [];
            const flexibilityScores = [];
            
            sessions.forEach(session => {
                // Count matrix items per quadrant
                if (session.matrixData) {
                    quadrantCounts.q1 += session.matrixData.q1?.length || 0;
                    quadrantCounts.q2 += session.matrixData.q2?.length || 0;
                    quadrantCounts.q3 += session.matrixData.q3?.length || 0;
                    quadrantCounts.q4 += session.matrixData.q4?.length || 0;
                }
                
                // Track session dates and flexibility
                sessionDates.push(new Date(session.createdAt));
                flexibilityScores.push({
                    date: new Date(session.createdAt),
                    score: session.flexibility || 5
                });
            });
            
            // Calculate statistics
            const totalEntries = Object.values(quadrantCounts).reduce((a, b) => a + b, 0);
            const avgFlexibility = flexibilityScores.length > 0
                ? flexibilityScores.reduce((sum, item) => sum + item.score, 0) / flexibilityScores.length
                : 0;
            
            return {
                totalSessions: sessions.length,
                totalEntries,
                quadrantCounts,
                sessionDates,
                flexibilityScores,
                avgFlexibility: avgFlexibility.toFixed(1),
                lastSessionDate: sessions.length > 0 ? sessions[sessions.length - 1].createdAt : null,
                firstSessionDate: sessions.length > 0 ? sessions[0].createdAt : null
            };
        },
        
        /**
         * Get time series data for progress tracking
         * @param {string} period - Time period ('week', 'month', 'year', 'all')
         * @returns {Object} Time series data
         */
        getTimeSeriesData(period = 'all') {
            const sessions = window.SessionManager?.getAllSessions() || [];
            const now = new Date();
            const cutoffDate = new Date();
            
            // Set cutoff date based on period
            switch (period) {
                case 'week':
                    cutoffDate.setDate(now.getDate() - 7);
                    break;
                case 'month':
                    cutoffDate.setMonth(now.getMonth() - 1);
                    break;
                case 'year':
                    cutoffDate.setFullYear(now.getFullYear() - 1);
                    break;
                default:
                    cutoffDate.setFullYear(2000); // All time
            }
            
            // Filter and aggregate sessions
            const filteredSessions = sessions.filter(s => 
                new Date(s.createdAt) >= cutoffDate
            );
            
            return {
                labels: filteredSessions.map(s => 
                    new Date(s.createdAt).toLocaleDateString()
                ),
                flexibility: filteredSessions.map(s => s.flexibility || 5),
                entryCounts: filteredSessions.map(s => {
                    const data = s.matrixData || {};
                    return (data.q1?.length || 0) + (data.q2?.length || 0) + 
                           (data.q3?.length || 0) + (data.q4?.length || 0);
                })
            };
        }
    };
    
    // ============================================================================
    // Chart Components
    // ============================================================================
    
    /**
     * Progress Over Time Chart Component
     */
    function ProgressChart({ period }) {
        const canvasRef = useRef(null);
        const chartRef = useRef(null);
        
        useEffect(() => {
            if (!canvasRef.current) return;
            
            const timeSeriesData = window.ChartsManager.getTimeSeriesData(period);
            
            if (timeSeriesData.labels.length === 0) {
                return; // No data to display
            }
            
            const config = {
                type: 'line',
                data: {
                    labels: timeSeriesData.labels,
                    datasets: [{
                        label: 'Psychological Flexibility',
                        data: timeSeriesData.flexibility,
                        borderColor: 'rgb(99, 102, 241)',
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top'
                        },
                        title: {
                            display: true,
                            text: 'Psychological Flexibility Over Time'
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
                        },
                        x: {
                            title: {
                                display: true,
                                text: 'Session Date'
                            }
                        }
                    }
                }
            };
            
            chartRef.current = window.ChartsManager.createChart(canvasRef.current, config);
            
            return () => {
                if (chartRef.current) {
                    window.ChartsManager.destroyChart(chartRef.current);
                }
            };
        }, [period]);
        
        return e('div', { className: 'chart-container', style: { position: 'relative', height: '300px' } },
            e('canvas', { ref: canvasRef })
        );
    }
    
    /**
     * Quadrant Distribution Chart Component
     */
    function QuadrantChart({ chartType }) {
        const canvasRef = useRef(null);
        const chartRef = useRef(null);
        
        useEffect(() => {
            if (!canvasRef.current) return;
            
            const analyticsData = window.ChartsManager.getAnalyticsData();
            const { quadrantCounts } = analyticsData;
            
            const config = {
                type: chartType,
                data: {
                    labels: [
                        'Q1: Away Moves (Observable)',
                        'Q2: Toward Moves (Observable)',
                        'Q3: Inner Experience (Away)',
                        'Q4: Inner Experience (Toward)'
                    ],
                    datasets: [{
                        label: 'Matrix Entries',
                        data: [
                            quadrantCounts.q1,
                            quadrantCounts.q2,
                            quadrantCounts.q3,
                            quadrantCounts.q4
                        ],
                        backgroundColor: [
                            'rgba(239, 68, 68, 0.7)',
                            'rgba(34, 197, 94, 0.7)',
                            'rgba(251, 146, 60, 0.7)',
                            'rgba(59, 130, 246, 0.7)'
                        ],
                        borderColor: [
                            'rgb(239, 68, 68)',
                            'rgb(34, 197, 94)',
                            'rgb(251, 146, 60)',
                            'rgb(59, 130, 246)'
                        ],
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: chartType === 'pie' || chartType === 'doughnut',
                            position: 'right'
                        },
                        title: {
                            display: true,
                            text: 'Matrix Entry Distribution by Quadrant'
                        }
                    },
                    scales: chartType === 'bar' ? {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'Number of Entries'
                            }
                        }
                    } : {}
                }
            };
            
            chartRef.current = window.ChartsManager.createChart(canvasRef.current, config);
            
            return () => {
                if (chartRef.current) {
                    window.ChartsManager.destroyChart(chartRef.current);
                }
            };
        }, [chartType]);
        
        return e('div', { className: 'chart-container', style: { position: 'relative', height: '300px' } },
            e('canvas', { ref: canvasRef })
        );
    }
    
    /**
     * Activity Timeline Chart Component
     */
    function ActivityChart({ period }) {
        const canvasRef = useRef(null);
        const chartRef = useRef(null);
        
        useEffect(() => {
            if (!canvasRef.current) return;
            
            const timeSeriesData = window.ChartsManager.getTimeSeriesData(period);
            
            if (timeSeriesData.labels.length === 0) {
                return;
            }
            
            const config = {
                type: 'bar',
                data: {
                    labels: timeSeriesData.labels,
                    datasets: [{
                        label: 'Matrix Entries per Session',
                        data: timeSeriesData.entryCounts,
                        backgroundColor: 'rgba(139, 92, 246, 0.7)',
                        borderColor: 'rgb(139, 92, 246)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top'
                        },
                        title: {
                            display: true,
                            text: 'Session Activity Timeline'
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'Number of Entries'
                            }
                        },
                        x: {
                            title: {
                                display: true,
                                text: 'Session Date'
                            }
                        }
                    }
                }
            };
            
            chartRef.current = window.ChartsManager.createChart(canvasRef.current, config);
            
            return () => {
                if (chartRef.current) {
                    window.ChartsManager.destroyChart(chartRef.current);
                }
            };
        }, [period]);
        
        return e('div', { className: 'chart-container', style: { position: 'relative', height: '300px' } },
            e('canvas', { ref: canvasRef })
        );
    }
    
    /**
     * Statistics Summary Component
     */
    function StatsSummary() {
        const [stats, setStats] = useState(null);
        
        useEffect(() => {
            const analyticsData = window.ChartsManager.getAnalyticsData();
            setStats(analyticsData);
        }, []);
        
        if (!stats) {
            return e('div', { className: 'alert alert-info' }, 'Loading statistics...');
        }
        
        const statCards = [
            { label: 'Total Sessions', value: stats.totalSessions, icon: '📊' },
            { label: 'Total Entries', value: stats.totalEntries, icon: '📝' },
            { label: 'Avg Flexibility', value: stats.avgFlexibility, icon: '🎯' },
            { label: 'Days Active', value: stats.sessionDates.length, icon: '📅' }
        ];
        
        return e('div', { 
            className: 'stats-grid',
            style: {
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 'var(--spacing-md)',
                marginBottom: 'var(--spacing-xl)'
            }
        },
            statCards.map((stat, index) =>
                e('div', {
                    key: index,
                    className: 'stat-card',
                    style: {
                        padding: 'var(--spacing-lg)',
                        background: 'var(--bg-secondary)',
                        borderRadius: 'var(--radius-md)',
                        textAlign: 'center'
                    }
                },
                    e('div', { style: { fontSize: '2rem', marginBottom: 'var(--spacing-sm)' } }, stat.icon),
                    e('div', { 
                        style: { 
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 'var(--font-weight-bold)',
                            marginBottom: 'var(--spacing-xs)'
                        }
                    }, stat.value),
                    e('div', { 
                        style: { 
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--text-secondary)'
                        }
                    }, stat.label)
                )
            )
        );
    }
    
    /**
     * Empty State Component
     */
    function EmptyState() {
        return e('div', { 
            className: 'empty-state',
            style: {
                textAlign: 'center',
                padding: 'var(--spacing-2xl)',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-lg)'
            }
        },
            e('div', { style: { fontSize: '4rem', marginBottom: 'var(--spacing-md)' } }, '📊'),
            e('h3', { 
                style: { 
                    fontSize: 'var(--font-size-xl)',
                    marginBottom: 'var(--spacing-sm)'
                }
            }, 'No Data Available'),
            e('p', { 
                style: { 
                    color: 'var(--text-secondary)',
                    marginBottom: 'var(--spacing-lg)'
                }
            }, 'Start creating sessions and adding matrix entries to see your progress analytics.'),
            e('button', {
                className: 'btn btn-primary',
                onClick: () => {
                    if (window.location.hash) {
                        window.location.hash = '#matrix';
                    }
                }
            }, 'Go to Matrix')
        );
    }
    
    // ============================================================================
    // Main Charts View Component
    // ============================================================================
    window.ChartsView = function ChartsView() {
        const [timePeriod, setTimePeriod] = useState('all');
        const [quadrantChartType, setQuadrantChartType] = useState('bar');
        const [hasData, setHasData] = useState(false);
        
        useEffect(() => {
            const sessions = window.SessionManager?.getAllSessions() || [];
            setHasData(sessions.length > 0);
        }, []);
        
        if (!hasData) {
            return e('div', { className: 'charts-view' },
                e('div', { className: 'card' },
                    e('div', { className: 'card-header' },
                        e('h2', { className: 'card-title' }, '📈 Progress & Analytics'),
                        e('p', { className: 'card-subtitle' }, 
                            'Track your psychological flexibility over time'
                        )
                    ),
                    e('div', { className: 'card-body' },
                        e(EmptyState)
                    )
                )
            );
        }
        
        return e('div', { className: 'charts-view' },
            // Header Card
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' }, '📈 Progress & Analytics'),
                    e('p', { className: 'card-subtitle' }, 
                        'Track your psychological flexibility over time'
                    )
                )
            ),
            
            // Statistics Summary
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'Overview Statistics')
                ),
                e('div', { className: 'card-body' },
                    e(StatsSummary)
                )
            ),
            
            // Progress Over Time Chart
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'Progress Over Time'),
                    e('div', { 
                        className: 'flex gap-2',
                        style: { marginTop: 'var(--spacing-sm)' }
                    },
                        ['week', 'month', 'year', 'all'].map(period =>
                            e('button', {
                                key: period,
                                className: `btn btn-sm ${timePeriod === period ? 'btn-primary' : 'btn-outline'}`,
                                onClick: () => setTimePeriod(period)
                            }, period.charAt(0).toUpperCase() + period.slice(1))
                        )
                    )
                ),
                e('div', { className: 'card-body' },
                    e(ProgressChart, { period: timePeriod })
                )
            ),
            
            // Quadrant Distribution Chart
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'Quadrant Distribution'),
                    e('div', { 
                        className: 'flex gap-2',
                        style: { marginTop: 'var(--spacing-sm)' }
                    },
                        ['bar', 'pie', 'doughnut'].map(type =>
                            e('button', {
                                key: type,
                                className: `btn btn-sm ${quadrantChartType === type ? 'btn-primary' : 'btn-outline'}`,
                                onClick: () => setQuadrantChartType(type)
                            }, type.charAt(0).toUpperCase() + type.slice(1))
                        )
                    )
                ),
                e('div', { className: 'card-body' },
                    e(QuadrantChart, { chartType: quadrantChartType })
                )
            ),
            
            // Activity Timeline Chart
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'Activity Timeline')
                ),
                e('div', { className: 'card-body' },
                    e(ActivityChart, { period: timePeriod })
                )
            ),
            
            // Export Options
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'Export Options')
                ),
                e('div', { className: 'card-body' },
                    e('p', { 
                        style: { 
                            marginBottom: 'var(--spacing-md)',
                            color: 'var(--text-secondary)'
                        }
                    }, 'Export your charts and analytics data for external use.'),
                    e('div', { className: 'flex gap-4', style: { flexWrap: 'wrap' } },
                        e('button', {
                            className: 'btn btn-secondary',
                            onClick: () => {
                                alert('Chart export functionality will be available in the export.js module');
                            }
                        }, '📊 Export Charts as Images'),
                        e('button', {
                            className: 'btn btn-secondary',
                            onClick: () => {
                                const data = window.ChartsManager.getAnalyticsData();
                                const json = JSON.stringify(data, null, 2);
                                const blob = new Blob([json], { type: 'application/json' });
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = `act-analytics-${new Date().toISOString().split('T')[0]}.json`;
                                a.click();
                                URL.revokeObjectURL(url);
                            }
                        }, '💾 Export Data as JSON')
                    )
                )
            )
        );
    };
    
    console.log('Charts module loaded with React components');
})();
