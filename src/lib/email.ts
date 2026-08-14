import nodemailer from 'nodemailer';

const transporter = process.env.EMAIL_HOST ? nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: process.env.EMAIL_PORT === '465',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
}) : null;

const baseTemplate = (content: string) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f4f4f5; margin: 0; padding: 0; }
    .container { max-w-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px; border-radius: 8px; margin-top: 40px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
    .header { text-align: center; margin-bottom: 30px; }
    .header h1 { color: #2563eb; margin: 0; }
    .content { color: #374151; line-height: 1.6; font-size: 16px; }
    .footer { margin-top: 40px; text-align: center; color: #9ca3af; font-size: 14px; }
    .button { display: inline-block; padding: 12px 24px; background-color: #2563eb; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>ATS Platform</h1>
    </div>
    <div class="content">
      ${content}
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} ATS Platform. All rights reserved.
    </div>
  </div>
</body>
</html>
`;

async function sendEmail(to: string, subject: string, html: string) {
  if (transporter) {
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || '"ATS Platform" <noreply@atsplatform.com>',
        to,
        subject,
        html,
      });
      console.log(`Email sent to ${to}: ${subject}`);
    } catch (error) {
      console.error('Error sending email:', error);
    }
  } else {
    console.log(`[MOCK EMAIL] To: ${to} | Subject: ${subject}`);
    // console.log(html); // Uncomment to see full HTML in console
  }
}

export async function sendApplicationConfirmation(to: string, candidateName: string, jobTitle: string) {
  const content = `
    <p>Dear ${candidateName},</p>
    <p>Thank you for applying for the <strong>${jobTitle}</strong> position.</p>
    <p>We have successfully received your application. Our recruitment team is currently reviewing your profile and will get back to you shortly if your qualifications match our requirements.</p>
    <p>Best regards,<br/>The Hiring Team</p>
  `;
  await sendEmail(to, `Application Received: ${jobTitle}`, baseTemplate(content));
}

export async function sendShortlistNotification(to: string, candidateName: string, jobTitle: string) {
  const content = `
    <p>Dear ${candidateName},</p>
    <p>We are pleased to inform you that your application for the <strong>${jobTitle}</strong> position has been shortlisted!</p>
    <p>Our team will contact you soon with the next steps in our recruitment process.</p>
    <p>Best regards,<br/>The Hiring Team</p>
  `;
  await sendEmail(to, `Update on your application for ${jobTitle}`, baseTemplate(content));
}

export async function sendInterviewInvitation(to: string, candidateName: string, jobTitle: string, dateTime: string, meetingLink: string) {
  const content = `
    <p>Dear ${candidateName},</p>
    <p>We would like to invite you to an interview for the <strong>${jobTitle}</strong> position.</p>
    <p><strong>Date & Time:</strong> ${new Date(dateTime).toLocaleString()}</p>
    <p><strong>Meeting Link:</strong> <a href="${meetingLink}">${meetingLink}</a></p>
    <p>Please let us know if this time works for you.</p>
    <p>Best regards,<br/>The Hiring Team</p>
  `;
  await sendEmail(to, `Interview Invitation: ${jobTitle}`, baseTemplate(content));
}

export async function sendAssessmentLink(to: string, candidateName: string, assessmentTitle: string, link: string) {
  const content = `
    <p>Dear ${candidateName},</p>
    <p>As part of our recruitment process, we invite you to complete the following assessment: <strong>${assessmentTitle}</strong>.</p>
    <p>Please click the button below to start your assessment:</p>
    <a href="${link}" class="button">Start Assessment</a>
    <p>Best regards,<br/>The Hiring Team</p>
  `;
  await sendEmail(to, `Action Required: Assessment for your application`, baseTemplate(content));
}

export async function sendOfferLetter(to: string, candidateName: string, role: string, company: string) {
  const content = `
    <p>Dear ${candidateName},</p>
    <p>Congratulations! We are thrilled to offer you the position of <strong>${role}</strong> at <strong>${company}</strong>.</p>
    <p>Please log in to your candidate portal to view the full details of your offer letter and provide your decision.</p>
    <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/offers" class="button">View Offer Letter</a>
    <p>We look forward to welcoming you to the team!</p>
    <p>Best regards,<br/>The Hiring Team</p>
  `;
  await sendEmail(to, `Offer of Employment: ${role} at ${company}`, baseTemplate(content));
}

export async function sendRejection(to: string, candidateName: string, jobTitle: string) {
  const content = `
    <p>Dear ${candidateName},</p>
    <p>Thank you for taking the time to apply for the <strong>${jobTitle}</strong> position and speaking with our team.</p>
    <p>While we were impressed with your background, we have decided to move forward with other candidates whose qualifications better match our current needs for this role.</p>
    <p>We wish you all the best in your job search and future professional endeavors.</p>
    <p>Best regards,<br/>The Hiring Team</p>
  `;
  await sendEmail(to, `Update on your application for ${jobTitle}`, baseTemplate(content));
}

export async function sendPasswordReset(to: string, name: string, resetLink: string) {
  const content = `
    <p>Dear ${name},</p>
    <p>We received a request to reset your password. Click the button below to choose a new password:</p>
    <a href="${resetLink}" class="button">Reset Password</a>
    <p>If you did not request this, please ignore this email.</p>
  `;
  await sendEmail(to, `Password Reset Request`, baseTemplate(content));
}
