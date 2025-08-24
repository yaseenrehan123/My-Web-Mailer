import nodemailer from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport/index.js";
import { Status, StatusError, StatusSuccess, Request } from "./types.js";
let transporter: nodemailer.Transporter<SMTPTransport.SentMessageInfo, SMTPTransport.Options>;
export async function initNodemailer() {
    transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "yr6190457@gmail.com",
            pass: process.env.GOOGLE_APP_PASSWORD,
        },
    });
    try{
        await transporter.verify()
    }
    catch(e){
        console.error('initNodemailer() Failed! ',e);
        process.exit(1);
    }
}
export async function sendMail({ subject, email, message, address }: Request) { //CALLED ON API REQUEST
    try {
        transporter.sendMail({
            subject,
            from: process.env.GOOGLE_EMAIL,
            replyTo:email,
            text: message,
            to: address

        });
        return {success:true} as StatusSuccess;
    }
    catch (e) {
        console.error('Email send failed!', e)
        return {success:false,error:e} as StatusError
    }

}