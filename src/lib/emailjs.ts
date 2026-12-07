import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  captchaToken: string;
}) {
  const nameParts = data.name.trim().split(/\s+/);
  const fname = nameParts[0] || "";
  const lname = nameParts.slice(1).join(" ") || nameParts[0] || "";

  const now = new Date();
  const time = now.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  try {
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        fname,
        lname,
        email: data.email,
        subject: data.subject,
        message: data.message,
        time,
        "g-recaptcha-response": data.captchaToken,
      },
      EMAILJS_PUBLIC_KEY
    );

    return response;
  } catch (error) {
    console.error("EMAILJS FULL ERROR:", error);
    throw error;
  }
}