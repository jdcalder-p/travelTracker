import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export type DatePrecision = "full" | "month-year" | "year";

export interface DateValue {
  value: string;
  precision: DatePrecision;
}

interface FlexibleDateInputProps {
  label: string;
  value?: string;
  onChange: (value: string, precision: DatePrecision) => void;
  placeholder?: string;
  className?: string;
}

// Helper function to parse and normalize various date formats
function parseFlexibleDate(input: string): { isValid: boolean; normalized?: Date; display: string; precision?: DatePrecision } {
  if (!input.trim()) {
    return { isValid: true, display: "" };
  }

  const trimmed = input.trim();
  
  // Try to match different patterns
  
  // Year only (e.g., "2024")
  if (/^\d{4}$/.test(trimmed)) {
    const year = parseInt(trimmed);
    if (year >= 1900 && year <= 2100) {
      return {
        isValid: true,
        normalized: new Date(year, 0, 1), // January 1st of that year
        display: trimmed,
        precision: "year"
      };
    }
  }
  
  // Month/Year (e.g., "January 2024", "Jan 2024", "01/2024", "1/2024")
  const monthYearPatterns = [
    /^(\w+)\s+(\d{4})$/, // "January 2024"
    /^(\d{1,2})\/(\d{4})$/, // "01/2024"
  ];
  
  for (const pattern of monthYearPatterns) {
    const match = trimmed.match(pattern);
    if (match) {
      const [, monthStr, yearStr] = match;
      const year = parseInt(yearStr);
      
      let month: number;
      if (/^\d+$/.test(monthStr)) {
        month = parseInt(monthStr) - 1; // Convert to 0-based month
      } else {
        // Try to parse month name
        const monthNames = [
          'january', 'february', 'march', 'april', 'may', 'june',
          'july', 'august', 'september', 'october', 'november', 'december'
        ];
        const shortMonthNames = [
          'jan', 'feb', 'mar', 'apr', 'may', 'jun',
          'jul', 'aug', 'sep', 'oct', 'nov', 'dec'
        ];
        
        const monthIndex = monthNames.findIndex(name => 
          name.startsWith(monthStr.toLowerCase())
        );
        const shortMonthIndex = shortMonthNames.findIndex(name => 
          name === monthStr.toLowerCase()
        );
        
        month = monthIndex !== -1 ? monthIndex : shortMonthIndex;
      }
      
      if (month >= 0 && month <= 11 && year >= 1900 && year <= 2100) {
        return {
          isValid: true,
          normalized: new Date(year, month, 1),
          display: trimmed,
          precision: "month-year"
        };
      }
    }
  }
  
  // Full date (try to parse with Date constructor)
  const fullDatePatterns = [
    /^(\w+)\s+(\d{1,2}),?\s+(\d{4})$/, // "January 15, 2024" or "January 15 2024"
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/, // "01/15/2024"
    /^(\d{1,2})-(\d{1,2})-(\d{4})$/, // "01-15-2024"
  ];
  
  // Try parsing as a standard date
  const dateAttempt = new Date(trimmed);
  if (!isNaN(dateAttempt.getTime())) {
    return {
      isValid: true,
      normalized: dateAttempt,
      display: trimmed,
      precision: "full"
    };
  }
  
  return {
    isValid: false,
    display: trimmed
  };
}

export function FlexibleDateInput({ 
  label, 
  value = "", 
  onChange, 
  placeholder = "e.g., January 2024, Jan 15 2024, or 2024",
  className 
}: FlexibleDateInputProps) {
  const [inputValue, setInputValue] = useState(value);
  const [isValid, setIsValid] = useState(true);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleInputChange = (newValue: string) => {
    setInputValue(newValue);
    
    const parseResult = parseFlexibleDate(newValue);
    setIsValid(parseResult.isValid);
    
    // Always call onChange to update the parent, even if invalid
    // Default to "full" precision if we can't determine it
    onChange(newValue, parseResult.precision || "full");
  };

  const parseResult = parseFlexibleDate(inputValue);

  return (
    <div className={className}>
      <Label htmlFor={label.toLowerCase().replace(/\s+/g, '-')}>{label}</Label>
      <Input
        id={label.toLowerCase().replace(/\s+/g, '-')}
        value={inputValue}
        onChange={(e) => handleInputChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "mt-1",
          !isValid && inputValue && "border-red-500 focus:border-red-500"
        )}
      />
      {!isValid && inputValue && (
        <p className="text-sm text-red-500 mt-1">
          Please enter a valid date (e.g., "January 2024", "Jan 15 2024", or "2024")
        </p>
      )}
      {isValid && inputValue && parseResult.normalized && (
        <p className="text-xs text-slate-500 mt-1">
          Parsed as: {parseResult.normalized.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long',
            ...(parseResult.normalized.getDate() !== 1 ? { day: 'numeric' } : {})
          })}
        </p>
      )}
    </div>
  );
}