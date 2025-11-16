'use client';

import { DataRecord } from '@/lib/sheets';
import DataCard from './data-card';
import { useRef } from 'react';

interface DataGridProps {
  data: DataRecord[];
}

export default function DataGrid({ data }: DataGridProps) {
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
      {data.map((record) => (
        <DataCard 
          key={record.id} 
          record={record}
          ref={(el) => {
            if (el) cardRefs.current[record.id] = el;
          }}
        />
      ))}
    </div>
  );
}
