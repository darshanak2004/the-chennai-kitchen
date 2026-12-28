import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowRight, ArrowUpRight, Award, Calendar, Check, ChefHat, ChevronDown, ChevronLeft, Clock3, Download, Facebook, FileText, Instagram, MapPin, Menu, Pause, Phone, Minus, Plus, Play, Sparkles, Star, Utensils, Volume2, VolumeX, X, Youtube } from 'lucide-react'
import './style.css'

const initialGallery = [
  { id: 'g1', title: 'Mutton biryani & koluppu kulambu', image_url: '/dish-mutton-biryani-card.jpg', category: 'Signature Dum Biryani' },
  { id: 'g2', title: 'Parotta', image_url: '/dish-parotta-card.jpg', category: 'South Indian Classic' },
  { id: 'g3', title: 'Chicken Fried Rice', image_url: '/dish-paneer-fried-rice-card.jpg', category: 'Wok & Rice' },
  { id: 'g4', title: 'Chicken Pallipalayam', image_url: '/dish-chicken-pallipalayam-card.jpg', category: 'Kongunadu Special' },
  { id: 'g5', title: 'Tandoori', image_url: '/dish-bbq-chicken-card.jpg', category: 'Grill & Tandoor' },
  { id: 'g6', title: 'Chilli Chicken', image_url: '/dish-pepper-chicken-card.jpg', category: 'Signature Starter' },
  { id: 'g7', title: 'Chicken Lollipop', image_url: '/dish-chicken-lollipop-card.jpg', category: 'Crispy Starter' },
  { id: 'g8', title: 'Butter Naan', image_url: '/dish-butter-naan-card.jpg', category: 'Tandoor Breads' },
]
const BEHIND_THE_FLAMES_ITEMS = [
  { id: 'btf1', title: 'Mutton Biryani', image_url: '/dish-mutton-biryani-card.jpg', category: 'Signature Dum Biryani' },
  { id: 'btf2', title: 'Grand Dining Hall & Booths', image_url: '/interior-ambience-1.jpg', category: 'Restaurant Ambience' },
  { id: 'btf3', title: 'Pepper Chicken', image_url: '/dish-pepper-chicken-card.jpg', category: 'Signature Starter' },
  { id: 'btf4', title: 'Service Counter & Ambience', image_url: '/interior-ambience-2.jpg', category: 'Hospitality' },
  { id: 'btf5', title: 'BBQ Chicken', image_url: '/dish-bbq-chicken-card.jpg', category: 'Grill & Tandoor' },
  { id: 'btf6', title: 'Spacious Family Seating', image_url: '/interior-ambience-3.jpg', category: 'Ambience & Comfort' },
  { id: 'btf7', title: 'Chicken Lollipop', image_url: '/dish-chicken-lollipop-card.jpg', category: 'Crispy Starter' },
  { id: 'btf8', title: 'Warm Heritage Decor & Mural', image_url: '/interior-ambience-4.jpg', category: 'Interior Craft' },
]
const HASH = !!window.__HASH_ROUTER
const ADDRESS = 'Ambattur Industrial Estate, Sai Nagar, MTH Road, Chennai 600058'
const CONTACT_PHONE = '+91 73050 64463'
const CONTACT_PHONE_RAW = '917305064463'
const CONTACT_EMAIL = 'info@svrl.in'
const MAP_LINK = 'https://maps.app.goo.gl/5iT5QwruCUdtScrf7'
const GOOGLE_REVIEWS_URL = 'https://share.google/g62RdgYgHKPjR43T6'
// Featured cinematic gallery film (Vj AD)
const VJ_AD_VIDEO = {
  id: 'vj-ad',
  label: 'Vj AD',
  eyebrow: 'FEATURED FILM',
  caption: 'Step inside The Chennai Kitchenn — aroma, warmth & hospitality.',
  videoUrl: '/vj-ad.mp4',
  posterUrl: '/vj-ad-poster.jpg',
}
// Guest video reviews: Farina Azad, Ramar, and Madurai Muthu (placeholder until MP4 is uploaded)
const GUEST_REVIEW_VIDEOS = [
  {
    id: 'gv1',
    label: 'Farina Azad',
    videoUrl: '/guest-review-1.mp4',
    posterUrl: '/guest-review-1-poster.jpg',
    isPlaceholder: false,
  },
  {
    id: 'gv2',
    label: 'Ramar',
    videoUrl: '/guest-review-2.mp4',
    posterUrl: '/guest-review-2-poster.jpg',
    isPlaceholder: false,
  },
  {
    id: 'gv3',
    label: 'Madurai Muthu',
    videoUrl: '/madurai-muthu-review.mp4',
    posterUrl: '/madurai-muthu-poster.jpg',
    isPlaceholder: false,
  },
]
const PAGES = ['home', 'about', 'menu', 'gallery', 'contact', 'admin']
const TITLES = { home: 'A taste of home', about: 'About us', menu: 'Our Menu & Specials', gallery: 'Gallery', contact: 'Reserve a table & contact', admin: 'Admin' }
const routeOf = () => { const p = HASH ? window.location.hash.slice(1) : window.location.pathname.replace(/^\/|\/$/g, ''); return PAGES.includes(p) ? p : 'home' }
function useRoute() {
  const [route, setRoute] = useState(routeOf)
  useEffect(() => {
    const sync = () => { setRoute(routeOf()); window.scrollTo(0, 0) }
    window.addEventListener(HASH ? 'hashchange' : 'popstate', sync)
    return () => window.removeEventListener(HASH ? 'hashchange' : 'popstate', sync)
  }, [])
  const go = name => {
    if (HASH) { if (routeOf() === name) window.scrollTo(0, 0); else window.location.hash = name; return }
    window.history.pushState({}, '', name === 'home' ? '/' : `/${name}`); setRoute(name); window.scrollTo(0, 0)
  }
  return [route, go]
}
const XIcon = ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
const INSTAGRAM_URL = 'https://www.instagram.com/the.chennai.kitchenn?knvt=Zmd5eHU1MTJxYXVk&utm_source=ig_contact_invite'
const socials = [
  { name: 'Instagram', url: INSTAGRAM_URL, Icon: Instagram },
  { name: 'YouTube', url: 'https://youtube.com/@thechennaikitchen', Icon: Youtube },
  { name: 'Facebook', url: 'https://facebook.com/thechennaikitchen', Icon: Facebook },
  { name: 'X (Twitter)', url: 'https://x.com/thechennaikitchen', Icon: XIcon },
]
const heroStages = [
  { title: <>Authentic<br/>home-style food.</>, text: 'Real, traditional home-style food of Chennai. Veg & Non-Veg biryanis crafted in both Seeraga Samba and Basmati.' },
  { title: <>Cooked by<br/>traditional chefs.</>, text: 'A brand-new restaurant, not a franchise — bringing regional home-style recipes straight to your table.' },
  { title: <>Seeraga Samba<br/>&amp; Basmati.</>, text: 'Two signature rice varieties, smoky tandoor grills, coastal seafood, curries, flaky parottas, and classic desserts.' },
  { title: <>Ambattur<br/>Industrial Estate.</>, text: 'Surrounded by 8–9 IT companies and factories so a proper home-style meal, Veg or Non-Veg, is never far from your desk.' },
]
const WaIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
const faqs = [
  ['Do you serve both Vegetarian and Non-Vegetarian dishes?', 'Yes! We are the only restaurant within 3 km of Ambattur Industrial Estate serving both authentic Veg and Non-Veg meals — from Veg Dum Biryani, Paneer & Mushroom specials, and Veg Meals to Mutton, Chicken, and Seafood feasts.'],
  ['Which rice varieties are available for Biryani?', 'You can enjoy our biryanis and rice dishes prepared in both aromatic Seeraga Samba and long-grain Basmati, cooked fresh daily by traditional cooks from various regions.'],
  ['Where are you located and do you welcome walk-ins?', 'We are located in Ambattur Industrial Estate, surrounded by 8–9 IT companies and factories. Walk-ins are always welcome, or reserve your table above for groups up to 12+.'],
  ['How can I call or message you for bookings?', `Call us directly at ${CONTACT_PHONE}, email ${CONTACT_EMAIL}, or tap the green WhatsApp button to chat with our team instantly.`],
]
const reviews = [
  {
    id: 'r1',
    name: 'Kabeer tejus',
    location: 'Local Guide · 60 reviews',
    rating: 5,
    dish: 'Dinner · ₹200–400',
    date: '3 weeks ago',
    comment: 'Had a wonderful experience at Chennai Kitchen! The meat was exceptionally soft, tender, and perfectly cooked, making the food truly enjoyable. The ambience was great, creating a pleasant atmosphere to dine in.',
  },
  {
    id: 'r2',
    name: 'Vignesh Thirunavukkarasu',
    location: 'Local Guide · 57 reviews',
    rating: 5,
    dish: 'Dine in · ₹200–400',
    date: '3 weeks ago',
    comment: 'Top service by the team, special mention to Gunjan for his care and polite service.',
  },
  {
    id: 'r3',
    name: 'mohamed hussain',
    location: 'Local Guide · 53 reviews',
    rating: 5,
    dish: 'Special Meals & Tandoori',
    date: '3 weeks ago',
    comment: 'Great food, generous portions and excellent value for money! The Chennai Kitchen Special Meals, Chicken Kalmi Kebab and Tandoori were delicious. Definitely worth visiting! 👍',
  },
  {
    id: 'r4',
    name: 'Vignesh Rajasekar',
    location: '4 reviews · 2 photos',
    rating: 3,
    dish: 'Dine in · Lunch',
    date: '4 weeks ago',
    comment: 'உணவு பரவாயில்லை, ஆனால் சர்வீஸ் மிகவும் மெதுவாக இருந்தது. மின்ட் லெமன் ஆர்டர் செய்ததற்கு லெமன் சோடா கொடுத்தார்கள். நல்ல உணவு இருந்தும், சர்வீஸ் தாமதம் மற்றும் ஆர்டர் குளறுபடியால் அனுபவம் சுமாராகத்தான் இருந்தது.',
  },
  {
    id: 'r5',
    name: 'bharathcrown',
    location: '2 reviews',
    rating: 4,
    dish: 'Dine in · Google Review',
    date: 'a month ago',
    comment: "Very good .great atmosphere.food also yummy.only thing the service was slow,might be they are new that's why otherwise all good I will recommend to all",
  },
  {
    id: 'r6',
    name: 'Sarumathi',
    location: '3 reviews',
    rating: 5,
    dish: 'Google Review',
    date: '3 weeks ago',
    comment: 'Food is really nice... affordable...service is good...captain manoj kumar service is good',
  },
  {
    id: 'r7',
    name: 'Rolex Deepan',
    location: '1 review',
    rating: 5,
    dish: 'Google Review',
    date: 'a week ago',
    comment: 'Gunjan good service and food also flavover full satisfied and happy here',
  },
  {
    id: 'r8',
    name: 'Swty Janaki',
    location: '8 reviews',
    rating: 4,
    dish: 'Dinner · ₹200–400',
    date: '4 weeks ago',
    comment: 'Food taste was good price also affordable. Only thing the service was bit slow, it might be they are new ,we can understand. Congrats team',
  },
  {
    id: 'r9',
    name: 'Kamal Thangaraj',
    location: '4 reviews · 2 photos',
    rating: 5,
    dish: 'Google Review',
    date: 'Edited a week ago',
    comment: 'A good experience with faster serving and quality food. Good service by Mr. Gunjan',
  },
  {
    id: 'r10',
    name: 'Silambarasan Asaithambi',
    location: 'Local Guide · 12 reviews',
    rating: 5,
    dish: 'Google Review',
    date: '3 weeks ago',
    comment: 'Good quality food 👍 Good service by Gunjan 👍',
  },
  {
    id: 'r11',
    name: 'andrew devprasath',
    location: 'Local Guide · 12 reviews',
    rating: 5,
    dish: 'Google Review',
    date: 'a week ago',
    comment: 'Lovely food ,great ambience & best service. Must visit food joint ❤️❤️❤️❤️',
  },
  {
    id: 'r12',
    name: 'Bob Rajesh',
    location: 'Local Guide · 12 reviews',
    rating: 5,
    dish: 'Non-Veg Specials',
    date: '3 weeks ago',
    comment: 'Almost we tried half of the non veg dishes with my office gang and the taste was excellent and the service was really good. Special thanks to Gunjan for his service.',
  },
  {
    id: 'r13',
    name: 'Gowcigan',
    location: '3 reviews',
    rating: 5,
    dish: 'Google Review',
    date: '2 weeks ago',
    comment: 'Nice ambience, good service (Manoj kumar), and worth for money',
  },
  {
    id: 'r14',
    name: 'Swetha',
    location: '1 review',
    rating: 4,
    dish: 'Dragon & Honey Chicken',
    date: 'a week ago',
    comment: 'Dragon and honey chicken is good and Biryani is slightly blunt it can be better but excellent service and mr. Manoj Kumar doing good',
  },
  {
    id: 'r15',
    name: 'Priyadarshini Santhoshkumar',
    location: '2 reviews',
    rating: 5,
    dish: 'Google Review',
    date: '3 weeks ago',
    comment: 'All the factors of a good restaurant are evident in this spot. Taste of food hospitality and ambience are well taken care.',
  },
  {
    id: 'r16',
    name: 'Venkatesh Ks',
    location: 'Local Guide · 13 reviews',
    rating: 5,
    dish: 'Special Meals · ₹200–400',
    date: '2 weeks ago',
    comment: 'Food was awesome. We tried special meals which includes pallipalayam, karuvadu thokku, and chicken fry.',
  },
  {
    id: 'r17',
    name: 'Kanagaraj Rajendran',
    location: '4 reviews',
    rating: 5,
    dish: 'Google Review',
    date: '3 weeks ago',
    comment: 'Excellent service, specifically service by gunjan.. Affordable price with quality food',
  },
  {
    id: 'r18',
    name: 'Priya Mohan',
    location: '6 reviews',
    rating: 5,
    dish: '₹2,000+ · Google Review',
    date: '2 weeks ago',
    comment: 'Good food and taste al so very good',
  },
  {
    id: 'r19',
    name: 'Prasad Symonds',
    location: '2 reviews · 1 photo',
    rating: 5,
    dish: '₹200–400 · Google Review',
    date: '2 weeks ago',
    comment: 'Very good food and ambience is in top notch🔥',
  },
  {
    id: 'r20',
    name: 'Ajith Kumar',
    location: '1 review',
    rating: 5,
    dish: 'Google Review',
    date: '3 weeks ago',
    comment: 'One of the beautyful restaurant in Chennai and food quality an quantity good',
  },
]

const TIME_SLOTS = ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM']
const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '8', '10', '12+']
const DATE_OPTIONS = Array.from({ length: 30 }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() + i)
  const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  const label = d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
  return { value, label: i === 0 ? `Today · ${label}` : i === 1 ? `Tomorrow · ${label}` : label }
})

const PRESS_MENTIONS = [
  { quote: 'The most authentic dum biryani in Chennai', source: 'The Hindu Metroplus' },
  { quote: 'Flakiest golden parottas with rich aromatic salna', source: 'Chennai Food Guide' },
  { quote: 'A celebration of genuine South Indian slow-cooking', source: 'Times Food Review' },
  { quote: 'Unmatched warmth and hospitality — a true family favorite', source: 'Madras Food Journal' },
  { quote: 'Every grain of basmati carries the fragrance of whole spices', source: 'Vikatan Gastronomy' },
]

const MENU_CATEGORIES = ['Biryani', 'Rice', 'Starters', 'Grill & Tandoor', 'Chicken, Mutton & Seafood', 'Main Course', 'Breads', 'Desserts & Drinks']

const SIGNATURE_DISHES = [
  // 1. Biryani (Seeraga Samba & Basmati)
  { id: 'b1', name: 'Mutton Dum Biryani', category: 'Biryani', veg: false, badge: 'Seeraga Samba / Basmati', desc: 'Authentic home-style tender mutton slow-cooked on dum with whole spices.', image: '/dish-mutton-biryani-card.jpg' },
  { id: 'b2', name: 'Chicken Dum Biryani', category: 'Biryani', veg: false, badge: 'Seeraga Samba / Basmati', desc: 'Succulent chicken layered with fragrant rice in traditional Chennai home style.', image: '/dish-mutton-biriyani-new.jpg' },
  { id: 'b3', name: 'Chicken 65 Biryani', category: 'Biryani', veg: false, badge: 'Seeraga Samba / Basmati', desc: 'Aromatic biryani rice topped with crisp, spiced Chicken 65.', image: '/dish-mutton-biriyani-new.jpg' },
  { id: 'b4', name: 'Egg Biryani', category: 'Biryani', veg: false, badge: 'Seeraga Samba / Basmati', desc: 'Classic spice-infused dum biryani served with boiled eggs and raita.', image: '/dish-mutton-biriyani-new.jpg' },
  { id: 'b5', name: 'Prawn Biryani', category: 'Biryani', veg: false, badge: 'Seeraga Samba / Basmati', desc: 'Coastal spiced prawns folded into slow-cooked Seeraga Samba or Basmati rice.', image: '/dish-mutton-biryani-card.jpg' },
  { id: 'b6', name: 'Fish Biryani', category: 'Biryani', veg: false, badge: 'Seeraga Samba / Basmati', desc: 'Delicate spiced fish fillets layered with fragrant South Indian masala rice.', image: '/dish-mutton-biryani-card.jpg' },
  { id: 'b7', name: 'Veg Dum Biryani', category: 'Biryani', veg: true, badge: 'Seeraga Samba / Basmati', desc: 'Garden vegetables slow-steamed with whole spices and saffron-kissed rice.', image: '/dish-paneer-fried-rice-card.jpg' },
  { id: 'b8', name: 'Paneer Biryani', category: 'Biryani', veg: true, badge: 'Seeraga Samba / Basmati', desc: 'Soft marinated paneer cubes layered with traditional aromatic biryani rice.', image: '/dish-paneer-fried-rice-card.jpg' },
  { id: 'b9', name: 'Mushroom Biryani', category: 'Biryani', veg: true, badge: 'Seeraga Samba / Basmati', desc: 'Earthy mushrooms cooked on dum with freshly ground South Indian spices.', image: '/dish-paneer-fried-rice-card.jpg' },

  // 2. Rice
  { id: 'r1', name: 'Ghee Rice', category: 'Rice', veg: true, badge: 'Vegetarian', desc: 'Fragrant rice tempered in pure golden ghee, cashews, and mild whole spices.', image: '/dish-paneer-fried-rice-card.jpg' },
  { id: 'r2', name: 'Jeera Rice', category: 'Rice', veg: true, badge: 'Vegetarian', desc: 'Light, aromatic cumin-tempered rice prepared fresh to order.', image: '/dish-paneer-fried-rice-card.jpg' },
  { id: 'r3', name: 'Lemon Rice', category: 'Rice', veg: true, badge: 'Vegetarian', desc: 'Traditional South Indian tangy lemon rice with curry leaves and mustard tempering.', image: '/dish-paneer-fried-rice-card.jpg' },
  { id: 'r4', name: 'Curd Rice', category: 'Rice', veg: true, badge: 'Vegetarian', desc: 'Cool, comforting creamy curd rice tempered with mustard, ginger, and curry leaves.', image: '/dish-paneer-fried-rice-card.jpg' },
  { id: 'r5', name: 'Veg Fried Rice', category: 'Rice', veg: true, badge: 'Vegetarian', desc: 'Wok-tossed aromatic rice with crisp garden vegetables and spring onions.', image: '/dish-paneer-fried-rice-card.jpg' },
  { id: 'r6', name: 'Paneer Fried Rice', category: 'Rice', veg: true, badge: 'House Special', desc: 'Stir-fried rice with golden paneer cubes, crunchy vegetables, and house sauces.', image: '/dish-paneer-fried-rice-card.jpg' },
  { id: 'r7', name: 'Egg Fried Rice', category: 'Rice', veg: false, badge: 'Non-Vegetarian', desc: 'Fluffy eggs wok-tossed with seasoned long-grain rice and cracked pepper.', image: '/dish-paneer-fried-rice-card.jpg' },
  { id: 'r8', name: 'Chicken Fried Rice', category: 'Rice', veg: false, badge: 'Non-Vegetarian', desc: 'Tender shredded chicken tossed with fragrant rice, garlic, and spring onions.', image: '/dish-paneer-fried-rice-card.jpg' },

  // 3. Starters
  { id: 's1', name: 'Chicken 65', category: 'Starters', veg: false, badge: 'Non-Vegetarian', desc: 'Crispy golden deep-fried chicken tossed with curry leaves and classic Chennai spices.', image: '/dish-pepper-chicken-card.jpg' },
  { id: 's2', name: 'Chicken Lollipop', category: 'Starters', veg: false, badge: 'Non-Vegetarian', desc: 'Crisp chicken drumettes glazed in our signature spiced starter marinade.', image: '/dish-chicken-lollipop-card.jpg' },
  { id: 's3', name: 'Pepper Chicken Fry', category: 'Starters', veg: false, badge: 'Non-Vegetarian', desc: 'Pan-roasted chicken cooked with freshly cracked black pepper, shallots, and curry leaves.', image: '/dish-pepper-chicken-card.jpg' },
  { id: 's4', name: 'Mutton Pepper Fry', category: 'Starters', veg: false, badge: 'Non-Vegetarian', desc: 'Slow-cooked tender mutton seared with roasted black pepper and aromatics.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 's5', name: 'Prawn 65', category: 'Starters', veg: false, badge: 'Non-Vegetarian', desc: 'Juicy prawns marinated in spiced coastal masala and fried until crisp.', image: '/dish-pepper-chicken-card.jpg' },
  { id: 's6', name: 'Fish Fingers', category: 'Starters', veg: false, badge: 'Non-Vegetarian', desc: 'Tender seasoned fish strips crumb-fried golden brown and served hot.', image: '/dish-chicken-lollipop-card.jpg' },
  { id: 's7', name: 'Gobi 65', category: 'Starters', veg: true, badge: 'Vegetarian', desc: 'Crisp cauliflower florets tossed in South Indian red chilli, ginger, and curry leaf spice.', image: '/dish-pepper-chicken-card.jpg' },
  { id: 's8', name: 'Paneer 65', category: 'Starters', veg: true, badge: 'Vegetarian', desc: 'Golden spiced paneer cubes fried crisp with curry leaves and aromatic masala.', image: '/dish-paneer-fried-rice-card.jpg' },
  { id: 's9', name: 'Mushroom Pepper Fry', category: 'Starters', veg: true, badge: 'Vegetarian', desc: 'Fresh mushrooms sautéed with crushed black pepper, shallots, and herbs.', image: '/dish-pepper-chicken-card.jpg' },
  { id: 's10', name: 'Baby Corn Fry', category: 'Starters', veg: true, badge: 'Vegetarian', desc: 'Crunchy golden baby corn seasoned with house-ground spices and herbs.', image: '/dish-paneer-fried-rice-card.jpg' },

  // 4. Grill & Tandoor
  { id: 't1', name: 'Tandoori Chicken', category: 'Grill & Tandoor', veg: false, badge: 'Non-Vegetarian', desc: 'Yogurt-and-spice marinated chicken charcoal-roasted in the clay tandoor.', image: '/dish-bbq-chicken-card.jpg' },
  { id: 't2', name: 'BBQ Chicken', category: 'Grill & Tandoor', veg: false, badge: 'House Special', desc: 'Smoky flame-grilled chicken basted in rich house BBQ and herb marinade.', image: '/dish-bbq-chicken-card.jpg' },
  { id: 't3', name: 'Chicken Tikka', category: 'Grill & Tandoor', veg: false, badge: 'Non-Vegetarian', desc: 'Char-grilled boneless chicken skewers served with fresh mint chutney.', image: '/dish-bbq-chicken-card.jpg' },
  { id: 't4', name: 'Chicken Malai Tikka', category: 'Grill & Tandoor', veg: false, badge: 'Non-Vegetarian', desc: 'Creamy cashew-and-cardamom marinated chicken grilled soft in the tandoor.', image: '/dish-bbq-chicken-card.jpg' },
  { id: 't5', name: 'Mutton Seekh Kebab', category: 'Grill & Tandoor', veg: false, badge: 'Non-Vegetarian', desc: 'Spiced minced mutton skewers char-grilled over glowing embers.', image: '/dish-bbq-chicken-card.jpg' },
  { id: 't6', name: 'Fish Tikka', category: 'Grill & Tandoor', veg: false, badge: 'Non-Vegetarian', desc: 'Succulent fish pieces marinated in warm spices and tandoor-charred.', image: '/dish-bbq-chicken-card.jpg' },
  { id: 't7', name: 'Paneer Tikka', category: 'Grill & Tandoor', veg: true, badge: 'Vegetarian', desc: 'Smoky tandoor-grilled paneer cubes layered with bell peppers and onions.', image: '/dish-bbq-chicken-card.jpg' },
  { id: 't8', name: 'Mushroom Tikka', category: 'Grill & Tandoor', veg: true, badge: 'Vegetarian', desc: 'Button mushrooms marinated in spiced yogurt and roasted in the clay oven.', image: '/dish-bbq-chicken-card.jpg' },
  { id: 't9', name: 'Veg Seekh Kebab', category: 'Grill & Tandoor', veg: true, badge: 'Vegetarian', desc: 'Herbed vegetable skewers char-grilled golden with roasted cumin and spices.', image: '/dish-bbq-chicken-card.jpg' },

  // 5. Chicken, Mutton & Seafood
  { id: 'c1', name: 'Chettinad Chicken Curry', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Chicken', desc: 'Slow-simmered traditional Chettinad spice gravy with tender country chicken.', image: '/dish-curry-leaf-chicken-new.jpg' },
  { id: 'c2', name: 'Pepper Chicken Masala', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Chicken', desc: 'Rich black pepper gravy crafted with hand-ground whole spices and shallots.', image: '/dish-pepper-chicken-card.jpg' },
  { id: 'c3', name: 'Butter Chicken', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Chicken', desc: 'Velvety tomato-and-butter gravy simmered with succulent tandoori chicken.', image: '/dish-bbq-chicken-card.jpg' },
  { id: 'c4', name: 'Kadai Chicken', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Chicken', desc: 'Wok-seared chicken with roasted coriander seeds, bell peppers, and onion masala.', image: '/dish-pepper-chicken-card.jpg' },
  { id: 'c5', name: 'Chicken Kuzhambu', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Chicken', desc: 'Authentic Chennai home-style chicken curry ideal with parotta or steamed rice.', image: '/dish-curry-leaf-chicken-new.jpg' },
  { id: 'c6', name: 'Chicken Chukka', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Chicken', desc: 'Dry-roasted semi-gravy chicken finished with curry leaves and crushed spices.', image: '/dish-chicken-pallipalayam-card.jpg' },
  { id: 'c7', name: 'Chicken Pallipalayam', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Kongunadu Special', desc: 'Traditional Kongunadu dry-roasted chicken with dried red chillies, shallots, and curry leaves.', image: '/dish-chicken-pallipalayam-card.jpg' },
  { id: 'm1', name: 'Mutton Chukka', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Mutton', desc: 'Fork-tender mutton pieces slow-roasted with shallots, fennel, and black pepper.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 'm2', name: 'Mutton Pepper Masala', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Mutton', desc: 'Bold Tellicherry pepper masala simmered slowly with succulent mutton.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 'm3', name: 'Mutton Kuzhambu', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Mutton', desc: 'Rich, aromatic home-style mutton kuzhambu slow-cooked with country spices.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 'm4', name: 'Mutton Chops Masala', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Mutton', desc: 'Juicy mutton chops braised in a deeply spiced onion-tomato reduction.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 'm5', name: 'Mutton Kola Urundai', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Mutton', desc: 'Traditional spiced minced mutton meatballs fried golden and crisp.', image: '/dish-mutton-kola-urundai-new.jpg' },
  { id: 'm6', name: 'Mutton Keema Masala', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Mutton', desc: 'Finely minced mutton slow-simmered with green peas and warm spices.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 'sf1', name: 'Meen Kuzhambu', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Seafood', desc: 'Tangy, aromatic Tamil-style tamarind fish curry simmered in clay-pot fashion.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 'sf2', name: 'Chettinad Fish Curry', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Seafood', desc: 'Fresh coastal fish cooked with stone-ground Chettinad spices and curry leaves.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 'sf3', name: 'Fish Fry', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Seafood', desc: 'Tawa-seared fish fillets marinated in chilli, turmeric, ginger, and garlic.', image: '/dish-chicken-pallipalayam-new.jpg' },
  { id: 'sf4', name: 'Pepper Prawn Fry', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Seafood', desc: 'Fresh prawns wok-seared with cracked pepper, garlic, and crisp curry leaves.', image: '/dish-pepper-chicken-card.jpg' },
  { id: 'sf5', name: 'Prawn Thokku', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Seafood', desc: 'Slow-cooked onion-tomato prawn semi-gravy bursting with coastal spice.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 'sf6', name: 'Crab Masala', category: 'Chicken, Mutton & Seafood', veg: false, badge: 'Seafood', desc: 'Succulent crab simmered in bold pepper, fennel, and South Indian masala.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },

  // 6. Main Course
  { id: 'mc1', name: 'Paneer Butter Masala', category: 'Main Course', veg: true, badge: 'Vegetarian', desc: 'Soft cottage cheese cubes in a rich, mildly spiced tomato-butter cream gravy.', image: '/dish-butter-naan-card.jpg' },
  { id: 'mc2', name: 'Kadai Paneer', category: 'Main Course', veg: true, badge: 'Vegetarian', desc: 'Paneer, crunchy bell peppers, and onions tossed in freshly pounded kadai masala.', image: '/dish-pepper-chicken-card.jpg' },
  { id: 'mc3', name: 'Veg Kurma', category: 'Main Course', veg: true, badge: 'Vegetarian', desc: 'Fresh seasonal vegetables simmered in an aromatic coconut-cashew home gravy.', image: '/dish-parotta-card.jpg' },
  { id: 'mc4', name: 'Mushroom Masala', category: 'Main Course', veg: true, badge: 'Vegetarian', desc: 'Tender mushrooms cooked in a rich, savoury onion-tomato masala.', image: '/dish-pepper-chicken-card.jpg' },
  { id: 'mc5', name: 'Dal Tadka', category: 'Main Course', veg: true, badge: 'Vegetarian', desc: 'Creamy yellow lentils finished with sizzling ghee, cumin, garlic, and red chilli.', image: '/dish-butter-naan-card.jpg' },
  { id: 'mc6', name: 'Chana Masala', category: 'Main Course', veg: true, badge: 'Vegetarian', desc: 'Slow-simmered chickpeas cooked in tangy spices and roasted coriander.', image: '/dish-parotta-card.jpg' },
  { id: 'mc7', name: 'Egg Curry', category: 'Main Course', veg: false, badge: 'Non-Vegetarian', desc: 'Boiled eggs simmered in a comforting home-style spiced onion-tomato gravy.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 'mc8', name: 'Chettinad Egg Masala', category: 'Main Course', veg: false, badge: 'Non-Vegetarian', desc: 'Rich black pepper and roasted Chettinad spice gravy with farm-fresh eggs.', image: '/dish-mutton-kozhupu-kuzhambu.jpg' },
  { id: 'mc9', name: 'Veg Meals', category: 'Main Course', veg: true, badge: 'Full Platter', desc: 'Wholesome traditional Chennai home-style vegetarian meals platter.', image: '/dish-parotta-card.jpg' },
  { id: 'mc10', name: 'Non-Veg Meals', category: 'Main Course', veg: false, badge: 'Full Platter', desc: 'Complete traditional South Indian non-veg feast served with gravies and sides.', image: '/dish-mutton-biryani-card.jpg' },

  // 7. Breads
  { id: 'br1', name: 'Chapati', category: 'Breads', veg: true, badge: 'Vegetarian', desc: 'Soft, wholesome whole-wheat flatbreads cooked fresh on a hot tawa.', image: '/dish-butter-naan-card.jpg' },
  { id: 'br2', name: 'Parotta', category: 'Breads', veg: true, badge: 'South Indian Classic', desc: 'Flaky, golden layered Madurai-style parotta served hot with salna.', image: '/dish-parotta-card.jpg' },
  { id: 'br3', name: 'Veechu Parotta', category: 'Breads', veg: true, badge: 'Vegetarian', desc: 'Paper-thin hand-spun layered parotta folded crisp on the griddle.', image: '/dish-parotta-card.jpg' },
  { id: 'br4', name: 'Kothu Parotta', category: 'Breads', veg: false, badge: 'Non-Vegetarian', desc: 'Minced parotta rhythmically chopped on iron tawa with egg, spices, and salna.', image: '/dish-parotta-card.jpg' },
  { id: 'br5', name: 'Butter Naan', category: 'Breads', veg: true, badge: 'Tandoor Fresh', desc: 'Fluffy clay-oven baked naan brushed generously with melted butter and coriander.', image: '/dish-butter-naan-card.jpg' },
  { id: 'br6', name: 'Garlic Naan', category: 'Breads', veg: true, badge: 'Tandoor Fresh', desc: 'Charred tandoori naan topped with roasted garlic and fresh herbs.', image: '/dish-butter-naan-card.jpg' },
  { id: 'br7', name: 'Tandoori Roti', category: 'Breads', veg: true, badge: 'Tandoor Fresh', desc: 'Rustic whole-wheat roti baked crisp against clay tandoor walls.', image: '/dish-butter-naan-card.jpg' },

  // 8. Desserts & Drinks
  { id: 'dd1', name: 'Gulab Jamun', category: 'Desserts & Drinks', veg: true, badge: 'Dessert', desc: 'Warm melt-in-mouth khoya dumplings soaked in fragrant cardamom-rose syrup.', image: '/dish-sunset-new.jpg' },
  { id: 'dd2', name: 'Semiya Payasam', category: 'Desserts & Drinks', veg: true, badge: 'Dessert', desc: 'Traditional South Indian vermicelli kheer simmered in milk, ghee cashews, and cardamom.', image: '/dish-sunset-new.jpg' },
  { id: 'dd3', name: 'Rava Kesari', category: 'Desserts & Drinks', veg: true, badge: 'Dessert', desc: 'Classic golden semolina sweet rich with pure ghee, saffron, and cashews.', image: '/dish-sunset-new.jpg' },
  { id: 'dd4', name: 'Ice Cream', category: 'Desserts & Drinks', veg: true, badge: 'Dessert', desc: 'Chilled scoops to sweeten your finish after a hearty Chennai feast.', image: '/dish-sunset-new.jpg' },
  { id: 'dd5', name: 'Filter Coffee', category: 'Desserts & Drinks', veg: true, badge: 'Beverage', desc: 'Authentic brass davara-tumbler Madras degree filter coffee brewed strong and frothy.', image: '/dish-green-mint-mojito-new.jpg' },
  { id: 'dd6', name: 'Masala Tea', category: 'Desserts & Drinks', veg: true, badge: 'Beverage', desc: 'Freshly brewed aromatic spiced chai infused with ginger and green cardamom.', image: '/dish-green-mint-mojito-new.jpg' },
  { id: 'dd7', name: 'Jigarthanda', category: 'Desserts & Drinks', veg: true, badge: 'Beverage', desc: 'Madurai’s famous chilled dessert drink with almond gum, nannari, and thickened milk.', image: '/dish-sunset-new.jpg' },
  { id: 'dd8', name: 'Rose Milk', category: 'Desserts & Drinks', veg: true, badge: 'Beverage', desc: 'Chilled creamy milk delicately perfumed with traditional rose essence.', image: '/dish-sunset-new.jpg' },
  { id: 'dd9', name: 'Fresh Lime Soda', category: 'Desserts & Drinks', veg: true, badge: 'Beverage', desc: 'Crisp sparkling lemon refresher served sweet, salted, or mixed.', image: '/dish-green-mint-mojito-new.jpg' },
  { id: 'dd10', name: 'Spiced Buttermilk', category: 'Desserts & Drinks', veg: true, badge: 'Beverage', desc: 'Cooling churned neermor tempered with ginger, green chilli, and curry leaves.', image: '/dish-green-mint-mojito-new.jpg' },
  { id: 'dd11', name: 'Fresh Juices', category: 'Desserts & Drinks', veg: true, badge: 'Beverage', desc: 'Freshly pressed seasonal fruit juices prepared chilled to order.', image: '/dish-sunset-new.jpg' },
  { id: 'dd12', name: 'Soft Drinks', category: 'Desserts & Drinks', veg: true, badge: 'Beverage', desc: 'Assorted chilled aerated beverages.', image: '/dish-green-mint-mojito-new.jpg' },
]

function StatCounter({ end, label, prefix = '', suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 1800
        const startTime = performance.now()
        const step = now => {
          const progress = Math.min((now - startTime) / duration, 1)
          const ease = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(ease * end))
          if (progress < 1) requestAnimationFrame(step)
          else setCount(end)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [end])

  return (
    <div className="stat-counter-card reveal" ref={ref}>
      <div className="stat-counter-number">
        {prefix}{count}{suffix}
      </div>
      <div className="stat-counter-label">{label}</div>
    </div>
  )
}

function PressMarquee() {
  return (
    <div className="press-marquee-wrap" aria-label="Press and critic mentions">
      <div className="press-marquee-track">
        {[...PRESS_MENTIONS, ...PRESS_MENTIONS, ...PRESS_MENTIONS].map((m, i) => (
          <span key={i} className="press-mention-item">
            <Star className="press-star" size={13} fill="currentColor" stroke="none" />
            <em>“{m.quote}”</em>
            <strong>— {m.source}</strong>
          </span>
        ))}
      </div>
    </div>
  )
}

function MenuShowcase({ items = SIGNATURE_DISHES, onReserve }) {
  const categories = MENU_CATEGORIES
  const [activeCat, setActiveCat] = useState('Biryani')
  const [hoveredDish, setHoveredDish] = useState(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const tabRefs = useRef({})
  const didMountRef = useRef(false)
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0 })

  useEffect(() => {
    const btn = tabRefs.current[activeCat]
    if (btn) {
      setSliderStyle({ left: btn.offsetLeft, width: btn.offsetWidth })
      if (didMountRef.current) {
        const wrap = btn.parentElement
        if (wrap) {
          const left = btn.offsetLeft - wrap.clientWidth / 2 + btn.offsetWidth / 2
          wrap.scrollTo?.({ left: Math.max(0, left), behavior: 'smooth' })
        }
      } else {
        didMountRef.current = true
      }
    }
  }, [activeCat])

  const filtered = items.filter(d => d.category === activeCat)

  const handleMouseMove = e => {
    setMousePos({ x: e.clientX, y: e.clientY })
  }

  return (
    <div className="menu-showcase reveal" onMouseMove={handleMouseMove}>
      <div className="menu-tabs-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            ref={el => tabRefs.current[cat] = el}
            className={`menu-tab-btn ${activeCat === cat ? 'active' : ''}`}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
        <div
          className="tab-slider-line"
          style={{ transform: `translateX(${sliderStyle.left}px)`, width: `${sliderStyle.width}px` }}
        />
      </div>

      <div className="menu-dish-list">
        {filtered.map((dish, i) => (
          <div
            key={dish.id}
            className="dish-row reveal in"
            style={{ '--d': `${i * 60}ms` }}
            onMouseEnter={() => setHoveredDish(dish)}
            onMouseLeave={() => setHoveredDish(null)}
            onClick={onReserve}
          >
            <div className="dish-row-info">
              <div className="dish-row-title-row">
                <span className={`diet-mark ${dish.veg ? 'veg' : 'non-veg'}`} title={dish.veg ? 'Vegetarian' : 'Non-Vegetarian'} aria-label={dish.veg ? 'Vegetarian' : 'Non-Vegetarian'}><i /></span>
                <h4 className="dish-row-name">{dish.name}</h4>
                {dish.badge && <span className="dish-badge">{dish.badge}</span>}
              </div>
              <p className="dish-desc">{dish.desc}</p>
            </div>
            <span className="dish-price">{dish.veg ? 'Veg' : 'Non-Veg'}</span>
          </div>
        ))}
      </div>

      {hoveredDish && (
        <div
          className="cursor-dish-preview"
          style={{
            left: `${mousePos.x + 18}px`,
            top: `${mousePos.y - 70}px`
          }}
        >
          <img src={hoveredDish.image} alt={hoveredDish.name} />
          <div className="cursor-dish-caption">
            <strong>{hoveredDish.name}</strong>
            <span>{hoveredDish.veg ? 'Veg' : 'Non-Veg'} · {hoveredDish.badge}</span>
          </div>
        </div>
      )}
    </div>
  )
}

function HorizontalSpecials({ gallery, onSelect }) {
  const trackRef = useRef(null)
  const scroll = dir => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: dir * 310, behavior: 'smooth' })
    }
  }
  return (
    <div className="horizontal-gallery-wrap reveal">
      <div className="horizontal-gallery-header">
        <span className="eyebrow dark"><span></span> SIGNATURE CREATIONS</span>
        <div className="horizontal-gallery-controls">
          <button onClick={() => scroll(-1)} aria-label="Previous dishes"><ChevronLeft size={18}/></button>
          <button onClick={() => scroll(1)} aria-label="Next dishes"><ArrowRight size={18}/></button>
        </div>
      </div>
      <div className="horizontal-gallery-track" ref={trackRef}>
        {gallery.map((item, idx) => (
          <div
            key={item.id || idx}
            className="horizontal-spec-card"
            role="button"
            tabIndex={0}
            onClick={() => onSelect(idx)}
          >
            <div className="horizontal-spec-img-wrap">
              <img src={item.image_url} alt={item.title} loading="lazy" />
            </div>
            <div className="horizontal-spec-content">
              <span className="dish-badge">{item.category || 'Special'}</span>
              <h4>{item.title}</h4>
              <p>Made fresh each day using time-honoured slow-cooking traditions.</p>
              <span className="horizontal-spec-price">From our kitchen</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

async function api(path, options = {}) {
  const response = await fetch(`${import.meta.env.VITE_API_URL || ''}/api${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}), ...options.headers } })
  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(body.error || 'Something went wrong. Please try again.')
  return body
}

function HeroSequence({ onStage }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: false })
    if (!canvas || !context) return

    const images = Array.from({ length: 95 }, (_, index) => {
      const image = new Image()
      image.src = window.__HERO ? window.__HERO[index] : `/hero/${String(index).padStart(3, '0')}.jpg`
      image.onload = () => {
        if (index === 5 || index === Math.round(current)) draw()
      }
      return image
    })
    let current = 5
    let target = 5
    let animation = 0
    let pixelRatio = 1
    let stage = 0

    function resize() {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      const bounds = canvas.getBoundingClientRect()
      canvas.width = Math.round(bounds.width * pixelRatio)
      canvas.height = Math.round(bounds.height * pixelRatio)
      draw()
    }
    function draw() {
      const width = canvas.width
      const height = canvas.height
      if (!width || !height) return
      const preferred = Math.max(0, Math.min(94, Math.round(current)))
      let image = images[preferred]
      if (!image?.complete || !image.naturalWidth) {
        for (let distance = 1; distance < images.length; distance++) {
          const before = images[Math.max(0, preferred - distance)]
          const after = images[Math.min(images.length - 1, preferred + distance)]
          if (before?.complete && before.naturalWidth) { image = before; break }
          if (after?.complete && after.naturalWidth) { image = after; break }
        }
      }
      if (!image?.complete || !image.naturalWidth) return
      const mobile = window.innerWidth < 820
      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight) * (mobile ? 1.05 : 1)
      const drawWidth = image.naturalWidth * scale
      const drawHeight = image.naturalHeight * scale
      const x = mobile ? (width - drawWidth) * 0.52 : (width - drawWidth) / 2 + width * 0.08
      const y = (height - drawHeight) / 2
      context.clearRect(0, 0, width, height)
      context.drawImage(image, x, y, drawWidth, drawHeight)
    }
    function animate() {
      current += (target - current) * 0.2
      if (Math.abs(target - current) < 0.03) current = target
      draw()
      animation = Math.abs(target - current) < 0.03 ? 0 : requestAnimationFrame(animate)
    }
    function updateTarget() {
      const track = document.getElementById('hero-track')
      if (!track) return
      const rect = track.getBoundingClientRect()
      const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop
      const trackTop = rect.top + scrollY
      const range = track.offsetHeight - window.innerHeight
      const progress = range > 0 ? Math.max(0, Math.min(1, (scrollY - trackTop) / range)) : 0
      target = 5 + progress * 88
      const next = Math.min(3, Math.floor(progress * 3.99))
      if (next !== stage) { stage = next; onStage?.(next) }
      if (!animation) animation = requestAnimationFrame(animate)
    }

    window.addEventListener('scroll', updateTarget, { passive: true })
    window.addEventListener('resize', resize)
    resize()
    updateTarget()
    draw()
    return () => {
      window.removeEventListener('scroll', updateTarget)
      window.removeEventListener('resize', resize)
      if (animation) cancelAnimationFrame(animation)
    }
  }, [])

  return <canvas className="hero-canvas" ref={canvasRef} aria-label="Biryani being served, from the supplied hero sequence" role="img" />
}

function OpeningFeature() {
  const [expanded, setExpanded] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef(null)
  const bgVideoRef = useRef(null)

  const handleOpenVideo = () => {
    setExpanded(true)
    setIsMuted(true)
    setIsPaused(false)
  }

  const handleCloseVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
    if (bgVideoRef.current) {
      bgVideoRef.current.pause()
      bgVideoRef.current.currentTime = 0
    }
    setExpanded(false)
    setIsPaused(false)
    setIsMuted(true)
  }

  const togglePlayPause = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  const toggleSound = () => {
    setIsMuted(prev => {
      const next = !prev
      if (videoRef.current) videoRef.current.muted = next
      return next
    })
  }

  useEffect(() => {
    if (!expanded) return
    const v = videoRef.current
    const bg = bgVideoRef.current
    if (v) {
      v.muted = true
      v.play().catch(() => {})
    }
    bg?.play().catch(() => {})
    const onKey = e => { if (e.key === 'Escape') handleCloseVideo() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [expanded])

  const syncPlay = () => {
    setIsPaused(false)
    bgVideoRef.current?.play().catch(() => {})
  }
  const syncPause = () => {
    setIsPaused(true)
    bgVideoRef.current?.pause()
  }
  const syncTime = () => {
    if (bgVideoRef.current && videoRef.current) {
      bgVideoRef.current.currentTime = videoRef.current.currentTime
    }
  }
  const syncRate = () => {
    if (bgVideoRef.current && videoRef.current) {
      bgVideoRef.current.playbackRate = videoRef.current.playbackRate
    }
  }

  return (
    <section className="opening-section" id="opening">
      <div className={`opening-stage ${expanded ? 'expanded' : ''}`}>
        {/* Shared Ambient Blurred Still + Poster Layer (fades/slides away on Play) */}
        <div className={`opening-poster-layer ${expanded ? 'hidden' : ''}`} aria-hidden={expanded}>
          <img
            src="/opening-celebration-poster.jpg"
            alt=""
            aria-hidden="true"
            className="opening-bg-blur"
          />
          <img
            src="/opening-celebration-poster.jpg"
            alt="Still frame from The Chennai Kitchenn grand opening ceremony"
            className="opening-poster-still"
          />
          <div className="opening-poster-scrim" />
          <div className="opening-overlay-content">
            <div className="opening-overlay-text">
              <span className="eyebrow opening-eyebrow"><span></span> GRAND OPENING CELEBRATION · AMBATTUR</span>
              <h2>The day our<br/><em>doors opened.</em></h2>
              <p className="opening-caption">
                Family, blessings, and the first steaming handis of dum biryani in Ambattur. Press play to watch our opening morning celebration.
              </p>
              <a
                className="opening-directions-link"
                href={MAP_LINK}
                target="_blank"
                rel="noreferrer"
                tabIndex={expanded ? -1 : 0}
              >
                <MapPin size={16}/>
                <span>Get Directions</span>
                <ArrowUpRight size={15}/>
              </a>
            </div>
            <div className="opening-play-wrap">
              <button
                type="button"
                className="opening-play-btn"
                onClick={handleOpenVideo}
                tabIndex={expanded ? -1 : 0}
                aria-label="Play opening ceremony video"
              >
                <span className="opening-play-circle">
                  <Play size={28} fill="currentColor" strokeWidth={1.5} style={{ marginLeft: '3px' }} />
                </span>
                <span className="opening-play-label">Play Video</span>
              </button>
            </div>
          </div>
        </div>

        {/* Expanded Video Reveal Layer */}
        <div className={`opening-video-layer ${expanded ? 'visible' : ''}`} aria-hidden={!expanded}>
          {expanded && (
            <>
              <video
                ref={bgVideoRef}
                className="opening-bg-blur"
                src="/opening-celebration.mp4"
                poster="/opening-celebration-poster.jpg"
                muted
                loop
                playsInline
                aria-hidden="true"
              />
              <div className="opening-bg-tint" aria-hidden="true" />
              <div className="opening-expanded-bar">
                <button
                  type="button"
                  className="opening-ctrl-btn"
                  onClick={togglePlayPause}
                  aria-label={isPaused ? 'Resume opening video' : 'Pause opening video'}
                >
                  {isPaused ? <Play size={15} fill="currentColor"/> : <Pause size={15}/>}
                  <span>{isPaused ? 'Play' : 'Pause'}</span>
                </button>
                <button
                  type="button"
                  className="opening-ctrl-btn"
                  onClick={toggleSound}
                  aria-label={isMuted ? 'Unmute video sound' : 'Mute video sound'}
                >
                  {isMuted ? <VolumeX size={15}/> : <Volume2 size={15}/>}
                  <span>{isMuted ? 'Tap for Sound' : 'Sound On'}</span>
                </button>
                <button
                  type="button"
                  className="opening-ctrl-btn close"
                  onClick={handleCloseVideo}
                  aria-label="Close expanded opening video"
                >
                  <X size={16}/>
                  <span>Close</span>
                </button>
              </div>
              <video
                ref={videoRef}
                className="opening-video-player"
                src="/opening-celebration.mp4"
                poster="/opening-celebration-poster.jpg"
                controls
                muted={isMuted}
                playsInline
                onPlay={syncPlay}
                onPause={syncPause}
                onEnded={syncPause}
                onSeeked={syncTime}
                onRateChange={syncRate}
                onVolumeChange={e => setIsMuted(e.currentTarget.muted || e.currentTarget.volume === 0)}
                aria-label="The Chennai Kitchenn opening ceremony video"
              />
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function CinematicVideoModal({ item, eyebrow = 'GUEST STORIES', onClose, onError }) {
  const modalVideoRef = useRef(null)

  const pauseAllVideos = exceptEl => {
    document.querySelectorAll('video').forEach(v => {
      if (v !== exceptEl && !v.paused) {
        v.pause()
      }
    })
  }

  const handleClose = () => {
    const v = modalVideoRef.current
    if (v && !v.paused) {
      v.pause()
    }
    onClose()
  }

  useEffect(() => {
    if (!item) return
    const onKeyDown = e => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', onKeyDown)
    const v = modalVideoRef.current
    if (v && !item.isPlaceholder) {
      pauseAllVideos(v)
      v.muted = false
      v.play().catch(() => {})
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (v && !v.paused) {
        v.pause()
      }
    }
  }, [item])

  if (!item) return null

  return createPortal(
    <div
      className="gv-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.label} video player`}
      onClick={handleClose}
    >
      <div className="gv-modal-dialog" onClick={e => e.stopPropagation()}>
        <div className="gv-modal-bar">
          <div className="gv-modal-title">
            <span className="gv-modal-eyebrow">{item.eyebrow || eyebrow}</span>
            <strong>{item.label}</strong>
          </div>
          <button
            type="button"
            className="gv-modal-close"
            onClick={handleClose}
            aria-label="Close video popup"
          >
            <X size={20} />
          </button>
        </div>
        <div className="gv-modal-video-wrap">
          {item.isPlaceholder ? (
            <div className="gv-modal-placeholder">
              <span className="gv-placeholder-icon"><Play size={26} /></span>
              <strong>{item.label}</strong>
              <p>Place the video file at <code>frontend/public/madurai-muthu-review.mp4</code> (and poster at <code>madurai-muthu-poster.jpg</code>) and set <code>isPlaceholder: false</code> in <code>GUEST_REVIEW_VIDEOS</code>.</p>
            </div>
          ) : (
            <video
              key={item.id}
              ref={modalVideoRef}
              className="gv-modal-video"
              src={item.videoUrl}
              poster={item.posterUrl || undefined}
              controls
              playsInline
              onPlay={() => pauseAllVideos(modalVideoRef.current)}
              onError={onError}
              aria-label={`${item.label} video`}
            />
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}

function GuestVideoReviews() {
  const [activeVideo, setActiveVideo] = useState(null)
  const [videoMissing, setVideoMissing] = useState({ gv1: false, gv2: false, gv3: false })

  const openVideo = item => {
    document.querySelectorAll('video').forEach(v => {
      if (!v.paused) v.pause()
    })
    setActiveVideo(item)
  }

  return (
    <section className="guest-video-section" id="guest-videos" aria-labelledby="guest-videos-heading">
      <div className="guest-video-header reveal">
        <span className="eyebrow"><span></span> GUEST STORIES</span>
        <h2 id="guest-videos-heading">Celebrity <em>Reviews</em></h2>
      </div>

      <div className="gv-cards-grid reveal">
        {GUEST_REVIEW_VIDEOS.map((item) => {
          const isPlaceholder = item.isPlaceholder || videoMissing[item.id] || !item.videoUrl
          return (
            <button
              key={item.id}
              type="button"
              className={`gv-preview-tile ${isPlaceholder ? 'placeholder' : ''}`}
              onClick={() => openVideo({ ...item, isPlaceholder })}
              aria-label={isPlaceholder ? `${item.label} video coming soon` : `Watch review video from ${item.label}`}
            >
              <div className="gv-thumb-box">
                {!isPlaceholder && item.posterUrl ? (
                  <>
                    <img
                      src={item.posterUrl}
                      alt=""
                      aria-hidden="true"
                      className="gv-thumb-blur"
                    />
                    <div className="gv-thumb-scrim" aria-hidden="true" />
                    <img
                      src={item.posterUrl}
                      alt={`${item.label} review thumbnail`}
                      className="gv-thumb-still"
                    />
                  </>
                ) : (
                  <div className="gv-thumb-placeholder">
                    <span className="gv-ph-badge">COMING SOON</span>
                    <span className="gv-ph-name">{item.label}</span>
                  </div>
                )}
                <span className="gv-thumb-play" aria-hidden="true">
                  <Play size={20} fill="currentColor" strokeWidth={1.6} style={{ marginLeft: '2px' }} />
                </span>
              </div>
              <div className="gv-tile-meta">
                <strong className="gv-tile-name">{item.label}</strong>
                <span className="gv-tile-cta">
                  {isPlaceholder ? 'Add Video' : 'Watch Review'}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </div>
            </button>
          )
        })}
      </div>

      <CinematicVideoModal
        item={activeVideo}
        eyebrow="CELEBRITY REVIEWS"
        onClose={() => setActiveVideo(null)}
        onError={() => activeVideo && setVideoMissing(m => ({ ...m, [activeVideo.id]: true }))}
      />
    </section>
  )
}

function AdminPage({
  go,
  token,
  setToken,
  phone,
  setPhone,
  gallery,
  heroMedia,
  reservations,
  refreshAdmin,
  uploadFile,
  uploading,
  adminNotice,
  setAdminNotice,
}) {
  const [adminPassword, setAdminPassword] = useState('')
  const [adminError, setAdminError] = useState('')
  const [adminTab, setAdminTab] = useState('gallery')
  const [newMedia, setNewMedia] = useState({ title: '', image_url: '', category: 'From the kitchen', media_type: 'image' })
  const [heroForm, setHeroForm] = useState({ title: '', media_url: '', media_type: 'image' })

  const loginAdmin = async e => {
    e.preventDefault(); setAdminError('')
    try {
      const data = await api('/admin/login', { method: 'POST', body: JSON.stringify({ password: adminPassword }) })
      setToken(data.token); sessionStorage.setItem('tck_admin_token', data.token)
      setAdminPassword('')
      await refreshAdmin()
    } catch (err) { setAdminError(err.message) }
  }

  const signOut = () => {
    setToken(''); sessionStorage.removeItem('tck_admin_token')
  }

  const addGallery = async e => {
    e.preventDefault()
    try {
      await api('/admin/gallery', { method: 'POST', token, body: JSON.stringify(newMedia) })
      setNewMedia({ title: '', image_url: '', category: 'From the kitchen', media_type: 'image' })
      setAdminNotice('Gallery item added.')
      await refreshAdmin()
    } catch (err) { setAdminNotice(err.message) }
  }

  const addHero = async e => {
    e.preventDefault()
    try {
      await api('/admin/hero-media', { method: 'POST', token, body: JSON.stringify(heroForm) })
      setHeroForm({ title: '', media_url: '', media_type: 'image' })
      setAdminNotice('Home media added.')
      await refreshAdmin()
    } catch (err) { setAdminNotice(err.message) }
  }

  const removeItem = async (kind, id) => {
    try {
      await api(`/admin/${kind}/${id}`, { method: 'DELETE', token })
      setAdminNotice(kind === 'reservations' ? 'Booking removed.' : 'Item removed from database.')
      await refreshAdmin()
    } catch (err) { setAdminNotice(err.message) }
  }

  const savePhone = async e => {
    e.preventDefault()
    try {
      await api('/admin/settings', { method: 'PUT', token, body: JSON.stringify({ whatsappPhone: phone }) })
      setAdminNotice('WhatsApp number saved.')
    } catch (err) { setAdminNotice(err.message) }
  }

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <a className="brand" href="/" onClick={e => { e.preventDefault(); go('home') }} aria-label="The Chennai Kitchenn home">
          <img className="brand-logo" src="/logo.jpg" alt="The Chennai Kitchenn — Authentic non-veg cuisine" />
          <span className="brand-text">The Chennai Kitchenn <i>Admin Studio</i></span>
        </a>
        <nav className="admin-page-nav">
          <button className="back-btn" onClick={() => go('home')}>← Back to website</button>
          {token && <button className="signout-btn" onClick={signOut}>Sign out</button>}
        </nav>
      </header>

      <main className="admin-page-main">
        {!token ? (
          <div className="admin-full-login">
            <span className="eyebrow"><span></span> THE BACK OF HOUSE</span>
            <h1>Admin sign in</h1>
            <p>Sign in to manage gallery photos, videos, home hero media, and reservations.</p>
            <form onSubmit={loginAdmin}>
              <label>
                Admin password
                <input
                  type="password"
                  value={adminPassword}
                  onChange={e => setAdminPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  autoFocus
                />
              </label>
              <button className="gold-button" type="submit">Sign in to Admin <ArrowRight size={16} /></button>
              {adminError && <p className="form-message">{adminError}</p>}
            </form>
          </div>
        ) : (
          <div className="admin-dashboard-full">
            <div className="admin-stats-row">
              <div className="admin-stat-card">
                <span>Gallery Items</span>
                <strong>{gallery.length}</strong>
              </div>
              <div className="admin-stat-card">
                <span>Home Media</span>
                <strong>{heroMedia.length}</strong>
              </div>
              <div className="admin-stat-card">
                <span>Bookings</span>
                <strong>{reservations.length}</strong>
              </div>
              <div className="admin-stat-card">
                <span>WhatsApp Contact</span>
                <strong style={{ fontSize: '18px', marginTop: '10px' }}>+{phone.replace(/\D/g, '') || CONTACT_PHONE_RAW}</strong>
              </div>
            </div>

            {adminNotice && <p className="admin-notice" style={{ borderRadius: '4px', marginBottom: '20px' }}>{adminNotice}</p>}

            <div className="admin-page-card">
              <div className="admin-page-tabs">
                <button className={adminTab === 'gallery' ? 'active' : ''} onClick={() => setAdminTab('gallery')}>Gallery ({gallery.length})</button>
                <button className={adminTab === 'home' ? 'active' : ''} onClick={() => setAdminTab('home')}>Home Media ({heroMedia.length})</button>
                <button className={adminTab === 'bookings' ? 'active' : ''} onClick={() => setAdminTab('bookings')}>Bookings ({reservations.length})</button>
                <button className={adminTab === 'settings' ? 'active' : ''} onClick={() => setAdminTab('settings')}>WhatsApp Settings</button>
              </div>

              {adminTab === 'gallery' && (
                <>
                  <form className="admin-add-form" onSubmit={addGallery}>
                    <strong style={{ color: '#fff' }}>Add a gallery photo or video</strong>
                    <div className="admin-upload-zone">
                      <label className={`admin-file-label ${uploading ? 'uploading' : ''}`}>
                        <input
                          type="file"
                          accept="image/*,video/*"
                          style={{ display: 'none' }}
                          disabled={uploading}
                          onChange={async e => {
                            const file = e.target.files?.[0]
                            if (!file) return
                            try {
                              const { url, mediaType } = await uploadFile(file)
                              setNewMedia(m => ({ ...m, image_url: url, media_type: mediaType, title: m.title || file.name.replace(/\.[^/.]+$/, '') }))
                            } catch {}
                          }}
                        />
                        <span>{uploading ? '⏳ Uploading...' : '📁 Upload photo / video'}</span>
                      </label>
                      <span className="admin-upload-hint">Uploads directly to Cloudinary or paste public URL below</span>
                    </div>
                    <input
                      style={{ color: '#fff', borderColor: '#ffffff26' }}
                      value={newMedia.title}
                      onChange={e => setNewMedia({ ...newMedia, title: e.target.value })}
                      placeholder="Title"
                      required
                    />
                    <input
                      style={{ color: '#fff', borderColor: '#ffffff26' }}
                      type="url"
                      value={newMedia.image_url}
                      onChange={e => setNewMedia({ ...newMedia, image_url: e.target.value })}
                      placeholder="Public image or video URL (auto-filled on upload)"
                      required
                    />
                    <div>
                      <select
                        style={{ color: '#fff', borderColor: '#ffffff26', background: '#1b0b0f' }}
                        value={newMedia.media_type}
                        onChange={e => setNewMedia({ ...newMedia, media_type: e.target.value })}
                      >
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                      <input
                        style={{ color: '#fff', borderColor: '#ffffff26' }}
                        value={newMedia.category}
                        onChange={e => setNewMedia({ ...newMedia, category: e.target.value })}
                        placeholder="Category"
                      />
                      <button className="gold-button" disabled={uploading}>Add item <Plus size={15} /></button>
                    </div>
                  </form>
                  <div className="admin-full-grid">
                    {gallery.map(item => (
                      <article className="admin-full-card" key={item.id}>
                        {item.media_type === 'video' ? <video src={item.image_url} controls muted preload="metadata" /> : <img src={item.image_url} alt="" loading="lazy" />}
                        <div className="admin-card-body">
                          <h4>{item.title}</h4>
                          <small>{item.category || 'Gallery'} · {item.media_type || 'image'}</small>
                        </div>
                        <button className="admin-card-del" onClick={() => removeItem('gallery', item.id)} aria-label={`Delete ${item.title}`} title="Delete"><X size={16} /></button>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {adminTab === 'home' && (
                <>
                  <form className="admin-add-form" onSubmit={addHero}>
                    <strong style={{ color: '#fff' }}>Add home section media</strong>
                    <div className="admin-upload-zone">
                      <label className={`admin-file-label ${uploading ? 'uploading' : ''}`}>
                        <input
                          type="file"
                          accept="image/*,video/*"
                          style={{ display: 'none' }}
                          disabled={uploading}
                          onChange={async e => {
                            const file = e.target.files?.[0]
                            if (!file) return
                            try {
                              const { url, mediaType } = await uploadFile(file)
                              setHeroForm(m => ({ ...m, media_url: url, media_type: mediaType, title: m.title || file.name.replace(/\.[^/.]+$/, '') }))
                            } catch {}
                          }}
                        />
                        <span>{uploading ? '⏳ Uploading...' : '📁 Upload photo / video'}</span>
                      </label>
                      <span className="admin-upload-hint">Uploads directly to Cloudinary or paste public URL below</span>
                    </div>
                    <input
                      style={{ color: '#fff', borderColor: '#ffffff26' }}
                      value={heroForm.title}
                      onChange={e => setHeroForm({ ...heroForm, title: e.target.value })}
                      placeholder="Short title"
                      required
                    />
                    <input
                      style={{ color: '#fff', borderColor: '#ffffff26' }}
                      type="url"
                      value={heroForm.media_url}
                      onChange={e => setHeroForm({ ...heroForm, media_url: e.target.value })}
                      placeholder="Public image or video URL (auto-filled on upload)"
                      required
                    />
                    <div>
                      <select
                        style={{ color: '#fff', borderColor: '#ffffff26', background: '#1b0b0f' }}
                        value={heroForm.media_type}
                        onChange={e => setHeroForm({ ...heroForm, media_type: e.target.value })}
                      >
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                      <button className="gold-button" disabled={uploading}>Add to home <Plus size={15} /></button>
                    </div>
                  </form>
                  <p className="admin-help" style={{ color: '#bca99f', marginTop: '12px' }}>Media is uploaded to your Cloudinary storage and saved to your Neon database.</p>
                  <div className="admin-full-grid">
                    {heroMedia.map(item => (
                      <article className="admin-full-card" key={item.id}>
                        {item.media_type === 'video' ? <video src={item.media_url} controls muted preload="metadata" /> : <img src={item.media_url} alt="" loading="lazy" />}
                        <div className="admin-card-body">
                          <h4>{item.title}</h4>
                          <small>Home section · {item.media_type}</small>
                        </div>
                        <button className="admin-card-del" onClick={() => removeItem('hero-media', item.id)} aria-label={`Delete ${item.title}`} title="Delete"><X size={16} /></button>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {adminTab === 'bookings' && (
                <div>
                  <strong style={{ color: '#fff', fontSize: '18px', display: 'block', marginBottom: '12px' }}>Guest Reservations ({reservations.length})</strong>
                  {reservations.length ? (
                    <div style={{ overflowX: 'auto' }}>
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Guest Name</th>
                            <th>Date & Time</th>
                            <th>Party Size</th>
                            <th>Special Notes</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reservations.map(b => (
                            <tr key={b.id}>
                              <td><strong>{b.name}</strong></td>
                              <td>{b.date} at {b.time}</td>
                              <td>{b.members} {b.members === 1 ? 'guest' : 'guests'}</td>
                              <td>{b.note || '—'}</td>
                              <td>
                                <button className="del-btn" onClick={() => removeItem('reservations', b.id)}>Remove</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="admin-help" style={{ color: '#bca99f', marginTop: '16px' }}>No reservations yet. New requests appear here as soon as guests send them.</p>
                  )}
                </div>
              )}

              {adminTab === 'settings' && (
                <form className="admin-add-form settings-form" onSubmit={savePhone}>
                  <strong style={{ color: '#fff' }}>WhatsApp Contact</strong>
                  <p style={{ color: '#bca99f' }}>Use the full country code and number without spaces, for example 919876543210.</p>
                  <label style={{ color: '#e8d9cd' }}>
                    WhatsApp number
                    <input
                      style={{ color: '#fff', borderColor: '#ffffff26' }}
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder={CONTACT_PHONE_RAW}
                    />
                  </label>
                  <button className="gold-button" style={{ marginTop: '12px' }}>Save number <Check size={15} /></button>
                </form>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

function App() {
  const [gallery, setGallery] = useState(initialGallery)
  const [lightboxList, setLightboxList] = useState(initialGallery)

  const [heroMedia, setHeroMedia] = useState([])
  const [phone, setPhone] = useState(import.meta.env.VITE_WHATSAPP_PHONE || CONTACT_PHONE_RAW)
  const [menuOpen, setMenuOpen] = useState(false)
  const [route, go] = useRoute()
  const page = route === 'admin' ? 'home' : route
  const [faqOpen, setFaqOpen] = useState(-1)
  const [form, setForm] = useState({ name: '', date: '', time: '', members: '2', note: '' })
  const [bookingState, setBookingState] = useState('')
  const [token, setToken] = useState(sessionStorage.getItem('tck_admin_token') || '')
  const [uploading, setUploading] = useState(false)
  const [adminNotice, setAdminNotice] = useState('')
  const [reservations, setReservations] = useState([])
  const [heroStage, setHeroStage] = useState(0)
  const [lightbox, setLightbox] = useState(-1)
  const [loading, setLoading] = useState(true)
  const [menuCardOpen, setMenuCardOpen] = useState(false)
  const [dateOpen, setDateOpen] = useState(false)
  const [timeOpen, setTimeOpen] = useState(false)
  const [galleryFilmOpen, setGalleryFilmOpen] = useState(false)
  const reserveBtnRef = useRef(null)
  const dateFieldRef = useRef(null)
  const timeFieldRef = useRef(null)

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1300)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!dateOpen && !timeOpen) return
    const onPointerDown = e => {
      if (dateFieldRef.current && !dateFieldRef.current.contains(e.target)) setDateOpen(false)
      if (timeFieldRef.current && !timeFieldRef.current.contains(e.target)) setTimeOpen(false)
    }
    const onKey = e => { if (e.key === 'Escape') { setDateOpen(false); setTimeOpen(false) } }
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [dateOpen, timeOpen])

  useEffect(() => {
    const btn = reserveBtnRef.current
    if (!btn) return
    const onMove = e => {
      const rect = btn.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy)
      if (dist < 75) {
        const moveX = (e.clientX - cx) * 0.32
        const moveY = (e.clientY - cy) * 0.32
        btn.style.transform = `translate(${moveX}px, ${moveY}px)`
      } else {
        btn.style.transform = ''
      }
    }
    const onLeave = () => { btn.style.transform = '' }
    window.addEventListener('mousemove', onMove)
    btn.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      btn.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement, max = root.scrollHeight - window.innerHeight
      root.style.setProperty('--sp', max > 0 ? window.scrollY / max : 0)
      document.body.classList.toggle('scrolled', window.scrollY > 40)
    }
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } }), { threshold: 0.12 })
    document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [gallery, page])

  useEffect(() => {
    document.title = `The Chennai Kitchenn — ${TITLES[route] || 'Authentic Cuisine'}`
    if (page === 'home') setHeroStage(0)
  }, [route])

  const stepLightbox = d => setLightbox(i => (i + d + lightboxList.length) % lightboxList.length)
  useEffect(() => {
    if (lightbox < 0) return
    const onKey = e => { if (e.key === 'Escape') setLightbox(-1); if (e.key === 'ArrowRight') stepLightbox(1); if (e.key === 'ArrowLeft') stepLightbox(-1) }
    window.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [lightbox, lightboxList.length])

  useEffect(() => {
    api('/content').then(data => {
      if (data.gallery?.length >= 7 && !data.gallery.some(g => g.image_url?.includes('unsplash.com'))) setGallery(data.gallery)
      if (data.heroMedia) setHeroMedia(data.heroMedia)
      if (data.whatsappPhone) setPhone(data.whatsappPhone)
    }).catch(() => {})
  }, [])

  const goTo = id => { setMenuOpen(false); go({ home: 'home', story: 'about', menu: 'menu', gallery: 'gallery', reserve: 'contact', visit: 'home' }[id] || 'home') }
  const jumpTo = id => { if (page === 'home') document.getElementById({ story: 'story', menu: 'menu', gallery: 'gallery', reserve: 'reserve' }[id])?.scrollIntoView({ behavior: 'smooth' }); else goTo(id) }
  const whatsappUrl = (message = 'Hello The Chennai Kitchenn! I have a question.') => phone ? `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}` : `https://wa.me/?text=${encodeURIComponent(message)}`
  const updateForm = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submitBooking = async e => {
    e.preventDefault(); setBookingState('sending')
    const message = `Hello The Chennai Kitchenn! I'd like to reserve a table.\n\nName: ${form.name}\nDate: ${form.date}\nTime: ${form.time}\nGuests: ${form.members}${form.note ? `\nSpecial note: ${form.note}` : ''}`
    const wa = window.open('', '_blank')
    try {
      await api('/reservations', { method: 'POST', body: JSON.stringify(form) })
      setBookingState('sent')
    } catch (err) { setBookingState(err.message === 'Failed to fetch' ? 'offline' : 'error') }
    if (wa) { wa.opener = null; wa.location.href = whatsappUrl(message) } else window.location.href = whatsappUrl(message)
  }

  const refreshAdmin = async () => {
    const [data, bookings] = await Promise.all([api('/admin/content', { token }), api('/admin/reservations', { token })])
    setGallery(data.gallery); setHeroMedia(data.heroMedia); setPhone(data.whatsappPhone || ''); setReservations(bookings.reservations || [])
  }

  useEffect(() => {
    if (token && route === 'admin') refreshAdmin().catch(() => { setToken(''); sessionStorage.removeItem('tck_admin_token') })
  }, [token, route])

  const uploadFile = async (file) => {
    setUploading(true)
    setAdminNotice(`Uploading ${file.name} to Cloudinary...`)
    try {
      const sign = await api('/admin/cloudinary-sign', { token })
      const data = new FormData()
      data.append('file', file)
      data.append('api_key', sign.apiKey)
      data.append('timestamp', sign.timestamp)
      data.append('folder', sign.folder)
      data.append('signature', sign.signature)

      const res = await fetch(`https://api.cloudinary.com/v1_1/${sign.cloudName}/auto/upload`, {
        method: 'POST',
        body: data,
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.error?.message || 'Upload to Cloudinary failed.')
      setAdminNotice('Upload successful! Form filled automatically.')
      return { url: result.secure_url, mediaType: result.resource_type === 'video' ? 'video' : 'image' }
    } catch (err) {
      setAdminNotice(`Upload error: ${err.message}`)
      throw err
    } finally {
      setUploading(false)
    }
  }

  if (route === 'admin') {
    return (
      <AdminPage
        go={go}
        token={token}
        setToken={setToken}
        phone={phone}
        setPhone={setPhone}
        gallery={gallery}
        heroMedia={heroMedia}
        reservations={reservations}
        refreshAdmin={refreshAdmin}
        uploadFile={uploadFile}
        uploading={uploading}
        adminNotice={adminNotice}
        setAdminNotice={setAdminNotice}
      />
    )
  }

  const currentCopy = heroStages[heroStage]
  const currentMedia = heroMedia[0]
  const heroUrl = currentMedia?.media_url

  const heroSection = (
      <div className="hero-track" id="hero-track"><section className="hero" id="home">
        {currentMedia?.media_type === 'video' ? <video className="hero-image hero-video" src={heroUrl} autoPlay muted loop playsInline aria-label={currentMedia.title}/> : currentMedia ? <div className="hero-image" style={{ backgroundImage: `url("${heroUrl}")` }}></div> : <HeroSequence onStage={setHeroStage}/>}<div className="hero-vignette"></div><div className="hero-grain"></div>
        <div className="hero-content" key={heroStage}><span className="eyebrow"><span></span> AUTHENTIC VEG &amp; NON-VEG · SEERAGA SAMBA &amp; BASMATI</span><h1 className="mask-headline"><span className="mask-line"><span className="mask-inner">{currentCopy.title}</span></span></h1><p>{currentCopy.text}</p><button className="gold-button" onClick={() => jumpTo('reserve')}>Reserve a table<ArrowRight size={17}/></button></div>
        <div className="hero-caption"><span>AUTHENTIC HOME-STYLE FOOD OF CHENNAI</span></div>
        <button className="scroll-hint" onClick={() => jumpTo('story')}>SCROLL TO SAVOR <ArrowDown size={14}/></button>
        <div className="hero-note"><span className="note-line"></span><span>Veg &amp; Non-Veg,<br/>Seeraga Samba &amp; Basmati.</span></div>
      </section></div>
  )
  const visitSection = (
      <section className="visit-section" id="visit">
        <div className="visit-copy reveal">
          <span className="eyebrow dark"><span></span> FIND US</span>
          <h2>Ambattur<br/><em>Industrial Estate.</em></h2>
          <p>Located in Ambattur Industrial Estate, surrounded by IT companies and factories, so a proper home-style meal, Veg or Non-Veg, is never far from your desk.</p>
          <div className="visit-details">
            <span><MapPin size={17}/><span>Ambattur Industrial Estate<br/><small>{ADDRESS}</small></span></span>
            <span><Clock3 size={17}/><span>Opening Hours<br/><small>Mon – Sun: 11:30 AM – 11:00 PM</small></span></span>
            <span><Phone size={17}/><span>Call us<br/><small><a href={`tel:+${CONTACT_PHONE_RAW}`}>{CONTACT_PHONE}</a> · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></small></span></span>
          </div>
          <button className="text-link" onClick={() => window.open(MAP_LINK, '_blank', 'noopener')}>
            Open in Google Maps <ArrowUpRight size={16}/>
          </button>
        </div>
        <div className="visit-map-container reveal">
          <div className="live-map-card">
            <iframe
              title="The Chennai Kitchenn Live Map"
              src="https://maps.google.com/maps?q=The+Chennai+Kitchenn,+Sai+Nagar,+Ambattur+Industrial+Estate,+Chennai,+Tamil+Nadu+600058&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '420px', width: '100%', borderRadius: '16px', display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="live-map-bar">
              <span className="live-map-label"><MapPin size={15}/> Sai Nagar, Ambattur Industrial Estate, Chennai</span>
              <a href={MAP_LINK} target="_blank" rel="noreferrer" className="live-map-btn">
                Open in Maps <ArrowUpRight size={14}/>
              </a>
            </div>
          </div>
        </div>
      </section>
  )
  const openingSection = <OpeningFeature />
  const guestVideoSection = <GuestVideoReviews />
  const marqueeSection = <PressMarquee />
  const introSection = (
      <section className="intro-section" id="story"><div className="intro-copy reveal"><h2>Real, traditional<br/><em>home-style food.</em></h2><div className="intro-text"><p>The Chennai Kitchenn began with a simple thought: authentic, traditional home-style food has become hard to find in Chennai. We are a brand-new restaurant, not a franchise, built around that one idea.</p><p>Our menu serves both Veg and Non-Veg dishes, with biryani and rice in both Seeraga Samba and Basmati. Our chefs are traditional cooks we have hired from various regions.</p><button className="text-link" onClick={() => jumpTo('menu')}>Explore our menu <ArrowRight size={16}/></button></div></div>
        <div className="branch-hallmarks-grid reveal">
          <div className="hallmark-card">
            <div className="hallmark-icon-wrap"><MapPin size={22}/></div>
            <strong>8–9 IT Companies &amp; Factories</strong>
            <p>Conveniently located in Ambattur Industrial Estate, surrounded by 8–9 IT companies and factories.</p>
          </div>
          <div className="hallmark-card">
            <div className="hallmark-icon-wrap"><Award size={22}/></div>
            <strong>Within 3 KM — Veg &amp; Non-Veg</strong>
            <p>No other restaurant within 3 km serves both authentic home-style Vegetarian and Non-Vegetarian feasts.</p>
          </div>
          <div className="hallmark-card">
            <div className="hallmark-icon-wrap"><Sparkles size={22}/></div>
            <strong>2 Rice Varieties</strong>
            <p>Choose your biryani and rice in both aromatic Seeraga Samba and long-grain Basmati.</p>
          </div>
          <div className="hallmark-card">
            <div className="hallmark-icon-wrap"><ChefHat size={22}/></div>
            <strong>Traditional Cooks</strong>
            <p>A brand-new restaurant, not a franchise — crafted daily by traditional chefs hired from various regions.</p>
          </div>
        </div>
        {page === 'about' && (
          <div className="story-chapters-grid reveal">
            <div className="story-chapters-visual">
              <img src="/about-mutton-biryani.jpg" alt="Mutton Biryani with Raita & Koluppu Kulambu — The Chennai Kitchenn" />
            </div>
            <div className="story-chapters-list">
              <article className="story-chapter-card">
                <span className="story-chapter-num">OUR STORY</span>
                <h3>Built Around One Idea</h3>
                <p>Real, traditional home-style food is hard to find in Chennai. We set out to change that with a brand-new independent restaurant — never a franchise.</p>
              </article>
              <article className="story-chapter-card">
                <span className="story-chapter-num">BOTH VEG &amp; NON-VEG</span>
                <h3>Seeraga Samba &amp; Basmati</h3>
                <p>From Veg Dum Biryani, Paneer &amp; Mushroom specials, and Veg Meals to Mutton Dum Biryani, Seafood, and Tandoor Grills — every biryani is crafted in both rice varieties.</p>
              </article>
              <article className="story-chapter-card">
                <span className="story-chapter-num">FIND US IN AMBATTUR</span>
                <h3>Traditional Regional Chefs</h3>
                <p>Our chefs are traditional cooks hired from various regions, cooking daily in Ambattur Industrial Estate so a wholesome meal is never far from your desk.</p>
              </article>
            </div>
          </div>
        )}
      </section>
  )
  const menuSection = (
      <section className="menu-section" id="menu">
        <div className="menu-section-header reveal">
          <div className="menu-header-flex">
            <div>
              <h2>Signature Dishes &amp;<br/><em>House Specials.</em></h2>
              <p>Veg &amp; Non-Veg · Biryani and rice in both Seeraga Samba &amp; Basmati. Explore starters, tandoor grills, South Indian curries, coastal seafood, breads, desserts, and drinks.</p>
            </div>
            <button className="menu-card-btn" onClick={() => setMenuCardOpen(true)} aria-label="Open The Chennai Kitchenn Brochure">
              <FileText size={15}/>
              <span>View Brochure</span>
              <ArrowUpRight size={14}/>
            </button>
          </div>
          <div className="diet-legend">
            <span><span className="diet-mark veg"><i /></span> Vegetarian</span>
            <span><span className="diet-mark non-veg"><i /></span> Non-Vegetarian</span>
          </div>
        </div>
        <HorizontalSpecials gallery={gallery} onSelect={idx => { setLightboxList(gallery); setLightbox(idx) }} />
        <MenuShowcase items={SIGNATURE_DISHES} onReserve={() => jumpTo('reserve')} />
        <div className="food-foot">
          <span>FRESHLY COOKED TO ORDER</span>
          <button className="outline-button" onClick={() => jumpTo('reserve')}>Save your table <ArrowRight size={16}/></button>
        </div>
      </section>
  )
  const gallerySection = (
      <section className="gallery-showcase-section" id="gallery">
        <div className="gallery-showcase-header reveal">
          <span className="eyebrow"><span></span> VISUAL CHRONICLES</span>
          <h2>Behind the flames,<br/><em>at the table.</em></h2>
          <p>A visual glimpse into our kitchen craft — hand-layered dum biryanis, hot iron skillets, and shared feasts.</p>
        </div>

        <div className="gallery-cinematic-layout reveal">
          <button
            type="button"
            className="gallery-featured-video-card"
            onClick={() => {
              document.querySelectorAll('video').forEach(v => { if (!v.paused) v.pause() })
              setGalleryFilmOpen(true)
            }}
            aria-label="Play Vj AD featured video"
          >
            <img
              src={VJ_AD_VIDEO.posterUrl}
              alt=""
              aria-hidden="true"
              className="gv-thumb-blur"
            />
            <div className="gallery-film-scrim" aria-hidden="true" />
            <img
              src={VJ_AD_VIDEO.posterUrl}
              alt="Vj AD — The Chennai Kitchenn featured film thumbnail"
              className="gallery-film-still"
            />
            <span className="gallery-film-badge">{VJ_AD_VIDEO.eyebrow}</span>
            <span className="gallery-film-play" aria-hidden="true">
              <Play size={22} fill="currentColor" strokeWidth={1.6} style={{ marginLeft: '2px' }} />
            </span>
            <div className="gallery-film-caption">
              <strong>{VJ_AD_VIDEO.label}</strong>
              <span>Watch Film <ArrowUpRight size={14} aria-hidden="true" /></span>
            </div>
          </button>

          <div className="gallery-staggered-grid">
            {BEHIND_THE_FLAMES_ITEMS.map((item, i) => (
              <article
                className={`food-card gallery-stagger-card gallery-stagger-${i + 1} reveal`}
                style={{ '--d': `${i * 60}ms` }}
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={`View ${item.title}`}
                onClick={() => { setLightboxList(BEHIND_THE_FLAMES_ITEMS); setLightbox(i) }}
                onKeyDown={e => e.key === 'Enter' && (setLightboxList(BEHIND_THE_FLAMES_ITEMS), setLightbox(i))}
              >
                {item.media_type === 'video' ? (
                  <video src={item.image_url} aria-label={item.title} muted autoPlay loop playsInline preload="metadata"/>
                ) : (
                  <img src={item.image_url} alt={item.title} loading="lazy" onError={e => { e.currentTarget.style.opacity = 0 }}/>
                )}
                <div className="food-overlay"></div>
                <div className="food-card-caption">
                  <span>{item.category || 'From our kitchen'}</span>
                  <h3>{item.title}</h3>
                </div>
                <span className="food-index">{String(i + 1).padStart(2, '0')}</span>
              </article>
            ))}
          </div>
        </div>

        <CinematicVideoModal
          item={galleryFilmOpen ? VJ_AD_VIDEO : null}
          eyebrow="CINEMATIC GALLERY"
          onClose={() => setGalleryFilmOpen(false)}
        />

        <div className="gallery-showcase-footer">
          <span>“EVERY DISH HAS A STORY. EVERY TABLE HAS A MEMORY.”</span>
        </div>
      </section>
  )
  const quoteSection = (
      <section className="quote-band"><div className="quote-decoration">“</div><p className="reveal">The secret ingredient is always<br/><em>one more person at the table.</em></p><span className="reveal">— OUR KIND OF RECIPE</span></section>
  )
  const reviewsSection = (
    <section className="reviews-section" id="reviews">
      <div className="section-heading reveal">
        <div>
          <span className="eyebrow dark"><span></span> GOOGLE REVIEWS</span>
          <h2>Directly from<br/><em>our Customers.</em></h2>
        </div>
        <div className="reviews-heading-right">
          <p>Real stories, generous plates, and genuine feedback from our guests in Ambattur, Chennai.</p>
          <a className="text-link" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">
            See all Google Reviews <ArrowUpRight size={15}/>
          </a>
        </div>
      </div>
      <div className="reviews-marquee-wrap" aria-label="Sliding customer reviews">
        <div className="reviews-marquee-track">
          {[...reviews, ...reviews].map((r, i) => (
            <article className="review-card review-marquee-card" key={`${r.id}-${i}`}>
              <div className="review-stars" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} size={15} fill="currentColor" stroke="none" />
                ))}
              </div>
              <p className="review-comment">“{r.comment}”</p>
              <div className="review-meta">
                <div className="review-author">
                  <strong>{r.name}</strong>
                  <span>{r.location} · <small>{r.date}</small></span>
                </div>
                <span className="review-dish">{r.dish}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
  const reserveSection = (
      <section className="reserve-section" id="reserve">
        <div className="reserve-content reveal">
          <span className="eyebrow"><span></span> PULL UP A CHAIR</span>
          <h2>Save a place<br/><em>for you.</em></h2>
          <p className="reserve-intro">Tell us when you’re coming. We’ll set the table and be ready with something delicious.</p>

          {bookingState === 'sent' ? (
            <div className="booking-success-wrap">
              <div className="confetti-container" aria-hidden="true">
                {Array.from({ length: 28 }).map((_, i) => (
                  <span
                    key={i}
                    className="confetti-piece"
                    style={{
                      left: `${(i * 3.5 + Math.random() * 2)}%`,
                      backgroundColor: ['#dfb968', '#982018', '#16875b', '#f5eee7', '#efce88'][i % 5],
                      animationDelay: `${i * 0.08}s`,
                      animationDuration: `${2.2 + (i % 3) * 0.4}s`
                    }}
                  />
                ))}
              </div>
              <div className="stamp-container">
                <div className="table-stamp">
                  <span className="stamp-stars">★ ★ ★</span>
                  <span className="stamp-text">TABLE BOOKED</span>
                  <span className="stamp-brand">The Chennai Kitchenn</span>
                  <span className="stamp-status">CONFIRMED</span>
                </div>
              </div>
              <h3>We’re ready for you, {form.name || 'friend'}!</h3>
              <p className="success-summary">
                A table for <strong>{form.members} {form.members === '1' ? 'guest' : 'guests'}</strong> has been saved for <strong>{form.date}</strong> at <strong>{form.time}</strong>.
              </p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a className="gold-button" href={whatsappUrl(`Hello The Chennai Kitchenn! My booking for ${form.name} on ${form.date} at ${form.time} is placed.`)} target="_blank" rel="noreferrer">
                  Open in WhatsApp <ArrowUpRight size={16}/>
                </a>
                <button className="outline-button" onClick={() => { setBookingState(''); setForm({ name: '', date: '', time: '', members: '2', note: '' }) }}>
                  Book another table
                </button>
              </div>
            </div>
          ) : (
            <form className="booking-form" onSubmit={submitBooking}>
              <label>Your name
                <input name="name" value={form.name} onChange={updateForm} placeholder="What should we call you?" required maxLength="100"/>
              </label>

              <div className="form-row picker-row">
                <div className="picker-field" ref={dateFieldRef}>
                  <label htmlFor="reserve-date-btn">Date</label>
                  <div className={`picker-control ${dateOpen ? 'open' : ''}`}>
                    <button
                      id="reserve-date-btn"
                      type="button"
                      className={`picker-trigger ${!form.date ? 'placeholder' : ''}`}
                      onClick={() => { setDateOpen(o => !o); setTimeOpen(false) }}
                      aria-label="Select reservation date"
                      aria-expanded={dateOpen}
                      aria-haspopup="listbox"
                    >
                      <span>{DATE_OPTIONS.find(d => d.value === form.date)?.label || 'Select reservation date'}</span>
                      <ChevronDown size={15} className="picker-caret" />
                    </button>
                    <button
                      type="button"
                      className="picker-icon-btn"
                      onClick={() => { setDateOpen(o => !o); setTimeOpen(false) }}
                      aria-label="Open date options"
                      aria-expanded={dateOpen}
                    >
                      <Calendar size={18} />
                    </button>
                  </div>
                  {dateOpen && (
                    <div className="picker-dropdown" role="listbox" aria-label="Reservation date options">
                      {DATE_OPTIONS.map(d => {
                        const isSelected = form.date === d.value
                        return (
                          <button
                            key={d.value}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            className={`picker-option ${isSelected ? 'selected' : ''}`}
                            onClick={() => { setForm({ ...form, date: d.value }); setDateOpen(false) }}
                          >
                            <span>{d.label}</span>
                            {isSelected && <Check size={14} />}
                          </button>
                        )
                      })}
                    </div>
                  )}
                  {!form.date && <small className="picker-hint">* Please choose a date</small>}
                </div>

                <div className="picker-field" ref={timeFieldRef}>
                  <label htmlFor="reserve-time-btn">Time</label>
                  <div className={`picker-control ${timeOpen ? 'open' : ''}`}>
                    <button
                      id="reserve-time-btn"
                      type="button"
                      className={`picker-trigger ${!form.time ? 'placeholder' : ''}`}
                      onClick={() => { setTimeOpen(o => !o); setDateOpen(false) }}
                      aria-label="Select reservation time"
                      aria-expanded={timeOpen}
                      aria-haspopup="listbox"
                    >
                      <span>{form.time || 'Select preferred time'}</span>
                      <ChevronDown size={15} className="picker-caret" />
                    </button>
                    <button
                      type="button"
                      className="picker-icon-btn"
                      onClick={() => { setTimeOpen(o => !o); setDateOpen(false) }}
                      aria-label="Open time options"
                      aria-expanded={timeOpen}
                    >
                      <Clock3 size={18} />
                    </button>
                  </div>
                  {timeOpen && (
                    <div className="picker-dropdown time-dropdown" role="listbox" aria-label="Reservation time options">
                      <div className="time-slots-grid">
                        {TIME_SLOTS.map(t => {
                          const isSelected = form.time === t
                          return (
                            <button
                              key={t}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              className={`time-slot-chip ${isSelected ? 'selected' : ''}`}
                              onClick={() => { setForm({ ...form, time: t }); setTimeOpen(false) }}
                            >
                              {isSelected && <Check className="chip-check" size={13} strokeWidth={3} />}
                              <span>{t}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                  {!form.time && <small className="picker-hint">* Please choose a time slot</small>}
                </div>
              </div>

              <div className="booking-picker-group">
                <span className="booking-picker-label">Number of guests</span>
                <div className="guest-chips-row">
                  {GUEST_OPTIONS.map(g => {
                    const isSelected = form.members === g
                    return (
                      <button
                        key={g}
                        type="button"
                        className={`guest-chip ${isSelected ? 'selected' : ''}`}
                        onClick={() => setForm({ ...form, members: g })}
                      >
                        {g}
                      </button>
                    )
                  })}
                </div>
              </div>

              <label>Special note <span className="optional">(optional)</span>
                <input name="note" value={form.note} onChange={updateForm} placeholder="A birthday, window seat, extra spicy…" maxLength="500"/>
              </label>

              <button className="gold-button submit-button" type="submit" disabled={bookingState === 'sending' || !form.date || !form.time}>
                {bookingState === 'sending' ? 'Sending…' : 'Request your table'}<ArrowRight size={17}/>
              </button>
              {bookingState === 'offline' && <p className="form-message">WhatsApp is ready. Connect the backend to save reservations.</p>}
              {bookingState === 'error' && <p className="form-message">We couldn’t save your request, but you can still send it on WhatsApp.</p>}
            </form>
          )}

          <p className="reserve-whatsapp"><span className="wa-small"><WaIcon/></span> Your request opens in WhatsApp so our team can confirm your table.</p>
        </div>
      </section>
  )
  const socialSection = (
      <section className="social-section"><div className="reveal"><span className="eyebrow dark"><span></span> FIND US ONLINE</span><h2>Follow along,<br/><em>say hello.</em></h2></div><div className="social-row reveal">{socials.map(s => <a key={s.name} href={s.url} target="_blank" rel="noreferrer"><s.Icon size={20}/><span>{s.name}</span></a>)}</div></section>
  )
  const faqSection = (
      <section className="faq-section"><div className="faq-heading reveal"><span className="eyebrow"><span></span> GOOD TO KNOW</span><h2>A few little<br/><em>things you asked.</em></h2></div><div className="faq-list reveal">{faqs.map(([q, a], i) => <div className={`faq-item ${faqOpen === i ? 'expanded' : ''}`} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} aria-expanded={faqOpen === i}><span>{q}</span>{faqOpen === i ? <Minus size={17}/> : <Plus size={17}/>}</button><div className="faq-answer"><p>{a}</p></div></div>)}</div></section>
  )
  return <>
    <div className={`site-loading-screen ${!loading ? 'fade-out' : ''}`} aria-hidden={!loading}>
      <div className="loader-center">
        <div className="loader-plate-wrap">
          <svg className="loader-plate-svg" viewBox="0 0 100 100">
            <circle className="plate-base" cx="50" cy="50" r="42" />
            <circle className="plate-glow" cx="50" cy="50" r="42" />
          </svg>
          <img className="loader-logo" src="/logo.jpg" alt="The Chennai Kitchenn" />
        </div>
        <h2 className="loader-brand">The Chennai Kitchenn</h2>
        <div className="loader-bar-wrap"><div className="loader-bar-fill"></div></div>
        <span className="loader-hint">PREPARING THE DUM & SPICES</span>
      </div>
    </div>
    <div className="scroll-progress" aria-hidden="true"></div>
    <div className="site-top-wrap">
      <header className="site-header"><a className="brand" href={HASH ? '#home' : '/'} onClick={e => { e.preventDefault(); goTo('home') }} aria-label="The Chennai Kitchenn home"><img className="brand-logo" src="/logo.jpg" alt="The Chennai Kitchenn — Authentic non-veg cuisine"/><span className="brand-text">The Chennai Kitchenn</span></a>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>{[['home', 'Home'], ['about', 'About'], ['menu', 'Menu'], ['gallery', 'Gallery'], ['contact', 'Contact']].map(([r, label]) => <button key={r} className={page === r ? 'active' : ''} onClick={() => { goTo(r === 'about' ? 'story' : r === 'contact' ? 'reserve' : r); setMenuOpen(false) }}>{label}</button>)}<button className="nav-book-btn" onClick={() => { goTo('reserve'); setMenuOpen(false) }}>Book a table ↗</button></nav>
        <button ref={reserveBtnRef} className="header-reserve" onClick={() => goTo('reserve')}>Book a table <ArrowUpRight size={15}/></button><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>
    </div>

    <main key={page} className="page page-transition">
      {page === 'home' && <>{heroSection}{openingSection}{introSection}{menuSection}{gallerySection}{guestVideoSection}{reviewsSection}{reserveSection}{visitSection}</>}
      {page === 'about' && <>{introSection}{quoteSection}{reviewsSection}</>}
      {page === 'menu' && <>{menuSection}</>}
      {page === 'gallery' && <>{gallerySection}</>}
      {page === 'contact' && <>{reserveSection}{socialSection}{faqSection}</>}
    </main>

    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand-wrap">
          <a className="footer-brand-link" href={HASH ? '#home' : '/'} onClick={e => { e.preventDefault(); goTo('home') }} aria-label="The Chennai Kitchenn home">
            <img className="footer-logo-img" src="/logo.jpg" alt="The Chennai Kitchenn — Authentic non-veg cuisine"/>
            <span className="footer-brand-name">The Chennai Kitchenn</span>
          </a>
          <p className="footer-tagline">Authentic home-style food of Chennai.<br/>Veg &amp; Non-Veg · Seeraga Samba &amp; Basmati.</p>
        </div>
        <div className="footer-info-col">
          <span className="footer-col-title">Visit Us</span>
          <p className="footer-address-text">Ambattur Industrial Estate,<br/>Sai Nagar, MTH Road, Chennai 600058</p>
        </div>
        <div className="footer-links-col">
          <span className="footer-col-title">Connect</span>
          <div className="footer-links">
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={14}/></a>
            <a href={`tel:+${CONTACT_PHONE_RAW}`}>Call {CONTACT_PHONE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <div className="footer-social-icons">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={20}/></a>
            <a href="https://youtube.com/@thechennaikitchen" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={20}/></a>
            <a href="https://facebook.com/thechennaikitchen" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={20}/></a>
            <a href="https://x.com/thechennaikitchen" target="_blank" rel="noreferrer" aria-label="X (Twitter)"><XIcon size={20}/></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 THE CHENNAI KITCHENN</span>
        <span>MADE WITH A LITTLE EXTRA GHEE</span>
        <div className="footer-bottom-actions">
          <button className="footer-admin-btn" onClick={() => go('admin')}>Admin sign in</button>
          <a href="#top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>

    <a className="whatsapp-float" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Contact us on WhatsApp"><span className="wa-pulse"></span><WaIcon/><span>Chat with us</span></a>

    {lightbox >= 0 && lightboxList[lightbox] && <div className="lightbox" role="dialog" aria-modal="true" onClick={e => { if (e.target === e.currentTarget) setLightbox(-1) }}><button className="lb-close" onClick={() => setLightbox(-1)} aria-label="Close"><X size={22}/></button><button className="lb-nav lb-prev" onClick={() => stepLightbox(-1)} aria-label="Previous"><ArrowRight size={22}/></button>{lightboxList[lightbox].media_type === 'video' ? <video key={lightbox} src={lightboxList[lightbox].image_url} controls autoPlay loop playsInline/> : <img key={lightbox} src={lightboxList[lightbox].image_url} alt={lightboxList[lightbox].title}/>}<button className="lb-nav lb-next" onClick={() => stepLightbox(1)} aria-label="Next"><ArrowRight size={22}/></button><p><span>{lightboxList[lightbox].category}</span>{lightboxList[lightbox].title}<em>{lightbox + 1} / {lightboxList.length}</em></p></div>}
    {menuCardOpen && (
      <div className="offer-backdrop" onClick={() => setMenuCardOpen(false)}>
        <div className="menu-card-pop brochure-pop" role="dialog" aria-modal="true" aria-label="The Chennai Kitchenn Brochure" onClick={e => e.stopPropagation()}>
          <button className="poster-close" onClick={() => setMenuCardOpen(false)} aria-label="Close brochure"><X size={20}/></button>
          <div className="brochure-bar">
            <div>
              <span className="eyebrow" style={{ marginBottom: '4px' }}><span></span> OFFICIAL BROCHURE</span>
              <h3>The Chennai Kitchenn — Brochure &amp; Menu</h3>
            </div>
            <div className="brochure-actions">
              <a className="brochure-action-btn" href="/the-chennai-kitchenn-brochure.pdf" target="_blank" rel="noreferrer">
                Open in New Tab <ArrowUpRight size={14}/>
              </a>
              <a className="brochure-action-btn primary" href="/the-chennai-kitchenn-brochure.pdf" download="The-Chennai-Kitchenn-Brochure.pdf">
                <Download size={14}/> Download PDF
              </a>
            </div>
          </div>
          <div className="brochure-viewer-wrap">
            <iframe
              title="The Chennai Kitchenn Brochure PDF"
              src="/the-chennai-kitchenn-brochure.pdf#view=FitH"
              className="brochure-iframe"
            />
          </div>
        </div>
      </div>
    )}
  </>
}

const rootElement = document.getElementById('root')
const root = rootElement._reactRoot || (rootElement._reactRoot = createRoot(rootElement))
root.render(<App />)
