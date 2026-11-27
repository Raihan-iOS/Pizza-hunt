import { asset } from "@/lib/asset"

export const brand = {
  name: "Pizza Hunt",
  tagline: "FRESH. FIERY. IRRESISTIBLE.",
  headline: "The Hunt For Perfect Pizza Ends Here.",
  support: "Bold flavors. Melting cheese. Every slice, an obsession.",
  phone: "+880 1712-345678",
  phoneHref: "tel:+8801712345678",
  address: "House 42, Road 11, Banani, Dhaka 1213",
  hours: "Daily 11:00 AM – 11:30 PM",
  delivery: "30–40 min across Banani, Gulshan & Mohakhali",
  facebook: "https://facebook.com",
  whatsapp: "https://wa.me/8801712345678",
}

export const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
] as const

export const features = [
  {
    title: "Hot in 40 minutes",
    description:
      "Oven to door across Banani, Gulshan, and Mohakhali — still steaming when it arrives.",
  },
  {
    title: "Bold, hunted flavors",
    description:
      "Slow-simmered sauce, stretchy mozzarella, and toppings chosen for punch — not filler.",
  },
  {
    title: "Free delivery over ৳799",
    description:
      "Order a hunt-worthy feast and we cover the ride. Combos cut even deeper.",
  },
  {
    title: "Night-owl ready",
    description:
      "Open late for students, families, and anyone chasing one more perfect slice.",
  },
] as const

export type PizzaSize = "S" | "M" | "L"

export const pizzaSizes: {
  id: PizzaSize
  label: string
  scale: number
  priceMultiplier: number
}[] = [
  { id: "S", label: "Small", scale: 0.86, priceMultiplier: 0.85 },
  { id: "M", label: "Medium", scale: 0.94, priceMultiplier: 1 },
  { id: "L", label: "Large", scale: 1, priceMultiplier: 1.25 },
]

export const menuItems = [
  {
    id: "hunt-pepperoni",
    name: "Hunt Pepperoni",
    description: "Crisp edges, molten cheese, and pepperoni that curls into flavor cups.",
    basePrice: 549,
    image: asset("/menu/menu-pepperoni.jpg"),
  },
  {
    id: "garden-fire",
    name: "Garden Fire",
    description: "Basil, mushrooms, peppers, and olives on a blistered golden crust.",
    basePrice: 499,
    image: asset("/menu/menu-garden.jpg"),
  },
  {
    id: "bbq-smoke-trail",
    name: "BBQ Smoke Trail",
    description: "Charred chicken, sticky BBQ glaze, and a pull of golden mozzarella.",
    basePrice: 599,
    image: asset("/menu/menu-bbq.jpg"),
  },
  {
    id: "classic-margherita",
    name: "Classic Margherita",
    description: "San Marzano-style sauce, fresh basil, and buffalo-soft cheese.",
    basePrice: 449,
    image: asset("/menu/menu-margherita.jpg"),
  },
] as const

export type MenuItem = (typeof menuItems)[number]

export function priceForSize(basePrice: number, size: PizzaSize) {
  const sizeMeta = pizzaSizes.find((s) => s.id === size)!
  return Math.round(basePrice * sizeMeta.priceMultiplier)
}

export function formatTaka(amount: number) {
  return `৳${amount}`
}

export const reviews = [
  {
    quote:
      "Cheese pull was ridiculous. Ordered Hunt Pepperoni at 10 PM and it still arrived hot.",
    name: "Rafi Ahmed",
    detail: "Banani",
  },
  {
    quote:
      "Garden Fire is our Friday ritual now. Better toppings than anywhere nearby.",
    name: "Nusrat Khan",
    detail: "Gulshan",
  },
  {
    quote:
      "The BBQ Smoke Trail hits every time. Delivery was under 35 minutes.",
    name: "Imran Chowdhury",
    detail: "Mohakhali",
  },
  {
    quote:
      "Crust had that perfect blister. Felt like a proper oven, not a microwave shop.",
    name: "Sadia Rahman",
    detail: "Dhanmondi",
  },
  {
    quote:
      "Ordered for office — six boxes, zero complaints. That never happens.",
    name: "Tanvir Hasan",
    detail: "Tejgaon",
  },
  {
    quote:
      "Spicy Magma is dangerous in the best way. Already hunting round two.",
    name: "Farhana Islam",
    detail: "Uttara",
  },
  {
    quote:
      "Late-night hunt after a match. Pizza was still roaring hot at the door.",
    name: "Karim Ullah",
    detail: "Mirpur",
  },
  {
    quote:
      "Honest portions, honest heat. Pizza Hunt earned a permanent spot on our list.",
    name: "Mehnaz Akter",
    detail: "Bashundhara",
  },
  {
    quote:
      "The garlic dip alone is worth the order. Pie was golden and loud with flavor.",
    name: "Arif Hossain",
    detail: "Banani",
  },
] as const

export const faqs = [
  {
    question: "How long does delivery take?",
    answer:
      "Most orders reach Banani, Gulshan, and Mohakhali in 30–40 minutes. Peak dinner hours may add a few minutes — we keep you updated by call or WhatsApp.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Cash on delivery, bKash, Nagad, and major cards. Pay when your pizza arrives or settle online before checkout.",
  },
  {
    question: "Which areas do you deliver to?",
    answer:
      "We currently cover Banani, Gulshan, Mohakhali, and nearby pockets. Call us if you are just outside the zone — we often stretch for regular hunters.",
  },
  {
    question: "Any allergen or customization options?",
    answer:
      "Tell us about dairy, gluten, or spice preferences when you order. We can go lighter on cheese, skip specific toppings, or dial the heat up or down.",
  },
  {
    question: "Do you have combo offers?",
    answer:
      "Yes — pair any large pizza with sides and drinks. Free delivery kicks in over ৳799. Ask about tonight’s hunt special when you call.",
  },
] as const
