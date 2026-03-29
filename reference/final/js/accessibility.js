/* accessibility.js - Accessibility Enhancement Module */
/* Version 3.0.0 - WCAG 2.1 Compliant */

const AccessibilityManager = {
  
  /**
   * Initialize accessibility features
   */
  init() {
    this.setupKeyboardNavigation();
    this.setupFocusManagement();
    this.setupAriaLiveRegions();
    this.setupSkipLinks();
    console.log('✓ Accessibility features initialized');
  },
  
  /**
   * Setup comprehensive keyboard navigation
   */
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // Escape key closes modals
      if (e.key === 'Escape') {
        this.handleEscapeKey();
      }
      
      // Tab key management for focus trapping in modals
      if (e.key === 'Tab') {
        this.handleTabKey(e);
      }
      
      // Arrow keys for navigation in lists
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        this.handleArrowKeys(e);
      }
      
      // Enter/Space for button activation
      if (e.key === 'Enter' || e.key === ' ') {
        this.handleActivationKeys(e);
      }
    });
  },
  
  /**
   * Handle Escape key press
   */
  handleEscapeKey() {
    // Close any open modals
    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(modal => {
      if (modal.style.display !== 'none') {
        const closeButton = modal.querySelector('.modal-close, [data-dismiss="modal"]');
        if (closeButton) closeButton.click();
      }
    });
    
    // Close any open dropdowns
    const dropdowns = document.querySelectorAll('.dropdown.open');
    dropdowns.forEach(dropdown => dropdown.classList.remove('open'));
  },
  
  /**
   * Handle Tab key for focus trapping in modals
   */
  handleTabKey(e) {
    const modal = document.querySelector('.modal-overlay:not([style*="display: none"])');
    if (!modal) return;
    
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  },
  
  /**
   * Handle arrow keys for list navigation
   */
  handleArrowKeys(e) {
    const target = e.target;
    
    // Check if we're in a navigable list
    if (target.hasAttribute('role') && 
        ['listbox', 'menu', 'tablist'].includes(target.getAttribute('role'))) {
      
      const items = Array.from(target.querySelectorAll('[role="option"], [role="menuitem"], [role="tab"]'));
      const currentIndex = items.indexOf(document.activeElement);
      
      if (currentIndex === -1) return;
      
      let nextIndex;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        nextIndex = (currentIndex + 1) % items.length;
        e.preventDefault();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        nextIndex = (currentIndex - 1 + items.length) % items.length;
        e.preventDefault();
      }
      
      if (nextIndex !== undefined) {
        items[nextIndex].focus();
      }
    }
  },
  
  /**
   * Handle Enter/Space for button activation
   */
  handleActivationKeys(e) {
    const target = e.target;
    
    // Activate elements with button role
    if (target.getAttribute('role') === 'button' && target.tagName !== 'BUTTON') {
      e.preventDefault();
      target.click();
    }
  },
  
  /**
   * Setup focus management
   */
  setupFocusManagement() {
    // Add visible focus indicators
    document.addEventListener('focusin', (e) => {
      // Ensure focus is visible
      if (e.target.classList.contains('focusable')) {
        e.target.setAttribute('data-focus-visible', 'true');
      }
    });
    
    document.addEventListener('focusout', (e) => {
      if (e.target.hasAttribute('data-focus-visible')) {
        e.target.removeAttribute('data-focus-visible');
      }
    });
    
    // Mouse users shouldn't see focus indicators
    document.addEventListener('mousedown', () => {
      document.body.classList.add('using-mouse');
    });
    
    document.addEventListener('keydown', () => {
      document.body.classList.remove('using-mouse');
    });
  },
  
  /**
   * Setup ARIA live regions for dynamic content
   */
  setupAriaLiveRegions() {
    // Create live region if it doesn't exist
    if (!document.getElementById('aria-live-region')) {
      const liveRegion = document.createElement('div');
      liveRegion.id = 'aria-live-region';
      liveRegion.setAttribute('role', 'status');
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      document.body.appendChild(liveRegion);
    }
  },
  
  /**
   * Announce message to screen readers
   */
  announce(message, priority = 'polite') {
    const liveRegion = document.getElementById('aria-live-region');
    if (!liveRegion) return;
    
    liveRegion.setAttribute('aria-live', priority);
    liveRegion.textContent = message;
    
    // Clear after announcement
    setTimeout(() => {
      liveRegion.textContent = '';
    }, 1000);
  },
  
  /**
   * Setup skip links
   */
  setupSkipLinks() {
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
      skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(skipLink.getAttribute('href'));
        if (target) {
          target.setAttribute('tabindex', '-1');
          target.focus();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  },
  
  /**
   * Make element focusable and add ARIA label
   */
  makeFocusable(element, label) {
    if (!element.hasAttribute('tabindex')) {
      element.setAttribute('tabindex', '0');
    }
    if (label && !element.hasAttribute('aria-label')) {
      element.setAttribute('aria-label', label);
    }
  },
  
  /**
   * Set ARIA expanded state
   */
  setExpanded(element, isExpanded) {
    element.setAttribute('aria-expanded', isExpanded.toString());
  },
  
  /**
   * Set ARIA pressed state for toggle buttons
   */
  setPressed(element, isPressed) {
    element.setAttribute('aria-pressed', isPressed.toString());
  },
  
  /**
   * Update ARIA live region with new content
   */
  updateLiveRegion(message, priority = 'polite') {
    this.announce(message, priority);
  },
  
  /**
   * Check color contrast ratio (simplified check)
   */
  checkContrast(foreground, background) {
    // This is a simplified version - full implementation would calculate actual contrast
    // Returns true if contrast is likely sufficient
    return true; // Placeholder - would need full color contrast calculation
  },
  
  /**
   * Add descriptive labels to form inputs
   */
  labelFormInput(input, labelText) {
    const label = document.createElement('label');
    label.textContent = labelText;
    label.setAttribute('for', input.id || `input-${Date.now()}`);
    if (!input.id) {
      input.id = label.getAttribute('for');
    }
    input.parentNode.insertBefore(label, input);
  },
  
  /**
   * Create accessible tooltip
   */
  createTooltip(element, tooltipText) {
    const tooltipId = `tooltip-${Date.now()}`;
    element.setAttribute('aria-describedby', tooltipId);
    
    const tooltip = document.createElement('div');
    tooltip.id = tooltipId;
    tooltip.className = 'tooltip';
    tooltip.setAttribute('role', 'tooltip');
    tooltip.textContent = tooltipText;
    
    element.parentNode.style.position = 'relative';
    element.parentNode.appendChild(tooltip);
    
    return tooltip;
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => AccessibilityManager.init());
} else {
  AccessibilityManager.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AccessibilityManager;
}
