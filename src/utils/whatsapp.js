export const PRIMARY_WHATSAPP = "918140068825";
export const SECONDARY_WHATSAPP = "918734010298";

/**
 * Creates a WhatsApp inquiry link.
 *
 * @param {string} productName
 * @param {string} phoneNumber
 * @returns {string}
 */
export const getWhatsAppLink = (
  productName = "",
  phoneNumber = PRIMARY_WHATSAPP
) => {
  let message;

  if (productName) {
    message = `Hello HK Enterprise,

I am interested in *${productName}*.

Please share the following details:
• Price / Quotation
• Machine Specifications
• Availability
• Delivery Details

Thank you.`;
  } else {
    message = `Hello HK Enterprise,

I am interested in your machines / spare parts and would like to get a quotation.

Please share more details.

Thank you.`;
  }

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
};