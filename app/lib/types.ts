export interface Entry {
  id: string;
  date: string;
  text: string;
  score: number;
  verdict: string;
  category: string;
}

export interface AnalysisResult {
  score: number;
  verdict: string;
  category: string;
}

export interface StorageData {
  entries: Entry[];
}
