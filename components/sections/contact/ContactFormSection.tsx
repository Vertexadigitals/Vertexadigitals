import { ContactInfo } from "@/components/sections/contact/ContactInfo";
import { ContactForm } from "@/components/sections/contact/ContactForm";

export function ContactFormSection() {
  return (
    <section aria-label="Contact information and form" className="relative px-6 pb-20 sm:px-8 sm:pb-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <ContactInfo />
        </div>

        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-32">
            {/* Gradient hairline border around a glass card */}
            <div className="rounded-[2.25rem] bg-linear-to-b from-white/25 via-white/8 to-white/5 p-px shadow-[0_0_120px_-40px_rgba(16,185,129,0.55)]">
              <div className="rounded-[calc(2.25rem-1px)] bg-neutral-950/95 p-6 backdrop-blur-xl sm:p-10">
                <p className="text-center text-[11px] tracking-[0.22em] text-(--fig-mid) uppercase">Start a project</p>
                <h2 className="mt-3 text-center text-3xl font-light tracking-tight text-white sm:text-4xl">
                  Tell us about your project
                </h2>
                <p className="mt-3 mb-10 text-center text-sm text-neutral-400">
                  We&apos;ll respond within 24-48 hours with next steps.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
