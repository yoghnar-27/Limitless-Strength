/**
 * Limitless Strength Gym - Centralized Business Configuration
 * Easily update phone numbers, address, operating hours, and map settings here.
 */
const GYM_CONFIG = {
  name: "Limitless Strength",
  tagline: "Strength Training & Calisthenics Coaching",
  category: "Strength Training & Calisthenics Gym",
  
  // Location Details
  address: {
    street: "1-1-725, E/5, St No. 13, near Mangala Clinic",
    area: "New Bakaram, Gandhi Nagar, Kavadiguda",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500080",
    country: "India",
    full: "1-1-725, E/5, St No. 13, near Mangala Clinic, New Bakaram, Gandhi Nagar, Kavadiguda, Hyderabad, Telangana 500080, India",
    geo: {
      latitude: "17.4194",
      longitude: "78.4891"
    }
  },

  // Contact Info
  contact: {
    phone: "+91 81217 42006",
    phoneRaw: "918121742006",
    whatsappLink: "https://wa.me/918121742006?text=Hi%20Limitless%20Strength!%20I%20would%20like%20to%20book%20a%20free%20trial%20session.",
    mapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=1-1-725+E/5+St+No+13+near+Mangala+Clinic+New+Bakaram+Gandhi+Nagar+Kavadiguda+Hyderabad+Telangana+500080"
  },

  // Operating Hours
  hours: {
    weekday: "Mon - Sat: 6:00 AM – 2:00 PM & 5:00 PM – 9:00 PM",
    sunday: "Sun: 6:00 AM – 10:00 AM",
    schedule: [
      { days: "Monday – Saturday", morning: "6:00 AM – 2:00 PM", evening: "5:00 PM – 9:00 PM" },
      { days: "Sunday", morning: "6:00 AM – 10:00 AM", evening: "Closed" }
    ]
  },

  // Trust Metrics
  trust: {
    rating: "5.0",
    reviewCount: 127,
    reviewDisplay: "127+ Reviews",
    googleReviewUrl: "https://www.google.com/search?q=Limitless+Strength+Gandhi+Nagar+Hyderabad+reviews"
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = GYM_CONFIG;
}
