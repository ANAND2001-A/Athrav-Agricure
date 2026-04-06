import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

const WhatsappToggle = () => {
  const [open, setOpen] = useState(false);

  const phoneNumber = "916392006343"; // apna number
  const message = "Hello, I want to know more about your services";

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-5 right-5 z-50">

      {/* Chat Box */}
      {open && (
        <div className="mb-3 w-72 bg-white text-black rounded-xl shadow-lg p-4">

          <h3 className="font-semibold text-lg mb-1">
            Chat with us 👋
          </h3>

          <p className="text-sm text-gray-600 mb-3">
            We usually reply instantly on WhatsApp
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="block bg-green-500 text-white text-center py-2 rounded-lg hover:bg-green-600 transition"
          >
            Start Chat
          </a>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

    </div>
  );
};

export default WhatsappToggle;