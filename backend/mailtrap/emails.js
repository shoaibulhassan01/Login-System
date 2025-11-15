import { mailtrapClient, sender } from "./mailtrap.config.js"

import { PASSWORD_RESET_REQUEST_TEMPLATE, PASSWORD_RESET_SUCCESS_TEMPLATE, VERIFICATION_EMAIL_TEMPLATE } from "./emailTemplates.js"


export const sendVerificationEmail = async (email, verificationToken) =>{
    const recipent = [{email}]
    try {
        const response = await mailtrapClient.send({
            from:sender,
            to:recipent,
            subject: "Verify your email",
            html:VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
            category: "Email Verification"
        })
        console.log("Email Sent successfully", response)
    } catch (error) {
        console.log("verification email error",error)
        throw new Error(`Error sending verification email: ${error}`)
    }
}

export const sendWelcomeEmail = async (email,name) =>{
    const recipent = [{email}]

    try {
        const response = await mailtrapClient.send({
            from:sender,
            to:recipent,
            template_uuid: "f20de792-ff43-4d4c-a60f-c2ac49660258",
            template_variables: {
                "company_info_name": "Auth Company",
                "name": "name"
              }
        })
        console.log("Welcome Email sent", response)
    } catch (error) {
        throw new Error(`Error sending welcome email: ${error}`)
    }
}

export const sendPasswordResetEmail = async (email, resetURL) => {
    
    const recipent = [{ email }];

    try {
        const response = await mailtrapClient.send({
            from: sender,
            to: recipent,
            subject: "Reset your password",
            html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
            category: "Password Reset"
        })
        console.log("password reset email  sents", response)
    } catch (error) {
        console.error(`Error sending password reset email`, error)
    }

}

export const sendResetSuccessEmail = async (email) => {
    const recipent = [{email}];

    try {
        const response = await mailtrapClient.send({
            from: sender,
            to: recipent,
            subject: "Password reset sucesful",
            html: PASSWORD_RESET_SUCCESS_TEMPLATE,
            category: "Password Reset"
        });
        console.log("password reset sucessful message", response)

    } catch (error) {
        console.error(`Error sending password reset sucess email`, error);

        throw new Error(`Error sending password reset sucessemail: ${email}`)
    }
}