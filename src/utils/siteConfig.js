// Single source of truth for verified site configuration and contact details

export const siteConfig = {
  siteName: "Dream Destinations Travels",
  shortName: "Dream Destinations",
  siteUrl: "https://dreamdestinationsonline.com",
  phoneDisplay: "+91 87905 35149",
  phoneRaw: "+918790535149",
  whatsappNumber: "918790535149",
  email: "dreamdestinationsonline@gmail.com",
  defaultWhatsappMessage: "Hello, I would like to book a ride with Dream Destinations Travels.",
  address: "14-170-1/9, near Saradapeetam, Chinnamushidiwada, Pendurthi, Visakhapatnam, Andhra Pradesh 531173",
  streetAddress: "14-170-1/9, near Saradapeetam, Chinnamushidiwada, Pendurthi",
  city: "Visakhapatnam",
  region: "Andhra Pradesh",
  postalCode: "531173",
  country: "IN",
  googleMapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.606017382681!2d83.19895307594597!3d17.810204090485666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3966e746ed7c7b%3A0xfeb9aa369c80379a!2s14-170%2F1%2F9%2C%20Chinnamushidiwada%2C%20Pendurthi%2C%20Visakhapatnam%2C%20Andhra%20Pradesh%20531173!5e0!3m2!1sen!2sin!4v1747761075997!5m2!1sen!2sin",
};

export const buildWhatsAppUrl = (message = siteConfig.defaultWhatsappMessage) => {
  const safeMessage = encodeURIComponent(message || siteConfig.defaultWhatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${safeMessage}`;
};
