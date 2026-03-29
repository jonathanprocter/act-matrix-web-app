// ACT Matrix Application - Session Management Module
(function() {
    'use strict';
    
    // ============================================================================
    // Session Manager - Complete session lifecycle management
    // ============================================================================
    window.SessionManager = {
        /**
         * Get all sessions from storage
         * @returns {Array} Array of session objects
         */
        getAllSessions() {
            return window.StorageManager.loadData('act_sessions', []);
        },
        
        /**
         * Get sessions with sorting options
         * @param {string} sortBy - Sort field ('date', 'title', 'updated')
         * @param {string} order - Sort order ('asc' or 'desc')
         * @returns {Array} Sorted array of sessions
         */
        getSessions(sortBy = 'updated', order = 'desc') {
            const sessions = this.getAllSessions();
            
            const sortFunctions = {
                date: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
                title: (a, b) => (a.title || '').localeCompare(b.title || ''),
                updated: (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt)
            };
            
            const sortFn = sortFunctions[sortBy] || sortFunctions.updated;
            const sorted = [...sessions].sort(sortFn);
            
            return order === 'desc' ? sorted.reverse() : sorted;
        },
        
        /**
         * Get session by ID
         * @param {string} id - Session ID
         * @returns {Object|null} Session object or null
         */
        getSession(id) {
            if (!id) return null;
            const sessions = this.getAllSessions();
            return sessions.find(s => s.id === id) || null;
        },
        
        /**
         * Create new session
         * @param {Object} sessionData - Initial session data
         * @returns {Object|null} Created session or null on error
         */
        createSession(sessionData = {}) {
            try {
                const newSession = {
                    id: window.ACTUtils.generateId(),
                    title: sessionData.title || `Session ${new Date().toLocaleDateString()}`,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                    matrixData: sessionData.matrixData || {
                        q1: [], // Away Moves (Observable)
                        q2: [], // Toward Moves (Observable)
                        q3: [], // Inner Experience (Away)
                        q4: []  // Inner Experience (Toward)
                    },
                    notes: sessionData.notes || '',
                    flexibility: sessionData.flexibility || 5,
                    metadata: {
                        version: '3.0.0',
                        ...sessionData.metadata
                    }
                };
                
                const sessions = this.getAllSessions();
                sessions.push(newSession);
                
                if (window.StorageManager.saveData('act_sessions', sessions)) {
                    return newSession;
                }
                return null;
            } catch (error) {
                window.ACTUtils.logError('SessionManager.createSession', error);
                return null;
            }
        },
        
        /**
         * Update existing session
         * @param {string} id - Session ID
         * @param {Object} updates - Fields to update
         * @returns {boolean} Success status
         */
        updateSession(id, updates) {
            try {
                if (!id) return false;
                
                const sessions = this.getAllSessions();
                const index = sessions.findIndex(s => s.id === id);
                
                if (index === -1) return false;
                
                sessions[index] = {
                    ...sessions[index],
                    ...updates,
                    id: sessions[index].id, // Preserve ID
                    createdAt: sessions[index].createdAt, // Preserve creation date
                    updatedAt: new Date().toISOString()
                };
                
                return window.StorageManager.saveData('act_sessions', sessions);
            } catch (error) {
                window.ACTUtils.logError('SessionManager.updateSession', error);
                return false;
            }
        },
        
        /**
         * Save session (create or update)
         * @param {Object} session - Session object
         * @returns {boolean} Success status
         */
        saveSession(session) {
            try {
                if (!session) return false;
                
                const sessions = this.getAllSessions();
                const index = sessions.findIndex(s => s.id === session.id);
                
                if (index >= 0) {
                    // Update existing session
                    sessions[index] = { 
                        ...session, 
                        updatedAt: new Date().toISOString() 
                    };
                } else {
                    // Create new session
                    sessions.push({
                        ...session,
                        id: session.id || window.ACTUtils.generateId(),
                        createdAt: session.createdAt || new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    });
                }
                
                return window.StorageManager.saveData('act_sessions', sessions);
            } catch (error) {
                window.ACTUtils.logError('SessionManager.saveSession', error);
                return false;
            }
        },
        
        /**
         * Delete session by ID
         * @param {string} id - Session ID
         * @returns {boolean} Success status
         */
        deleteSession(id) {
            try {
                if (!id) return false;
                
                const sessions = this.getAllSessions();
                const filtered = sessions.filter(s => s.id !== id);
                
                // If deleting current session, clear it
                const currentId = window.StorageManager.loadData('act_current_session');
                if (currentId === id) {
                    window.StorageManager.removeData('act_current_session');
                }
                
                return window.StorageManager.saveData('act_sessions', filtered);
            } catch (error) {
                window.ACTUtils.logError('SessionManager.deleteSession', error);
                return false;
            }
        },
        
        /**
         * Delete multiple sessions
         * @param {Array} ids - Array of session IDs
         * @returns {boolean} Success status
         */
        deleteSessions(ids) {
            try {
                if (!Array.isArray(ids) || ids.length === 0) return false;
                
                const sessions = this.getAllSessions();
                const filtered = sessions.filter(s => !ids.includes(s.id));
                
                // Clear current session if it's being deleted
                const currentId = window.StorageManager.loadData('act_current_session');
                if (ids.includes(currentId)) {
                    window.StorageManager.removeData('act_current_session');
                }
                
                return window.StorageManager.saveData('act_sessions', filtered);
            } catch (error) {
                window.ACTUtils.logError('SessionManager.deleteSessions', error);
                return false;
            }
        },
        
        /**
         * Get current active session
         * @returns {Object|null} Current session or null
         */
        getCurrentSession() {
            const currentId = window.StorageManager.loadData('act_current_session');
            if (!currentId) return null;
            return this.getSession(currentId);
        },
        
        /**
         * Set current active session
         * @param {string} id - Session ID
         * @returns {boolean} Success status
         */
        setCurrentSession(id) {
            try {
                if (!id) return false;
                
                // Verify session exists
                const session = this.getSession(id);
                if (!session) return false;
                
                return window.StorageManager.saveData('act_current_session', id);
            } catch (error) {
                window.ACTUtils.logError('SessionManager.setCurrentSession', error);
                return false;
            }
        },
        
        /**
         * Clear current session
         * @returns {boolean} Success status
         */
        clearCurrentSession() {
            return window.StorageManager.removeData('act_current_session');
        },
        
        /**
         * Search sessions by query
         * @param {string} query - Search query
         * @returns {Array} Matching sessions
         */
        searchSessions(query) {
            if (!query || typeof query !== 'string') return this.getAllSessions();
            
            const lowerQuery = query.toLowerCase().trim();
            const sessions = this.getAllSessions();
            
            return sessions.filter(session => {
                // Search in title
                if (session.title && session.title.toLowerCase().includes(lowerQuery)) {
                    return true;
                }
                
                // Search in notes
                if (session.notes && session.notes.toLowerCase().includes(lowerQuery)) {
                    return true;
                }
                
                // Search in matrix data
                if (session.matrixData) {
                    for (const quadrant of ['q1', 'q2', 'q3', 'q4']) {
                        if (Array.isArray(session.matrixData[quadrant])) {
                            for (const item of session.matrixData[quadrant]) {
                                const text = typeof item === 'string' ? item : item.text;
                                if (text && text.toLowerCase().includes(lowerQuery)) {
                                    return true;
                                }
                            }
                        }
                    }
                }
                
                return false;
            });
        },
        
        /**
         * Filter sessions by date range
         * @param {Date|string} startDate - Start date
         * @param {Date|string} endDate - End date
         * @returns {Array} Filtered sessions
         */
        filterByDateRange(startDate, endDate) {
            const sessions = this.getAllSessions();
            const start = new Date(startDate);
            const end = new Date(endDate);
            
            if (isNaN(start.getTime()) || isNaN(end.getTime())) {
                return sessions;
            }
            
            return sessions.filter(session => {
                const sessionDate = new Date(session.createdAt);
                return sessionDate >= start && sessionDate <= end;
            });
        },
        
        /**
         * Get session statistics
         * @returns {Object} Statistics object
         */
        getStatistics() {
            const sessions = this.getAllSessions();
            
            if (sessions.length === 0) {
                return {
                    total: 0,
                    lastModified: null,
                    averageFlexibility: 0,
                    totalEntries: 0
                };
            }
            
            const totalFlexibility = sessions.reduce((sum, s) => sum + (s.flexibility || 0), 0);
            const totalEntries = sessions.reduce((sum, s) => {
                if (!s.matrixData) return sum;
                return sum + 
                    (s.matrixData.q1?.length || 0) +
                    (s.matrixData.q2?.length || 0) +
                    (s.matrixData.q3?.length || 0) +
                    (s.matrixData.q4?.length || 0);
            }, 0);
            
            const sortedByDate = [...sessions].sort((a, b) => 
                new Date(b.updatedAt) - new Date(a.updatedAt)
            );
            
            return {
                total: sessions.length,
                lastModified: sortedByDate[0]?.updatedAt || null,
                averageFlexibility: totalFlexibility / sessions.length,
                totalEntries: totalEntries
            };
        },
        
        /**
         * Export session to JSON
         * @param {string} id - Session ID
         * @returns {string|null} JSON string or null
         */
        exportSession(id) {
            try {
                const session = this.getSession(id);
                if (!session) return null;
                return JSON.stringify(session, null, 2);
            } catch (error) {
                window.ACTUtils.logError('SessionManager.exportSession', error);
                return null;
            }
        },
        
        /**
         * Import session from JSON
         * @param {string} jsonString - JSON string
         * @returns {Object|null} Imported session or null
         */
        importSession(jsonString) {
            try {
                const session = JSON.parse(jsonString);
                
                // Validate session structure
                if (!session.id || !session.createdAt) {
                    throw new Error('Invalid session format');
                }
                
                // Generate new ID to avoid conflicts
                session.id = window.ACTUtils.generateId();
                session.importedAt = new Date().toISOString();
                
                if (this.saveSession(session)) {
                    return session;
                }
                return null;
            } catch (error) {
                window.ACTUtils.logError('SessionManager.importSession', error);
                return null;
            }
        },
        
        /**
         * Duplicate session
         * @param {string} id - Session ID to duplicate
         * @returns {Object|null} Duplicated session or null
         */
        duplicateSession(id) {
            try {
                const session = this.getSession(id);
                if (!session) return null;
                
                const duplicate = window.ACTUtils.deepClone(session);
                duplicate.id = window.ACTUtils.generateId();
                duplicate.title = `${session.title} (Copy)`;
                duplicate.createdAt = new Date().toISOString();
                duplicate.updatedAt = new Date().toISOString();
                
                if (this.saveSession(duplicate)) {
                    return duplicate;
                }
                return null;
            } catch (error) {
                window.ACTUtils.logError('SessionManager.duplicateSession', error);
                return null;
            }
        },
        
        /**
         * Create automatic backup
         * @returns {boolean} Success status
         */
        createBackup() {
            try {
                const backup = {
                    sessions: this.getAllSessions(),
                    currentSession: window.StorageManager.loadData('act_current_session'),
                    timestamp: new Date().toISOString(),
                    version: '3.0.0'
                };
                
                return window.StorageManager.saveData('act_sessions_backup', backup);
            } catch (error) {
                window.ACTUtils.logError('SessionManager.createBackup', error);
                return false;
            }
        },
        
        /**
         * Restore from backup
         * @returns {boolean} Success status
         */
        restoreFromBackup() {
            try {
                const backup = window.StorageManager.loadData('act_sessions_backup');
                if (!backup || !backup.sessions) return false;
                
                window.StorageManager.saveData('act_sessions', backup.sessions);
                if (backup.currentSession) {
                    window.StorageManager.saveData('act_current_session', backup.currentSession);
                }
                
                return true;
            } catch (error) {
                window.ACTUtils.logError('SessionManager.restoreFromBackup', error);
                return false;
            }
        },
        
        /**
         * Validate session data structure
         * @param {Object} session - Session to validate
         * @returns {boolean} Validation result
         */
        validateSession(session) {
            if (!session || typeof session !== 'object') return false;
            if (!session.id || typeof session.id !== 'string') return false;
            if (!session.createdAt) return false;
            if (!session.matrixData || typeof session.matrixData !== 'object') return false;
            
            // Validate matrix data structure
            const requiredQuadrants = ['q1', 'q2', 'q3', 'q4'];
            for (const q of requiredQuadrants) {
                if (!Array.isArray(session.matrixData[q])) return false;
            }
            
            return true;
        }
    };
    
    console.log('Sessions module loaded');
})();
