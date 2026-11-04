export interface ServiceOption {
  id: string;
  title: string;
  icon: string;
  basePrice: number;
  pricePerSqm: number;
  description?: string;
  subsidieEligible?: boolean;
}

export interface LeadFormData {
  serviceId: string;
  scopeSqm: number;
  urgency: string;
  urgencyMultiplier: number;
  files: { name: string; size: string; previewUrl?: string }[];
  extraNotes: string;
  fullName: string;
  postalCodeCity: string;
  email: string;
  phone: string;
}

export interface CalculationResult {
  min: number;
  max: number;
  base: number;
}
