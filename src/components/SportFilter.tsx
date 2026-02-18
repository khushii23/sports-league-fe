import React from "react";

interface SportFilterProps {
  sports: string[];
  value: string;
  onChange: (value: string) => void;
}

export default function SportFilter({
  sports,
  value,
  onChange,
}: SportFilterProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  return (
    <select
      value={value}
      onChange={handleChange}
      style={{ padding: "8px", marginBottom: "15px", width: "100%" }}
    >
      <option value="">All Sports</option>

      {sports?.map((sport) => (
        <option key={sport} value={sport}>
          {sport}
        </option>
      ))}
    </select>
  );
}
