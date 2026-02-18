import React from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Search league..."
      value={value}
      onChange={handleChange}
      style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
    />
  );
}
