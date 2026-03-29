// ACT Matrix Application - Therapist Mode Module
(function() {
    'use strict';
    
    /* global React */
    const { useState, useEffect } = React;
    const e = React.createElement;
    
    // ============================================================================
    // Therapist Manager - PIN protection and clinical features
    // ============================================================================
    window.TherapistManager = {
        /**
         * Check if therapist mode is enabled
         * @returns {boolean} Enabled status
         */
        isEnabled() {
            return window.StorageManager.loadData('act_therapist_enabled', false);
        },
        
        /**
         * Enable therapist mode with PIN
         * @param {string} pin - PIN code (minimum 4 characters)
         * @param {string} securityQuestion - Security question for recovery
         * @param {string} securityAnswer - Answer to security question
         * @returns {Object} Result object with success status and message
         */
        enable(pin, securityQuestion = '', securityAnswer = '') {
            if (!pin || pin.length < 4) {
                return { success: false, message: 'PIN must be at least 4 characters' };
            }
            
            window.StorageManager.saveData('act_therapist_enabled', true);
            window.StorageManager.saveData('act_therapist_pin', this.hashPin(pin));
            
            if (securityQuestion && securityAnswer) {
                window.StorageManager.saveData('act_therapist_security', {
                    question: securityQuestion,
                    answer: this.hashPin(securityAnswer.toLowerCase().trim())
                });
            }
            
            // Initialize audit log
            this.logAction('Therapist mode enabled');
            
            return { success: true, message: 'Therapist mode enabled successfully' };
        },
        
        /**
         * Disable therapist mode
         * @returns {Object} Result object
         */
        disable() {
            this.logAction('Therapist mode disabled');
            
            window.StorageManager.removeData('act_therapist_enabled');
            window.StorageManager.removeData('act_therapist_pin');
            window.StorageManager.removeData('act_therapist_authenticated');
            window.StorageManager.removeData('act_therapist_security');
            
            return { success: true, message: 'Therapist mode disabled' };
        },
        
        /**
         * Verify PIN
         * @param {string} pin - PIN to verify
         * @returns {boolean} Verification result
         */
        verifyPin(pin) {
            const storedHash = window.StorageManager.loadData('act_therapist_pin');
            if (!storedHash) {
                return false;
            }
            
            const isValid = this.hashPin(pin) === storedHash;
            if (isValid) {
                this.logAction('Successful PIN verification');
            } else {
                this.logAction('Failed PIN verification attempt');
            }
            
            return isValid;
        },
        
        /**
         * Change PIN
         * @param {string} oldPin - Current PIN
         * @param {string} newPin - New PIN
         * @returns {Object} Result object
         */
        changePin(oldPin, newPin) {
            if (!this.verifyPin(oldPin)) {
                return { success: false, message: 'Current PIN is incorrect' };
            }
            
            if (!newPin || newPin.length < 4) {
                return { success: false, message: 'New PIN must be at least 4 characters' };
            }
            
            window.StorageManager.saveData('act_therapist_pin', this.hashPin(newPin));
            this.logAction('PIN changed');
            
            return { success: true, message: 'PIN changed successfully' };
        },
        
        /**
         * Reset PIN using security question
         * @param {string} answer - Answer to security question
         * @param {string} newPin - New PIN
         * @returns {Object} Result object
         */
        resetPin(answer, newPin) {
            const security = window.StorageManager.loadData('act_therapist_security');
            if (!security) {
                return { success: false, message: 'No security question set up' };
            }
            
            const answerHash = this.hashPin(answer.toLowerCase().trim());
            if (answerHash !== security.answer) {
                this.logAction('Failed PIN reset attempt');
                return { success: false, message: 'Security answer is incorrect' };
            }
            
            if (!newPin || newPin.length < 4) {
                return { success: false, message: 'New PIN must be at least 4 characters' };
            }
            
            window.StorageManager.saveData('act_therapist_pin', this.hashPin(newPin));
            this.logAction('PIN reset via security question');
            
            return { success: true, message: 'PIN reset successfully' };
        },
        
        /**
         * Get security question
         * @returns {string|null} Security question or null
         */
        getSecurityQuestion() {
            const security = window.StorageManager.loadData('act_therapist_security');
            return security ? security.question : null;
        },
        
        /**
         * Hash function for PIN and security answers
         * @param {string} input - String to hash
         * @returns {string} Hashed string
         */
        hashPin(input) {
            let hash = 0;
            for (let i = 0; i < input.length; i++) {
                const char = input.charCodeAt(i);
                hash = ((hash << 5) - hash) + char;
                hash = hash & hash;
            }
            return hash.toString();
        },
        
        /**
         * Check if authenticated in current session
         * @returns {boolean} Authentication status
         */
        isAuthenticated() {
            return window.StorageManager.loadData('act_therapist_authenticated', false);
        },
        
        /**
         * Set authentication status
         * @param {boolean} value - Authentication status
         */
        setAuthenticated(value) {
            window.StorageManager.saveData('act_therapist_authenticated', value);
            if (value) {
                this.logAction('Therapist authenticated');
            } else {
                this.logAction('Therapist logged out');
            }
        },
        
        /**
         * Get all clinical notes
         * @returns {Array} Array of note objects
         */
        getNotes() {
            return window.StorageManager.loadData('act_therapist_notes', []);
        },
        
        /**
         * Get notes for specific session
         * @param {string} sessionId - Session ID
         * @returns {Array} Array of notes for session
         */
        getSessionNotes(sessionId) {
            const notes = this.getNotes();
            return notes.filter(note => note.sessionId === sessionId);
        },
        
        /**
         * Save clinical note
         * @param {Object} noteData - Note data
         * @returns {Object} Result object
         */
        saveNote(noteData) {
            if (!this.isAuthenticated()) {
                return { success: false, message: 'Not authenticated' };
            }
            
            const notes = this.getNotes();
            const newNote = {
                id: window.ACTUtils.generateId(),
                sessionId: noteData.sessionId || null,
                text: noteData.text || '',
                category: noteData.category || 'general',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            notes.push(newNote);
            window.StorageManager.saveData('act_therapist_notes', notes);
            this.logAction(`Clinical note created for session ${noteData.sessionId || 'general'}`);
            
            return { success: true, note: newNote };
        },
        
        /**
         * Update clinical note
         * @param {string} noteId - Note ID
         * @param {Object} updates - Fields to update
         * @returns {Object} Result object
         */
        updateNote(noteId, updates) {
            if (!this.isAuthenticated()) {
                return { success: false, message: 'Not authenticated' };
            }
            
            const notes = this.getNotes();
            const index = notes.findIndex(n => n.id === noteId);
            
            if (index === -1) {
                return { success: false, message: 'Note not found' };
            }
            
            notes[index] = {
                ...notes[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            
            window.StorageManager.saveData('act_therapist_notes', notes);
            this.logAction(`Clinical note updated: ${noteId}`);
            
            return { success: true, note: notes[index] };
        },
        
        /**
         * Delete clinical note
         * @param {string} noteId - Note ID
         * @returns {Object} Result object
         */
        deleteNote(noteId) {
            if (!this.isAuthenticated()) {
                return { success: false, message: 'Not authenticated' };
            }
            
            const notes = this.getNotes();
            const filtered = notes.filter(n => n.id !== noteId);
            
            if (filtered.length === notes.length) {
                return { success: false, message: 'Note not found' };
            }
            
            window.StorageManager.saveData('act_therapist_notes', filtered);
            this.logAction(`Clinical note deleted: ${noteId}`);
            
            return { success: true };
        },
        
        /**
         * Get audit log
         * @returns {Array} Array of audit log entries
         */
        getAuditLog() {
            return window.StorageManager.loadData('act_therapist_audit', []);
        },
        
        /**
         * Log therapist action
         * @param {string} action - Action description
         */
        logAction(action) {
            const log = this.getAuditLog();
            log.push({
                id: window.ACTUtils.generateId(),
                action: action,
                timestamp: new Date().toISOString()
            });
            
            // Keep only last 100 entries
            if (log.length > 100) {
                log.shift();
            }
            
            window.StorageManager.saveData('act_therapist_audit', log);
        },
        
        /**
         * Get therapist preferences
         * @returns {Object} Preferences object
         */
        getPreferences() {
            return window.StorageManager.loadData('act_therapist_preferences', {
                showClientIds: true,
                autoLockTimeout: 15,
                defaultNoteCategory: 'general'
            });
        },
        
        /**
         * Update therapist preferences
         * @param {Object} preferences - Preferences to update
         * @returns {boolean} Success status
         */
        updatePreferences(preferences) {
            const current = this.getPreferences();
            const updated = { ...current, ...preferences };
            return window.StorageManager.saveData('act_therapist_preferences', updated);
        },
        
        /**
         * Get session analytics for therapist view
         * @returns {Object} Analytics data
         */
        getSessionAnalytics() {
            const sessions = window.SessionManager?.getAllSessions() || [];
            const notes = this.getNotes();
            
            // Calculate statistics
            const totalSessions = sessions.length;
            const sessionsWithNotes = new Set(notes.map(n => n.sessionId)).size;
            const avgFlexibility = sessions.length > 0
                ? sessions.reduce((sum, s) => sum + (s.flexibility || 5), 0) / sessions.length
                : 0;
            
            // Recent activity
            const recentSessions = sessions
                .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
                .slice(0, 5);
            
            return {
                totalSessions,
                sessionsWithNotes,
                totalNotes: notes.length,
                avgFlexibility: avgFlexibility.toFixed(1),
                recentSessions
            };
        }
    };
    
    // ============================================================================
    // Therapist View Components
    // ============================================================================
    
    /**
     * PIN Setup Component
     */
    function PinSetup({ onComplete }) {
        const [pin, setPin] = useState('');
        const [confirmPin, setConfirmPin] = useState('');
        const [securityQuestion, setSecurityQuestion] = useState('');
        const [securityAnswer, setSecurityAnswer] = useState('');
        const [error, setError] = useState('');
        
        const handleSubmit = (e) => {
            e.preventDefault();
            setError('');
            
            if (pin !== confirmPin) {
                setError('PINs do not match');
                return;
            }
            
            const result = window.TherapistManager.enable(pin, securityQuestion, securityAnswer);
            if (result.success) {
                window.TherapistManager.setAuthenticated(true);
                onComplete();
            } else {
                setError(result.message);
            }
        };
        
        return e('div', { className: 'card' },
            e('div', { className: 'card-header' },
                e('h3', { className: 'card-title' }, 'Set Up Therapist Mode'),
                e('p', { className: 'card-subtitle' }, 
                    'Create a PIN to protect access to therapist features'
                )
            ),
            e('div', { className: 'card-body' },
                e('form', { onSubmit: handleSubmit },
                    error && e('div', { className: 'alert alert-error', style: { marginBottom: 'var(--spacing-md)' } }, error),
                    
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'Create PIN (minimum 4 characters)'),
                        e('input', {
                            type: 'password',
                            className: 'form-input',
                            value: pin,
                            onChange: (ev) => setPin(ev.target.value),
                            required: true,
                            minLength: 4,
                            placeholder: 'Enter PIN'
                        })
                    ),
                    
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'Confirm PIN'),
                        e('input', {
                            type: 'password',
                            className: 'form-input',
                            value: confirmPin,
                            onChange: (ev) => setConfirmPin(ev.target.value),
                            required: true,
                            minLength: 4,
                            placeholder: 'Confirm PIN'
                        })
                    ),
                    
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'Security Question (optional, for PIN recovery)'),
                        e('input', {
                            type: 'text',
                            className: 'form-input',
                            value: securityQuestion,
                            onChange: (ev) => setSecurityQuestion(ev.target.value),
                            placeholder: 'e.g., What is your favorite book?'
                        })
                    ),
                    
                    securityQuestion && e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'Security Answer'),
                        e('input', {
                            type: 'text',
                            className: 'form-input',
                            value: securityAnswer,
                            onChange: (ev) => setSecurityAnswer(ev.target.value),
                            placeholder: 'Enter answer'
                        })
                    ),
                    
                    e('button', {
                        type: 'submit',
                        className: 'btn btn-primary'
                    }, 'Enable Therapist Mode')
                )
            )
        );
    }
    
    /**
     * PIN Login Component
     */
    function PinLogin({ onSuccess, onReset }) {
        const [pin, setPin] = useState('');
        const [error, setError] = useState('');
        const [attempts, setAttempts] = useState(0);
        
        const handleSubmit = (e) => {
            e.preventDefault();
            setError('');
            
            if (window.TherapistManager.verifyPin(pin)) {
                window.TherapistManager.setAuthenticated(true);
                onSuccess();
            } else {
                setAttempts(attempts + 1);
                setError('Incorrect PIN');
                setPin('');
            }
        };
        
        const hasSecurityQuestion = window.TherapistManager.getSecurityQuestion() !== null;
        
        return e('div', { className: 'card' },
            e('div', { className: 'card-header' },
                e('h3', { className: 'card-title' }, '🔒 Therapist Mode Login'),
                e('p', { className: 'card-subtitle' }, 
                    'Enter your PIN to access therapist features'
                )
            ),
            e('div', { className: 'card-body' },
                e('form', { onSubmit: handleSubmit },
                    error && e('div', { className: 'alert alert-error', style: { marginBottom: 'var(--spacing-md)' } }, error),
                    
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'PIN'),
                        e('input', {
                            type: 'password',
                            className: 'form-input',
                            value: pin,
                            onChange: (ev) => setPin(ev.target.value),
                            required: true,
                            autoFocus: true,
                            placeholder: 'Enter PIN'
                        })
                    ),
                    
                    e('div', { className: 'flex gap-4', style: { flexWrap: 'wrap' } },
                        e('button', {
                            type: 'submit',
                            className: 'btn btn-primary'
                        }, 'Login'),
                        
                        hasSecurityQuestion && e('button', {
                            type: 'button',
                            className: 'btn btn-outline',
                            onClick: onReset
                        }, 'Forgot PIN?')
                    )
                )
            )
        );
    }
    
    /**
     * PIN Reset Component
     */
    function PinReset({ onBack, onSuccess }) {
        const [answer, setAnswer] = useState('');
        const [newPin, setNewPin] = useState('');
        const [confirmPin, setConfirmPin] = useState('');
        const [error, setError] = useState('');
        
        const securityQuestion = window.TherapistManager.getSecurityQuestion();
        
        const handleSubmit = (e) => {
            e.preventDefault();
            setError('');
            
            if (newPin !== confirmPin) {
                setError('PINs do not match');
                return;
            }
            
            const result = window.TherapistManager.resetPin(answer, newPin);
            if (result.success) {
                window.TherapistManager.setAuthenticated(true);
                onSuccess();
            } else {
                setError(result.message);
            }
        };
        
        return e('div', { className: 'card' },
            e('div', { className: 'card-header' },
                e('h3', { className: 'card-title' }, 'Reset PIN'),
                e('p', { className: 'card-subtitle' }, 
                    'Answer your security question to reset your PIN'
                )
            ),
            e('div', { className: 'card-body' },
                e('form', { onSubmit: handleSubmit },
                    error && e('div', { className: 'alert alert-error', style: { marginBottom: 'var(--spacing-md)' } }, error),
                    
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'Security Question'),
                        e('p', { style: { fontWeight: 'var(--font-weight-semibold)' } }, securityQuestion)
                    ),
                    
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'Answer'),
                        e('input', {
                            type: 'text',
                            className: 'form-input',
                            value: answer,
                            onChange: (ev) => setAnswer(ev.target.value),
                            required: true,
                            placeholder: 'Enter answer'
                        })
                    ),
                    
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'New PIN'),
                        e('input', {
                            type: 'password',
                            className: 'form-input',
                            value: newPin,
                            onChange: (ev) => setNewPin(ev.target.value),
                            required: true,
                            minLength: 4,
                            placeholder: 'Enter new PIN'
                        })
                    ),
                    
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'Confirm New PIN'),
                        e('input', {
                            type: 'password',
                            className: 'form-input',
                            value: confirmPin,
                            onChange: (ev) => setConfirmPin(ev.target.value),
                            required: true,
                            minLength: 4,
                            placeholder: 'Confirm new PIN'
                        })
                    ),
                    
                    e('div', { className: 'flex gap-4' },
                        e('button', {
                            type: 'submit',
                            className: 'btn btn-primary'
                        }, 'Reset PIN'),
                        e('button', {
                            type: 'button',
                            className: 'btn btn-outline',
                            onClick: onBack
                        }, 'Back to Login')
                    )
                )
            )
        );
    }
    
    /**
     * Session List Component
     */
    function SessionList({ onSelectSession }) {
        const [sessions, setSessions] = useState([]);
        const [sortBy, setSortBy] = useState('updated');
        
        useEffect(() => {
            const allSessions = window.SessionManager?.getSessions(sortBy, 'desc') || [];
            setSessions(allSessions);
        }, [sortBy]);
        
        if (sessions.length === 0) {
            return e('div', { className: 'alert alert-info' },
                'No sessions available. Sessions will appear here once created.'
            );
        }
        
        return e('div', null,
            e('div', { 
                className: 'flex gap-2',
                style: { marginBottom: 'var(--spacing-md)' }
            },
                e('label', { style: { marginRight: 'var(--spacing-sm)' } }, 'Sort by:'),
                ['updated', 'date', 'title'].map(sort =>
                    e('button', {
                        key: sort,
                        className: `btn btn-sm ${sortBy === sort ? 'btn-primary' : 'btn-outline'}`,
                        onClick: () => setSortBy(sort)
                    }, sort.charAt(0).toUpperCase() + sort.slice(1))
                )
            ),
            
            e('div', { className: 'session-list' },
                sessions.map(session => {
                    const notes = window.TherapistManager.getSessionNotes(session.id);
                    const totalEntries = Object.values(session.matrixData || {})
                        .reduce((sum, arr) => sum + (arr?.length || 0), 0);
                    
                    return e('div', {
                        key: session.id,
                        className: 'session-item',
                        style: {
                            padding: 'var(--spacing-md)',
                            marginBottom: 'var(--spacing-sm)',
                            background: 'var(--bg-secondary)',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            border: '1px solid var(--border-color)'
                        },
                        onClick: () => onSelectSession(session)
                    },
                        e('div', { 
                            style: { 
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'start'
                            }
                        },
                            e('div', null,
                                e('h4', { 
                                    style: { 
                                        fontSize: 'var(--font-size-lg)',
                                        fontWeight: 'var(--font-weight-semibold)',
                                        marginBottom: 'var(--spacing-xs)'
                                    }
                                }, session.title),
                                e('p', { 
                                    style: { 
                                        fontSize: 'var(--font-size-sm)',
                                        color: 'var(--text-secondary)'
                                    }
                                }, 
                                    `Created: ${new Date(session.createdAt).toLocaleDateString()} • `,
                                    `${totalEntries} entries • `,
                                    `${notes.length} notes`
                                )
                            ),
                            e('div', {
                                style: {
                                    padding: 'var(--spacing-xs) var(--spacing-sm)',
                                    background: 'var(--color-primary)',
                                    color: 'white',
                                    borderRadius: 'var(--radius-sm)',
                                    fontSize: 'var(--font-size-sm)'
                                }
                            }, `Flexibility: ${session.flexibility || 5}/10`)
                        )
                    );
                })
            )
        );
    }
    
    /**
     * Clinical Notes Component
     */
    function ClinicalNotes({ sessionId }) {
        const [notes, setNotes] = useState([]);
        const [newNote, setNewNote] = useState('');
        const [category, setCategory] = useState('general');
        const [editingId, setEditingId] = useState(null);
        const [editText, setEditText] = useState('');
        
        useEffect(() => {
            loadNotes();
        }, [sessionId]);
        
        const loadNotes = () => {
            const allNotes = sessionId 
                ? window.TherapistManager.getSessionNotes(sessionId)
                : window.TherapistManager.getNotes();
            setNotes(allNotes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        };
        
        const handleAddNote = (e) => {
            e.preventDefault();
            if (!newNote.trim()) return;
            
            const result = window.TherapistManager.saveNote({
                sessionId: sessionId,
                text: newNote,
                category: category
            });
            
            if (result.success) {
                setNewNote('');
                loadNotes();
            }
        };
        
        const handleUpdateNote = (noteId) => {
            window.TherapistManager.updateNote(noteId, { text: editText });
            setEditingId(null);
            setEditText('');
            loadNotes();
        };
        
        const handleDeleteNote = (noteId) => {
            if (confirm('Delete this note?')) {
                window.TherapistManager.deleteNote(noteId);
                loadNotes();
            }
        };
        
        return e('div', null,
            // Add Note Form
            e('form', { 
                onSubmit: handleAddNote,
                style: { marginBottom: 'var(--spacing-lg)' }
            },
                e('div', { className: 'form-group' },
                    e('label', { className: 'form-label' }, 'Add Clinical Note'),
                    e('textarea', {
                        className: 'form-input',
                        value: newNote,
                        onChange: (ev) => setNewNote(ev.target.value),
                        rows: 4,
                        placeholder: 'Enter clinical observations, progress notes, or treatment plans...'
                    })
                ),
                e('div', { className: 'flex gap-4', style: { alignItems: 'center' } },
                    e('select', {
                        className: 'form-input',
                        value: category,
                        onChange: (ev) => setCategory(ev.target.value),
                        style: { width: 'auto' }
                    },
                        e('option', { value: 'general' }, 'General'),
                        e('option', { value: 'assessment' }, 'Assessment'),
                        e('option', { value: 'progress' }, 'Progress'),
                        e('option', { value: 'treatment' }, 'Treatment Plan')
                    ),
                    e('button', {
                        type: 'submit',
                        className: 'btn btn-primary'
                    }, 'Add Note')
                )
            ),
            
            // Notes List
            notes.length === 0 
                ? e('div', { className: 'alert alert-info' }, 'No notes yet. Add your first clinical note above.')
                : e('div', { className: 'notes-list' },
                    notes.map(note =>
                        e('div', {
                            key: note.id,
                            className: 'note-item',
                            style: {
                                padding: 'var(--spacing-md)',
                                marginBottom: 'var(--spacing-md)',
                                background: 'var(--bg-secondary)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)'
                            }
                        },
                            e('div', {
                                style: {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: 'var(--spacing-sm)'
                                }
                            },
                                e('span', {
                                    style: {
                                        fontSize: 'var(--font-size-sm)',
                                        color: 'var(--text-secondary)'
                                    }
                                }, 
                                    `${new Date(note.createdAt).toLocaleString()} • ${note.category}`
                                ),
                                e('div', { className: 'flex gap-2' },
                                    e('button', {
                                        className: 'btn btn-sm btn-outline',
                                        onClick: () => {
                                            setEditingId(note.id);
                                            setEditText(note.text);
                                        }
                                    }, '✏️'),
                                    e('button', {
                                        className: 'btn btn-sm btn-danger',
                                        onClick: () => handleDeleteNote(note.id)
                                    }, '🗑️')
                                )
                            ),
                            editingId === note.id
                                ? e('div', null,
                                    e('textarea', {
                                        className: 'form-input',
                                        value: editText,
                                        onChange: (ev) => setEditText(ev.target.value),
                                        rows: 4,
                                        style: { marginBottom: 'var(--spacing-sm)' }
                                    }),
                                    e('div', { className: 'flex gap-2' },
                                        e('button', {
                                            className: 'btn btn-sm btn-primary',
                                            onClick: () => handleUpdateNote(note.id)
                                        }, 'Save'),
                                        e('button', {
                                            className: 'btn btn-sm btn-outline',
                                            onClick: () => {
                                                setEditingId(null);
                                                setEditText('');
                                            }
                                        }, 'Cancel')
                                    )
                                )
                                : e('p', { style: { whiteSpace: 'pre-wrap' } }, note.text)
                        )
                    )
                )
        );
    }
    
    /**
     * Therapist Dashboard Component
     */
    function TherapistDashboard({ onLogout }) {
        const [view, setView] = useState('overview');
        const [selectedSession, setSelectedSession] = useState(null);
        const [analytics, setAnalytics] = useState(null);
        
        useEffect(() => {
            setAnalytics(window.TherapistManager.getSessionAnalytics());
        }, []);
        
        const handleSelectSession = (session) => {
            setSelectedSession(session);
            setView('session-detail');
        };
        
        const handleBackToList = () => {
            setSelectedSession(null);
            setView('sessions');
        };
        
        // Session Detail View
        if (view === 'session-detail' && selectedSession) {
            return e('div', null,
                e('button', {
                    className: 'btn btn-outline',
                    onClick: handleBackToList,
                    style: { marginBottom: 'var(--spacing-md)' }
                }, '← Back to Sessions'),
                
                e('div', { className: 'card' },
                    e('div', { className: 'card-header' },
                        e('h3', { className: 'card-title' }, selectedSession.title),
                        e('p', { className: 'card-subtitle' },
                            `Session ID: ${selectedSession.id.substring(0, 8)}...`
                        )
                    ),
                    e('div', { className: 'card-body' },
                        e('div', { style: { marginBottom: 'var(--spacing-lg)' } },
                            e('p', null, `Created: ${new Date(selectedSession.createdAt).toLocaleString()}`),
                            e('p', null, `Last Updated: ${new Date(selectedSession.updatedAt).toLocaleString()}`),
                            e('p', null, `Flexibility Score: ${selectedSession.flexibility || 5}/10`)
                        ),
                        
                        e('h4', { 
                            style: { 
                                fontSize: 'var(--font-size-lg)',
                                marginBottom: 'var(--spacing-md)'
                            }
                        }, 'Matrix Data'),
                        e('div', {
                            style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(2, 1fr)',
                                gap: 'var(--spacing-md)',
                                marginBottom: 'var(--spacing-xl)'
                            }
                        },
                            ['q1', 'q2', 'q3', 'q4'].map(q => {
                                const items = selectedSession.matrixData?.[q] || [];
                                const labels = {
                                    q1: 'Away Moves (Observable)',
                                    q2: 'Toward Moves (Observable)',
                                    q3: 'Inner Experience (Away)',
                                    q4: 'Inner Experience (Toward)'
                                };
                                return e('div', {
                                    key: q,
                                    style: {
                                        padding: 'var(--spacing-md)',
                                        background: 'var(--bg-secondary)',
                                        borderRadius: 'var(--radius-md)'
                                    }
                                },
                                    e('h5', { 
                                        style: { 
                                            fontSize: 'var(--font-size-md)',
                                            marginBottom: 'var(--spacing-sm)'
                                        }
                                    }, labels[q]),
                                    e('p', { 
                                        style: { 
                                            fontSize: 'var(--font-size-sm)',
                                            color: 'var(--text-secondary)'
                                        }
                                    }, `${items.length} entries`)
                                );
                            })
                        )
                    )
                ),
                
                e('div', { className: 'card' },
                    e('div', { className: 'card-header' },
                        e('h3', { className: 'card-title' }, 'Clinical Notes')
                    ),
                    e('div', { className: 'card-body' },
                        e(ClinicalNotes, { sessionId: selectedSession.id })
                    )
                )
            );
        }
        
        // Main Dashboard Views
        return e('div', null,
            // Navigation Tabs
            e('div', { 
                className: 'flex gap-2',
                style: { marginBottom: 'var(--spacing-lg)' }
            },
                ['overview', 'sessions', 'notes', 'settings'].map(tab =>
                    e('button', {
                        key: tab,
                        className: `btn ${view === tab ? 'btn-primary' : 'btn-outline'}`,
                        onClick: () => setView(tab)
                    }, tab.charAt(0).toUpperCase() + tab.slice(1))
                ),
                e('button', {
                    className: 'btn btn-danger',
                    onClick: onLogout,
                    style: { marginLeft: 'auto' }
                }, 'Logout')
            ),
            
            // Overview View
            view === 'overview' && analytics && e('div', null,
                e('div', { className: 'card' },
                    e('div', { className: 'card-header' },
                        e('h3', { className: 'card-title' }, '📊 Overview')
                    ),
                    e('div', { className: 'card-body' },
                        e('div', {
                            style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                gap: 'var(--spacing-md)',
                                marginBottom: 'var(--spacing-lg)'
                            }
                        },
                            [
                                { label: 'Total Sessions', value: analytics.totalSessions, icon: '📊' },
                                { label: 'Sessions with Notes', value: analytics.sessionsWithNotes, icon: '📝' },
                                { label: 'Total Notes', value: analytics.totalNotes, icon: '💬' },
                                { label: 'Avg Flexibility', value: analytics.avgFlexibility, icon: '🎯' }
                            ].map((stat, i) =>
                                e('div', {
                                    key: i,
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
                        )
                    )
                ),
                
                e('div', { className: 'card' },
                    e('div', { className: 'card-header' },
                        e('h3', { className: 'card-title' }, 'Recent Sessions')
                    ),
                    e('div', { className: 'card-body' },
                        analytics.recentSessions.length === 0
                            ? e('p', { style: { color: 'var(--text-secondary)' } }, 'No sessions yet')
                            : analytics.recentSessions.map(session =>
                                e('div', {
                                    key: session.id,
                                    style: {
                                        padding: 'var(--spacing-sm)',
                                        marginBottom: 'var(--spacing-sm)',
                                        borderBottom: '1px solid var(--border-color)'
                                    }
                                },
                                    e('strong', null, session.title),
                                    e('span', { 
                                        style: { 
                                            marginLeft: 'var(--spacing-sm)',
                                            fontSize: 'var(--font-size-sm)',
                                            color: 'var(--text-secondary)'
                                        }
                                    }, new Date(session.updatedAt).toLocaleDateString())
                                )
                            )
                    )
                )
            ),
            
            // Sessions View
            view === 'sessions' && e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'All Sessions')
                ),
                e('div', { className: 'card-body' },
                    e(SessionList, { onSelectSession: handleSelectSession })
                )
            ),
            
            // Notes View
            view === 'notes' && e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'All Clinical Notes')
                ),
                e('div', { className: 'card-body' },
                    e(ClinicalNotes, { sessionId: null })
                )
            ),
            
            // Settings View
            view === 'settings' && e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'Therapist Settings')
                ),
                e('div', { className: 'card-body' },
                    e('div', { className: 'alert alert-warning', style: { marginBottom: 'var(--spacing-lg)' } },
                        '⚠️ Disabling therapist mode will remove PIN protection and clear all clinical notes.'
                    ),
                    e('button', {
                        className: 'btn btn-danger',
                        onClick: () => {
                            if (confirm('Are you sure you want to disable therapist mode? This will delete all clinical notes.')) {
                                window.TherapistManager.disable();
                                window.location.reload();
                            }
                        }
                    }, 'Disable Therapist Mode')
                )
            )
        );
    }
    
    // ============================================================================
    // Main Therapist View Component
    // ============================================================================
    window.TherapistView = function TherapistView() {
        const [isEnabled, setIsEnabled] = useState(false);
        const [isAuthenticated, setIsAuthenticated] = useState(false);
        const [showReset, setShowReset] = useState(false);
        
        useEffect(() => {
            setIsEnabled(window.TherapistManager.isEnabled());
            setIsAuthenticated(window.TherapistManager.isAuthenticated());
        }, []);
        
        const handleSetupComplete = () => {
            setIsEnabled(true);
            setIsAuthenticated(true);
        };
        
        const handleLoginSuccess = () => {
            setIsAuthenticated(true);
        };
        
        const handleResetSuccess = () => {
            setShowReset(false);
            setIsAuthenticated(true);
        };
        
        const handleLogout = () => {
            window.TherapistManager.setAuthenticated(false);
            setIsAuthenticated(false);
        };
        
        return e('div', { className: 'therapist-view' },
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' }, '👨‍⚕️ Therapist Mode'),
                    e('p', { className: 'card-subtitle' }, 
                        'Professional features for clinical practice'
                    )
                )
            ),
            
            !isEnabled
                ? e(PinSetup, { onComplete: handleSetupComplete })
                : !isAuthenticated
                    ? showReset
                        ? e(PinReset, { 
                            onBack: () => setShowReset(false),
                            onSuccess: handleResetSuccess
                        })
                        : e(PinLogin, { 
                            onSuccess: handleLoginSuccess,
                            onReset: () => setShowReset(true)
                        })
                    : e(TherapistDashboard, { onLogout: handleLogout })
        );
    };
    
    console.log('Therapist module loaded with React components');
})();
