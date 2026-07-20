/**
 * Limitless Strength Gym - Multi-Branch Centralized Configuration
 */
const GYM_CONFIG = {
  name: "Limitless Strength",
  tagline: "Hybrid Training • Calisthenics • Hyrox • Boxing",
  category: "Gym & Functional Athletic Training Facility",
  
  // Dual Locations & Branches
  branches: {
    gandhinagar: {
      id: "gandhinagar",
      name: "Gandhi Nagar Branch",
      area: "Gandhi Nagar, Kavadiguda",
      city: "Hyderabad",
      fullAddress: "1-1-725, E/5, St No. 13, near Mangala Clinic, New Bakaram, Gandhi Nagar, Kavadiguda, Hyderabad, Telangana 500080, India",
      shortAddress: "Gandhi Nagar, Kavadiguda, Hyderabad 500080",
      phone: "+91 81217 42006",
      phoneRaw: "918121742006",
      whatsappLink: "https://wa.me/918121742006?text=Hi%20Limitless%20Strength!%20I%20would%20like%20to%20enquire%20about%20the%20Gandhi%20Nagar%20branch.",
      mapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=1-1-725+E/5+St+No+13+near+Mangala+Clinic+New+Bakaram+Gandhi+Nagar+Kavadiguda+Hyderabad+Telangana+500080",
      mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.903808453478!2d78.4891!3d17.4194!2m3!1f0!0!f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99df5e055555%3A0x0!2sGandhi+Nagar%2C+Kavadiguda%2C+Hyderabad!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
      hours: {
        weekday: "Mon - Sat: 6:00 AM – 2:00 PM & 5:00 PM – 9:00 PM",
        sunday: "Sun: 6:00 AM – 10:00 AM"
      }
    },
    ramanthapur: {
      id: "ramanthapur",
      name: "Ramanthapur Branch",
      area: "Ramanthapur",
      city: "Hyderabad",
      fullAddress: "Ramanthapur, Hyderabad, Telangana, India",
      shortAddress: "Ramanthapur, Hyderabad",
      phone: "+91 81217 42006",
      phoneRaw: "918121742006",
      whatsappLink: "https://wa.me/918121742006?text=Hi%20Limitless%20Strength!%20I%20would%20like%20to%20enquire%20about%20the%20Ramanthapur%20branch.",
      mapsDirectionsUrl: "https://maps.app.goo.gl/ErQ5C9knKtXMeyQr8",
      mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.502941198544!2d78.5398!3d17.3942!2m3!1f0!0!f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9928d5d55555%3A0x0!2sRamanthapur%2C+Hyderabad!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
      hours: {
        weekday: "Mon - Sat: 6:00 AM – 2:00 PM & 5:00 PM – 9:00 PM",
        sunday: "Sun: 6:00 AM – 10:00 AM"
      }
    }
  },

  // Operating Hours default
  hours: {
    weekday: "Mon - Sat: 6:00 AM – 2:00 PM & 5:00 PM – 9:00 PM",
    sunday: "Sun: 6:00 AM – 10:00 AM"
  },

  // Direct Contact & Social
  contact: {
    phone: "+91 81217 42006",
    phoneRaw: "918121742006",
    whatsappLink: "https://wa.me/918121742006?text=Hi%20Limitless%20Strength!%20I%20would%20like%20to%20book%20a%20free%20trial%20session."
  },

  // Trust Metrics
  trust: {
    rating: "5.0",
    reviewCount: 127,
    reviewDisplay: "127+ Reviews"
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = GYM_CONFIG;
}
