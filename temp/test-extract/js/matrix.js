// ACT Matrix Application - Matrix Interface Module
(function() {
    'use strict';
    
    /* global React */
    const { useState, useEffect, useCallback } = React;
    const e = React.createElement;
    
    // ============================================================================
    // Matrix Data Manager
    // ============================================================================
    window.MatrixManager = {
        /**
         * Get matrix items from current session or global storage
         * @returns {Object} Matrix items object with q1-q4 arrays
         */
        getMatrixItems() {
            const currentSession = window.SessionManager?.getCurrentSession();
            if (currentSession && currentSession.matrixData) {
                return currentSession.matrixData;
            }
            
            return window.StorageManager.loadData('act_matrix_items', {
                q1: [], // Away Moves (Observable)
                q2: [], // Toward Moves (Observable)
                q3: [], // Inner Experience (Away)
                q4: []  // Inner Experience (Toward)
            });
        },
        
        /**
         * Save matrix items to current session or global storage
         * @param {Object} items - Matrix items object
         * @returns {boolean} Success status
         */
        saveMatrixItems(items) {
            const currentSession = window.SessionManager?.getCurrentSession();
            if (currentSession) {
                return window.SessionManager.updateSession(currentSession.id, {
                    matrixData: items
                });
            }
            
            return window.StorageManager.saveData('act_matrix_items', items);
        },
        
        /**
         * Add item to quadrant
         * @param {string} quadrant - Quadrant ID (q1-q4)
         * @param {string} text - Item text
         * @returns {boolean} Success status
         */
        addItem(quadrant, text) {
            if (!text || !text.trim()) return false;
            
            const items = this.getMatrixItems();
            if (!items[quadrant]) {
                items[quadrant] = [];
            }
            
            items[quadrant].push({
                id: window.ACTUtils.generateId(),
                text: text.trim(),
                createdAt: new Date().toISOString()
            });
            
            return this.saveMatrixItems(items);
        },
        
        /**
         * Update item text
         * @param {string} quadrant - Quadrant ID
         * @param {string} itemId - Item ID
         * @param {string} newText - New text
         * @returns {boolean} Success status
         */
        updateItem(quadrant, itemId, newText) {
            if (!newText || !newText.trim()) return false;
            
            const items = this.getMatrixItems();
            if (!items[quadrant]) return false;
            
            const item = items[quadrant].find(i => i.id === itemId);
            if (!item) return false;
            
            item.text = newText.trim();
            item.updatedAt = new Date().toISOString();
            
            return this.saveMatrixItems(items);
        },
        
        /**
         * Remove item from quadrant
         * @param {string} quadrant - Quadrant ID
         * @param {string} itemId - Item ID
         * @returns {boolean} Success status
         */
        removeItem(quadrant, itemId) {
            const items = this.getMatrixItems();
            if (items[quadrant]) {
                items[quadrant] = items[quadrant].filter(item => item.id !== itemId);
            }
            return this.saveMatrixItems(items);
        },
        
        /**
         * Clear quadrant
         * @param {string} quadrant - Quadrant ID
         * @returns {boolean} Success status
         */
        clearQuadrant(quadrant) {
            const items = this.getMatrixItems();
            items[quadrant] = [];
            return this.saveMatrixItems(items);
        },
        
        /**
         * Clear all quadrants
         * @returns {boolean} Success status
         */
        clearAll() {
            return this.saveMatrixItems({
                q1: [],
                q2: [],
                q3: [],
                q4: []
            });
        },
        
        /**
         * Get item count for quadrant
         * @param {string} quadrant - Quadrant ID
         * @returns {number} Item count
         */
        getItemCount(quadrant) {
            const items = this.getMatrixItems();
            return items[quadrant]?.length || 0;
        },
        
        /**
         * Get total item count
         * @returns {number} Total count
         */
        getTotalCount() {
            const items = this.getMatrixItems();
            return (items.q1?.length || 0) + 
                   (items.q2?.length || 0) + 
                   (items.q3?.length || 0) + 
                   (items.q4?.length || 0);
        }
    };
    
    // ============================================================================
    // Matrix View Component - Main container
    // ============================================================================
    window.MatrixView = function MatrixView() {
        const [matrixData, setMatrixData] = useState(() => window.MatrixManager.getMatrixItems());
        const [editingItem, setEditingItem] = useState(null);
        const [history, setHistory] = useState([]);
        const [historyIndex, setHistoryIndex] = useState(-1);
        
        // Load matrix data on mount and when session changes
        useEffect(() => {
            const loadData = () => {
                setMatrixData(window.MatrixManager.getMatrixItems());
            };
            
            loadData();
            
            // Listen for session changes
            window.addEventListener('sessionChanged', loadData);
            return () => window.removeEventListener('sessionChanged', loadData);
        }, []);
        
        // Save to history for undo/redo
        const saveToHistory = useCallback((newData) => {
            setHistory(prev => {
                const newHistory = prev.slice(0, historyIndex + 1);
                newHistory.push(window.ACTUtils.deepClone(newData));
                return newHistory.slice(-20); // Keep last 20 states
            });
            setHistoryIndex(prev => Math.min(prev + 1, 19));
        }, [historyIndex]);
        
        // Handle add item
        const handleAddItem = useCallback((quadrant, text) => {
            if (!text || !text.trim()) return;
            
            const newData = window.ACTUtils.deepClone(matrixData);
            newData[quadrant].push({
                id: window.ACTUtils.generateId(),
                text: text.trim(),
                createdAt: new Date().toISOString()
            });
            
            window.MatrixManager.saveMatrixItems(newData);
            setMatrixData(newData);
            saveToHistory(newData);
        }, [matrixData, saveToHistory]);
        
        // Handle remove item
        const handleRemoveItem = useCallback((quadrant, itemId) => {
            const newData = window.ACTUtils.deepClone(matrixData);
            newData[quadrant] = newData[quadrant].filter(item => item.id !== itemId);
            
            window.MatrixManager.saveMatrixItems(newData);
            setMatrixData(newData);
            saveToHistory(newData);
        }, [matrixData, saveToHistory]);
        
        // Handle edit item
        const handleEditItem = useCallback((quadrant, itemId, newText) => {
            if (!newText || !newText.trim()) return;
            
            const newData = window.ACTUtils.deepClone(matrixData);
            const item = newData[quadrant].find(i => i.id === itemId);
            if (item) {
                item.text = newText.trim();
                item.updatedAt = new Date().toISOString();
                
                window.MatrixManager.saveMatrixItems(newData);
                setMatrixData(newData);
                saveToHistory(newData);
            }
            setEditingItem(null);
        }, [matrixData, saveToHistory]);
        
        // Handle clear quadrant
        const handleClearQuadrant = useCallback((quadrant) => {
            if (!confirm('Are you sure you want to clear this quadrant?')) return;
            
            const newData = window.ACTUtils.deepClone(matrixData);
            newData[quadrant] = [];
            
            window.MatrixManager.saveMatrixItems(newData);
            setMatrixData(newData);
            saveToHistory(newData);
        }, [matrixData, saveToHistory]);
        
        // Handle clear all
        const handleClearAll = useCallback(() => {
            if (!confirm('Are you sure you want to clear all quadrants?')) return;
            
            const newData = { q1: [], q2: [], q3: [], q4: [] };
            window.MatrixManager.saveMatrixItems(newData);
            setMatrixData(newData);
            saveToHistory(newData);
        }, [saveToHistory]);
        
        // Undo
        const handleUndo = useCallback(() => {
            if (historyIndex > 0) {
                const newIndex = historyIndex - 1;
                const previousState = history[newIndex];
                window.MatrixManager.saveMatrixItems(previousState);
                setMatrixData(previousState);
                setHistoryIndex(newIndex);
            }
        }, [history, historyIndex]);
        
        // Redo
        const handleRedo = useCallback(() => {
            if (historyIndex < history.length - 1) {
                const newIndex = historyIndex + 1;
                const nextState = history[newIndex];
                window.MatrixManager.saveMatrixItems(nextState);
                setMatrixData(nextState);
                setHistoryIndex(newIndex);
            }
        }, [history, historyIndex]);
        
        return e('div', { className: 'matrix-view' },
            // Header with actions
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('div', null,
                        e('h2', { className: 'card-title' }, 'ACT Matrix'),
                        e('p', { className: 'card-subtitle' }, 
                            'Notice the difference between your five-senses and mental experiencing, and between moving toward and away'
                        )
                    ),
                    e('div', { style: { display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' } },
                        e('button', {
                            className: 'btn btn-secondary',
                            onClick: handleUndo,
                            disabled: historyIndex <= 0,
                            title: 'Undo'
                        }, '↶ Undo'),
                        e('button', {
                            className: 'btn btn-secondary',
                            onClick: handleRedo,
                            disabled: historyIndex >= history.length - 1,
                            title: 'Redo'
                        }, '↷ Redo'),
                        e('button', {
                            className: 'btn btn-danger',
                            onClick: handleClearAll,
                            title: 'Clear all quadrants'
                        }, '🗑️ Clear All')
                    )
                ),
                
                // Matrix diagram
                e('div', { className: 'card-body' },
                    e(MatrixDiagram, {
                        matrixData: matrixData,
                        onAddItem: handleAddItem,
                        onRemoveItem: handleRemoveItem,
                        onEditItem: handleEditItem,
                        onClearQuadrant: handleClearQuadrant,
                        editingItem: editingItem,
                        setEditingItem: setEditingItem
                    })
                )
            ),
            
            // Instructions
            e('div', { className: 'card', style: { marginTop: 'var(--spacing-lg)' } },
                e('div', { className: 'card-header' },
                    e('h3', { className: 'card-title' }, 'How to Use the Matrix')
                ),
                e('div', { className: 'card-body' },
                    e('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-md)' } },
                        e(InstructionCard, {
                            title: 'Upper Left: Away Moves',
                            description: 'Observable behaviors that move you away from what matters (avoidance, escape, control attempts)'
                        }),
                        e(InstructionCard, {
                            title: 'Upper Right: Toward Moves',
                            description: 'Observable behaviors that move you toward what matters (values-based actions)'
                        }),
                        e(InstructionCard, {
                            title: 'Lower Left: Inner Obstacles',
                            description: 'Difficult thoughts, feelings, sensations, or urges that hook you (the stuff you struggle with)'
                        }),
                        e(InstructionCard, {
                            title: 'Lower Right: What Matters',
                            description: 'Who and what is important to you (your values, what you care about)'
                        })
                    )
                )
            )
        );
    };
    
    // ============================================================================
    // Matrix Diagram Component
    // ============================================================================
    function MatrixDiagram({ matrixData, onAddItem, onRemoveItem, onEditItem, onClearQuadrant, editingItem, setEditingItem }) {
        return e('div', { className: 'matrix-container' },
            // Matrix structure
            e('div', { className: 'matrix-diagram' },
                // Axis labels
                e('div', { className: 'matrix-label top' }, 'Observable Behavior'),
                e('div', { className: 'matrix-label bottom' }, 'Inner Experience'),
                e('div', { className: 'matrix-label left' }, 'Away'),
                e('div', { className: 'matrix-label right' }, 'Toward'),
                e('div', { className: 'matrix-center' }, 'Me\nNoticing'),
                
                // Lines
                e('div', { className: 'matrix-lines' },
                    e('div', { className: 'matrix-vertical-line' }),
                    e('div', { className: 'matrix-horizontal-line' })
                ),
                
                // Quadrants
                e(Quadrant, {
                    id: 'q1',
                    title: 'Away Moves',
                    subtitle: '(Observable)',
                    items: matrixData.q1 || [],
                    className: 'quadrant q1',
                    itemClassName: 'away',
                    onAddItem: onAddItem,
                    onRemoveItem: onRemoveItem,
                    onEditItem: onEditItem,
                    onClear: onClearQuadrant,
                    editingItem: editingItem,
                    setEditingItem: setEditingItem
                }),
                
                e(Quadrant, {
                    id: 'q2',
                    title: 'Toward Moves',
                    subtitle: '(Observable)',
                    items: matrixData.q2 || [],
                    className: 'quadrant q2',
                    itemClassName: 'toward',
                    onAddItem: onAddItem,
                    onRemoveItem: onRemoveItem,
                    onEditItem: onEditItem,
                    onClear: onClearQuadrant,
                    editingItem: editingItem,
                    setEditingItem: setEditingItem
                }),
                
                e(Quadrant, {
                    id: 'q3',
                    title: 'Inner Obstacles',
                    subtitle: '(Hooks)',
                    items: matrixData.q3 || [],
                    className: 'quadrant q3',
                    itemClassName: 'away',
                    onAddItem: onAddItem,
                    onRemoveItem: onRemoveItem,
                    onEditItem: onEditItem,
                    onClear: onClearQuadrant,
                    editingItem: editingItem,
                    setEditingItem: setEditingItem
                }),
                
                e(Quadrant, {
                    id: 'q4',
                    title: 'What Matters',
                    subtitle: '(Values)',
                    items: matrixData.q4 || [],
                    className: 'quadrant q4',
                    itemClassName: 'toward',
                    onAddItem: onAddItem,
                    onRemoveItem: onRemoveItem,
                    onEditItem: onEditItem,
                    onClear: onClearQuadrant,
                    editingItem: editingItem,
                    setEditingItem: setEditingItem
                })
            )
        );
    }
    
    // ============================================================================
    // Quadrant Component
    // ============================================================================
    function Quadrant({ id, title, subtitle, items, className, itemClassName, onAddItem, onRemoveItem, onEditItem, onClear, editingItem, setEditingItem }) {
        const [inputValue, setInputValue] = useState('');
        const [showInput, setShowInput] = useState(false);
        
        const handleSubmit = (e) => {
            e.preventDefault();
            if (inputValue.trim()) {
                onAddItem(id, inputValue);
                setInputValue('');
                setShowInput(false);
            }
        };
        
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setInputValue('');
                setShowInput(false);
            }
        };
        
        return e('div', { className: className },
            // Quadrant header
            e('div', { className: 'quadrant-header' },
                e('div', null,
                    e('div', { className: 'quadrant-title' }, title),
                    e('div', { className: 'quadrant-subtitle' }, subtitle)
                ),
                e('div', { style: { display: 'flex', gap: '0.25rem' } },
                    e('button', {
                        className: 'btn-icon',
                        onClick: () => setShowInput(!showInput),
                        title: 'Add item',
                        'aria-label': 'Add item'
                    }, '+'),
                    items.length > 0 && e('button', {
                        className: 'btn-icon',
                        onClick: () => onClear(id),
                        title: 'Clear quadrant',
                        'aria-label': 'Clear quadrant'
                    }, '×')
                )
            ),
            
            // Add item form
            showInput && e('form', { 
                onSubmit: handleSubmit,
                className: 'quadrant-input-form'
            },
                e('input', {
                    type: 'text',
                    className: 'form-input',
                    placeholder: `Add ${title.toLowerCase()}...`,
                    value: inputValue,
                    onChange: (e) => setInputValue(e.target.value),
                    onKeyDown: handleKeyDown,
                    autoFocus: true,
                    maxLength: 200
                }),
                e('div', { style: { display: 'flex', gap: '0.5rem', marginTop: '0.5rem' } },
                    e('button', {
                        type: 'submit',
                        className: 'btn btn-primary btn-sm'
                    }, 'Add'),
                    e('button', {
                        type: 'button',
                        className: 'btn btn-secondary btn-sm',
                        onClick: () => {
                            setInputValue('');
                            setShowInput(false);
                        }
                    }, 'Cancel')
                )
            ),
            
            // Items list
            e('div', { className: 'quadrant-items' },
                items.map(item => 
                    e(MatrixItem, {
                        key: item.id,
                        item: item,
                        quadrant: id,
                        className: itemClassName,
                        onRemove: onRemoveItem,
                        onEdit: onEditItem,
                        isEditing: editingItem === item.id,
                        setEditing: setEditingItem
                    })
                )
            ),
            
            // Empty state
            items.length === 0 && !showInput && e('div', { 
                className: 'quadrant-empty',
                onClick: () => setShowInput(true)
            }, 
                e('p', null, 'Click + to add items')
            )
        );
    }
    
    // ============================================================================
    // Matrix Item Component
    // ============================================================================
    function MatrixItem({ item, quadrant, className, onRemove, onEdit, isEditing, setEditing }) {
        const [editValue, setEditValue] = useState(item.text);
        
        const handleSubmit = (e) => {
            e.preventDefault();
            if (editValue.trim()) {
                onEdit(quadrant, item.id, editValue);
            }
        };
        
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setEditValue(item.text);
                setEditing(null);
            }
        };
        
        if (isEditing) {
            return e('form', { 
                onSubmit: handleSubmit,
                className: `matrix-item ${className} editing`
            },
                e('input', {
                    type: 'text',
                    className: 'form-input',
                    value: editValue,
                    onChange: (e) => setEditValue(e.target.value),
                    onKeyDown: handleKeyDown,
                    autoFocus: true,
                    maxLength: 200
                }),
                e('div', { style: { display: 'flex', gap: '0.25rem', marginTop: '0.25rem' } },
                    e('button', {
                        type: 'submit',
                        className: 'btn btn-primary btn-sm'
                    }, 'Save'),
                    e('button', {
                        type: 'button',
                        className: 'btn btn-secondary btn-sm',
                        onClick: () => {
                            setEditValue(item.text);
                            setEditing(null);
                        }
                    }, 'Cancel')
                )
            );
        }
        
        return e('div', { 
            className: `matrix-item ${className}`,
            onClick: () => setEditing(item.id),
            title: 'Click to edit'
        },
            e('span', { className: 'matrix-item-text' }, item.text),
            e('button', {
                className: 'matrix-item-remove',
                onClick: (e) => {
                    e.stopPropagation();
                    onRemove(quadrant, item.id);
                },
                title: 'Remove item',
                'aria-label': 'Remove item'
            }, '×')
        );
    }
    
    // ============================================================================
    // Instruction Card Component
    // ============================================================================
    function InstructionCard({ title, description }) {
        return e('div', { 
            style: { 
                padding: 'var(--spacing-md)',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)'
            }
        },
            e('h4', { 
                style: { 
                    fontSize: 'var(--font-size-md)',
                    fontWeight: 'var(--font-weight-semibold)',
                    marginBottom: 'var(--spacing-sm)',
                    color: 'var(--text-primary)'
                }
            }, title),
            e('p', { 
                style: { 
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.5'
                }
            }, description)
        );
    }
    
    console.log('Matrix module loaded');
})();
