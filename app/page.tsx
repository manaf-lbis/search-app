'use client';

import { Suspense } from 'react';
import { useState, useEffect } from 'react';
import SearchBar from '@/components/search-bar';
import PartToggle from '@/components/part-toggle';
import DataGrid from '@/components/data-grid';
import LoadingState from '@/components/loading-state';
import ResultsHeader from '@/components/results-header';
import { fetchSheetData, type DataRecord } from '@/lib/sheets';
import { searchRecords, countMatchTypes } from '@/lib/search';

function VotersListContent() {
  const [currentPart, setCurrentPart] = useState<'part1' | 'part2'>('part1');
  const [allData, setAllData] = useState<DataRecord[]>([]);
  const [filteredData, setFilteredData] = useState<DataRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [matchCounts, setMatchCounts] = useState({ exact: 0, related: 0 });

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchSheetData(currentPart);
        setAllData(data);
        setFilteredData(data);
        setSearchQuery('');
        setMatchCounts({ exact: 0, related: 0 });
      } catch (err) {
        setError('Failed to load data. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPart]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredData(allData);
      setMatchCounts({ exact: 0, related: 0 });
    } else {
      const results = searchRecords(allData, query);
      setFilteredData(results);
      const counts = countMatchTypes(allData, query);
      setMatchCounts(counts);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto px-4 sm:px-6 py-4">
          <div className="space-y-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">Voters List</h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">Powered by COMMON SERVICE CENTRE Ammaveedu jn</p>
            </div>
            
            <div className="w-full">
              <SearchBar onSearch={handleSearch} value={searchQuery} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto px-4 sm:px-6 py-6">
        {/* Part Toggle */}
        <div className="mb-4">
          <PartToggle currentPart={currentPart} onPartChange={setCurrentPart} />
        </div>

        {/* Results Header with Match Counts */}
        {!loading && !error && (
          <ResultsHeader
            searchQuery={searchQuery}
            totalResults={filteredData.length}
            totalAvailable={allData.length}
            exactMatches={matchCounts.exact}
            relatedMatches={matchCounts.related}
          />
        )}

        {/* Content */}
        {loading ? (
          <LoadingState />
        ) : error ? (
          <div className="bg-destructive/10 border border-destructive rounded-lg p-4 text-center">
            <p className="text-destructive text-sm font-medium">{error}</p>
          </div>
        ) : filteredData.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted mb-3">
              <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-foreground">No results found</p>
            {searchQuery && (
              <p className="text-xs text-muted-foreground mt-1">Try a different search term</p>
            )}
          </div>
        ) : (
          <DataGrid data={filteredData} />
        )}
      </div>

      <footer className="border-t border-border bg-muted/30 mt-12 py-6">
        <div className="mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs text-muted-foreground">
            Powered by <span className="font-semibold text-accent">COMMON SERVICE CENTRE Ammaveedu jn</span>
          </p>
        </div>
      </footer>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <VotersListContent />
    </Suspense>
  );
}
