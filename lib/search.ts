import { DataRecord } from './sheets';

interface ScoredResult {
  record: DataRecord;
  score: number;
  matchType: 'exact' | 'related';
  matchDetails: {
    nameScore: number;
    addressScore: number;
    ageScore: number;
  };
}

function calculateFuzzyScore(searchStr: string, targetStr: string): number {
  const search = searchStr.toLowerCase().trim();
  const target = targetStr.toLowerCase().trim();

  if (!search) return 0;

  // Exact match
  if (search === target) return 100;
  
  // Starts with (high priority)
  if (target.startsWith(search)) return 85;
  
  // Contains as substring
  if (target.includes(search)) return 65;

  // Allow 1-char difference for typos/missing letters
  const normalizedSearch = search.replace(/[aeiou]/g, '');
  const normalizedTarget = target.replace(/[aeiou]/g, '');
  
  if (normalizedTarget.includes(normalizedSearch)) {
    return 55;
  }

  const maxDistance = Math.max(search.length, target.length);
  const distance = levenshteinDistance(search, target);
  const similarity = 1 - distance / maxDistance;
  
  const fuzzyScore = Math.max(0, Math.round(similarity * 50));
  return fuzzyScore;
}

function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

function calculateWeightedScore(record: DataRecord, keywords: string[]): { score: number; matchDetails: { nameScore: number; addressScore: number; ageScore: number } } {
  let totalNameScore = 0;
  let totalAddressScore = 0;
  let totalAgeScore = 0;

  keywords.forEach(keyword => {
    const nameScore = calculateFuzzyScore(keyword, record.name);
    const addressScore = calculateFuzzyScore(keyword, record.address);
    const ageScore = record.age.toString().includes(keyword) ? 80 : 0;

    totalNameScore += nameScore;
    totalAddressScore += addressScore;
    totalAgeScore += ageScore;
  });

  const avgNameScore = keywords.length > 0 ? totalNameScore / keywords.length : 0;
  const avgAddressScore = keywords.length > 0 ? totalAddressScore / keywords.length : 0;
  const avgAgeScore = keywords.length > 0 ? totalAgeScore / keywords.length : 0;

  const weightedScore = (avgNameScore * 0.6) + (avgAddressScore * 0.3) + (avgAgeScore * 0.1);

  return {
    score: weightedScore,
    matchDetails: {
      nameScore: avgNameScore,
      addressScore: avgAddressScore,
      ageScore: avgAgeScore
    }
  };
}

export function searchRecords(records: DataRecord[], query: string): DataRecord[] {
  if (!query.trim()) return records;

  const keywords = query.toLowerCase().split(/\s+/).filter(k => k.length > 0);

  const scoredResults: ScoredResult[] = records.map(record => {
    const { score, matchDetails } = calculateWeightedScore(record, keywords);
    
    const isExactMatch = matchDetails.nameScore >= 85;

    return { 
      record, 
      score,
      matchType: isExactMatch ? 'exact' : 'related',
      matchDetails
    };
  });

  return scoredResults
    .filter(result => result.score > 0)
    .sort((a, b) => {
      // Sort by match type first (exact before related)
      if (a.matchType !== b.matchType) {
        return a.matchType === 'exact' ? -1 : 1;
      }
      // Then by name score (primary field priority)
      if (a.matchDetails.nameScore !== b.matchDetails.nameScore) {
        return b.matchDetails.nameScore - a.matchDetails.nameScore;
      }
      // Then by address score
      if (a.matchDetails.addressScore !== b.matchDetails.addressScore) {
        return b.matchDetails.addressScore - a.matchDetails.addressScore;
      }
      // Then by age score
      if (a.matchDetails.ageScore !== b.matchDetails.ageScore) {
        return b.matchDetails.ageScore - a.matchDetails.ageScore;
      }
      // Finally by overall weighted score
      return b.score - a.score;
    })
    .map(result => result.record);
}

export function countMatchTypes(records: DataRecord[], query: string): { exact: number; related: number } {
  if (!query.trim()) return { exact: 0, related: 0 };

  const keywords = query.toLowerCase().split(/\s+/).filter(k => k.length > 0);
  
  let exactCount = 0;
  let relatedCount = 0;

  records.forEach(record => {
    const { matchDetails } = calculateWeightedScore(record, keywords);
    
    const isExactMatch = matchDetails.nameScore >= 85;
    const hasAnyMatch = matchDetails.nameScore > 0 || matchDetails.addressScore > 0 || matchDetails.ageScore > 0;

    if (hasAnyMatch) {
      if (isExactMatch) {
        exactCount++;
      } else {
        relatedCount++;
      }
    }
  });

  return { exact: exactCount, related: relatedCount };
}
