export interface CarDetailResponse {
  id: number;
  title: string;
  edition: string;
  price: string;
  mainImageUrl: string;
  galleryImages: string[];
  remainingPhotoCount: number;
  technicalSpecifications: Array<{
    label: string;
    value: string;
    striped?: boolean;
  }>;
  expertise: {
    label: string;
    title: string;
    description: string;
  };
  tramer: {
    label: string;
    title: string;
    description: string;
  };
  location: {
    label: string;
    showroom: string;
    mapImageUrl: string;
  };
  actions: {
    schedulePath: string;
    whatsappUrl: string;
  };
}