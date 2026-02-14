import nodemailer from 'nodemailer';
import { env } from '$env/dynamic/private';

export interface SMTPSettings {
	host: string;
	port: number;
	fromEmail: string;
	user?: string;
	password?: string;
}

export interface SendEmailInput {
	to: string;
	subject: string;
	html: string;
}

const transporter = nodemailer.createTransport({
	host: env.ETHEREAL_HOST,
	port: Number(env.ETHEREAL_PORT),
	secure: false, // Use true for port 465, false for port 587
	auth: {
		user: env.ETHEREAL_USER,
		pass: env.ETHEREAL_PWD
	}
});

export async function sendEmail(input: SendEmailInput): Promise<void> {
	await transporter.sendMail({
		from: env.ETHEREAL_FROM,
		to: input.to,
		subject: input.subject,
		html: input.html
	});
}
