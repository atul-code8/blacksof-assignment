"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import gsap from "gsap";

const ConnectSection = () => {
  const textRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    gsap.from(textRef.current, {
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 80%",
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  useEffect(() => {
    if (showForm && formRef.current) {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      );
    }
  }, [showForm]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section className="py-32 bg-white flex flex-col items-center justify-center text-center min-h-[70vh]">
      <div className="container-custom w-full max-w-4xl mx-auto px-4">
        <h2
          ref={textRef}
          className="text-4xl md:text-5xl lg:text-6xl font-light max-w-5xl mx-auto leading-tight text-dark mb-16 text-balance"
        >
          Let's unlock the <span className="font-medium">peak performance</span>{" "}
          and <span className="font-medium">efficiency</span> of your building.
        </h2>

        {!showForm ? (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="rounded-full bg-linear-to-r from-white to-[#C2CDD8] hover:bg-linear-to-r hover:from-primary/40 hover:to-primary/20 border border-white/40 text-primary font-medium shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 shadow-[#0000001A] text-lg px-12 py-5 hover:text-white transition-all duration-300 ease-in-out cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Let's connect
          </button>
        ) : (
          <div
            ref={formRef}
            className="max-w-xl mx-auto w-full bg-[#F8FAFC] p-8 md:p-12 rounded-[32px] shadow-xl text-left border border-gray/10"
          >
            {status === "success" ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                  ✓
                </div>
                <h3 className="text-2xl font-medium text-dark mb-4">
                  Message Sent!
                </h3>
                <p className="text-gray">
                  Thank you for reaching out. Our team will get back to you
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setStatus("idle");
                    setFormData({ name: "", email: "", message: "" });
                  }}
                  className="mt-8 text-primary font-medium hover:underline focus:outline-none"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-dark mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray/20 focus:outline-none focus:ring-2 focus:ring-primary bg-white text-dark"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-dark mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray/20 focus:outline-none focus:ring-2 focus:ring-primary bg-white text-dark"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-dark mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray/20 focus:outline-none focus:ring-2 focus:ring-primary bg-white text-dark resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                {status === "error" && (
                  <p className="text-red-500 text-sm">
                    Something went wrong. Please try again.
                  </p>
                )}
                <div className="flex items-center justify-between mt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-gray hover:text-dark transition-colors font-medium focus:outline-none"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    {status === "loading" ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ConnectSection;
