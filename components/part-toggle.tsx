'use client';

import { Button } from '@/components/ui/button';

interface PartToggleProps {
  currentPart: 'part1' | 'part2';
  onPartChange: (part: 'part1' | 'part2') => void;
}

export default function PartToggle({ currentPart, onPartChange }: PartToggleProps) {
  return (
    <div className="inline-flex items-center gap-1 bg-muted p-1 rounded-lg border border-border">
      <Button
        onClick={() => onPartChange('part1')}
        variant={currentPart === 'part1' ? 'default' : 'ghost'}
        size="sm"
        className={`rounded-md transition-all text-xs sm:text-sm ${
          currentPart === 'part1' 
            ? 'bg-accent text-background shadow-md shadow-accent/30' 
            : 'text-muted-foreground hover:text-accent'
        }`}
      >
        Part 1
      </Button>
      <Button
        onClick={() => onPartChange('part2')}
        variant={currentPart === 'part2' ? 'default' : 'ghost'}
        size="sm"
        className={`rounded-md transition-all text-xs sm:text-sm ${
          currentPart === 'part2' 
            ? 'bg-accent text-background shadow-md shadow-accent/30' 
            : 'text-muted-foreground hover:text-accent'
        }`}
      >
        Part 2
      </Button>
    </div>
  );
}
