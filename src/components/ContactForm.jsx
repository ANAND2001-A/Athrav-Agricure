import React from "react";
import InquiryForm from "./form/InquiryForm";
import { AppProvider } from "../components/context/AppContext";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <AppProvider>
      <div className="pt-24 md:pt-32">
        <section className="bg-gradient-to-br from-green-600 to-green-700 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h1 className="mb-6 text-3xl font-bold text-white md:text-5xl">
              Contact Us
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-white/90">
              Ready to start your franchise journey? Fill out the form below and our team will contact you shortly
            </p>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <Phone className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Phone</p>
                  <a href="tel:+911234567890" className="text-sm font-medium text-slate-900">
                    +91 123 456 7890
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <Mail className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <a href="mailto:info@athravagricure.com" className="text-sm font-medium text-slate-900">
                    info@athravagricure.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <MapPin className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="text-sm font-medium text-slate-900">New Delhi, India</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <Clock className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Business Hours</p>
                  <p className="text-sm font-medium text-slate-900">Mon-Sat: 9AM-6PM</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-bg-[#272861] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <InquiryForm />
          </div>
        </section>
      </div>
    </AppProvider>
  );
};

export default Contact;