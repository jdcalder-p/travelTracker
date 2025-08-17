import { useState, useMemo } from "react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

import { SearchableSelect } from "./SearchableSelect";

const countries = [
  { value: "United States", code: "US" },
  { value: "Canada", code: "CA" },
  { value: "United Kingdom", code: "GB" },
  { value: "Australia", code: "AU" },
  { value: "Germany", code: "DE" },
  { value: "France", code: "FR" },
  { value: "Italy", code: "IT" },
  { value: "Spain", code: "ES" },
  { value: "Japan", code: "JP" },
  { value: "South Korea", code: "KR" },
  { value: "China", code: "CN" },
  { value: "India", code: "IN" },
  { value: "Brazil", code: "BR" },
  { value: "Mexico", code: "MX" },
  { value: "Argentina", code: "AR" },
  { value: "Chile", code: "CL" },
  { value: "Peru", code: "PE" },
  { value: "Colombia", code: "CO" },
  { value: "Netherlands", code: "NL" },
  { value: "Belgium", code: "BE" },
  { value: "Switzerland", code: "CH" },
  { value: "Austria", code: "AT" },
  { value: "Sweden", code: "SE" },
  { value: "Norway", code: "NO" },
  { value: "Denmark", code: "DK" },
  { value: "Finland", code: "FI" },
  { value: "Poland", code: "PL" },
  { value: "Czech Republic", code: "CZ" },
  { value: "Hungary", code: "HU" },
  { value: "Greece", code: "GR" },
  { value: "Portugal", code: "PT" },
  { value: "Ireland", code: "IE" },
  { value: "New Zealand", code: "NZ" },
  { value: "South Africa", code: "ZA" },
  { value: "Egypt", code: "EG" },
  { value: "Morocco", code: "MA" },
  { value: "Kenya", code: "KE" },
  { value: "Nigeria", code: "NG" },
  { value: "Ghana", code: "GH" },
  { value: "Thailand", code: "TH" },
  { value: "Vietnam", code: "VN" },
  { value: "Singapore", code: "SG" },
  { value: "Malaysia", code: "MY" },
  { value: "Indonesia", code: "ID" },
  { value: "Philippines", code: "PH" },
  { value: "Israel", code: "IL" },
  { value: "Turkey", code: "TR" },
  { value: "Russia", code: "RU" },
  { value: "Ukraine", code: "UA" },
  { value: "Croatia", code: "HR" },
  { value: "Slovenia", code: "SI" },
  { value: "Iceland", code: "IS" },
  { value: "Romania", code: "RO" },
  { value: "Bulgaria", code: "BG" },
  { value: "Serbia", code: "RS" },
  { value: "Montenegro", code: "ME" },
  { value: "Bosnia and Herzegovina", code: "BA" },
  { value: "North Macedonia", code: "MK" },
  { value: "Albania", code: "AL" },
  { value: "Estonia", code: "EE" },
  { value: "Latvia", code: "LV" },
  { value: "Lithuania", code: "LT" },
  { value: "Luxembourg", code: "LU" },
  { value: "Malta", code: "MT" },
  { value: "Cyprus", code: "CY" },
  { value: "Slovakia", code: "SK" },
];

interface CountrySelectProps {
  value: string;
  onValueChange: (countryName: string, countryCode: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function CountrySelect({
  value,
  onValueChange,
  placeholder = "Select a country...",
  className,
  disabled = false
}: CountrySelectProps) {
  const options = countries.map(country => ({
    value: country.value,
    label: country.value
  }));

  const handleValueChange = (selectedValue: string) => {
    const selectedCountry = countries.find(country => country.value === selectedValue);
    if (selectedCountry) {
      onValueChange(selectedCountry.value, selectedCountry.code);
    }
  };

  return (
    <SearchableSelect
      value={value}
      onValueChange={handleValueChange}
      options={options}
      placeholder={placeholder}
      className={className}
      disabled={disabled}
    />
  );
}