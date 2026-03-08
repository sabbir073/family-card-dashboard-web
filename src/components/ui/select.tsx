"use client";
import * as React from "react";

function Select({ children, value, onValueChange, defaultValue }: { children: React.ReactNode; value?: string; onValueChange?: (value: string) => void; defaultValue?: string }) {
  const [internalValue, setInternalValue] = React.useState(defaultValue || "");
  const currentValue = value ?? internalValue;
  const handleChange = onValueChange ?? setInternalValue;
  return <SelectContext.Provider value={{ value: currentValue, onValueChange: handleChange }}>{children}</SelectContext.Provider>;
}

const SelectContext = React.createContext<{ value: string; onValueChange: (v: string) => void }>({ value: "", onValueChange: () => {} });

function SelectTrigger({ className = "", children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`flex h-10 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ${className}`} {...props}>
      {children}
      <span className="ml-2">&#9662;</span>
    </button>
  );
}

function SelectValue({ placeholder = "" }: { placeholder?: string }) {
  const { value } = React.useContext(SelectContext);
  return <span>{value || placeholder}</span>;
}

function SelectContent({ children, className = "" }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`absolute z-50 mt-1 w-full rounded-md border bg-white shadow-lg ${className}`}>{children}</div>;
}

function SelectItem({ children, value, className = "" }: React.HTMLAttributes<HTMLDivElement> & { value: string }) {
  const ctx = React.useContext(SelectContext);
  return (
    <div
      className={`cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 ${ctx.value === value ? "bg-gray-50 font-medium" : ""} ${className}`}
      onClick={() => ctx.onValueChange(value)}
    >
      {children}
    </div>
  );
}

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem };
