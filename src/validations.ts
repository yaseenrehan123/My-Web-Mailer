import z from "zod";
export const requestSchema = z.object({
    subject: z.string().min(1, "Subject Required!"),
    email: z.email("Invalid Email!"),
    message: z.string().min(1, "Message Required!"),
    address: z.email("Invalid Email Address!")
});