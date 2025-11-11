import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactSection({ contact }) {
  if (!contact) return null;

  return (
    <section className="bg-purple-50 px-6 rounded-2xl">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* LEFT — Contact Form */}
        <div>
          <h2 className="text-4xl font-extrabold mb-4 text-purple-800">
            Let’s work together!
          </h2>

          {/* 🆕 Contact intro text (formIntro) */}
          {contact.formIntro && (
            <p className="text-gray-700 font-bold mb-4 leading-relaxed">
              {contact.formIntro}
            </p>
          )}

          <form className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First name"
              className="border border-purple-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <input
              type="text"
              placeholder="Last name"
              className="border border-purple-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <input
              type="email"
              placeholder="Email address"
              className="border border-purple-200 rounded-lg px-4 py-3 col-span-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <input
              type="tel"
              placeholder="Phone number"
              className="border border-purple-200 rounded-lg px-4 py-3 col-span-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <select className="border border-purple-200 rounded-lg px-4 py-3 col-span-2 focus:outline-none focus:ring-2 focus:ring-purple-400">
              <option>— Please choose an option —</option>
              <option>Collaboration</option>
              <option>Project Inquiry</option>
              <option>Freelance Request</option>
            </select>
            <textarea
              placeholder="Message"
              className="border border-purple-200 rounded-lg px-4 py-3 col-span-2 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
            ></textarea>
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg px-6 py-3 font-semibold transition col-span-2"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* RIGHT — Contact Info */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Phone className="text-purple-600" />
            <div>
              <h4 className="font-semibold text-gray-800">Phone</h4>
              <p className="text-gray-600">{contact.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Mail className="text-purple-600" />
            <div>
              <h4 className="font-semibold text-gray-800">Email</h4>
              <p className="text-gray-600">{contact.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MapPin className="text-purple-600" />
            <div>
              <h4 className="font-semibold text-gray-800">Address</h4>
              <p className="text-gray-600">
                {contact.addressLine1} {contact.addressLine2}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
