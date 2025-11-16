'use client';

import { DataRecord } from '@/lib/sheets';
import { MapPin, Calendar, Hash } from 'lucide-react';
import { forwardRef } from 'react';

interface DataCardProps {
  record: DataRecord;
}

const DataCard = forwardRef<HTMLDivElement, DataCardProps>(({ record }, ref) => {
  return (
    <div 
      ref={ref}
      className="group bg-gradient-to-br from-muted to-muted/50 border border-border rounded-lg p-4 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/20 transition-all duration-200 hover:-translate-y-1 scroll-smooth"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-accent/20 text-accent font-bold text-xs group-hover:bg-accent/30 transition-colors mb-2">
            {record.no}
          </div>
          <p className="text-sm font-semibold text-foreground leading-tight line-clamp-2">
            {record.name}
          </p>
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex gap-2">
          <MapPin className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
          <p className="text-muted-foreground line-clamp-1">{record.address}</p>
        </div>

        <div className="flex gap-2">
          <Calendar className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
          <p className="text-muted-foreground">{record.age}y</p>
        </div>

        <div className="flex gap-2 pt-2 border-t border-border">
          <Hash className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
          <p className="text-muted-foreground font-mono text-xs">{record.id}</p>
        </div>
      </div>
    </div>
  );
});

DataCard.displayName = 'DataCard';

export default DataCard;
