import nodemailer, { Transporter } from "nodemailer";

export interface SendMailOptions {
    to: string;
    subject: string;
    text: string;
    html?: string;
}

class MailService {
    private transporter: Transporter | null = null;

    private getConfig() {
        const host = process.env.SMTP_HOST || "localhost";
        const port = Number(process.env.SMTP_PORT || 1025);
        const secure = process.env.SMTP_SECURE === "true";
        const user = process.env.SMTP_USER || "";
        const pass = process.env.SMTP_PASS || "";
        const from = process.env.SMTP_FROM || '"KinoAtlas" <no-reply@kinoatlas.film>';

        return { host, port, secure, user, pass, from };
    }

    private getTransporter(): Transporter {
        if (!this.transporter) {
            const { host, port, secure, user, pass } = this.getConfig();

            this.transporter = nodemailer.createTransport({
                host,
                port,
                secure,
                ...(user && pass ? { auth: { user, pass } } : {}),
            });
        }

        return this.transporter;
    }

    async verifyConnection(): Promise<boolean> {
        return this.getTransporter().verify();
    }

    async sendMail({ to, subject, text, html }: SendMailOptions): Promise<void> {
        const { from } = this.getConfig();

        await this.getTransporter().sendMail({
            from,
            to,
            subject,
            text,
            html,
        });
    }

    async sendVerificationCode(to: string, code: string): Promise<void> {
        await this.sendMail({
            to,
            subject: "KinoAtlas — Email Verification Code",
            text: `Your KinoAtlas verification code is: ${code}. It expires in 10 minutes.`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 460px; margin: 0 auto; padding: 24px; background: #0f0f10; color: #f4f4f5; border-radius: 12px;">
                    <h2 style="margin: 0 0 12px; font-size: 20px;">Verify your email</h2>
                    <p style="margin: 0 0 18px; color: #a1a1aa; font-size: 14px;">
                        Enter this 6-digit code in KinoAtlas to confirm your email address:
                    </p>
                    <div style="font-size: 32px; font-weight: 700; letter-spacing: 8px; padding: 16px 20px; background: #18181b; color: #f5a623; border: 1px solid #27272a; border-radius: 8px; text-align: center;">
                        ${code}
                    </div>
                    <p style="margin: 18px 0 0; color: #71717a; font-size: 12px;">
                        This code expires in 10 minutes. If you didn't request it, you can safely ignore this email.
                    </p>
                </div>
            `,
        });
    }
}

export const mailService = new MailService();
