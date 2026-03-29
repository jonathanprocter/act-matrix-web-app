/* analytics.js - Analytics and Visualization Module */
/* Version 3.0.0 - Enhanced Session Analytics with Chart.js */

const AnalyticsManager = {
  
  charts: {},
  
  /**
   * Initialize analytics
   */
  init() {
    console.log('✓ Analytics module initialized');
  },
  
  /**
   * Create Toward vs Away pie chart
   */
  createTowardAwayChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;
    
    // Destroy existing chart if it exists
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }
    
    const towardCount = data.toward || 0;
    const awayCount = data.away || 0;
    const total = towardCount + awayCount;
    
    if (total === 0) {
      ctx.parentElement.innerHTML = '<p class="text-center">No data yet. Start adding items to your matrix!</p>';
      return null;
    }
    
    this.charts[canvasId] = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Toward Moves', 'Away Moves'],
        datasets: [{
          data: [towardCount, awayCount],
          backgroundColor: [
            'rgba(81, 207, 102, 0.8)',
            'rgba(255, 107, 107, 0.8)'
          ],
          borderColor: [
            'rgba(81, 207, 102, 1)',
            'rgba(255, 107, 107, 1)'
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: {
                size: 14
              },
              padding: 15
            }
          },
          title: {
            display: true,
            text: 'Toward vs Away Balance',
            font: {
              size: 16,
              weight: 'bold'
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed || 0;
                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                return `${label}: ${value} (${percentage}%)`;
              }
            }
          }
        }
      }
    });
    
    // Add accessibility
    ctx.setAttribute('role', 'img');
    ctx.setAttribute('aria-label', 
      `Pie chart showing ${towardCount} toward moves (${((towardCount/total)*100).toFixed(1)}%) and ${awayCount} away moves (${((awayCount/total)*100).toFixed(1)}%)`
    );
    
    return this.charts[canvasId];
  },
  
  /**
   * Create quadrant distribution bar chart
   */
  createQuadrantDistributionChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;
    
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }
    
    const counts = {
      away: data.away || 0,
      toward: data.toward || 0,
      inner: data.inner || 0,
      values: data.values || 0
    };
    
    this.charts[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Away Moves 🚫', 'Toward Moves 🌱', 'Inner Obstacles 💭', 'Values ✨'],
        datasets: [{
          label: 'Number of Items',
          data: [counts.away, counts.toward, counts.inner, counts.values],
          backgroundColor: [
            'rgba(255, 107, 107, 0.8)',
            'rgba(81, 207, 102, 0.8)',
            'rgba(151, 117, 250, 0.8)',
            'rgba(255, 212, 59, 0.8)'
          ],
          borderColor: [
            'rgba(255, 107, 107, 1)',
            'rgba(81, 207, 102, 1)',
            'rgba(151, 117, 250, 1)',
            'rgba(255, 212, 59, 1)'
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          title: {
            display: true,
            text: 'Items per Quadrant',
            font: {
              size: 16,
              weight: 'bold'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1
            }
          }
        }
      }
    });
    
    ctx.setAttribute('role', 'img');
    ctx.setAttribute('aria-label', 
      `Bar chart showing distribution: ${counts.away} away moves, ${counts.toward} toward moves, ${counts.inner} inner obstacles, ${counts.values} values`
    );
    
    return this.charts[canvasId];
  },
  
  /**
   * Create values engagement over time line chart
   */
  createValuesEngagementChart(canvasId, sessions) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;
    
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }
    
    // Process session data
    const labels = [];
    const towardData = [];
    const awayData = [];
    
    sessions.slice(-10).forEach((session, index) => {
      labels.push(`Session ${index + 1}`);
      towardData.push(session.towardCount || 0);
      awayData.push(session.awayCount || 0);
    });
    
    this.charts[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Toward Moves',
            data: towardData,
            borderColor: 'rgba(81, 207, 102, 1)',
            backgroundColor: 'rgba(81, 207, 102, 0.2)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'Away Moves',
            data: awayData,
            borderColor: 'rgba(255, 107, 107, 1)',
            backgroundColor: 'rgba(255, 107, 107, 0.2)',
            tension: 0.4,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          },
          title: {
            display: true,
            text: 'Progress Over Time',
            font: {
              size: 16,
              weight: 'bold'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1
            }
          }
        }
      }
    });
    
    ctx.setAttribute('role', 'img');
    ctx.setAttribute('aria-label', 'Line chart showing toward moves and away moves over recent sessions');
    
    return this.charts[canvasId];
  },
  
  /**
   * Calculate weekly summary statistics
   */
  calculateWeeklySummary(sessions) {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const thisWeek = sessions.filter(s => new Date(s.date) >= oneWeekAgo);
    const previousWeek = sessions.filter(s => {
      const date = new Date(s.date);
      return date < oneWeekAgo && date >= new Date(oneWeekAgo.getTime() - 7 * 24 * 60 * 60 * 1000);
    });
    
    const summary = {
      thisWeek: {
        sessions: thisWeek.length,
        towardMoves: thisWeek.reduce((sum, s) => sum + (s.towardCount || 0), 0),
        awayMoves: thisWeek.reduce((sum, s) => sum + (s.awayCount || 0), 0),
        valuesEngagement: thisWeek.reduce((sum, s) => sum + (s.valuesCount || 0), 0)
      },
      previousWeek: {
        sessions: previousWeek.length,
        towardMoves: previousWeek.reduce((sum, s) => sum + (s.towardCount || 0), 0),
        awayMoves: previousWeek.reduce((sum, s) => sum + (s.awayCount || 0), 0),
        valuesEngagement: previousWeek.reduce((sum, s) => sum + (s.valuesCount || 0), 0)
      }
    };
    
    // Calculate trends
    summary.trends = {
      sessions: this.calculateTrend(summary.thisWeek.sessions, summary.previousWeek.sessions),
      towardMoves: this.calculateTrend(summary.thisWeek.towardMoves, summary.previousWeek.towardMoves),
      awayMoves: this.calculateTrend(summary.thisWeek.awayMoves, summary.previousWeek.awayMoves),
      valuesEngagement: this.calculateTrend(summary.thisWeek.valuesEngagement, summary.previousWeek.valuesEngagement)
    };
    
    return summary;
  },
  
  /**
   * Calculate trend (improving, stable, declining)
   */
  calculateTrend(current, previous) {
    if (previous === 0) return 'new';
    const change = ((current - previous) / previous) * 100;
    if (change > 10) return 'improving';
    if (change < -10) return 'declining';
    return 'stable';
  },
  
  /**
   * Generate suggested next steps based on data patterns
   */
  generateSuggestedNextSteps(data) {
    const suggestions = [];
    
    const towardCount = data.toward || 0;
    const awayCount = data.away || 0;
    const innerCount = data.inner || 0;
    const valuesCount = data.values || 0;
    
    // High away moves
    if (awayCount > towardCount * 1.5) {
      suggestions.push({
        type: 'warning',
        title: 'High Avoidance Pattern',
        message: 'You have significantly more away moves than toward moves. Consider: What are you avoiding? What would it take to face one of these situations?',
        action: 'Practice acceptance exercises and identify one small toward move you could take this week.'
      });
    }
    
    // Low toward moves
    if (towardCount < 3 && awayCount > 5) {
      suggestions.push({
        type: 'info',
        title: 'Increase Values-Aligned Actions',
        message: 'Focus on adding more toward moves. Even small steps toward your values can make a big difference.',
        action: 'Review your values and commit to one specific values-based action this week.'
      });
    }
    
    // Few values identified
    if (valuesCount < 3) {
      suggestions.push({
        type: 'info',
        title: 'Clarify Your Values',
        message: 'Having clear values helps guide your actions. Consider spending time on values clarification.',
        action: 'Complete the Values Clarification Exercise in the Educational section.'
      });
    }
    
    // High inner obstacles
    if (innerCount > 10) {
      suggestions.push({
        type: 'success',
        title: 'Good Awareness of Inner Obstacles',
        message: 'You're doing well at noticing your inner experiences. Now practice acceptance and defusion.',
        action: 'Try the Five Senses Noticing Exercise when inner obstacles feel overwhelming.'
      });
    }
    
    // Balanced pattern
    if (towardCount > awayCount && valuesCount >= 3) {
      suggestions.push({
        type: 'success',
        title: 'Positive Pattern',
        message: 'You're showing good values alignment with more toward moves than away moves. Keep it up!',
        action: 'Continue building on this momentum. Consider expanding to new life domains.'
      });
    }
    
    // Default suggestion if no specific patterns
    if (suggestions.length === 0) {
      suggestions.push({
        type: 'info',
        title: 'Keep Building Your Matrix',
        message: 'Continue mapping your experiences to build awareness of your patterns.',
        action: 'Try to add at least one item to each quadrant this week.'
      });
    }
    
    return suggestions;
  },
  
  /**
   * Destroy all charts
   */
  destroyAllCharts() {
    Object.keys(this.charts).forEach(key => {
      if (this.charts[key]) {
        this.charts[key].destroy();
      }
    });
    this.charts = {};
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AnalyticsManager;
}
