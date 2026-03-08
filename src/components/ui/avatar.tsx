import * as React from "react";

function Avatar({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ${className}`} {...props} />;
}

function AvatarImage({ src, alt, className = "" }: { src?: string; alt?: string; className?: string }) {
  if (!src) return null;
  return <img className={`aspect-square h-full w-full ${className}`} src={src} alt={alt} />;
}

function AvatarFallback({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`flex h-full w-full items-center justify-center rounded-full bg-gray-200 text-sm font-medium ${className}`} {...props} />;
}

export { Avatar, AvatarImage, AvatarFallback };
