export type ProductType = "SOFTWARE" | "HARDWARE" | "SERVICE";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface IndustryDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  createdAt: string;
  _count?: { products: number };
}

export interface ProductDTO {
  id: string;
  name: string;
  slug: string;
  type: ProductType;
  summary: string;
  description: string;
  imageUrl: string | null;
  brochureUrl: string | null;
  specs: ProductSpec[];
  isFeatured: boolean;
  industries: Array<{ id: string; name: string; slug: string }>;
  relatedTo?: Array<{
    id: string;
    name: string;
    slug: string;
    type: ProductType;
    summary: string;
    imageUrl: string | null;
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface PostDTO {
  id: string;
  title: string;
  slug: string;
  category: "BLOG" | "EVENT" | "NEWS" | string;
  content: string;
  imageUrl: string | null;
  eventDate: string | null;
  createdAt: string;
}

export interface SettingDTO {
  id: number;
  companyName: string;
  logoUrl: string;
  waSoftware: string;
  waHardware: string;
  email: string;
  address: string;
}

export interface UserDTO {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}
