import { User } from '../types';

/**
 * Simulates sending an email by logging the details to the console.
 * In a real application, this would be replaced with a call to an email API (e.g., SendGrid, Mailgun).
 * @param to - The recipient's user object.
 * @param subject - The email subject line.
 * @param body - The HTML or text body of the email.
 */
export const sendEmail = (to: User, subject: string, body: string): Promise<void> => {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log(`
      =================================================
      📧 [Email Service] Sending email...
      -------------------------------------------------
      To: ${to.name} <${to.email}>
      Subject: ${subject}
      -------------------------------------------------
      Body:
      ${body}
      =================================================
      `);
      resolve();
    }, 200); // Short delay to simulate network latency
  });
};
