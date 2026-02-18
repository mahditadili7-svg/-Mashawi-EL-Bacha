// ============================================
// EmailJS Integration
// Handles order confirmation emails
// ============================================

import emailjs from "@emailjs/browser";
import type { CartItem } from "./cart";

// EmailJS Configuration
const SERVICE_ID = "service_5lomstj";
const TEMPLATE_ID = "template_g41dq52";
const PUBLIC_KEY = "R8uEBrZLrRBk88AH8";

interface OrderData {
  clientName: string;
  clientContact: string;
  clientCity: string;
  cartItems: CartItem[];
  totalPrice: number;
}

/**
 * Sends order confirmation email via EmailJS
 * Returns true on success, throws error on failure
 */
export async function sendOrderEmail(data: OrderData): Promise<boolean> {
  // Format order details as a readable string
  const orderDetails = data.cartItems
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} - الكمية: ${item.quantity} - السعر: ${item.price} درهم - المجموع: ${item.total} درهم`
    )
    .join("\n");

  // Template parameters matching EmailJS template
  const templateParams = {
    client_name: data.clientName,
    client_contact: data.clientContact,
    client_city: data.clientCity,
    total_price: `${data.totalPrice} درهم`,
    order_details: orderDetails,
  };

  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
    return true;
  } catch (error) {
    console.error("EmailJS Error:", error);
    throw new Error("وقع خطأ أثناء الإرسال");
  }
}
