import { z } from "zod";

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

export const CollectionSchema = z.object({
  searchQuery: z
    .string()
    .nonempty({ message: "El campo de búsqueda es obligatorio." })
    .min(5, {
      message: "El campo de búsqueda debe tener al menos 5 caracteres.",
    })
    .max(100, {
      message: "El campo de búsqueda no puede superar 100 caracteres.",
    })
    .regex(/^[a-zA-Z0-9\s]+$/, {
      message:
        "El campo de búsqueda contiene caracteres no permitidos. Solo se permiten letras, números y espacios.",
    })
    .refine((value) => slugify(value).length > 0, {
      message: "La búsqueda no genera una URL válida.",
    }),
  url: z
    .string()
    .nonempty({ message: "La URL es obligatoria." })
    .regex(/^[a-z0-9-]+$/, { message: "La URL tiene un formato inválido." })
    .refine((value) => value === value.toLowerCase(), {
      message: "La URL debe estar en minúsculas.",
    })
    .refine((value) => !/\s/.test(value), {
      message: "La URL no debe contener espacios. Use '-' en su lugar.",
    }),
  keywords: z
    .array(z.string())
    .min(1, { message: "Debe haber al menos una keyword para contenido." }),
  metaKeywords: z.array(z.string()).min(1, {
    message: "Debe haber al menos una keyword para meta contenido.",
  }),
  referenceText: z.string().optional(),
});
