import { z } from "zod";

export const WeightSchema = z.object({
  imperial: z.string().optional(),
  metric: z.string().optional(),
});

export const ImageSchema = z.object({
    id: z.string().optional(),
    url: z.string().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
})

export const CatSchema = z.object({
  weight: WeightSchema,
  image: ImageSchema,
  id: z.string(),
  name: z.string(),
  temperament: z.string().optional(),
  origin: z.string().optional(),
  description: z.string().optional(),
  life_span: z.string().optional(),
  indoor: z.number().optional(),
  adaptability: z.number().optional(),
  affection_level: z.number().optional(),
  child_friendly: z.number().optional(),
  dog_friendly: z.number().optional(),
  energy_level: z.number().optional(),
  grooming: z.number().optional(),
  health_issues: z.number().optional(),
  intelligence: z.number().optional(),
  shedding_level: z.number().optional(),
  social_needs: z.number().optional(),
  stranger_friendly: z.number().optional(),
  vocalisation: z.number().optional(),
  experimental: z.number().optional(),
  hairless: z.number().optional(),
  rex: z.number().optional(),
  suppressed_tail: z.number().optional(),
  short_legs: z.number().optional(),
  wikipedia_url: z.string().optional(),
  hypoallergenic: z.number().optional(),
  reference_image_id: z.string().optional(),
});

export const CatsSchema = z.array(CatSchema)

export type Weight = z.infer<typeof WeightSchema>
export type Cat = z.infer<typeof CatSchema>
export type Cats = z.infer<typeof CatsSchema>

// Favorites

export const FavoriteFormSchema = z.object({
  breed_id: z.string(),
  breed_name: z.string(),
  breed_data: CatSchema,
  is_available: z.boolean().default(true),
})

export const FavoriteSchema = FavoriteFormSchema.extend({
  id: z.number(),
})


export const FavoritesSchema = z.array(FavoriteSchema)

export type FavoriteForm = z.infer<typeof FavoriteFormSchema>
export type Favorite = z.infer<typeof FavoriteSchema>
export type Favorites = z.infer<typeof FavoritesSchema>