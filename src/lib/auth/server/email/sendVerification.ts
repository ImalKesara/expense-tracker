import { sendEmail } from '$lib/server/mailer/mailer';
import { env } from '$env/dynamic/private';

const APP_NAME = 'Expense Tracker';
const ACCENT = '#0891b2'; // tailwind cyan-600 (matches magic link)
const SURFACE = '#ffffff';
const BACKGROUND = '#f8fafc'; // tailwind slate-50
const BORDER = '#e2e8f0'; // tailwind slate-200
const TEXT = '#0f172a'; // tailwind slate-900
const MUTED = '#475569'; // tailwind slate-600

function buildVerificationTemplate(link: string): string {
	const appHost = env.BETTER_AUTH_URL ?? APP_NAME;

	return `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:${BACKGROUND};font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;color:${TEXT};">
    <span style="display:none !important;opacity:0;color:transparent;visibility:hidden;height:0;width:0;overflow:hidden;">Verify your email for ${APP_NAME}</span>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${SURFACE};border:1px solid ${BORDER};border-radius:16px;box-shadow:0 12px 30px rgba(15,23,42,0.08);overflow:hidden;">
            <tr>
              <td style="padding:20px 24px;background:linear-gradient(135deg,#ecfeff,#f8fafc);border-bottom:1px solid ${BORDER};">
                <div style="font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${ACCENT};">Welcome to ${APP_NAME}</div>
                <div style="margin-top:6px;font-size:20px;font-weight:700;color:${TEXT};">Confirm your email to get started</div>
                <div style="margin-top:6px;font-size:14px;color:${MUTED};line-height:1.6;">Click the button below to verify your email address and unlock your new account.</div>
              </td>
            </tr>

            <tr>
              <td style="padding:24px 24px 12px;text-align:left;">
                <a href="${link}" style="display:inline-block;padding:14px 24px;border-radius:12px;background:${ACCENT};color:#ffffff;font-weight:700;font-size:15px;text-decoration:none;box-shadow:0 6px 16px rgba(8,145,178,0.24);">Verify email</a>
                <p style="margin:18px 0 0;font-size:14px;color:${MUTED};line-height:1.6;">This link is for <span style="color:${TEXT};font-weight:600;">${appHost}</span> and will expire soon for security.</p>
              </td>
            </tr>

            <tr>
              <td style="padding:0 24px 24px;text-align:left;">
                <p style="margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#94a3b8;">Need a copy?</p>
                <p style="margin:0;font-size:14px;color:${MUTED};">Paste this link into your browser:</p>
                <p style="margin:10px 0 0;font-size:13px;color:${TEXT};word-break:break-all;background:${BACKGROUND};border:1px solid ${BORDER};border-radius:10px;padding:10px 12px;">${link}</p>
              </td>
            </tr>

            <tr>
              <td style="padding:14px 24px 18px;border-top:1px solid ${BORDER};background:${BACKGROUND};text-align:center;">
                <p style="margin:0;font-size:12px;color:#94a3b8;line-height:1.5;">If you didn’t create an account, you can safely ignore this email.</p>
                <p style="margin:6px 0 0;font-size:12px;font-weight:700;color:${ACCENT};">We’re excited to have you in ${APP_NAME}.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
}

export async function sendVerification(input: { email: string; url: string }) {
	await sendEmail({
		to: input.email,
		subject: `Verify your email for ${APP_NAME}`,
		html: buildVerificationTemplate(input.url)
	});
}
