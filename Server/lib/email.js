import sgMail from '@sendgrid/mail'

import 'dotenv/config'

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

const fromEmail = process.env.FROM_EMAIL

export const sendEmail = async (to, subject,html) =>{
    const msg = {
        to,
        from: `Event Management <${fromEmail}>`,
        subject,
        html
    }
    try {
        await sgMail.send(msg);
        console.log("Email send Successfully");
        return true;
        
    } 
    catch (error) {
        console.log("Error sending Email:", error)
        return false;
    }
}