import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { SectionHeading } from "./SectionHeading";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Linkedin,
  Github,
  Twitter,
} from "lucide-react";
import { sendContactEmail } from "@/lib/emailjs";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

export function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const formEl = e.currentTarget;
    const fd = new FormData(formEl);

    const parsed = contactSchema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      subject: fd.get("subject"),
      message: fd.get("message"),
    });

    if (!parsed.success) {
      toast.error(
        parsed.error.issues[0]?.message ??
          "Please check the form"
      );
      return;
    }

    setLoading(true);

    try {
      await sendContactEmail(parsed.data);

      toast.success(
        "Message sent! I'll get back to you soon."
      );

      formEl.reset();
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to send message";

      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 px-5 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">

        <SectionHeading
          eyebrow="Get In Touch"
          title={
            <>
              Let's work{" "}
              <span className="gradient-text">
                Together
              </span>
            </>
          }
          description="Open to new opportunities, projects, internships, and collaborations. Feel free to reach out — I'd be happy to connect."
        />

        <div className="glass rounded-[2rem] p-8 grid md:grid-cols-2 gap-10">

          {/* Left Side */}

          <div className="space-y-5">

            {[
              {
                icon: Mail,
                title: "Email",
                value: "sanjanathakur.bee@gmail.com",
              },
              {
                icon: Phone,
                title: "Phone",
                value: "+91 8271617278",
              },
              {
                icon: MapPin,
                title: "Location",
                value: "Bhubaneswar, Odisha, India",
              },
            ].map(
              ({
                icon: Icon,
                title,
                value,
              }) => (
                <div
                  key={title}
                  className="flex items-center gap-4 glass rounded-2xl p-4"
                >
                  <div className="size-14 rounded-xl bg-brand-primary/15 grid place-items-center text-brand-primary">
                    <Icon className="size-6" />
                  </div>

                  <div>
                    <div className="text-muted-foreground text-sm">
                      {title}
                    </div>

                    <div className="font-semibold">
                      {value}
                    </div>
                  </div>
                </div>
              )
            )}

            {/* Social Links */}

            <div className="pt-4">
              <h4 className="font-semibold mb-4">
                Connect with me
              </h4>

              <div className="flex gap-4">

                <a
                  href="https://www.linkedin.com/in/sanjana-thakur-92128b269/"
                  target="_blank"
                  rel="noreferrer"
                  className="size-12 rounded-xl bg-brand-primary/15 grid place-items-center hover:bg-brand-primary transition-all"
                >
                  <Linkedin className="size-5" />
                </a>

                <a
                  href="https://github.com/sanjanathakur11"
                  target="_blank"
                  rel="noreferrer"
                  className="size-12 rounded-xl bg-brand-primary/15 grid place-items-center hover:bg-brand-primary transition-all"
                >
                  <Github className="size-5" />
                </a>

                <a
                  href="https://x.com/SanjanaTha67754"
                  target="_blank"
                  rel="noreferrer"
                  className="size-12 rounded-xl bg-brand-primary/15 grid place-items-center hover:bg-brand-primary transition-all"
                >
                  <Twitter className="size-5" />
                </a>

              </div>
            </div>
          </div>

          {/* Form */}

          <form
            onSubmit={onSubmit}
            className="space-y-4"
          >
            <Input
              name="name"
              label="Name"
              placeholder="Your name"
              required
            />

            <Input
              name="email"
              label="Email"
              type="email"
              placeholder="you@example.com"
              required
            />

            <Input
              name="subject"
              label="Subject"
              placeholder="Project discussion, internship, etc."
              required
            />

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                Message
              </label>

              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell me about your project or idea..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-primary focus:bg-white/10 transition-colors resize-none text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-primary py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
            >
              <Send className="size-4" />

              {loading
                ? "Sending..."
                : "Send Message"}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

function Input({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
        {label}
      </label>

      <input
        {...props}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-primary focus:bg-white/10 transition-colors text-sm"
      />
    </div>
  );
}