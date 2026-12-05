// FAQ page ka saara content yahin se aata hai (page + Google FAQ schema dono).
// Naya sawaal jodna ho to bas sahi category ke "items" me add kar do.

export const faqCategories = [
  {
    id: "about",
    label: "About Us",
    items: [
      {
        question: "Who are we?",
        answer:
          "We are Shakti Tools & Hardware Store, a trusted hardware and tools supplier in Delhi since 1973, serving electricians, engineers, industries, students and DIY users.",
      },
      {
        question: "Where is your store located?",
        answer:
          "Our physical stores are located in Old Lajpat Rai Market, Chandni Chowk, Delhi- 110006. (Shop no. 303 & 584)",
      },
      {
        question: "How long have you been in business?",
        answer:
          "We have been serving customers for over 50 years with quality and genuine tools.",
      },
    ],
  },
  {
    id: "products",
    label: "Products & Warranty",
    items: [
      {
        question: "What products do you sell?",
        answer:
          "We offer a wide range of tools and hardware products including power tools, hand tools, industrial equipment, accessories, and hardware supplies for professionals, contractors and DIY enthusiasts.",
      },
      {
        question: "Are your products genuine and high quality?",
        answer:
          "Yes, we only source our products from trusted suppliers and brands. We ensure that all items meet quality standards and provide warranty wherever applicable.",
      },
      {
        question: "Do you offer warranty on tools?",
        answer:
          "Many of our products come with a manufacturer warranty. Warranty details are mentioned on the product page. If you need more information, please contact our support team.",
      },
      {
        question: "Do you offer bulk or business orders?",
        answer:
          "Yes, we support bulk orders for contractors, businesses, and resellers. Please contact us directly for special pricing and availability.",
      },
    ],
  },
  {
    id: "orders",
    label: "Orders & Payments",
    items: [
      {
        question: "How can I place an order?",
        answer:
          "You can place an order directly through our website by selecting your product, adding it to your cart, and completing the checkout process. If you need assistance, our team is available via phone or WhatsApp.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept secure online payments through trusted payment gateways, including debit cards, credit cards, UPI, net banking, and other supported methods. Cash on Delivery is currently unavailable.",
      },
      {
        question: "Is my personal and payment information secure?",
        answer:
          "Yes, our website uses secure encryption and trusted payment gateways to protect your data. We follow strict privacy and security practices.",
      },
    ],
  },
  {
    id: "shipping",
    label: "Shipping & Delivery",
    items: [
      {
        question: "How long does delivery take?",
        answer:
          "Delivery timelines vary depending on your location. Typically, orders are delivered within 3–7 business days across India.",
      },
      {
        question: "Do you ship across India?",
        answer:
          "Yes, we deliver to most locations across India through our reliable logistics partners.",
      },
      {
        question: "What are your shipping charges?",
        answer:
          "Our base shipping charge is ₹99. If the courier cost is higher due to product weight, size, or delivery location, our team or the courier partner will contact you before dispatching the order to inform you of any additional charges and take your confirmation. No extra charges will be applied without your approval.",
      },
      {
        question: "Can I track my order?",
        answer:
          "Yes, once your order is shipped, you will receive tracking details via email or WhatsApp.",
      },
    ],
  },
  {
    id: "returns",
    label: "Returns & Damages",
    items: [
      {
        question: "Do you offer returns or exchanges?",
        answer:
          "We do not offer returns or exchanges as all products are thoroughly checked and packed carefully before dispatch. We recommend reviewing product details carefully before placing your order.",
      },
      {
        question: "What should I do if I receive a damaged product?",
        answer:
          "We carefully inspect and securely pack all products with protective materials to prevent damage during shipping. However, if you receive a damaged item, please contact our customer support within 24–48 hours of delivery with clear photos or videos. Our team will review the issue and assist you.",
      },
    ],
  },
  {
    id: "why-us",
    label: "Why Choose Us",
    items: [
      {
        question: "Why should I buy from Shakti Tools & Hardware Store?",
        answer:
          "At Shakti Tools & Hardware Store, we provide genuine, high-quality tools at competitive prices. We carefully check and securely pack every product before dispatch to ensure safe delivery. Our focus is on reliable service, transparent communication, and customer satisfaction, making us a trusted choice for tools and hardware across India. Thank you for choosing us. Keep shopping! Team STHS.",
      },
    ],
  },
];

export const allFaqs = faqCategories.flatMap((category) =>
  category.items.map((item) => ({ ...item, categoryId: category.id }))
);

// Google ke liye FAQPage structured data
export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
