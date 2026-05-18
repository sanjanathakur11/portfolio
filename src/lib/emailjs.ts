import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export async function sendContactEmail(data: any) {
  // Split name into first and last name
  const nameParts = data.name.trim().split(/\s+/);
  const fname = nameParts[0] || "";
  const lname = nameParts.slice(1).join(" ") || nameParts[0] || "";

  // Get current timestamp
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
        fname: fname,
        lname: lname,
        email: data.email,
        subject: data.subject,
        message: data.message,
        time: time,
      },
      EMAILJS_PUBLIC_KEY
    );

    console.log("SUCCESS:", response);
    return response;
  } catch (error) {
    console.error("EMAILJS FULL ERROR:", error);
    throw error;
  }
}