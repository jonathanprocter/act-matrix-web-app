// ACT Matrix Application - Utility Functions
(function() {
    'use strict';
    
    // ============================================================================
    // Storage Manager for localStorage operations
    // ============================================================================
    window.StorageManager = {
        /**
         * Save data to localStorage with error handling
         * @param {string} key - Storage key
         * @param {*} data - Data to store (will be JSON stringified)
         * @returns {boolean} Success status
         */
        saveData(key, data) {
            try {
                const serialized = JSON.stringify(data);
                localStorage.setItem(key, serialized);
                return true;
            } catch (error) {
                console.error('Error saving data:', error);
                // Handle quota exceeded error
                if (error.name === 'QuotaExceededError') {
                    console.warn('localStorage quota exceeded');
                }
                return false;
            }
        },
        
        /**
         * Load data from localStorage with error handling
         * @param {string} key - Storage key
         * @param {*} defaultValue - Default value if key doesn't exist
         * @returns {*} Parsed data or default value
         */
        loadData(key, defaultValue = null) {
            try {
                const data = localStorage.getItem(key);
                if (data === null) return defaultValue;
                return JSON.parse(data);
            } catch (error) {
                console.error('Error loading data:', error);
                return defaultValue;
            }
        },
        
        /**
         * Remove data from localStorage
         * @param {string} key - Storage key
         * @returns {boolean} Success status
         */
        removeData(key) {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (error) {
                console.error('Error removing data:', error);
                return false;
            }
        },
        
        /**
         * Clear all localStorage data
         * @returns {boolean} Success status
         */
        clearAll() {
            try {
                localStorage.clear();
                return true;
            } catch (error) {
                console.error('Error clearing data:', error);
                return false;
            }
        },
        
        /**
         * Check if a key exists in localStorage
         * @param {string} key - Storage key
         * @returns {boolean} Existence status
         */
        hasKey(key) {
            return localStorage.getItem(key) !== null;
        },
        
        /**
         * Get all keys from localStorage
         * @returns {string[]} Array of keys
         */
        getAllKeys() {
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                keys.push(localStorage.key(i));
            }
            return keys;
        },
        
        /**
         * Get storage size in bytes
         * @returns {number} Size in bytes
         */
        getStorageSize() {
            let total = 0;
            for (let key in localStorage) {
                if (Object.prototype.hasOwnProperty.call(localStorage, key)) {
                    total += localStorage[key].length + key.length;
                }
            }
            return total;
        },
        
        /**
         * Export all ACT data to JSON file
         */
        exportData() {
            const data = {
                sessions: this.loadData('act_sessions', []),
                currentSession: this.loadData('act_current_session', null),
                matrixItems: this.loadData('act_matrix_items', {}),
                settings: this.loadData('act_settings', {}),
                values: this.loadData('act_values', []),
                exportDate: new Date().toISOString(),
                version: '3.0.0'
            };
            
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `act-matrix-backup-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        },
        
        /**
         * Import data from JSON file
         * @param {File} file - JSON file to import
         * @returns {Promise<Object>} Imported data
         */
        importData(file) {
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
                        if (data.sessions) this.saveData('act_sessions', data.sessions);
                        if (data.currentSession) this.saveData('act_current_session', data.currentSession);
                        if (data.matrixItems) this.saveData('act_matrix_items', data.matrixItems);
                        if (data.settings) this.saveData('act_settings', data.settings);
                        if (data.values) this.saveData('act_values', data.values);
                        
                        resolve(data);
                    } catch (error) {
                        reject(error);
                    }
                };
                reader.onerror = () => reject(new Error('Failed to read file'));
                reader.readAsText(file);
            });
        }
    };
    
    // ============================================================================
    // Utility Functions
    // ============================================================================
    window.ACTUtils = {
        /**
         * Format date to readable string
         * @param {Date|string|number} date - Date to format
         * @returns {string} Formatted date string
         */
        formatDate(date) {
            if (!date) return '';
            const d = new Date(date);
            if (isNaN(d.getTime())) return '';
            return d.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
        },
        
        /**
         * Format date with time
         * @param {Date|string|number} date - Date to format
         * @returns {string} Formatted date-time string
         */
        formatDateTime(date) {
            if (!date) return '';
            const d = new Date(date);
            if (isNaN(d.getTime())) return '';
            return d.toLocaleString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        },
        
        /**
         * Format time only
         * @param {Date|string|number} date - Date to format
         * @returns {string} Formatted time string
         */
        formatTime(date) {
            if (!date) return '';
            const d = new Date(date);
            if (isNaN(d.getTime())) return '';
            return d.toLocaleTimeString('en-US', { 
                hour: '2-digit',
                minute: '2-digit'
            });
        },
        
        /**
         * Get relative time string (e.g., "2 hours ago")
         * @param {Date|string|number} date - Date to compare
         * @returns {string} Relative time string
         */
        getRelativeTime(date) {
            if (!date) return '';
            const d = new Date(date);
            if (isNaN(d.getTime())) return '';
            
            const now = new Date();
            const diffMs = now - d;
            const diffSec = Math.floor(diffMs / 1000);
            const diffMin = Math.floor(diffSec / 60);
            const diffHour = Math.floor(diffMin / 60);
            const diffDay = Math.floor(diffHour / 24);
            
            if (diffSec < 60) return 'just now';
            if (diffMin < 60) return `${diffMin} minute${diffMin !== 1 ? 's' : ''} ago`;
            if (diffHour < 24) return `${diffHour} hour${diffHour !== 1 ? 's' : ''} ago`;
            if (diffDay < 7) return `${diffDay} day${diffDay !== 1 ? 's' : ''} ago`;
            if (diffDay < 30) return `${Math.floor(diffDay / 7)} week${Math.floor(diffDay / 7) !== 1 ? 's' : ''} ago`;
            if (diffDay < 365) return `${Math.floor(diffDay / 30)} month${Math.floor(diffDay / 30) !== 1 ? 's' : ''} ago`;
            return `${Math.floor(diffDay / 365)} year${Math.floor(diffDay / 365) !== 1 ? 's' : ''} ago`;
        },
        
        /**
         * Generate unique ID with collision prevention
         * @returns {string} Unique ID
         */
        generateId() {
            return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
        },
        
        /**
         * Debounce function - delays execution until after wait time
         * @param {Function} func - Function to debounce
         * @param {number} wait - Wait time in milliseconds
         * @returns {Function} Debounced function
         */
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },
        
        /**
         * Throttle function - limits execution frequency
         * @param {Function} func - Function to throttle
         * @param {number} limit - Time limit in milliseconds
         * @returns {Function} Throttled function
         */
        throttle(func, limit) {
            let inThrottle;
            return function(...args) {
                if (!inThrottle) {
                    func.apply(this, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },
        
        /**
         * Validate email address
         * @param {string} email - Email to validate
         * @returns {boolean} Validation result
         */
        validateEmail(email) {
            if (!email || typeof email !== 'string') return false;
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email.trim());
        },
        
        /**
         * Validate URL
         * @param {string} url - URL to validate
         * @returns {boolean} Validation result
         */
        validateURL(url) {
            if (!url || typeof url !== 'string') return false;
            try {
                new URL(url);
                return true;
            } catch {
                return false;
            }
        },
        
        /**
         * Validate JSON string
         * @param {string} str - String to validate
         * @returns {boolean} Validation result
         */
        validateJSON(str) {
            if (!str || typeof str !== 'string') return false;
            try {
                JSON.parse(str);
                return true;
            } catch {
                return false;
            }
        },
        
        /**
         * Truncate text to specified length
         * @param {string} text - Text to truncate
         * @param {number} length - Maximum length
         * @returns {string} Truncated text
         */
        truncate(text, length) {
            if (!text || typeof text !== 'string') return '';
            if (text.length <= length) return text;
            return text.substr(0, length).trim() + '...';
        },
        
        /**
         * Capitalize first letter of string
         * @param {string} str - String to capitalize
         * @returns {string} Capitalized string
         */
        capitalize(str) {
            if (!str || typeof str !== 'string') return '';
            return str.charAt(0).toUpperCase() + str.slice(1);
        },
        
        /**
         * Convert string to slug (URL-friendly)
         * @param {string} str - String to slugify
         * @returns {string} Slugified string
         */
        slugify(str) {
            if (!str || typeof str !== 'string') return '';
            return str
                .toLowerCase()
                .trim()
                .replace(/[^\w\s-]/g, '')
                .replace(/[\s_-]+/g, '-')
                .replace(/^-+|-+$/g, '');
        },
        
        /**
         * Deep clone an object
         * @param {*} obj - Object to clone
         * @returns {*} Cloned object
         */
        deepClone(obj) {
            if (obj === null || typeof obj !== 'object') return obj;
            if (obj instanceof Date) return new Date(obj.getTime());
            if (obj instanceof Array) return obj.map(item => this.deepClone(item));
            if (obj instanceof Object) {
                const clonedObj = {};
                for (const key in obj) {
                    if (Object.prototype.hasOwnProperty.call(obj, key)) {
                        clonedObj[key] = this.deepClone(obj[key]);
                    }
                }
                return clonedObj;
            }
        },
        
        /**
         * Deep merge two objects
         * @param {Object} target - Target object
         * @param {Object} source - Source object
         * @returns {Object} Merged object
         */
        deepMerge(target, source) {
            const output = Object.assign({}, target);
            if (this.isObject(target) && this.isObject(source)) {
                Object.keys(source).forEach(key => {
                    if (this.isObject(source[key])) {
                        if (!(key in target)) {
                            Object.assign(output, { [key]: source[key] });
                        } else {
                            output[key] = this.deepMerge(target[key], source[key]);
                        }
                    } else {
                        Object.assign(output, { [key]: source[key] });
                    }
                });
            }
            return output;
        },
        
        /**
         * Check if value is an object
         * @param {*} item - Value to check
         * @returns {boolean} Check result
         */
        isObject(item) {
            return item && typeof item === 'object' && !Array.isArray(item);
        },
        
        /**
         * Get unique values from array
         * @param {Array} arr - Input array
         * @returns {Array} Array with unique values
         */
        unique(arr) {
            if (!Array.isArray(arr)) return [];
            return [...new Set(arr)];
        },
        
        /**
         * Group array items by key
         * @param {Array} arr - Input array
         * @param {string|Function} key - Key or function to group by
         * @returns {Object} Grouped object
         */
        groupBy(arr, key) {
            if (!Array.isArray(arr)) return {};
            return arr.reduce((result, item) => {
                const groupKey = typeof key === 'function' ? key(item) : item[key];
                if (!result[groupKey]) result[groupKey] = [];
                result[groupKey].push(item);
                return result;
            }, {});
        },
        
        /**
         * Sort array by key
         * @param {Array} arr - Input array
         * @param {string|Function} key - Key or function to sort by
         * @param {string} order - Sort order ('asc' or 'desc')
         * @returns {Array} Sorted array
         */
        sortBy(arr, key, order = 'asc') {
            if (!Array.isArray(arr)) return [];
            const sorted = [...arr].sort((a, b) => {
                const aVal = typeof key === 'function' ? key(a) : a[key];
                const bVal = typeof key === 'function' ? key(b) : b[key];
                if (aVal < bVal) return order === 'asc' ? -1 : 1;
                if (aVal > bVal) return order === 'asc' ? 1 : -1;
                return 0;
            });
            return sorted;
        },
        
        /**
         * Log error with context
         * @param {string} context - Error context
         * @param {Error} error - Error object
         */
        logError(context, error) {
            console.error(`[${context}]`, error);
            // Could be extended to send to error tracking service
        },
        
        /**
         * Log debug message (only in development)
         * @param {string} message - Debug message
         * @param {*} data - Additional data
         */
        logDebug(message, data) {
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
                console.log(`[DEBUG] ${message}`, data);
            }
        }
    };
    
    console.log('Utils module loaded');
})();
