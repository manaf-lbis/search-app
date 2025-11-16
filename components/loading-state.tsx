'use client';

import { Loader2 } from 'lucide-react';

export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-12 sm:py-16">
      <div className="relative">
        <div className="absolute inset-0 bg-accent/5 rounded-full blur-2xl animate-pulse"></div>
        <Loader2 className="w-8 h-8 sm:w-10 sm:h-10 text-accent animate-spin relative" />
      </div>
      <p className="text-muted-foreground mt-4 sm:mt-6 font-medium text-sm sm:text-base">Loading voters data...</p>
      <p className="text-xs text-muted-foreground mt-1">Please wait</p>
    </div>
  );
}
