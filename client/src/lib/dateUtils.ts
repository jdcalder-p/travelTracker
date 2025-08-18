
// Centralized date formatting utilities
export function formatDateWithPrecision(dateStr: string | null, precision: string | null): string {
  if (!dateStr) return "";
  
  try {
    let date: Date;
    
    if (precision === "year") {
      // For year only, use January 1st of that year
      date = new Date(`${dateStr}-01-01`);
    } else if (precision === "month-year") {
      // Handle various month-year formats
      if (dateStr.includes("/")) {
        // Format like "01/2024"
        const [month, year] = dateStr.split("/");
        date = new Date(parseInt(year), parseInt(month) - 1, 1);
      } else {
        // Format like "January 2024" or already standardized format
        date = new Date(dateStr);
      }
    } else {
      // Full date or already standardized format
      date = new Date(dateStr);
    }
    
    if (!isNaN(date.getTime())) {
      // Always return in "Jan 15, 2025" format
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  } catch (error) {
    // Fallback for any parsing issues
  }
  
  return dateStr; // Fallback to original string
}

// Helper function to format dates in MM/YY format for mobile displays
export function formatDateCompact(dateStr: string | null, precision: string | null): string {
  if (!dateStr) return "";
  
  try {
    let date: Date;
    
    if (precision === "year") {
      date = new Date(`${dateStr}-01-01`);
      return date.toLocaleDateString('en-US', { year: '2-digit' });
    } else if (precision === "month-year") {
      if (dateStr.includes("/")) {
        const [month, year] = dateStr.split("/");
        date = new Date(parseInt(year), parseInt(month) - 1, 1);
      } else {
        date = new Date(dateStr);
      }
      return date.toLocaleDateString('en-US', { month: '2-digit', year: '2-digit' });
    } else {
      date = new Date(dateStr);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: '2-digit' });
      }
    }
  } catch (error) {
    // Fallback for any parsing issues
  }
  
  return dateStr;
}
