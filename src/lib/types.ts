import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

export const portfolioSchema = z.object({
  fullName: z.string().min(2, { message: "Please enter a valid name." }),
  isLegalToFreelance: z.enum(["yes", "no"], {
    required_error: "This field is required.",
  }),
  age: z.union([z.string().min(1, { message: "Please enter a valid age." }), z.number()])
    .refine((val) => {
        const num = Number(val);
        return !isNaN(num) && num >= 16 && num <= 99;
    }, { message: "You must be between 16 and 99." }),
  skills: z.string().min(2, { message: "Please describe your skills." }),
  yearsOfExperience: z.union([z.string().min(1, { message: "Please enter a number." }), z.number()])
  .refine((val) => {
      const num = Number(val);
      return !isNaN(num) && num >= 0 && num <= 50;
  }, { message: "Please enter a valid number of years between 0 and 50." }),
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
