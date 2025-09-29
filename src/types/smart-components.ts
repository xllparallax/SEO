import { z } from "zod";

// Esquema base para componentes inteligentes
export const SmartComponentSchema = z.object({
  id: z.string(),
  type: z.string(),
  props: z.record(z.any()),
  sectionId: z.string(),
  order: z.number(),
});

// Esquema específico para Product Grid
export const ProductGridSchema = z.object({
  id: z.string(),
  type: z.literal("product_grid"),
  props: z.object({
    title: z.string(),
    selectedProducts: z.array(z.string()), // IDs de productos seleccionados
    maxProducts: z.number().default(8),
    showPrices: z.boolean().default(true),
    showRatings: z.boolean().default(true),
  }),
  sectionId: z.string(),
  order: z.number(),
});

// Esquema específico para Blog Posts
export const BlogPostsSchema = z.object({
  id: z.string(),
  type: z.literal("blog_posts"),
  props: z.object({
    title: z.string(),
    selectedPosts: z.array(z.string()), // IDs de posts seleccionados
    maxPosts: z.number().default(6),
    showExcerpt: z.boolean().default(true),
    showDate: z.boolean().default(true),
    showAuthor: z.boolean().default(false),
  }),
  sectionId: z.string(),
  order: z.number(),
});

// Esquema específico para Social Media Posts
export const SocialMediaPostsSchema = z.object({
  id: z.string(),
  type: z.literal("social_media_posts"),
  props: z.object({
    title: z.string(),
    platform: z.enum(["instagram", "facebook", "twitter", "tiktok", "youtube"]),
    selectedPosts: z.array(z.string()), // IDs de posts de redes sociales
    maxPosts: z.number().default(8),
    showCaptions: z.boolean().default(true),
    showEngagement: z.boolean().default(false),
    autoSync: z.boolean().default(false), // Sincronización automática
  }),
  sectionId: z.string(),
  order: z.number(),
});

// Esquema específico para Hero Section
export const HeroSectionSchema = z.object({
  id: z.string(),
  type: z.literal("hero_section"),
  props: z.object({
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    backgroundImage: z.string().optional(),
    ctaText: z.string(),
    ctaLink: z.string(),
    ctaStyle: z.enum(["primary", "secondary", "outline"]).default("primary"),
    images: z
      .array(
        z.object({
          id: z.string(),
          url: z.string(),
          alt: z.string(),
          order: z.number(),
        })
      )
      .optional(),
  }),
  sectionId: z.string(),
  order: z.number(),
});

// Esquema específico para Banner
export const BannerSchema = z.object({
  id: z.string(),
  type: z.literal("banner"),
  props: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string(),
    ctaText: z.string(),
    ctaLink: z.string(),
  }),
  sectionId: z.string(),
  order: z.number(),
});

// Esquema específico para Text Content
export const TextContentSchema = z.object({
  id: z.string(),
  type: z.literal("text_content"),
  props: z.object({
    title: z.string(),
    content: z.string(),
  }),
  sectionId: z.string(),
  order: z.number(),
});

// Esquema específico para Image Gallery
export const ImageGallerySchema = z.object({
  id: z.string(),
  type: z.literal("image_gallery"),
  props: z.object({
    title: z.string(),
    images: z.array(
      z.object({
        id: z.string(),
        url: z.string(),
        alt: z.string(),
        order: z.number(),
      })
    ),
  }),
  sectionId: z.string(),
  order: z.number(),
});

// Esquema específico para Category Grid
export const CategoryGridSchema = z.object({
  id: z.string(),
  type: z.literal("category_grid"),
  props: z.object({
    title: z.string(),
    selectedCategories: z.array(z.string()),
    maxCategories: z.number().default(6),
  }),
  sectionId: z.string(),
  order: z.number(),
});

// Union de todos los esquemas
export const SmartComponentUnion = z.discriminatedUnion("type", [
  ProductGridSchema,
  BlogPostsSchema,
  SocialMediaPostsSchema,
  HeroSectionSchema,
  BannerSchema,
  TextContentSchema,
  ImageGallerySchema,
  CategoryGridSchema,
]);

// Tipos TypeScript
export type ProductGrid = z.infer<typeof ProductGridSchema>;
export type BlogPosts = z.infer<typeof BlogPostsSchema>;
export type SocialMediaPosts = z.infer<typeof SocialMediaPostsSchema>;
export type HeroSection = z.infer<typeof HeroSectionSchema>;
export type Banner = z.infer<typeof BannerSchema>;
export type TextContent = z.infer<typeof TextContentSchema>;
export type ImageGallery = z.infer<typeof ImageGallerySchema>;
export type CategoryGrid = z.infer<typeof CategoryGridSchema>;

export type SmartComponentUnion = z.infer<typeof SmartComponentUnion>;

// Funciones helper
export function detectComponentType(component: any): string {
  if (component && typeof component === "object" && component.type) {
    return component.type;
  }
  return "unknown";
}

export function validateComponent(component: any): SmartComponentUnion {
  return SmartComponentUnion.parse(component);
}
