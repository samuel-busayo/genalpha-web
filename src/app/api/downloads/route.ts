import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy_key_for_build');

const SOFTWARE_LINKS: Record<string, string> = {
  "GenAlpha Quiz Master": "https://github.com/samuel-busayo/quiz_arena/releases/download/GenAlpha_Quiz_Master/GenAlpha.Quiz.Arena.Setup.1.0.50.exe",
  "GenAlpha School Suite": "https://genalphaedtech.com/contact", // Default to contact if not yet linked
  "GenAlpha CBT App": "https://genalphaedtech.com/contact",
};

export async function POST(request: Request) {
  try {
    const { name, email, software } = await request.json();
    const downloadUrl = SOFTWARE_LINKS[software] || SOFTWARE_LINKS["GenAlpha Quiz Master"];

    const data = await resend.emails.send({
      from: 'GenAlpha Software <downloads@genalphaedtech.com>',
      to: [email],
      subject: `Download Link: ${software}`,
      replyTo: 'genalphaedtechltd@gmail.com',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: 'Inter', Helvetica, Arial, sans-serif; background-color: #f8f9fa; margin: 0; padding: 40px 20px; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 15px 45px rgba(0,0,0,0.08); border: 1px solid #f0f0f0; }
            .header { background-color: #002D5B; padding: 50px 30px; text-align: center; border-bottom: 5px solid #FFE066; }
            .header h1 { color: #ffffff; margin: 0; font-size: 28px; letter-spacing: 1px; text-transform: uppercase; font-weight: 900; }
            .header p { color: rgba(255,255,255,0.8); margin: 12px 0 0 0; font-size: 15px; font-weight: 500; }
            .content { padding: 45px 40px; text-align: center; }
            .welcome { font-size: 18px; color: #444; margin-bottom: 30px; font-weight: 500; }
            .software-title { font-size: 24px; color: #002D5B; font-weight: 900; margin-bottom: 10px; }
            .software-desc { font-size: 14px; color: #777; margin-bottom: 40px; line-height: 1.6; }
            .download-button { display: inline-block; background-color: #002D5B; color: #FFE066 !important; padding: 20px 45px; border-radius: 12px; font-size: 16px; font-weight: 900; text-decoration: none; text-transform: uppercase; letter-spacing: 2px; box-shadow: 0 10px 20px rgba(0,45,91,0.2); transition: transform 0.2s; }
            .security-notice { margin-top: 50px; padding: 20px; background: #fffdf0; border: 1px solid #ffeeba; border-radius: 12px; font-size: 13px; color: #856404; line-height: 1.6; text-align: left; }
            .footer { text-align: center; padding: 35px; background: #fdfdfd; border-top: 1px solid #f5f5f5; font-size: 12px; color: #bbb; font-weight: 500; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Ready for Deployment</h1>
              <p>GenAlpha Digital Asset Delivery</p>
            </div>
            
            <div class="content">
              <p class="welcome">Hello ${name},</p>
              <div class="software-title">${software}</div>
              <p class="software-desc">Thank you for choosing GenAlpha EdTech. Your secure download link for the ${software} is ready below.</p>
              
              <a href="${downloadUrl}" class="download-button">Download Now</a>
              
              <div class="security-notice">
                <strong>🛡️ Security Verified:</strong> This software is digitally signed and verified for integrity. Ensure you follow the setup instructions included in the documentation.
              </div>
            </div>
            
            <div class="footer">
              This is an automated delivery from GenAlpha EdTech Solution Ltd.<br>
              If you didn't request this, please ignore this email.<br><br>
              © ${new Date().getFullYear()} GenAlpha EdTech Solution Ltd.
            </div>
          </div>
        </body>
        </html>
      `,
    });

    // Send notification to the admin
    await resend.emails.send({
      from: 'GenAlpha System <downloads@genalphaedtech.com>',
      to: ['genalphaedtechltd@gmail.com'],
      subject: `New Software Download: ${software}`,
      html: `
        <h3>New Download Alert</h3>
        <p>Someone just requested a download link for <strong>${software}</strong>.</p>
        <ul>
          <li><strong>Name:</strong> ${name}</li>
          <li><strong>Email:</strong> ${email}</li>
        </ul>
        <p>You can use this email to send them future updates or follow-ups.</p>
      `
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
