"use client";

import { useState } from "react";

export function EmailSignupSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-black py-20 px-6 text-center">
      <h2 className="text-[50px] font-medium tracking-[-2px] leading-[1.1] text-white mb-6 max-w-[700px] mx-auto">
        Get new case studies &amp; report markdown
      </h2>

      <p className="text-[18px] font-normal text-white/70 max-w-[520px] mx-auto mb-8">
        Download the markdown version of the report, ready to drop into any
        tool. Get notified as new case studies go live.
      </p>

      {submitted ? (
        <div className="max-w-[520px] w-full mx-auto py-4">
          <p className="text-[18px] font-medium text-white">
            Thank you for subscribing!
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="max-w-[520px] w-full mx-auto flex flex-col sm:flex-row"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            required
            className="flex-1 px-5 py-4 bg-white text-black text-[16px] font-normal border-none outline-none placeholder:text-black/40"
          />
          <button
            type="submit"
            className="px-6 py-4 bg-brand-orange text-black text-[16px] font-medium cursor-pointer whitespace-nowrap border-none"
          >
            Submit
          </button>
        </form>
      )}

      <p className="text-[13px] text-white/60 max-w-[520px] mx-auto mt-4">
        By subscribing, you agree to receive communications from Designer Fund
        and Foundation Capital in accordance with their privacy policies.
      </p>
    </section>
  );
}
