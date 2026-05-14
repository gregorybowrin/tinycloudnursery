export interface CMSContent {
  id: string;
  key: string;
  value: string;
  type: string;
  updatedAt: Date;
}

export interface CMSSettings {
  id: string;
  key: string;
  value: string;
  type: string;
  updatedAt: Date;
}

export interface CMSService {
  id: string;
  title: string;
  ageRange: string;
  description: string;
  features: string[];
  icon: string;
  order: number;
  active: boolean;
  updatedAt: Date;
}

export interface CMSImage {
  id: string;
  key: string;
  alt: string;
  cloudStoragePath: string;
  isPublic: boolean;
  uploadedAt: Date;
}
