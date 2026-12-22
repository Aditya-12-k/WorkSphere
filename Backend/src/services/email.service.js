import "dotenv/config";
import { google } from "googleapis";
// OAuth2 Client
const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET
);

// Refresh Token
oauth2Client.setCredentials({
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN
});

// Gmail API
const gmail = google.gmail({
    version: "v1",
    auth: oauth2Client
});

// Send Email Function
const sendEmail = async (to, subject, text, html) => {
    try {
        const emailMessage = [
            `From: WorkSphere <${process.env.EMAIL_USER}>`,
            `To: ${to}`,
            `Subject: ${subject}`,
            "MIME-Version: 1.0",
            "Content-Type: multipart/alternative; boundary=boundary123",
            "",
            "--boundary123",
            "Content-Type: text/plain; charset=UTF-8",
            "",
            text,
            "",
            "--boundary123",
            "Content-Type: text/html; charset=UTF-8",
            "",
            html,
            "",
            "--boundary123--"
        ].join("\n");

        const encodedMessage = Buffer
            .from(emailMessage)
            .toString("base64url");

        const response = await gmail.users.messages.send({
            userId: "me",
            requestBody: {
                raw: encodedMessage
            }
        });

        console.log("Email sent successfully:", response.data.id);

        return response.data;

    } catch (error) {
        console.error("Email Sending Error:", error.message);
        throw error;
    }
};

export default sendEmail;