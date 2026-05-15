import React from 'react';

export default function Skeleton({ className }: { className: string }) {
  return (
    <div className={`animate-pulse bg-outline-variant/30 dark:bg-gray-800 rounded ${className}`}></div>
  );
}
