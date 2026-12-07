"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.welcomeEmailHtml = exports.verificationEmailHtml = void 0;
const escapeHtml = (s) => s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
const layout = (title, body) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #752fce, #a861ac); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">${title}</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    ${body}
    <p>Best regards,<br>Pesapp Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>`;
const verificationEmailHtml = (name, code) => layout('Verify Your Email', `
    <p>Hello ${escapeHtml(name)},</p>
    <p>Thank you for signing up! Your verification code is:</p>
    <div style="text-align: center; margin: 30px 0;">
      <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #752fce;">${escapeHtml(code)}</span>
    </div>
    <p>Enter this code in the app to complete your registration.</p>
    <p>This code will expire in 15 minutes for security reasons.</p>
    <p>If you didn't create an account with us, please ignore this email.</p>
  `);
exports.verificationEmailHtml = verificationEmailHtml;
const welcomeEmailHtml = (name) => layout('Welcome to Pesapp!', `
    <p>Hello ${escapeHtml(name)},</p>
    <p>We’re thrilled to have you as part of the Pesapp community!</p>
    <p>Now that you've verified your email, you can start exploring all the features we offer:</p>
    <ul>
      <li>Manage your transactions easily</li>
      <li>Enjoy exclusive offers and promotions</li>
      <li>Access our customer support whenever you need help</li>
    </ul>
    <p>If you have any questions or need assistance, feel free to reach out to us.</p>
    <p>Happy exploring!</p>
  `);
exports.welcomeEmailHtml = welcomeEmailHtml;
//# sourceMappingURL=templates.js.map