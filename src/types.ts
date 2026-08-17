export interface ServiceItem {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  imageUrl: string;
  pricingLabel: string;
  features: string[];
  duration: string;
  popular?: boolean;
}

export interface PackageItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  pricingLabel: string;
  ctaText: string;
  features: string[];
  isPopular?: boolean;
  idealFor: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Exterior Wash' | 'Interior' | 'Detailing' | 'Finished Cars';
  imageUrl: string;
  aspectRatio?: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  vehicle: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  serviceUsed: string;
}

export interface BookingFormData {
  fullName: string;
  phoneNumber: string;
  vehicleType: string;
  preferredService: string;
  preferredDate: string;
  preferredTime: string;
  specialRequests: string;
}
