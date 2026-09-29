export interface Project {
  id: number;
  name: string;
  subtitle?: string;
  subtitle_en?: string;
  location: string;
  location_en?: string;
  status: 'completed' | 'in_progress' | 'vacant' | 'planned';
  year?: number;
  apartments?: number;
  floors?: number;
  image: string;
  other_images?: string[]; // Added to match JSON
  gallery?: string[];      // Retained for backward compatibility,
  apartments_available?: number; // Added to match JSON
}

export const STATUS_LABEL: Record<string, (project?: Project) => string> = {
  completed: () => 'დასრულებული / COMPLETE',
  in_progress: () => 'მიმდინარე / IN PROGRESS',
  vacant: (project) => {
    const available = project?.apartments_available ?? 0;
    return `დარჩენილია ${available} ბინა / ${available} APARTMENTS LEFT`;
  },
  planned: () => 'დაგეგმილი / PLANNED',
};