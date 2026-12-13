import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

let transporter = null;

const initTransporter = () => {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  } else {
    // Development transporter logging to console
    transporter = {
      sendMail: async (mailOptions) => {
        console.log("------------------------------------------");
        console.log("📧 [Nodemailer Dev Logger]");
        console.log(`To: ${mailOptions.to}`);
        console.log(`Subject: ${mailOptions.subject}`);
        console.log("Body Preview:", mailOptions.text || mailOptions.html);
        console.log("------------------------------------------");
        return { messageId: `mock-${Date.now()}` };
      },
    };
  }
};

initTransporter();

/**
 * Send Welcome Email on Signup
 */
export const sendWelcomeEmail = async (toEmail, userName, role) => {
  try {
    const mailOptions = {
      from: `"ApprovFlow System" <${process.env.EMAIL_USER || "noreply@approvflow.corp"}>`,
      to: toEmail,
      subject: "Welcome to Internal Approval Request Management System",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #f8fafc;">
          <div style="background-color: #1e1b4b; padding: 16px; border-radius: 8px; text-align: center; color: white;">
            <h2 style="margin: 0;">ApprovFlow Enterprise</h2>
            <p style="margin: 4px 0 0 0; font-size: 13px; color: #cbd5e1;">Internal Approval Request Management System</p>
          </div>
          <div style="padding: 20px 8px; color: #1e293b;">
            <p>Hello <strong>${userName}</strong>,</p>
            <p>Your corporate enterprise account has been successfully registered with the role: <span style="background-color: #e0e7ff; color: #4338ca; padding: 3px 8px; border-radius: 4px; font-weight: bold;">${role}</span>.</p>
            <p>You can now sign in to access your role-based dashboard, submit requisitions, or review departmental workflows.</p>
            <div style="margin: 24px 0; text-align: center;">
              <a href="http://127.0.0.1:5173" style="background-color: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 6px; font-weight: bold;">Go to Dashboard</a>
            </div>
          </div>
          <div style="border-top: 1px solid #e2e8f0; padding-top: 12px; text-align: center; font-size: 11px; color: #64748b;">
            Automated notification from Internal Approval Request Management System. Please do not reply directly to this email.
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Nodemailer error:", error.message);
  }
};

/**
 * Send Status Decision Notification Email
 */
export const sendRequestStatusEmail = async (toEmail, userName, requestId, title, status, notes = "") => {
  try {
    const isApproved = status.toLowerCase() === "approved";
    const statusColor = isApproved ? "#16a34a" : "#dc2626";

    const mailOptions = {
      from: `"ApprovFlow System" <${process.env.EMAIL_USER || "noreply@approvflow.corp"}>`,
      to: toEmail,
      subject: `[Status Update] Request #${requestId} is ${status.toUpperCase()}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #f8fafc;">
          <div style="background-color: #1e1b4b; padding: 16px; border-radius: 8px; text-align: center; color: white;">
            <h2 style="margin: 0;">ApprovFlow Status Alert</h2>
          </div>
          <div style="padding: 20px 8px; color: #1e293b;">
            <p>Hello <strong>${userName}</strong>,</p>
            <p>Your requisition <strong>#${requestId}</strong> (<em>${title}</em>) has been updated:</p>
            <div style="margin: 16px 0; padding: 12px; background-color: white; border-left: 4px solid ${statusColor}; border-radius: 4px;">
              <p style="margin: 0; font-size: 14px;"><strong>Decision Status:</strong> <span style="color: ${statusColor}; font-weight: bold; text-transform: uppercase;">${status}</span></p>
              ${notes ? `<p style="margin: 6px 0 0 0; font-size: 13px; color: #475569;"><strong>Notes / Comments:</strong> ${notes}</p>` : ""}
            </div>
            <p style="font-size: 13px; color: #64748b;">You can review the updated status and full audit history on your Employee Dashboard.</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Nodemailer status notification error:", error.message);
  }
};

export default transporter;
