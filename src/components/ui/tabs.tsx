"use client";
import * as React from "react";

interface TabsContextType {
  value: string;
  onValueChange: (value: string) => void;
}

const TabsContext = React.createContext<TabsContextType>({ value: "", onValueChange: () => {} });

function Tabs({ defaultValue = "", className = "", children, ...props }: React.HTMLAttributes<HTMLDivElement> & { defaultValue?: string }) {
  const [value, setValue] = React.useState(defaultValue);
  return (
    <TabsContext.Provider value={{ value, onValueChange: setValue }}>
      <div className={className} {...props}>{children}</div>
    </TabsContext.Provider>
  );
}

function TabsList({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`inline-flex h-10 items-center justify-center rounded-md bg-gray-100 p-1 ${className}`} {...props} />;
}

function TabsTrigger({ className = "", value, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string }) {
  const ctx = React.useContext(TabsContext);
  const isActive = ctx.value === value;
  return (
    <button
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all ${isActive ? "bg-white shadow-sm text-[#1e3a5f]" : "text-gray-600 hover:text-gray-900"} ${className}`}
      onClick={() => ctx.onValueChange(value)}
      {...props}
    />
  );
}

function TabsContent({ className = "", value, ...props }: React.HTMLAttributes<HTMLDivElement> & { value: string }) {
  const ctx = React.useContext(TabsContext);
  if (ctx.value !== value) return null;
  return <div className={`mt-2 ${className}`} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
