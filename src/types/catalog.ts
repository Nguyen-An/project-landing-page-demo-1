export type ProductCondition = "new" | "like-new" | "used";
export type ProductStatus = "available" | "contact" | "coming-soon" | "out-of-stock";

export type ProductSpecification = { label: string; value: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  brand: string;
  condition: ProductCondition;
  status: ProductStatus;
  price: number | null;
  originalPrice?: number | null;
  currency: "VND";
  discountPercent?: number;
  featured: boolean;
  isNew?: boolean;
  isHot?: boolean;
  images: string[];
  thumbnail: string;
  tags: string[];
  specifications: ProductSpecification[];
  highlights: string[];
  warranty?: string;
  accessories?: string[];
  contactUrl?: string;
  relatedChannelId?: string;
  relatedPlaylistUrl?: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
};

export type Channel = {
  id: string;
  name: string;
  handle: string;
  description: string;
  logo: string;
  youtubeUrl: string;
  accentColor: string;
  tags: string[];
};

export type Deal = {
  id: string;
  title: string;
  description: string;
  discountText: string;
  image: string;
  href: string;
  active: boolean;
};

export type SiteConfig = {
  name: string;
  description: string;
  siteUrl: string;
  phone: string;
  email: string;
  address: string;
  zaloUrl: string;
  facebookUrl: string;
  youtubeHubUrl: string;
};
