// ACT Matrix Application - Export and PDF Module
(function() {
    'use strict';
    
    /* global React, jsPDF */
    const { useState, useEffect } = React;
    const e = React.createElement;
    
    // ============================================================================
    // Export Manager - PDF and JSON Export
    // ============================================================================
    window.ExportManager = {
        // Export to JSON
        exportJSON() {
            return window.StorageManager.exportData();
        },
        
        // Import from JSON
        async importJSON(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const data = JSON.parse(e.target.result);
                        
                        // Validate data structure
                        if (!data.version) {
                            throw new Error('Invalid backup file format');
                        }
                        
                        // Import data
                        if (data.sessions) {
                            window.StorageManager.saveData('act_sessions', data.sessions);
                        }
                        if (data.values) {
                            window.StorageManager.saveData('act_values', data.values);
                        }
                        if (data.matrixItems) {
                            window.StorageManager.saveData('act_matrix_items', data.matrixItems);
                        }
                        if (data.settings) {
                            window.StorageManager.saveData('act_settings', data.settings);
                        }
                        if (data.therapistNotes) {
                            window.StorageManager.saveData('act_therapist_notes', data.therapistNotes);
                        }
                        
                        resolve({ success: true, message: 'Data imported successfully' });
                    } catch (error) {
                        reject({ success: false, message: error.message });
                    }
                };
                reader.onerror = () => {
                    reject({ success: false, message: 'Error reading file' });
                };
                reader.readAsText(file);
            });
        },
        
        // Download JSON file
        downloadJSON(data, filename) {
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        },
        
        // Export single session to PDF
        exportSessionPDF(session) {
            if (typeof jsPDF === 'undefined') {
                throw new Error('jsPDF library not loaded');
            }
            
            const doc = new jsPDF();
            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();
            const margin = 20;
            const maxWidth = pageWidth - (margin * 2);
            let yPos = margin;
            
            // Helper function to check if we need a new page
            const checkPageBreak = (requiredSpace) => {
                if (yPos + requiredSpace > pageHeight - margin) {
                    doc.addPage();
                    yPos = margin;
                    return true;
                }
                return false;
            };
            
            // Helper function to add wrapped text
            const addText = (text, fontSize, isBold = false) => {
                doc.setFontSize(fontSize);
                doc.setFont(undefined, isBold ? 'bold' : 'normal');
                const lines = doc.splitTextToSize(text, maxWidth);
                const lineHeight = fontSize * 0.5;
                
                checkPageBreak(lines.length * lineHeight);
                
                lines.forEach(line => {
                    doc.text(line, margin, yPos);
                    yPos += lineHeight;
                });
                
                return yPos;
            };
            
            // Header
            doc.setFillColor(74, 144, 226);
            doc.rect(0, 0, pageWidth, 30, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(20);
            doc.setFont(undefined, 'bold');
            doc.text('ACT Matrix Session Report', margin, 20);
            
            // Reset text color
            doc.setTextColor(0, 0, 0);
            yPos = 40;
            
            // Session info
            addText(`Session Date: ${new Date(session.timestamp).toLocaleString()}`, 12, true);
            yPos += 5;
            
            if (session.notes) {
                addText('Session Notes:', 12, true);
                yPos += 2;
                addText(session.notes, 10);
                yPos += 10;
            }
            
            // Important to Me section
            checkPageBreak(30);
            doc.setFillColor(76, 175, 80);
            doc.rect(margin, yPos, maxWidth, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(14);
            doc.setFont(undefined, 'bold');
            doc.text('Important to Me (Values)', margin + 2, yPos + 6);
            doc.setTextColor(0, 0, 0);
            yPos += 12;
            
            if (session.important && session.important.length > 0) {
                session.important.forEach((item, idx) => {
                    checkPageBreak(10);
                    addText(`${idx + 1}. ${item}`, 10);
                    yPos += 2;
                });
            } else {
                addText('No entries', 10);
            }
            yPos += 10;
            
            // Difficult Thoughts & Feelings section
            checkPageBreak(30);
            doc.setFillColor(255, 107, 107);
            doc.rect(margin, yPos, maxWidth, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(14);
            doc.setFont(undefined, 'bold');
            doc.text('Difficult Thoughts & Feelings', margin + 2, yPos + 6);
            doc.setTextColor(0, 0, 0);
            yPos += 12;
            
            if (session.thoughtsFeelings && session.thoughtsFeelings.length > 0) {
                session.thoughtsFeelings.forEach((item, idx) => {
                    checkPageBreak(10);
                    addText(`${idx + 1}. ${item}`, 10);
                    yPos += 2;
                });
            } else {
                addText('No entries', 10);
            }
            yPos += 10;
            
            // Toward Moves section
            checkPageBreak(30);
            doc.setFillColor(74, 144, 226);
            doc.rect(margin, yPos, maxWidth, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(14);
            doc.setFont(undefined, 'bold');
            doc.text('Toward Moves (Valued Actions)', margin + 2, yPos + 6);
            doc.setTextColor(0, 0, 0);
            yPos += 12;
            
            if (session.toward && session.toward.length > 0) {
                session.toward.forEach((item, idx) => {
                    checkPageBreak(10);
                    addText(`${idx + 1}. ${item}`, 10);
                    yPos += 2;
                });
            } else {
                addText('No entries', 10);
            }
            yPos += 10;
            
            // Away Moves section
            checkPageBreak(30);
            doc.setFillColor(245, 159, 0);
            doc.rect(margin, yPos, maxWidth, 8, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(14);
            doc.setFont(undefined, 'bold');
            doc.text('Away Moves (Avoidance)', margin + 2, yPos + 6);
            doc.setTextColor(0, 0, 0);
            yPos += 12;
            
            if (session.away && session.away.length > 0) {
                session.away.forEach((item, idx) => {
                    checkPageBreak(10);
                    addText(`${idx + 1}. ${item}`, 10);
                    yPos += 2;
                });
            } else {
                addText('No entries', 10);
            }
            
            // Footer
            const pageCount = doc.internal.getNumberOfPages();
            for (let i = 1; i <= pageCount; i++) {
                doc.setPage(i);
                doc.setFontSize(8);
                doc.setTextColor(128, 128, 128);
                doc.text(
                    `Page ${i} of ${pageCount} - Generated on ${new Date().toLocaleDateString()}`,
                    pageWidth / 2,
                    pageHeight - 10,
                    { align: 'center' }
                );
            }
            
            return doc;
        },
        
        // Export progress report to PDF
        exportProgressReportPDF(sessions, stats) {
            if (typeof jsPDF === 'undefined') {
                throw new Error('jsPDF library not loaded');
            }
            
            const doc = new jsPDF();
            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();
            const margin = 20;
            const maxWidth = pageWidth - (margin * 2);
            let yPos = margin;
            
            // Helper function to check if we need a new page
            const checkPageBreak = (requiredSpace) => {
                if (yPos + requiredSpace > pageHeight - margin) {
                    doc.addPage();
                    yPos = margin;
                    return true;
                }
                return false;
            };
            
            // Helper function to add wrapped text
            const addText = (text, fontSize, isBold = false) => {
                doc.setFontSize(fontSize);
                doc.setFont(undefined, isBold ? 'bold' : 'normal');
                const lines = doc.splitTextToSize(text, maxWidth);
                const lineHeight = fontSize * 0.5;
                
                checkPageBreak(lines.length * lineHeight);
                
                lines.forEach(line => {
                    doc.text(line, margin, yPos);
                    yPos += lineHeight;
                });
                
                return yPos;
            };
            
            // Header
            doc.setFillColor(74, 144, 226);
            doc.rect(0, 0, pageWidth, 30, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(20);
            doc.setFont(undefined, 'bold');
            doc.text('ACT Matrix Progress Report', margin, 20);
            
            // Reset text color
            doc.setTextColor(0, 0, 0);
            yPos = 40;
            
            // Report info
            addText(`Report Generated: ${new Date().toLocaleString()}`, 12, true);
            addText(`Total Sessions: ${sessions.length}`, 12);
            yPos += 10;
            
            // Statistics section
            checkPageBreak(40);
            doc.setFillColor(240, 240, 240);
            doc.rect(margin, yPos, maxWidth, 8, 'F');
            doc.setFontSize(14);
            doc.setFont(undefined, 'bold');
            doc.text('Overall Statistics', margin + 2, yPos + 6);
            yPos += 12;
            
            if (stats) {
                addText(`Total Values Identified: ${stats.totalImportant || 0}`, 10);
                addText(`Total Difficult Thoughts/Feelings: ${stats.totalThoughtsFeelings || 0}`, 10);
                addText(`Total Toward Moves: ${stats.totalToward || 0}`, 10);
                addText(`Total Away Moves: ${stats.totalAway || 0}`, 10);
                yPos += 5;
                
                if (stats.towardRatio !== undefined) {
                    addText(`Toward/Away Ratio: ${(stats.towardRatio * 100).toFixed(1)}% toward actions`, 10);
                }
            }
            yPos += 10;
            
            // Session summaries
            checkPageBreak(30);
            doc.setFillColor(240, 240, 240);
            doc.rect(margin, yPos, maxWidth, 8, 'F');
            doc.setFontSize(14);
            doc.setFont(undefined, 'bold');
            doc.text('Session Summaries', margin + 2, yPos + 6);
            yPos += 12;
            
            sessions.forEach((session, idx) => {
                checkPageBreak(40);
                
                addText(`Session ${idx + 1} - ${new Date(session.timestamp).toLocaleDateString()}`, 12, true);
                yPos += 2;
                
                const counts = {
                    important: session.important?.length || 0,
                    thoughtsFeelings: session.thoughtsFeelings?.length || 0,
                    toward: session.toward?.length || 0,
                    away: session.away?.length || 0
                };
                
                addText(`Values: ${counts.important}, Thoughts/Feelings: ${counts.thoughtsFeelings}, Toward: ${counts.toward}, Away: ${counts.away}`, 10);
                
                if (session.notes) {
                    yPos += 2;
                    addText(`Notes: ${session.notes}`, 9);
                }
                
                yPos += 8;
            });
            
            // Footer
            const pageCount = doc.internal.getNumberOfPages();
            for (let i = 1; i <= pageCount; i++) {
                doc.setPage(i);
                doc.setFontSize(8);
                doc.setTextColor(128, 128, 128);
                doc.text(
                    `Page ${i} of ${pageCount} - Generated on ${new Date().toLocaleDateString()}`,
                    pageWidth / 2,
                    pageHeight - 10,
                    { align: 'center' }
                );
            }
            
            return doc;
        },
        
        // Export therapist notes to PDF
        exportTherapistNotesPDF(clientId, notes) {
            if (typeof jsPDF === 'undefined') {
                throw new Error('jsPDF library not loaded');
            }
            
            const doc = new jsPDF();
            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();
            const margin = 20;
            const maxWidth = pageWidth - (margin * 2);
            let yPos = margin;
            
            // Helper function to check if we need a new page
            const checkPageBreak = (requiredSpace) => {
                if (yPos + requiredSpace > pageHeight - margin) {
                    doc.addPage();
                    yPos = margin;
                    return true;
                }
                return false;
            };
            
            // Helper function to add wrapped text
            const addText = (text, fontSize, isBold = false) => {
                doc.setFontSize(fontSize);
                doc.setFont(undefined, isBold ? 'bold' : 'normal');
                const lines = doc.splitTextToSize(text, maxWidth);
                const lineHeight = fontSize * 0.5;
                
                checkPageBreak(lines.length * lineHeight);
                
                lines.forEach(line => {
                    doc.text(line, margin, yPos);
                    yPos += lineHeight;
                });
                
                return yPos;
            };
            
            // Header
            doc.setFillColor(121, 80, 242);
            doc.rect(0, 0, pageWidth, 30, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(20);
            doc.setFont(undefined, 'bold');
            doc.text('Clinical Notes - ACT Matrix', margin, 20);
            
            // Reset text color
            doc.setTextColor(0, 0, 0);
            yPos = 40;
            
            // Client info
            addText(`Client ID: ${clientId}`, 12, true);
            addText(`Report Generated: ${new Date().toLocaleString()}`, 10);
            yPos += 10;
            
            // Confidentiality notice
            checkPageBreak(30);
            doc.setFillColor(255, 243, 205);
            doc.rect(margin, yPos, maxWidth, 20, 'F');
            doc.setFontSize(9);
            doc.setFont(undefined, 'bold');
            doc.text('CONFIDENTIAL - CLINICAL NOTES', margin + 2, yPos + 6);
            doc.setFont(undefined, 'normal');
            doc.text('These notes contain protected health information and should be handled accordingly.', margin + 2, yPos + 12);
            yPos += 25;
            
            // Notes
            if (notes && notes.length > 0) {
                notes.forEach((note, idx) => {
                    checkPageBreak(40);
                    
                    addText(`Note ${idx + 1} - ${new Date(note.timestamp).toLocaleString()}`, 12, true);
                    yPos += 2;
                    
                    if (note.sessionDate) {
                        addText(`Session Date: ${new Date(note.sessionDate).toLocaleDateString()}`, 10);
                    }
                    
                    if (note.category) {
                        addText(`Category: ${note.category}`, 10);
                    }
                    
                    yPos += 3;
                    addText(note.content, 10);
                    yPos += 10;
                });
            } else {
                addText('No clinical notes available.', 10);
            }
            
            // Footer
            const pageCount = doc.internal.getNumberOfPages();
            for (let i = 1; i <= pageCount; i++) {
                doc.setPage(i);
                doc.setFontSize(8);
                doc.setTextColor(128, 128, 128);
                doc.text(
                    `Page ${i} of ${pageCount} - CONFIDENTIAL`,
                    pageWidth / 2,
                    pageHeight - 10,
                    { align: 'center' }
                );
            }
            
            return doc;
        },
        
        // Print current view
        printView() {
            window.print();
        }
    };
    
    // ============================================================================
    // Export View Component
    // ============================================================================
    window.ExportView = function ExportView() {
        const [exportType, setExportType] = useState('session');
        const [exportFormat, setExportFormat] = useState('pdf');
        const [selectedSession, setSelectedSession] = useState('');
        const [sessions, setSessions] = useState([]);
        const [dateRange, setDateRange] = useState({ start: '', end: '' });
        const [message, setMessage] = useState(null);
        const [isExporting, setIsExporting] = useState(false);
        
        // Load sessions on mount
        useEffect(() => {
            const allSessions = window.SessionManager.getAllSessions();
            setSessions(allSessions);
            if (allSessions.length > 0) {
                setSelectedSession(allSessions[allSessions.length - 1].id);
            }
        }, []);
        
        // Handle export
        const handleExport = async () => {
            setIsExporting(true);
            setMessage(null);
            
            try {
                if (exportFormat === 'json') {
                    await handleJSONExport();
                } else if (exportFormat === 'pdf') {
                    await handlePDFExport();
                }
            } catch (error) {
                setMessage({ type: 'error', text: `Export failed: ${error.message}` });
            }
            
            setIsExporting(false);
        };
        
        // Handle JSON export
        const handleJSONExport = async () => {
            let data;
            let filename;
            
            if (exportType === 'session' && selectedSession) {
                const session = sessions.find(s => s.id === selectedSession);
                if (!session) {
                    throw new Error('Session not found');
                }
                data = { version: '1.0', session: session };
                filename = `act-matrix-session-${new Date(session.timestamp).toISOString().split('T')[0]}.json`;
            } else if (exportType === 'all') {
                data = window.ExportManager.exportJSON();
                filename = `act-matrix-backup-${new Date().toISOString().split('T')[0]}.json`;
            } else if (exportType === 'range') {
                const filtered = filterSessionsByDateRange();
                data = { version: '1.0', sessions: filtered };
                filename = `act-matrix-sessions-${dateRange.start}-to-${dateRange.end}.json`;
            }
            
            window.ExportManager.downloadJSON(data, filename);
            setMessage({ type: 'success', text: 'JSON export completed successfully!' });
        };
        
        // Handle PDF export
        const handlePDFExport = async () => {
            let doc;
            let filename;
            
            if (exportType === 'session' && selectedSession) {
                const session = sessions.find(s => s.id === selectedSession);
                if (!session) {
                    throw new Error('Session not found');
                }
                doc = window.ExportManager.exportSessionPDF(session);
                filename = `act-matrix-session-${new Date(session.timestamp).toISOString().split('T')[0]}.pdf`;
            } else if (exportType === 'progress') {
                const stats = calculateStats(sessions);
                doc = window.ExportManager.exportProgressReportPDF(sessions, stats);
                filename = `act-matrix-progress-report-${new Date().toISOString().split('T')[0]}.pdf`;
            } else if (exportType === 'range') {
                const filtered = filterSessionsByDateRange();
                const stats = calculateStats(filtered);
                doc = window.ExportManager.exportProgressReportPDF(filtered, stats);
                filename = `act-matrix-report-${dateRange.start}-to-${dateRange.end}.pdf`;
            } else if (exportType === 'therapist') {
                const notes = window.StorageManager.loadData('act_therapist_notes', []);
                const clientId = window.StorageManager.loadData('act_therapist_client_id', 'Unknown');
                doc = window.ExportManager.exportTherapistNotesPDF(clientId, notes);
                filename = `act-matrix-clinical-notes-${new Date().toISOString().split('T')[0]}.pdf`;
            }
            
            if (doc) {
                doc.save(filename);
                setMessage({ type: 'success', text: 'PDF export completed successfully!' });
            }
        };
        
        // Filter sessions by date range
        const filterSessionsByDateRange = () => {
            if (!dateRange.start || !dateRange.end) {
                return sessions;
            }
            
            const startDate = new Date(dateRange.start);
            const endDate = new Date(dateRange.end);
            endDate.setHours(23, 59, 59, 999);
            
            return sessions.filter(session => {
                const sessionDate = new Date(session.timestamp);
                return sessionDate >= startDate && sessionDate <= endDate;
            });
        };
        
        // Calculate statistics
        const calculateStats = (sessionList) => {
            const stats = {
                totalImportant: 0,
                totalThoughtsFeelings: 0,
                totalToward: 0,
                totalAway: 0
            };
            
            sessionList.forEach(session => {
                stats.totalImportant += session.important?.length || 0;
                stats.totalThoughtsFeelings += session.thoughtsFeelings?.length || 0;
                stats.totalToward += session.toward?.length || 0;
                stats.totalAway += session.away?.length || 0;
            });
            
            const totalActions = stats.totalToward + stats.totalAway;
            stats.towardRatio = totalActions > 0 ? stats.totalToward / totalActions : 0;
            
            return stats;
        };
        
        // Handle import
        const handleImport = async (event) => {
            const file = event.target.files[0];
            if (!file) return;
            
            setIsExporting(true);
            setMessage(null);
            
            try {
                const result = await window.ExportManager.importJSON(file);
                setMessage({ type: 'success', text: result.message });
                
                // Reload sessions
                const allSessions = window.SessionManager.getAllSessions();
                setSessions(allSessions);
            } catch (error) {
                setMessage({ type: 'error', text: error.message });
            }
            
            setIsExporting(false);
            event.target.value = '';
        };
        
        // Render export options
        const renderExportOptions = () => {
            return e('div', null,
                // Export type selection
                e('div', { className: 'form-group' },
                    e('label', { className: 'form-label' }, 'What would you like to export?'),
                    e('select', {
                        className: 'form-select',
                        value: exportType,
                        onChange: (ev) => setExportType(ev.target.value)
                    },
                        e('option', { value: 'session' }, 'Single Session'),
                        e('option', { value: 'progress' }, 'Progress Report (All Sessions)'),
                        e('option', { value: 'range' }, 'Date Range'),
                        e('option', { value: 'therapist' }, 'Therapist Clinical Notes'),
                        e('option', { value: 'all' }, 'Complete Data Backup (JSON only)')
                    )
                ),
                
                // Format selection
                e('div', { className: 'form-group' },
                    e('label', { className: 'form-label' }, 'Export Format'),
                    e('select', {
                        className: 'form-select',
                        value: exportFormat,
                        onChange: (ev) => setExportFormat(ev.target.value),
                        disabled: exportType === 'all'
                    },
                        e('option', { value: 'pdf' }, 'PDF Document'),
                        e('option', { value: 'json' }, 'JSON Data')
                    )
                ),
                
                // Session selection (if single session)
                exportType === 'session' && e('div', { className: 'form-group' },
                    e('label', { className: 'form-label' }, 'Select Session'),
                    e('select', {
                        className: 'form-select',
                        value: selectedSession,
                        onChange: (ev) => setSelectedSession(ev.target.value)
                    },
                        sessions.length === 0 
                            ? e('option', null, 'No sessions available')
                            : sessions.map(session => 
                                e('option', { key: session.id, value: session.id },
                                    `${new Date(session.timestamp).toLocaleString()} - ${session.important?.length || 0} values`
                                )
                            )
                    )
                ),
                
                // Date range selection
                exportType === 'range' && e('div', null,
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'Start Date'),
                        e('input', {
                            type: 'date',
                            className: 'form-input',
                            value: dateRange.start,
                            onChange: (ev) => setDateRange({ ...dateRange, start: ev.target.value })
                        })
                    ),
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'End Date'),
                        e('input', {
                            type: 'date',
                            className: 'form-input',
                            value: dateRange.end,
                            onChange: (ev) => setDateRange({ ...dateRange, end: ev.target.value })
                        })
                    )
                ),
                
                // Export button
                e('button', {
                    className: 'btn btn-primary btn-lg',
                    onClick: handleExport,
                    disabled: isExporting || sessions.length === 0 || (exportType === 'session' && !selectedSession)
                }, isExporting ? 'Exporting...' : `📥 Export as ${exportFormat.toUpperCase()}`)
            );
        };
        
        // Main render
        return e('div', { className: 'export-view' },
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h1', { className: 'card-title' }, '📥 Export & Backup'),
                    e('p', { className: 'card-subtitle' }, 
                        'Export your ACT Matrix data as PDF reports or JSON backups'
                    )
                )
            ),
            
            // Message display
            message && e('div', { 
                className: `alert alert-${message.type === 'success' ? 'success' : 'error'}`
            }, message.text),
            
            // Export section
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' }, '📤 Export Data')
                ),
                e('div', { className: 'card-body' },
                    renderExportOptions()
                )
            ),
            
            // Import section
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' }, '📂 Import Data')
                ),
                e('div', { className: 'card-body' },
                    e('p', { style: { marginBottom: 'var(--spacing-md)' } },
                        'Import previously exported JSON data to restore your sessions and settings.'
                    ),
                    
                    e('div', { className: 'alert alert-warning', style: { marginBottom: 'var(--spacing-md)' } },
                        e('strong', null, '⚠️ Warning: '),
                        'Importing data will merge with your existing data. Make sure to backup your current data first.'
                    ),
                    
                    e('input', {
                        type: 'file',
                        accept: '.json',
                        onChange: handleImport,
                        style: { display: 'none' },
                        id: 'import-file-input'
                    }),
                    
                    e('label', {
                        htmlFor: 'import-file-input',
                        className: 'btn btn-secondary',
                        style: { cursor: 'pointer' }
                    }, '📂 Choose JSON File to Import')
                )
            ),
            
            // Quick actions
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' }, '⚡ Quick Actions')
                ),
                e('div', { className: 'card-body' },
                    e('div', { className: 'flex gap-4', style: { flexWrap: 'wrap' } },
                        e('button', {
                            className: 'btn btn-outline',
                            onClick: () => window.ExportManager.printView()
                        }, '🖨️ Print Current View'),
                        
                        e('button', {
                            className: 'btn btn-outline',
                            onClick: () => {
                                const data = window.ExportManager.exportJSON();
                                window.ExportManager.downloadJSON(
                                    data,
                                    `act-matrix-backup-${new Date().toISOString().split('T')[0]}.json`
                                );
                                setMessage({ type: 'success', text: 'Quick backup completed!' });
                            }
                        }, '💾 Quick Backup (JSON)')
                    )
                )
            ),
            
            // Statistics
            sessions.length > 0 && e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' }, '📊 Data Overview')
                ),
                e('div', { className: 'card-body' },
                    e('div', { className: 'flex-between', style: { marginBottom: 'var(--spacing-sm)' } },
                        e('span', null, 'Total Sessions:'),
                        e('strong', null, sessions.length)
                    ),
                    e('div', { className: 'flex-between', style: { marginBottom: 'var(--spacing-sm)' } },
                        e('span', null, 'First Session:'),
                        e('strong', null, new Date(sessions[0].timestamp).toLocaleDateString())
                    ),
                    e('div', { className: 'flex-between' },
                        e('span', null, 'Latest Session:'),
                        e('strong', null, new Date(sessions[sessions.length - 1].timestamp).toLocaleDateString())
                    )
                )
            )
        );
    };
    
    console.log('Export module loaded');
})();
