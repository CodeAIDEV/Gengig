import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

export const portfolioSchema = z.object({
  fullName: z.string().min(2, { message: "Please enter a valid name." }),
  isLegalToFreelance: z.enum(["yes", "no"], {
    required_error: "This field is required.",
  }),
  age: z.coerce
    .number({ invalid_type_error: "Please enter a valid age." })
    .min(16, { message: "You must be at least 16 to use this service." })
    .max(99, { message: "Please enter a valid age." }),
  skills: z.string().min(2, { message: "Please describe your skills." }),
  yearsOfExperience: z.coerce
    .number({ invalid_type_error: "Please enter a number." })
    .min(0, { message: "Experience cannot be negative." })
    .max(50, { message: "Please enter a valid number of years." }),
  skillLevel: z.enum(["beginner", "intermediate", "expert"], {
    required_error: "Please select your skill level.",
  }),
  photo: z.any()
    .refine((files) => files?.length == 1, "A profile picture is required.")
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
      ".jpg, .jpeg, .png and .webp files are accepted."
    ),
});

export type PortfolioFormValues = z.infer<typeof portfolioSchema>;
