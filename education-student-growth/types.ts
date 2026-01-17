export interface Department {
  id: string;
  name: string;
  icon: any; // Lucide icon component
  memberCount: number;
  leaders: string;
  description: string;
  isCore?: boolean; // For Secretariat
  duties?: string[];
}

export interface Quote {
  id: number;
  text: string;
}

export type SectionId = 'home' | 'org-structure' | 'about' | 'values' | 'dept-login';
