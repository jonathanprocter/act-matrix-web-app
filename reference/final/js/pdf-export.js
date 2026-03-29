/* pdf-export.js - PDF Export Module */
/* Version 3.0.0 - Client and Therapist PDF Export */

const PDFExportManager = {
  
  /**
   * Export session as PDF (client version)
   */
  exportClientPDF(sessionData, matrixData) {
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      
      let yPos = 20;
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      const contentWidth = pageWidth - (margin * 2);
      
      // Title
      doc.setFontSize(20);
      doc.setFont(undefined, 'bold');
      doc.text('ACT Matrix Session Summary', margin, yPos);
      yPos += 15;
      
      // Date
      doc.setFontSize(12);
      doc.setFont(undefined, 'normal');
      doc.text(`Date: ${new Date(sessionData.date).toLocaleDateString()}`, margin, yPos);
      yPos += 10;
      
      // Session notes if available
      if (sessionData.notes) {
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Session Notes:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const notesLines = doc.splitTextToSize(sessionData.notes, contentWidth);
        doc.text(notesLines, margin, yPos);
        yPos += (notesLines.length * 6) + 10;
      }
      
      // Matrix Quadrants
      yPos = this.addQuadrantSection(doc, 'Away Moves 🚫', matrixData.away, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Toward Moves 🌱', matrixData.toward, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Inner Obstacles 💭', matrixData.inner, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Values ✨', matrixData.values, yPos, margin, contentWidth);
      
      // Insights
      if (sessionData.insights) {
        yPos = this.checkPageBreak(doc, yPos, 40);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Key Insights:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const insightsLines = doc.splitTextToSize(sessionData.insights, contentWidth);
        doc.text(insightsLines, margin, yPos);
        yPos += (insightsLines.length * 6) + 10;
      }
      
      // Action items
      if (sessionData.actionItems && sessionData.actionItems.length > 0) {
        yPos = this.checkPageBreak(doc, yPos, 40);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Action Items:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        sessionData.actionItems.forEach((item, index) => {
          yPos = this.checkPageBreak(doc, yPos, 10);
          doc.text(`${index + 1}. ${item}`, margin + 5, yPos);
          yPos += 7;
        });
      }
      
      // Footer
      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        doc.text(
          `Page ${i} of ${pageCount} | ACT Matrix Application`,
          pageWidth / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        );
      }
      
      // Save
      doc.save(`ACT-Matrix-Session-${new Date().toISOString().split('T')[0]}.pdf`);
      return true;
    } catch (error) {
      console.error('PDF export error:', error);
      return false;
    }
  },
  
  /**
   * Export session as PDF (therapist version)
   */
  exportTherapistPDF(sessionData, matrixData, clinicalNotes) {
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      
      let yPos = 20;
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      const contentWidth = pageWidth - (margin * 2);
      
      // Title
      doc.setFontSize(20);
      doc.setFont(undefined, 'bold');
      doc.text('ACT Matrix - Therapist Report', margin, yPos);
      yPos += 15;
      
      // Confidentiality notice
      doc.setFontSize(10);
      doc.setFont(undefined, 'italic');
      doc.text('CONFIDENTIAL - For Clinical Use Only', margin, yPos);
      yPos += 10;
      
      // Date and session info
      doc.setFontSize(12);
      doc.setFont(undefined, 'normal');
      doc.text(`Date: ${new Date(sessionData.date).toLocaleDateString()}`, margin, yPos);
      yPos += 7;
      doc.text(`Session Number: ${sessionData.sessionNumber || 'N/A'}`, margin, yPos);
      yPos += 12;
      
      // Client presentation
      if (sessionData.notes) {
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Client Presentation:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const notesLines = doc.splitTextToSize(sessionData.notes, contentWidth);
        doc.text(notesLines, margin, yPos);
        yPos += (notesLines.length * 6) + 10;
      }
      
      // Matrix content
      yPos = this.addQuadrantSection(doc, 'Away Moves', matrixData.away, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Toward Moves', matrixData.toward, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Inner Obstacles', matrixData.inner, yPos, margin, contentWidth);
      yPos = this.addQuadrantSection(doc, 'Values', matrixData.values, yPos, margin, contentWidth);
      
      // Clinical notes
      if (clinicalNotes) {
        yPos = this.checkPageBreak(doc, yPos, 40);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Clinical Notes:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const clinicalLines = doc.splitTextToSize(clinicalNotes, contentWidth);
        doc.text(clinicalLines, margin, yPos);
        yPos += (clinicalLines.length * 6) + 10;
      }
      
      // Treatment plan
      if (sessionData.treatmentPlan) {
        yPos = this.checkPageBreak(doc, yPos, 40);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Treatment Plan:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const planLines = doc.splitTextToSize(sessionData.treatmentPlan, contentWidth);
        doc.text(planLines, margin, yPos);
        yPos += (planLines.length * 6) + 10;
      }
      
      // Next session preparation
      if (sessionData.nextSession) {
        yPos = this.checkPageBreak(doc, yPos, 40);
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Next Session Preparation:', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        const nextLines = doc.splitTextToSize(sessionData.nextSession, contentWidth);
        doc.text(nextLines, margin, yPos);
      }
      
      // Footer
      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        doc.text(
          `Page ${i} of ${pageCount} | CONFIDENTIAL`,
          pageWidth / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        );
      }
      
      // Save
      doc.save(`ACT-Matrix-Therapist-${new Date().toISOString().split('T')[0]}.pdf`);
      return true;
    } catch (error) {
      console.error('PDF export error:', error);
      return false;
    }
  },
  
  /**
   * Add quadrant section to PDF
   */
  addQuadrantSection(doc, title, items, yPos, margin, contentWidth) {
    yPos = this.checkPageBreak(doc, yPos, 30);
    
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text(title, margin, yPos);
    yPos += 8;
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    
    if (!items || items.length === 0) {
      doc.text('(No items)', margin + 5, yPos);
      yPos += 10;
    } else {
      items.forEach((item, index) => {
        yPos = this.checkPageBreak(doc, yPos, 10);
        const text = typeof item === 'string' ? item : item.text || item.content;
        const lines = doc.splitTextToSize(`• ${text}`, contentWidth - 10);
        doc.text(lines, margin + 5, yPos);
        yPos += (lines.length * 6) + 2;
      });
      yPos += 5;
    }
    
    return yPos;
  },
  
  /**
   * Check if page break is needed
   */
  checkPageBreak(doc, yPos, requiredSpace) {
    const pageHeight = doc.internal.pageSize.getHeight();
    if (yPos + requiredSpace > pageHeight - 20) {
      doc.addPage();
      return 20;
    }
    return yPos;
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PDFExportManager;
}
