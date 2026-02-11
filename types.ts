
export interface FurnitureItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface QuoteRequest {
  fullName: string;
  email: string;
  furnitureType: string;
  material: string;
  dimensions: string;
  description: string;
}

export interface AIResponse {
  estimatedDifficulty: string;
  suggestedWoods: string[];
  approximateTimeline: string;
  advice: string;
}
