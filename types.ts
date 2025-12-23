
export enum ThreatLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface Indicator {
  type: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export interface AnalysisResult {
  isPhishing: boolean;
  confidenceScore: number;
  threatLevel: ThreatLevel;
  summary: string;
  indicators: Indicator[];
  recommendations: string[];
  metadata?: {
    senderInfo?: string;
    domainReputation?: string;
    suspiciousKeywords?: string[];
  };
}

export type ScannerType = 'url' | 'email';
