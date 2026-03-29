/* therapist-mode.js - Therapist Mode Module */
/* Version 3.0.0 - Optional Clinician Features */

const TherapistMode = {
  
  isActive: false,
  password: null,
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
  timeoutId: null,
  
  /**
   * Initialize therapist mode
   */
  init() {
    this.loadState();
    this.setupSessionTimeout();
    console.log('✓ Therapist mode initialized');
  },
  
  /**
   * Load therapist mode state from localStorage
   */
  loadState() {
    const stored = localStorage.getItem('therapist_mode');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        this.isActive = data.isActive || false;
        this.password = data.password || null;
        
        // Check if session has expired
        if (this.isActive && data.lastActivity) {
          const timeSinceActivity = Date.now() - data.lastActivity;
          if (timeSinceActivity > this.sessionTimeout) {
            this.deactivate();
          }
        }
      } catch (e) {
        console.error('Error loading therapist mode state:', e);
      }
    }
  },
  
  /**
   * Save therapist mode state
   */
  saveState() {
    const data = {
      isActive: this.isActive,
      password: this.password,
      lastActivity: Date.now()
    };
    localStorage.setItem('therapist_mode', JSON.stringify(data));
  },
  
  /**
   * Setup session timeout
   */
  setupSessionTimeout() {
    if (this.isActive) {
      this.resetTimeout();
      
      // Reset timeout on user activity
      ['mousedown', 'keydown', 'scroll', 'touchstart'].forEach(event => {
        document.addEventListener(event, () => this.resetTimeout(), { passive: true });
      });
    }
  },
  
  /**
   * Reset session timeout
   */
  resetTimeout() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    
    this.timeoutId = setTimeout(() => {
      this.deactivate();
      alert('Therapist mode session has expired due to inactivity.');
    }, this.sessionTimeout);
    
    this.saveState();
  },
  
  /**
   * Activate therapist mode
   */
  activate(password) {
    if (!password) {
      return { success: false, message: 'Password is required' };
    }
    
    // First time setup
    if (!this.password) {
      this.password = this.hashPassword(password);
      this.isActive = true;
      this.saveState();
      this.setupSessionTimeout();
      return { success: true, message: 'Therapist mode activated and password set' };
    }
    
    // Verify password
    if (this.hashPassword(password) === this.password) {
      this.isActive = true;
      this.saveState();
      this.setupSessionTimeout();
      return { success: true, message: 'Therapist mode activated' };
    }
    
    return { success: false, message: 'Incorrect password' };
  },
  
  /**
   * Deactivate therapist mode
   */
  deactivate() {
    this.isActive = false;
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.saveState();
  },
  
  /**
   * Change password
   */
  changePassword(oldPassword, newPassword) {
    if (!this.password) {
      return { success: false, message: 'No password set' };
    }
    
    if (this.hashPassword(oldPassword) !== this.password) {
      return { success: false, message: 'Incorrect current password' };
    }
    
    if (!newPassword || newPassword.length < 6) {
      return { success: false, message: 'New password must be at least 6 characters' };
    }
    
    this.password = this.hashPassword(newPassword);
    this.saveState();
    return { success: true, message: 'Password changed successfully' };
  },
  
  /**
   * Simple password hashing (for client-side only)
   */
  hashPassword(password) {
    // Simple hash - in production, use proper encryption
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash.toString();
  },
  
  /**
   * Save clinical notes
   */
  saveClinicalNotes(sessionId, notes) {
    if (!this.isActive) {
      return { success: false, message: 'Therapist mode not active' };
    }
    
    const key = `clinical_notes_${sessionId}`;
    localStorage.setItem(key, JSON.stringify({
      notes: notes,
      timestamp: Date.now(),
      sessionId: sessionId
    }));
    
    return { success: true, message: 'Clinical notes saved' };
  },
  
  /**
   * Load clinical notes
   */
  loadClinicalNotes(sessionId) {
    if (!this.isActive) {
      return null;
    }
    
    const key = `clinical_notes_${sessionId}`;
    const stored = localStorage.getItem(key);
    
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error loading clinical notes:', e);
        return null;
      }
    }
    
    return null;
  },
  
  /**
   * Get all clinical notes
   */
  getAllClinicalNotes() {
    if (!this.isActive) {
      return [];
    }
    
    const notes = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('clinical_notes_')) {
        try {
          const data = JSON.parse(localStorage.getItem(key));
          notes.push(data);
        } catch (e) {
          console.error('Error loading note:', e);
        }
      }
    }
    
    return notes.sort((a, b) => b.timestamp - a.timestamp);
  },
  
  /**
   * Generate homework suggestions
   */
  generateHomeworkSuggestions(matrixData) {
    const suggestions = [];
    
    const towardCount = matrixData.toward?.length || 0;
    const awayCount = matrixData.away?.length || 0;
    const valuesCount = matrixData.values?.length || 0;
    
    if (awayCount > towardCount) {
      suggestions.push({
        title: 'Values-Based Behavioral Activation',
        description: 'Client shows high avoidance. Assign graduated exposure to valued activities.',
        exercise: 'Daily Matrix Mapping with focus on identifying one toward move per day'
      });
    }
    
    if (valuesCount < 3) {
      suggestions.push({
        title: 'Values Clarification',
        description: 'Limited values identified. Focus on values exploration.',
        exercise: 'Complete Values Clarification Exercise and Bull's-Eye Assessment'
      });
    }
    
    suggestions.push({
      title: 'Mindfulness Practice',
      description: 'Build present-moment awareness and acceptance skills.',
      exercise: 'Five Senses Noticing Exercise twice daily'
    });
    
    return suggestions;
  },
  
  /**
   * Check if therapist mode is active
   */
  isTherapistMode() {
    return this.isActive;
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => TherapistMode.init());
} else {
  TherapistMode.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TherapistMode;
}
