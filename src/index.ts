import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initNodemailer, sendMail } from "./nodemailer.js";
import { requestSchema } from "./validations.js";
import { StatusError, StatusSuccess } from "./types.js";

dotenv.config();

async function initServer() {
    const app = express();
    const PORT = 8080;
    app.use(cors());
    app.use(express.urlencoded());
    app.use(express.json());

    app.listen(
        PORT,
        () => console.log(`It's alive on http://localhost:${PORT}`)
    );

    app.post('/', async (req, res) => {
        const result = requestSchema.safeParse(req.body);
        if (!result.success) {
            res.status(400).json({
                success:false,
                error: result.error.message
            });

        }

        const mailResult = await sendMail(result.data!);
        if(mailResult.success){
            return res.status(200).json({success:true} as StatusSuccess);
        }
        else{
            return res.status(500).json({success:false,error:mailResult.error} as StatusError);
        }
       
    });
}
async function main() {
    initNodemailer();
    initServer();
};

main();