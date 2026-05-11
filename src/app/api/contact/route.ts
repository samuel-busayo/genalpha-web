import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy_key_for_build');

export async function POST(request: Request) {
  try {
    const { name, email, schoolName, formType, message } = await request.json();

    const data = await resend.emails.send({
      from: 'GenAlpha Contact <onboarding@resend.dev>', // Update this after domain verification
      to: ['genalphaedtechltd@gmail.com'],
      subject: `New Contact Inquiry: ${formType} from ${name}`,
      replyTo: email,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: 'Inter', Helvetica, Arial, sans-serif; background-color: #f8f9fa; margin: 0; padding: 40px 20px; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
            .header { background-color: #002D5B; padding: 40px 30px; text-align: center; border-bottom: 4px solid #FFE066; }
            .header h1 { color: #ffffff; margin: 0; font-size: 26px; letter-spacing: 1px; text-transform: uppercase; font-weight: 900; }
            .header p { color: rgba(255,255,255,0.7); margin: 10px 0 0 0; font-size: 14px; font-weight: 500; }
            .content { padding: 40px 30px; }
            .tag-container { text-align: center; margin-bottom: 35px; }
            .tag { display: inline-block; background: #FFE066; color: #002D5B; padding: 8px 20px; border-radius: 30px; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; }
            .field-grid { width: 100%; border-collapse: collapse; margin-bottom: 25px; }
            .field-grid td { padding: 15px 0; border-bottom: 1px solid #f0f0f0; }
            .field-label { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 6px; font-weight: 800; }
            .field-value { font-size: 16px; color: #002D5B; font-weight: 600; margin: 0; }
            .message-label { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 15px; font-weight: 800; margin-top: 35px; }
            .message-box { background: #f8f9fa; border-left: 4px solid #002D5B; padding: 25px; border-radius: 0 12px 12px 0; font-size: 15px; line-height: 1.7; color: #333; font-weight: 500; }
            .footer { text-align: center; padding: 30px; background: #ffffff; border-top: 1px solid #f0f0f0; font-size: 12px; color: #aaa; font-weight: 500; line-height: 1.6; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Inquiry</h1>
              <p>GenAlpha Smart Switchboard</p>
            </div>
            
            <div class="content">
              <div class="tag-container">
                <span class="tag">${formType}</span>
              </div>
              
              <table class="field-grid">
                <tr>
                  <td width="50%" valign="top">
                    <div class="field-label">Name</div>
                    <div class="field-value">${name}</div>
                  </td>
                  <td width="50%" valign="top">
                    <div class="field-label">Email Address</div>
                    <div class="field-value">
                      <a href="mailto:${email}" style="color: #002D5B; text-decoration: none;">${email}</a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" valign="top" style="border-bottom: none;">
                    <div class="field-label">Institution / Organization</div>
                    <div class="field-value">${schoolName || '<span style="color:#aaa;font-weight:400;font-style:italic;">Not Provided</span>'}</div>
                  </td>
                </tr>
              </table>

              <div class="message-label">Inquiry Message</div>
              <div class="message-box">
                ${message.replace(/\n/g, '<br/>')}
              </div>
            </div>
            
            <div class="footer">
              This is a secure, automated dispatch from the GenAlpha EdTech platform.<br>
              © ${new Date().getFullYear()} GenAlpha EdTech Solution Ltd.
            </div>
          </div>
        </body>
        </html>
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
