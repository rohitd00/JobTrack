const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT || '587'),
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

async function sendPasswordResetEmail(toEmail, resetUrl) {
    const from = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'noreply@jobtrack.app';
    const appName = 'JobTrack';

    await transporter.sendMail({
        from: `"${appName}" <${from}>`,
        to: toEmail,
        subject: `Reset your ${appName} password`,
        html: `
      <!DOCTYPE html>
      <html>
        <head><meta charset="utf-8"></head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f9fafb; margin: 0; padding: 40px 20px;">
          <div style="max-width: 500px; margin: 0 auto; background: white; border-radius: 12px; padding: 40px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <div style="display:flex; align-items:center; margin-bottom: 32px;">
              <div style="background: linear-gradient(135deg, #6366f1, #8b5cf6); width: 40px; height: 40px; border-radius: 10px; display:inline-block; margin-right: 12px;"></div>
              <span style="font-size: 20px; font-weight: 700; color: #111;">${appName}</span>
            </div>
            <h1 style="font-size: 22px; font-weight: 700; color: #111; margin: 0 0 8px;">Reset your password</h1>
            <p style="color: #6b7280; margin: 0 0 28px; line-height: 1.6;">We received a request to reset the password for your account. Click the button below to set a new password. This link expires in <strong>1 hour</strong>.</p>
            <a href="${resetUrl}" style="display: inline-block; background: #6366f1; color: white; text-decoration: none; padding: 12px 28px; border-radius: 8px; font-weight: 600; font-size: 15px; margin-bottom: 28px;">Reset Password</a>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;">
            <p style="color: #9ca3af; font-size: 13px; margin: 0;">If you didn't request a password reset, you can safely ignore this email. Your password will not change.</p>
            <p style="color: #9ca3af; font-size: 13px; margin: 8px 0 0;">Or copy and paste this URL into your browser:<br><a href="${resetUrl}" style="color: #6366f1; word-break: break-all;">${resetUrl}</a></p>
          </div>
        </body>
      </html>
    `,
    });
}

module.exports = { sendPasswordResetEmail };
