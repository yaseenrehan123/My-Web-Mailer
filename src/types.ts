import { requestSchema } from "./validations.js"
import z from "zod";

export type Request = z.infer<typeof requestSchema>;
export type StatusSuccess = {
    success:true
}
export type StatusError = {
    success:false,
    error:string
};
export type Status = StatusSuccess | StatusError