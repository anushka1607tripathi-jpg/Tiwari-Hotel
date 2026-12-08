import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  Gift,
  HeartHandshake,
  Loader2,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquareQuote,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  GIFTING_IMAGE,
  HERO_IMAGE,
  MENU_CATEGORIES,
  SHOP_INFO,
  SWEETS_MENU,
  SweetCategory,
  SweetItem,
} from './data/sweets';
import { ProductPhoto } from './components/ProductPhoto';
import { CornerMandalaMotif, DecorativeDivider } from './components/IndianMotif';

interface CartEntry {
  item: SweetItem;
  quantity: number;
}

type OrderType =
  | 'Regular Box'
  | 'Prasad & Puja'
  | 'Festival Gift'
  | 'Wedding Bulk Order'
  | 'Corporate / Bulk Inquiry';

interface SubmittedInquiry {
  referenceId: string;
  name: string;
  phone: string;
  orderType: OrderType;
  itemsSummary: string;
  message: string;
  totalAmount: number;
}

const CART_STORAGE_KEY = 'tiwari_hotel_inquiry_cart_v1';

const formatINR = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN')}`;
};

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  // Menu filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SweetCategory>('All');

  // UI Overlays
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Inquiry Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('Regular Box');
  const [customItemsText, setCustomItemsText] = useState('');
  const [isItemsEditedManually, setIsItemsEditedManually] = useState(false);
  const [customerMessage, setCustomerMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsMobileNavOpen(false);
        setLightboxImage(null);
        setSubmittedInquiry(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const popularSweets = useMemo(() => {
    return SWEETS_MENU.filter((sweet) => sweet.isPopular);
  }, []);

  const cartEntries: CartEntry[] = useMemo(() => {
    return SWEETS_MENU.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
      item,
      quantity: cart[item.id],
    }));
  }, [cart]);

  const totalPackCount = useMemo(() => {
    return cartEntries.reduce((sum, entry) => sum + entry.quantity, 0);
  }, [cartEntries]);

  const cartSubtotal = useMemo(() => {
    return cartEntries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  }, [cartEntries]);

  const generatedCartSummary = useMemo(() => {
    if (cartEntries.length === 0) return '';
    const lines = cartEntries.map(
      ({ item, quantity }) =>
        `• ${item.name} (${item.weight}) × ${quantity} = ${formatINR(item.price * quantity)}`
    );
    lines.push(`Estimated Total: ${formatINR(cartSubtotal)}`);
    return lines.join('\n');
  }, [cartEntries, cartSubtotal]);

  useEffect(() => {
    if (!isItemsEditedManually) {
      setCustomItemsText(generatedCartSummary);
    }
  }, [generatedCartSummary, isItemsEditedManually]);

  const filteredSweets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SWEETS_MENU.filter((sweet) => {
      const matchesCategory =
        selectedCategory === 'All' || sweet.categories.includes(selectedCategory);
      const matchesSearch =
        query === '' ||
        sweet.name.toLowerCase().includes(query) ||
        sweet.description.toLowerCase().includes(query) ||
        sweet.primaryCategory.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const addToCart = (sweet: SweetItem) => {
    setCart((prev) => ({
      ...prev,
      [sweet.id]: (prev[sweet.id] ?? 0) + 1,
    }));
    setIsItemsEditedManually(false);
    setToastMessage(`Added ${sweet.name} (${sweet.weight}) to your inquiry cart`);
  };

  const updateQuantity = (sweetId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[sweetId] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[sweetId];
        return copy;
      }
      return { ...prev, [sweetId]: nextQty };
    });
    setIsItemsEditedManually(false);
  };

  const clearCart = () => {
    setCart({});
    setIsItemsEditedManually(false);
  };

  const buildWhatsAppUrl = (extraContext?: {
    name?: string;
    phone?: string;
    type?: string;
    items?: string;
    message?: string;
    giftingPreset?: boolean;
  }) => {
    const lines: string[] = [
      'Namaste Tiwari Hotel (Bada Fuhara, Jabalpur)!',
    ];

    if (extraContext?.giftingPreset) {
      lines.push('I would like to enquire about Festive Gift Boxes / Bulk Mithai Orders.');
    } else {
      lines.push('I would like to send a mithai order inquiry:');
    }

    if (extraContext?.name) {
      lines.push('', `Name: ${extraContext.name}`);
    }
    if (extraContext?.phone) {
      lines.push(`Phone: ${extraContext.phone}`);
    }
    if (extraContext?.type) {
      lines.push(`Order Type: ${extraContext.type}`);
    }

    const itemsBlock = extraContext?.items?.trim() || generatedCartSummary;
    if (itemsBlock && !extraContext?.giftingPreset) {
      lines.push('', 'Selected Sweets:', itemsBlock);
    } else if (!extraContext?.giftingPreset) {
      lines.push('', 'Please share today’s fresh mithai availability.');
    }

    if (extraContext?.message?.trim()) {
      lines.push('', `Note: ${extraContext.message.trim()}`);
    }

    return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleProceedToInquiry = (presetOrderType?: OrderType) => {
    if (presetOrderType) {
      setOrderType(presetOrderType);
    }
    setIsCartOpen(false);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = customerName.trim();
    const digitsOnly = customerPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name (at least 2 characters).');
      return;
    }

    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit phone number so we can call or WhatsApp you back.');
      return;
    }

    setIsSubmitting(true);

    window.setTimeout(() => {
      const refNumber = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;
      const itemsSummary =
        customItemsText.trim() ||
        (cartEntries.length > 0
          ? generatedCartSummary
          : 'General Mithai / Custom Packaging Inquiry');

      setIsSubmitting(false);
      setSubmittedInquiry({
        referenceId: refNumber,
        name: trimmedName,
        phone: customerPhone.trim(),
        orderType,
        itemsSummary,
        message: customerMessage.trim(),
        totalAmount: cartSubtotal,
      });
    }, 350);
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Sweets Menu', href: '#menu' },
    { label: 'About Us', href: '#about' },
    { label: 'Gifting', href: '#gifting' },
    { label: 'Contact', href: '#contact' },
  ];

  const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Signature Bestsellers', href: '#bestsellers' },
    { label: 'Full Sweets Menu', href: '#menu' },
    { label: 'About Us', href: '#about' },
    { label: 'Festive Gifting', href: '#gifting' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact & Directions', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F1E5] text-[#705B4B] flex flex-col">
      {/* Slim Soft Announcement Strip */}
      <div className="bg-[#F8F1E5] text-[#705B4B] border-b border-[#D5C1A5]/70">
        <div className="max-w-[1200px] mx-auto px-4 py-2 text-center text-xs tracking-wide">
          Pure Desi Ghee Mithai <span className="mx-1.5 opacity-55" aria-hidden="true">·</span> Daily 9:00 AM to Midnight{' '}
          <span className="hidden sm:inline">
            <span className="mx-1.5 opacity-55" aria-hidden="true">·</span> Bada Fuhara, In Front of Hanuman Mandir, Jabalpur
          </span>
        </div>
      </div>

      {/* Sticky Navigation Bar — Pastel Pistachio (#A9BFA0) with Mocha Brown (#705B4B) Text */}
      <header className="sticky top-0 z-40 bg-[#A9BFA0] border-b border-[#D5C1A5] text-[#705B4B] shadow-xs">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand Identity */}
          <a
            href="#home"
            className="flex flex-col leading-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#705B4B]"
          >
            <span className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#705B4B]">
              {SHOP_INFO.name}
            </span>
            <span className="text-[11px] font-semibold tracking-wider text-[#705B4B]/85">
              {SHOP_INFO.subtitle}
            </span>
          </a>

          {/* Zone 2: Navigation Links (Lato Semibold/Bold in Mocha Brown) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-semibold text-[#705B4B]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap shrink-0 py-1.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#705B4B] hover:after:w-full after:transition-all after:duration-200 transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#705B4B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Mocha Brown Order Cart Button & Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#705B4B] hover:bg-[#5e4c3e] text-[#F8F1E5] text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F1E5]"
              aria-label={`Open Order Cart (${totalPackCount} items)`}
            >
              <ShoppingBag className="w-4 h-4 text-[#F3DFA0]" aria-hidden="true" />
              <span>Order Cart</span>
              <span className="tabular-nums text-[#F3DFA0]">
                ({totalPackCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileNavOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#705B4B]/35 text-[#705B4B] hover:bg-[#F8F1E5]/30 cursor-pointer"
              aria-label={isMobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileNavOpen}
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileNavOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[#705B4B]/15 bg-[#9BB392] px-4 py-3 flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileNavOpen(false)}
                className="px-3 py-2.5 rounded-md text-sm font-semibold text-[#705B4B] hover:bg-[#F8F1E5]/45"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section — Butter Yellow (#F3DFA0) with Warm Mocha Brown Typography */}
        <section
          id="home"
          className="relative overflow-hidden bg-[#F3DFA0] text-[#705B4B] border-b border-[#D5C1A5]"
        >
          {/* Delicate Indian-inspired corner motif */}
          <CornerMandalaMotif className="absolute top-0 right-0 w-72 h-72 opacity-75" />

          <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 flex flex-col justify-center animate-fade-up">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#705B4B]/85 mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#A9BFA0] border border-[#705B4B]/30" aria-hidden="true" />
                  <span>Bada Fuhara · In Front of Hanuman Mandir · Jabalpur</span>
                </div>

                <h1
                  className="font-display font-bold text-[#705B4B] leading-[1.08] tracking-tight mb-5"
                  style={{
                    fontSize: 'clamp(2.5rem, 4.4vw, 3.85rem)',
                    textWrap: 'balance',
                  }}
                >
                  A Boutique Taste of Tradition &amp; Celebration.
                </h1>

                <p className="text-base sm:text-[17px] leading-relaxed text-[#705B4B]/90 max-w-xl mb-6">
                  Welcome to Tiwari Hotel at Bada Fuhara, Jabalpur—crafting pure desi ghee Indian mithai fresh every morning for temple prasad, family moments, and festive gifting until midnight.
                </p>

                <div className="flex items-center gap-4 text-xs sm:text-sm text-[#705B4B]/85 mb-8 pb-6 border-b border-[#D5C1A5] max-w-md">
                  <span>Pure Desi Ghee</span>
                  <span aria-hidden="true">·</span>
                  <span>Open Daily 9:00 AM – 12:00 AM</span>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#705B4B] hover:bg-[#5e4c3e] text-[#F8F1E5] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#705B4B]"
                  >
                    Explore Menu
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#A9BFA0] hover:bg-[#97b08d] text-[#705B4B] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 border border-[#705B4B]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#705B4B]"
                  >
                    Order Now
                  </a>
                </div>
              </div>

              {/* Right Assorted Indian Sweets Photograph */}
              <div className="lg:col-span-6">
                <div className="h-full min-h-[320px] sm:min-h-[380px] lg:min-h-[430px] rounded-xl overflow-hidden border border-[#D5C1A5] bg-[#F8F1E5] shadow-sm flex flex-col">
                  <div className="relative flex-1 min-h-[250px]">
                    <img
                      src={HERO_IMAGE.src}
                      alt={HERO_IMAGE.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover lg:absolute lg:inset-0"
                    />
                  </div>
                  <div className="px-5 py-4 bg-[#F8F1E5] border-t border-[#D5C1A5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#705B4B]/80">
                        Handcrafted Daily · Pure Desi Ghee
                      </p>
                      <p className="font-serif text-lg sm:text-xl font-semibold text-[#705B4B]">
                        Signature Burfis, Laddus &amp; Mawa Delicacies
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#705B4B] bg-[#EAE0CC] px-2.5 py-1 rounded-md self-start sm:self-center whitespace-nowrap">
                      500 g Packs
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature Sweets / Bestsellers Section — Soft Sage (#D8E3D0) */}
        <section
          id="bestsellers"
          className="py-16 lg:py-22 bg-[#D8E3D0] border-b border-[#D5C1A5]/80"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#705B4B]/85 uppercase mb-2">
                  Signature Selection &amp; Bestsellers
                </p>
                <h2
                  className="font-display text-3xl sm:text-[42px] font-bold text-[#705B4B] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Jabalpur’s Favourite Mithai
                </h2>
              </div>
              <a
                href="#menu"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#A9BFA0] hover:bg-[#97b08d] text-[#705B4B] text-sm font-semibold border border-[#705B4B]/15 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                View Full Menu
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularSweets.map((sweet) => {
                const qtyInCart = cart[sweet.id] ?? 0;
                return (
                  <article
                    key={sweet.id}
                    className="group flex flex-col rounded-xl bg-[#F8F1E5] border border-[#D5C1A5] overflow-hidden shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <ProductPhoto
                      src={sweet.imageSrc}
                      alt={sweet.imageAlt}
                      visualKey={sweet.visualKey}
                      name={sweet.name}
                      objectPosition={sweet.imagePosition}
                    />

                    <div className="flex-1 p-5 flex flex-col">
                      <div className="flex items-center gap-2 text-xs text-[#705B4B]/80 font-semibold mb-1">
                        <span>Bestseller</span>
                        <span aria-hidden="true">·</span>
                        <span>{sweet.weight}</span>
                      </div>

                      <h3 className="font-serif text-[22px] font-semibold text-[#705B4B] mb-1.5 leading-snug">
                        {sweet.name}
                      </h3>

                      <p className="text-xs sm:text-sm leading-relaxed text-[#705B4B]/85 mb-5 flex-1">
                        {sweet.description}
                      </p>

                      <div className="pt-4 border-t border-[#D5C1A5]/70 flex items-center justify-between gap-2">
                        <div>
                          <span className="block text-[11px] text-[#705B4B]/75">
                            {sweet.weight} Pack
                          </span>
                          <span className="font-serif text-2xl font-bold text-[#705B4B] tabular-nums">
                            {formatINR(sweet.price)}
                          </span>
                        </div>

                        {qtyInCart === 0 ? (
                          <button
                            type="button"
                            onClick={() => addToCart(sweet)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#A9BFA0] hover:bg-[#97b08d] text-[#705B4B] text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#705B4B]"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Add to Cart</span>
                          </button>
                        ) : (
                          <div
                            className="inline-flex items-center rounded-lg border border-[#D5C1A5] bg-[#D8E3D0]/55 overflow-hidden"
                            aria-label={`${sweet.name} quantity in cart`}
                          >
                            <button
                              type="button"
                              onClick={() => updateQuantity(sweet.id, -1)}
                              className="w-8 h-8 flex items-center justify-center text-[#705B4B] hover:bg-[#D8E3D0] cursor-pointer"
                              aria-label={`Decrease ${sweet.name} quantity`}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2 text-xs font-semibold text-[#705B4B] tabular-nums">
                              {qtyInCart}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(sweet.id, 1)}
                              className="w-8 h-8 flex items-center justify-center text-[#705B4B] hover:bg-[#D8E3D0] cursor-pointer"
                              aria-label={`Increase ${sweet.name} quantity`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Full Interactive Sweets Menu — Vanilla Cream (#F8F1E5) */}
        <section id="menu" className="py-16 lg:py-22 bg-[#F8F1E5] border-b border-[#D5C1A5]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#705B4B]/80 uppercase mb-2">
                  Complete Mithai Catalogue
                </p>
                <h2
                  className="font-display text-3xl sm:text-[42px] font-bold text-[#705B4B] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Our Traditional Sweets Menu
                </h2>
              </div>
              <p className="text-sm text-[#705B4B]/85 max-w-md">
                All prices listed below are for standard <strong className="font-bold text-[#705B4B]">500 g</strong> packs. Search by sweet name or filter by category to build your order inquiry.
              </p>
            </div>

            {/* Search Bar & Soft Sage Category Filter Tabs */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#D5C1A5]/80">
              <div
                role="tablist"
                aria-label="Filter sweets by category"
                className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#D8E3D0]/75 border border-[#D5C1A5]"
              >
                {MENU_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#705B4B] ${
                        active
                          ? 'bg-[#705B4B] text-[#F8F1E5]'
                          : 'text-[#705B4B] hover:bg-[#F8F1E5]/85'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-80 shrink-0">
                <Search
                  className="w-4 h-4 text-[#705B4B]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Kaju, Laddu, Khoya..."
                  aria-label="Search sweets menu"
                  className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#FCF9F3] border border-[#D5C1A5] text-sm text-[#705B4B] placeholder:text-[#705B4B]/50 focus:outline-none focus:border-[#705B4B] focus:ring-2 focus:ring-[#A9BFA0]/45"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#705B4B]/75 hover:text-[#705B4B] cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {filteredSweets.length === 0 ? (
              <div className="py-14 px-6 text-center rounded-xl bg-[#D8E3D0]/45 border border-[#D5C1A5]">
                <p className="font-display text-2xl font-bold text-[#705B4B] mb-2">
                  No sweets matched “{searchQuery}”
                </p>
                <p className="text-sm text-[#705B4B]/85 mb-5">
                  Clear your search or switch back to All categories to view all 11 freshly prepared sweets.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#705B4B] text-[#F8F1E5] text-sm font-semibold hover:bg-[#5e4c3e] transition-colors cursor-pointer"
                >
                  Show All Sweets
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredSweets.map((sweet) => {
                  const qtyInCart = cart[sweet.id] ?? 0;
                  return (
                    <article
                      key={sweet.id}
                      className="group flex flex-col rounded-xl bg-[#FCF9F3] border border-[#D5C1A5] overflow-hidden shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                    >
                      <ProductPhoto
                        src={sweet.imageSrc}
                        alt={sweet.imageAlt}
                        visualKey={sweet.visualKey}
                        name={sweet.name}
                        objectPosition={sweet.imagePosition}
                      />

                      <div className="flex-1 p-5 flex flex-col">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#705B4B]/80 mb-1">
                          <span>{sweet.primaryCategory}</span>
                          <span aria-hidden="true">·</span>
                          <span>{sweet.weight} Pack</span>
                        </div>

                        <h3 className="font-serif text-2xl font-semibold text-[#705B4B] mb-1.5 leading-snug">
                          {sweet.name}
                        </h3>

                        <p className="text-xs sm:text-sm leading-relaxed text-[#705B4B]/85 mb-5 flex-1">
                          {sweet.description}
                        </p>

                        <div className="pt-4 border-t border-[#D5C1A5]/70 flex items-center justify-between gap-3">
                          <div>
                            <span className="block text-[11px] text-[#705B4B]/75">
                              Standard {sweet.weight}
                            </span>
                            <span className="font-serif text-2xl font-bold text-[#705B4B] tabular-nums">
                              {formatINR(sweet.price)}
                            </span>
                          </div>

                          {qtyInCart === 0 ? (
                            <button
                              type="button"
                              onClick={() => addToCart(sweet)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#705B4B] hover:bg-[#5e4c3e] text-[#F8F1E5] text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#705B4B]"
                            >
                              <Plus className="w-4 h-4" aria-hidden="true" />
                              <span>Add to Cart</span>
                            </button>
                          ) : (
                            <div
                              className="inline-flex items-center rounded-lg border border-[#D5C1A5] bg-[#D8E3D0]/55 overflow-hidden"
                              aria-label={`${sweet.name} quantity in cart`}
                            >
                              <button
                                type="button"
                                onClick={() => updateQuantity(sweet.id, -1)}
                                className="w-9 h-9 flex items-center justify-center text-[#705B4B] hover:bg-[#D8E3D0] transition-colors cursor-pointer"
                                aria-label={`Decrease ${sweet.name} quantity`}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-sm font-semibold text-[#705B4B] tabular-nums">
                                {qtyInCart}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(sweet.id, 1)}
                                className="w-9 h-9 flex items-center justify-center text-[#705B4B] hover:bg-[#D8E3D0] transition-colors cursor-pointer"
                                aria-label={`Increase ${sweet.name} quantity`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* About Us — Soft Sage (#D8E3D0), Clean Editorial Brand Story (No Photo) */}
        <section id="about" className="py-16 lg:py-22 bg-[#D8E3D0] border-b border-[#D5C1A5]/80">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#705B4B]/80 uppercase mb-2">
              Our Story &amp; Kitchen
            </p>
            <h2
              className="font-display text-3xl sm:text-[42px] font-bold text-[#705B4B] leading-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              More Than Mithai. A Tradition of Togetherness.
            </h2>

            <DecorativeDivider className="mb-8" />

            <div className="space-y-5 text-base sm:text-[17px] leading-relaxed text-[#705B4B]/90 max-w-2xl mx-auto mb-10">
              <p>
                Located in the lively centre of <strong className="font-bold text-[#705B4B]">Bada Fuhara, right in front of Hanuman Mandir in Jabalpur</strong>, Tiwari Hotel is a trusted destination for authentic Indian sweets prepared fresh each day.
              </p>
              <p>
                Our focus remains rooted in honest ingredients and time-tested halwai craft—slow-simmered fresh milk khoya, aromatic cardamom, saffron, and pure desi ghee. Whether you are visiting for temple prasad, picking up late-night family favourites before midnight, or celebrating festivals and weddings across Madhya Pradesh, every tray is crafted to bring people together.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
              <div className="p-5 rounded-xl bg-[#F8F1E5] border border-[#D5C1A5]">
                <p className="font-serif font-semibold text-2xl text-[#705B4B]">9:00 AM – 12:00 AM</p>
                <p className="text-xs text-[#705B4B]/80 mt-1">Fresh counter open daily</p>
              </div>
              <div className="p-5 rounded-xl bg-[#F8F1E5] border border-[#D5C1A5]">
                <p className="font-serif font-semibold text-2xl text-[#705B4B]">Bada Fuhara</p>
                <p className="text-xs text-[#705B4B]/80 mt-1">In Front of Hanuman Mandir, Jabalpur</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Tiwari Hotel? — Vanilla Cream (#F8F1E5) */}
        <section
          aria-labelledby="why-choose-heading"
          className="py-16 lg:py-20 bg-[#F8F1E5] border-b border-[#D5C1A5]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-semibold tracking-widest text-[#705B4B]/80 uppercase mb-2">
                Our Craft &amp; Promise
              </p>
              <h2
                id="why-choose-heading"
                className="font-display text-3xl sm:text-[42px] font-bold text-[#705B4B]"
                style={{ textWrap: 'balance' }}
              >
                Why Choose Tiwari Hotel?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-xl bg-[#FCF9F3] border border-[#D5C1A5] shadow-xs">
                <div className="w-10 h-10 rounded-lg bg-[#D8E3D0] flex items-center justify-center mb-4">
                  <Sparkles className="w-5 h-5 text-[#705B4B]" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#705B4B] mb-2 leading-snug">
                  Freshly Prepared Every Day
                </h3>
                <p className="text-sm leading-relaxed text-[#705B4B]/85">
                  Daily kitchen batches keep our barfis, laddus, and pedas soft and flavourful from morning till midnight.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#FCF9F3] border border-[#D5C1A5] shadow-xs">
                <div className="w-10 h-10 rounded-lg bg-[#EAE0CC] flex items-center justify-center mb-4">
                  <Flame className="w-5 h-5 text-[#705B4B]" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#705B4B] mb-2 leading-snug">
                  Pure Desi Ghee
                </h3>
                <p className="text-sm leading-relaxed text-[#705B4B]/85">
                  Rich aroma and unmistakable richness crafted with pure desi ghee and quality dry fruits.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#FCF9F3] border border-[#D5C1A5] shadow-xs">
                <div className="w-10 h-10 rounded-lg bg-[#D8E3D0] flex items-center justify-center mb-4">
                  <Award className="w-5 h-5 text-[#705B4B]" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#705B4B] mb-2 leading-snug">
                  Traditional Indian Sweets
                </h3>
                <p className="text-sm leading-relaxed text-[#705B4B]/85">
                  Beloved classics including Khoya Burfi, Motichoor Laddu, Kaju Burfi, Milk Cake, and Kala Jamun.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#FCF9F3] border border-[#D5C1A5] shadow-xs">
                <div className="w-10 h-10 rounded-lg bg-[#EAE0CC] flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5 text-[#705B4B]" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#705B4B] mb-2 leading-snug">
                  Convenient Bada Fuhara Location
                </h3>
                <p className="text-sm leading-relaxed text-[#705B4B]/85">
                  Easy to locate right in front of Hanuman Mandir in the heart of Jabalpur, open all days.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Secondary Promotional Section: Festive Gifting — Champagne Sand (#EAE0CC) */}
        <section
          id="gifting"
          className="relative overflow-hidden py-16 lg:py-22 bg-[#EAE0CC] border-b border-[#D5C1A5]"
        >
          <CornerMandalaMotif className="absolute bottom-0 right-0 w-72 h-72 opacity-65 rotate-90" />

          <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#705B4B]/85 uppercase mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#A9BFA0]" aria-hidden="true" />
                  <span>Festive Hampers &amp; Celebrations</span>
                </div>
                <h2
                  className="font-display text-3xl sm:text-[42px] font-bold text-[#705B4B] leading-tight mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  Make Every Celebration Sweeter.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#705B4B]/90 mb-6">
                  From auspicious Hanuman Mandir pujas and family festivals to weddings and corporate occasions in Jabalpur, connect with our counter directly for tailored assortments and timely preparation.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-sm text-[#705B4B]">
                  <li className="flex items-center gap-2.5">
                    <Gift className="w-4 h-4 text-[#705B4B] shrink-0" aria-hidden="true" />
                    <span>Assorted Mithai Gift Boxes</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#705B4B] shrink-0" aria-hidden="true" />
                    <span>Festive Sweet Hampers</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <PackageCheck className="w-4 h-4 text-[#705B4B] shrink-0" aria-hidden="true" />
                    <span>Family Packs</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <HeartHandshake className="w-4 h-4 text-[#705B4B] shrink-0" aria-hidden="true" />
                    <span>Custom Packaging Enquiries</span>
                  </li>
                  <li className="flex items-center gap-2.5 sm:col-span-2">
                    <Award className="w-4 h-4 text-[#705B4B] shrink-0" aria-hidden="true" />
                    <span>Bulk &amp; Corporate Orders</span>
                  </li>
                </ul>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={buildWhatsAppUrl({ giftingPreset: true })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#705B4B] hover:bg-[#5e4c3e] text-[#F8F1E5] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 text-[#F3DFA0]" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleProceedToInquiry('Festival Gift')}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#A9BFA0] hover:bg-[#97b08d] text-[#705B4B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border border-[#705B4B]/15"
                  >
                    Request Custom Quote
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] sm:min-h-[350px] lg:min-h-[390px] rounded-xl overflow-hidden border border-[#D5C1A5] bg-[#F8F1E5] shadow-sm">
                  <img
                    src={GIFTING_IMAGE.src}
                    alt={GIFTING_IMAGE.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section — Vanilla Cream (#F8F1E5) */}
        <section id="gallery" className="py-16 lg:py-22 bg-[#F8F1E5] border-b border-[#D5C1A5]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-widest text-[#705B4B]/80 uppercase mb-2">
                Our Shop &amp; Craft
              </p>
              <h2
                className="font-display text-3xl sm:text-[42px] font-bold text-[#705B4B] mb-3"
                style={{ textWrap: 'balance' }}
              >
                Inside Tiwari Hotel &amp; Mithai Showcase
              </h2>
              <p className="text-sm sm:text-base text-[#705B4B]/85">
                Explore actual photographs of our Bada Fuhara counter alongside our freshly prepared mithai varieties, kitchen preparation, and festive gift assortments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {GALLERY_ITEMS.map((photo) => (
                <figure
                  key={photo.id}
                  className="group rounded-xl overflow-hidden bg-[#FCF9F3] border border-[#D5C1A5] flex flex-col shadow-xs hover:shadow-sm transition-shadow"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxImage(photo)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F1E5] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#705B4B]"
                    aria-label={`View larger photo: ${photo.title}`}
                  >
                    <img
                      id={photo.id}
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                    />
                    <span
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#705B4B]/90 text-[#F8F1E5] text-xs font-semibold opacity-95 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      <ZoomIn className="w-3.5 h-3.5 text-[#F3DFA0]" />
                      <span>View</span>
                    </span>
                  </button>
                  <figcaption className="p-5 flex-1 flex flex-col">
                    <p className="text-xs font-semibold text-[#705B4B]/75 mb-1">
                      {photo.category}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#705B4B] mb-1">
                      {photo.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#705B4B]/85 leading-relaxed">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Customer Testimonials — Soft Sage (#D8E3D0) with Champagne Sand Highlights */}
        <section
          aria-labelledby="testimonials-heading"
          className="py-16 lg:py-22 bg-[#D8E3D0] border-b border-[#D5C1A5]/80"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest text-[#705B4B]/80 uppercase mb-2">
                  Patron Feedback
                </p>
                <h2
                  id="testimonials-heading"
                  className="font-display text-3xl sm:text-[42px] font-bold text-[#705B4B] mb-2"
                  style={{ textWrap: 'balance' }}
                >
                  Sweet Words from Our Customers.
                </h2>
                <p className="text-sm sm:text-base text-[#705B4B]/85">
                  Visited our Bada Fuhara counter recently? Share your honest feedback on our sweets, temple prasad boxes, or festive orders—verified patron reviews appear here.
                </p>
              </div>

              <a
                href={buildWhatsAppUrl({
                  message: 'I would like to share my feedback on Tiwari Hotel mithai:',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#705B4B] hover:bg-[#5e4c3e] text-[#F8F1E5] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <MessageSquareQuote className="w-4 h-4 text-[#F3DFA0]" aria-hidden="true" />
                <span>Share Your Experience</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  slotTitle: 'Verified Shop Visit Review',
                  promptText:
                    'Have you picked up fresh Khoya Burfi or Motichoor Laddu near Hanuman Mandir? Your review will be featured here once shared.',
                },
                {
                  slotTitle: 'Festival & Puja Order Feedback',
                  promptText:
                    'Ordered family packs or prasad boxes from Tiwari Hotel? Let Jabalpur neighbours know about your experience.',
                },
                {
                  slotTitle: 'Wedding & Bulk Order Story',
                  promptText:
                    'Celebrated a wedding or special occasion with our mithai assortments? Send us a message on WhatsApp to share your note.',
                },
              ].map((slot, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-[#F8F1E5] border border-dashed border-[#D5C1A5] flex flex-col justify-between"
                >
                  <div>
                    <div className="w-9 h-9 rounded-lg bg-[#EAE0CC] flex items-center justify-center mb-3">
                      <MessageSquareQuote
                        className="w-4 h-4 text-[#705B4B]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#705B4B] mb-2">
                      {slot.slotTitle}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#705B4B]/85">
                      {slot.promptText}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#D5C1A5]/70 flex items-center justify-between text-xs text-[#705B4B]/80">
                    <span>Awaiting verified customer review</span>
                    <a
                      href={SHOP_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#705B4B] hover:opacity-75 underline underline-offset-4"
                    >
                      Review on Maps
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact, Location & Order Inquiry Section — Vanilla Cream (#F8F1E5) */}
        <section id="contact" className="py-16 lg:py-22 bg-[#F8F1E5]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-widest text-[#705B4B]/80 uppercase mb-2">
                Find Us in Jabalpur
              </p>
              <h2
                className="font-display text-3xl sm:text-[42px] font-bold text-[#705B4B] mb-2"
                style={{ textWrap: 'balance' }}
              >
                Visit Bada Fuhara or Send an Order Inquiry
              </h2>
              <p className="text-sm sm:text-base text-[#705B4B]/85">
                Locate us easily right across from Hanuman Mandir, call us directly, or submit your selected mithai inquiry below.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Details, Map & Direct Contact */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 rounded-xl bg-[#FCF9F3] border border-[#D5C1A5] shadow-xs space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#705B4B] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#705B4B] mb-1">
                        Complete Address
                      </h3>
                      <p className="text-sm leading-relaxed text-[#705B4B]/85">
                        {SHOP_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-4 border-t border-[#D5C1A5]/70">
                    <Clock className="w-5 h-5 text-[#705B4B] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#705B4B] mb-1">
                        Operating Hours
                      </h3>
                      <p className="text-sm text-[#705B4B]/85">
                        {SHOP_INFO.hoursDetail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-4 border-t border-[#D5C1A5]/70">
                    <Phone className="w-5 h-5 text-[#705B4B] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#705B4B] mb-1">
                        Phone &amp; WhatsApp
                      </h3>
                      <a
                        href={SHOP_INFO.phoneHref}
                        className="text-base font-semibold text-[#705B4B] hover:opacity-75 underline underline-offset-4"
                      >
                        {SHOP_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Google Maps Embed */}
                <div className="rounded-xl overflow-hidden border border-[#D5C1A5] bg-[#D8E3D0]/30">
                  <iframe
                    title="Tiwari Hotel Bada Fuhara Jabalpur Location Map"
                    src={SHOP_INFO.mapsEmbedUrl}
                    className="w-full h-56 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  <a
                    href={SHOP_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#D5C1A5] bg-[#D8E3D0]/70 hover:bg-[#D8E3D0] text-[#705B4B] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[#705B4B]" aria-hidden="true" />
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </a>

                  <a
                    href={SHOP_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#705B4B] hover:bg-[#5e4c3e] text-[#F8F1E5] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#F3DFA0]" aria-hidden="true" />
                    <span>Call Now: {SHOP_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:col-span-2 lg:col-span-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#A9BFA0] hover:bg-[#97b08d] text-[#705B4B] text-sm font-semibold transition-colors whitespace-nowrap border border-[#705B4B]/15"
                  >
                    <MessageCircle className="w-4 h-4 text-[#705B4B]" aria-hidden="true" />
                    <span>
                      Order on WhatsApp
                      {totalPackCount > 0 ? ` (${totalPackCount} items)` : ''}
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Order Inquiry Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleInquirySubmit}
                  noValidate
                  className="p-6 sm:p-8 rounded-xl bg-[#FCF9F3] border border-[#D5C1A5] shadow-xs space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D5C1A5]/70">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#705B4B]">
                        Order &amp; Bulk Inquiry Form
                      </h3>
                      <p className="text-xs text-[#705B4B]/80 mt-0.5">
                        Selected sweets from your cart are automatically included below.
                      </p>
                    </div>
                    {totalPackCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setIsCartOpen(true)}
                        className="text-xs font-semibold text-[#705B4B] hover:opacity-75 underline underline-offset-4 cursor-pointer"
                      >
                        Edit Cart ({totalPackCount} packs · {formatINR(cartSubtotal)})
                      </button>
                    )}
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="px-4 py-3 rounded-lg bg-[#EAE0CC] border border-[#D5C1A5] text-sm text-[#705B4B] font-semibold"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-[#705B4B] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D5C1A5] text-sm text-[#705B4B] placeholder:text-[#705B4B]/45 focus:outline-none focus:border-[#705B4B] focus:ring-2 focus:ring-[#A9BFA0]/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold text-[#705B4B] mb-1.5"
                      >
                        Customer Phone Number *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D5C1A5] text-sm text-[#705B4B] placeholder:text-[#705B4B]/45 focus:outline-none focus:border-[#705B4B] focus:ring-2 focus:ring-[#A9BFA0]/45"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-order-type"
                      className="block text-xs font-semibold text-[#705B4B] mb-1.5"
                    >
                      Order Type
                    </label>
                    <select
                      id="inquiry-order-type"
                      value={orderType}
                      onChange={(e) => setOrderType(e.target.value as OrderType)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D5C1A5] text-sm text-[#705B4B] focus:outline-none focus:border-[#705B4B] focus:ring-2 focus:ring-[#A9BFA0]/45"
                    >
                      <option value="Regular Box">Regular Box</option>
                      <option value="Prasad & Puja">Prasad &amp; Puja</option>
                      <option value="Festival Gift">Festival Gift</option>
                      <option value="Wedding Bulk Order">Wedding Bulk Order</option>
                      <option value="Corporate / Bulk Inquiry">Corporate / Bulk Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="inquiry-cart-items"
                        className="block text-xs font-semibold text-[#705B4B]"
                      >
                        Selected Sweets &amp; Quantities
                      </label>
                      {isItemsEditedManually && generatedCartSummary && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsItemsEditedManually(false);
                            setCustomItemsText(generatedCartSummary);
                          }}
                          className="text-[11px] font-semibold text-[#705B4B] hover:opacity-75 underline cursor-pointer"
                        >
                          Sync with cart
                        </button>
                      )}
                    </div>
                    <textarea
                      id="inquiry-cart-items"
                      rows={4}
                      value={customItemsText}
                      onChange={(e) => {
                        setIsItemsEditedManually(true);
                        setCustomItemsText(e.target.value);
                      }}
                      placeholder="Add sweets from our menu above, or type the items and quantities you would like to enquire about..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D5C1A5] text-sm text-[#705B4B] placeholder:text-[#705B4B]/45 focus:outline-none focus:border-[#705B4B] focus:ring-2 focus:ring-[#A9BFA0]/45"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold text-[#705B4B] mb-1.5"
                    >
                      Message / Preferred Pickup Time / Packaging Notes
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={3}
                      value={customerMessage}
                      onChange={(e) => setCustomerMessage(e.target.value)}
                      placeholder="Share preferred pickup timing, festival date, or custom box inquiry details..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D5C1A5] text-sm text-[#705B4B] placeholder:text-[#705B4B]/45 focus:outline-none focus:border-[#705B4B] focus:ring-2 focus:ring-[#A9BFA0]/45"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#705B4B] hover:bg-[#5e4c3e] disabled:opacity-70 text-[#F8F1E5] text-sm font-semibold transition-colors cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#705B4B]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Preparing Inquiry...</span>
                        </>
                      ) : (
                        <span>Submit Order Inquiry</span>
                      )}
                    </button>
                    <p className="text-[11px] text-[#705B4B]/75 mt-2.5 text-center">
                      No online payment required. Submitting creates an inquiry summary to confirm directly with our Bada Fuhara counter.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer — Mocha Brown (#705B4B) with Vanilla Cream (#F8F1E5) Text */}
      <footer className="bg-[#705B4B] text-[#F8F1E5] border-t border-[#D5C1A5]/45 pb-20 md:pb-0">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#F8F1E5]/15">
            <div className="md:col-span-5">
              <p className="font-display text-3xl font-bold text-[#F8F1E5] mb-2">
                {SHOP_INFO.name}
              </p>
              <p className="text-sm text-[#F8F1E5]/85 leading-relaxed max-w-sm mb-4">
                Traditional Indian sweets crafted fresh every day in the heart of Jabalpur, serving families, Hanuman Mandir devotees, and festive celebrations.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F3DFA0] hover:text-[#F8F1E5] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-serif text-xl font-semibold text-[#F3DFA0] mb-3">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm text-[#F8F1E5]/88">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#F3DFA0] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm text-[#F8F1E5]/88">
              <h3 className="font-serif text-xl font-semibold text-[#F3DFA0] mb-3">
                Location &amp; Hours
              </h3>
              <p>{SHOP_INFO.address}</p>
              <p>
                <strong className="font-semibold text-[#F8F1E5]">Phone:</strong>{' '}
                <a
                  href={SHOP_INFO.phoneHref}
                  className="hover:text-[#F3DFA0] underline underline-offset-4"
                >
                  {SHOP_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <strong className="font-semibold text-[#F8F1E5]">Hours:</strong>{' '}
                {SHOP_INFO.hours} · Open All Days
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F8F1E5]/75">
            <p>© {new Date().getFullYear()} Tiwari Hotel, Bada Fuhara, Jabalpur. All rights reserved.</p>
            <p>In Front of Hanuman Mandir · Jabalpur, MP – 482002</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Contact Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Tiwari Hotel on WhatsApp"
        className={`fixed right-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#A9BFA0] hover:bg-[#97b08d] text-[#705B4B] border border-[#705B4B]/25 text-xs sm:text-sm font-semibold shadow-sm transition-transform duration-150 hover:scale-[1.03] ${
          totalPackCount > 0 ? 'bottom-20 md:bottom-6' : 'bottom-5'
        }`}
      >
        <MessageCircle className="w-4 h-4 text-[#705B4B] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>

      {/* Sticky Mobile Ordering Bar */}
      {totalPackCount > 0 && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#A9BFA0] text-[#705B4B] border-t border-[#D5C1A5] px-4 py-2.5 flex items-center justify-between gap-3 shadow-sm">
          <div className="min-w-0">
            <p className="text-[11px] text-[#705B4B]/85">
              {totalPackCount} pack{totalPackCount > 1 ? 's' : ''} (500 g each)
            </p>
            <p className="font-serif text-lg font-bold text-[#705B4B] tabular-nums">
              {formatINR(cartSubtotal)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="px-4 py-2 rounded-lg bg-[#705B4B] text-[#F8F1E5] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Inquiry Cart
          </button>
        </div>
      )}

      {/* Slide-Over Order Cart Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          <div
            className="fixed inset-0 bg-[#705B4B]/40 backdrop-blur-xs"
            onClick={() => setIsCartOpen(false)}
          />

          <aside className="relative w-full max-w-md bg-[#F8F1E5] h-full shadow-xl border-l border-[#D5C1A5] flex flex-col z-10">
            <div className="px-6 py-5 border-b border-[#D5C1A5] flex items-center justify-between bg-[#A9BFA0] text-[#705B4B]">
              <div>
                <h2
                  id="cart-drawer-title"
                  className="font-display text-2xl font-bold text-[#705B4B]"
                >
                  Order Inquiry Cart
                </h2>
                <p className="text-xs text-[#705B4B]/85 mt-0.5">
                  {totalPackCount === 0
                    ? 'No 500 g packs selected yet'
                    : `${totalPackCount} pack${totalPackCount > 1 ? 's' : ''} (500 g each)`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[#705B4B] hover:bg-[#F8F1E5]/40 cursor-pointer"
                aria-label="Close Order Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cartEntries.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingBag
                    className="w-10 h-10 text-[#A9BFA0] mx-auto mb-3"
                    aria-hidden="true"
                  />
                  <p className="font-display text-2xl font-bold text-[#705B4B] mb-1">
                    Your inquiry cart is empty
                  </p>
                  <p className="text-sm text-[#705B4B]/80 mb-6">
                    Browse our 11 freshly prepared sweets and add 500 g packs to prepare your inquiry.
                  </p>
                  <a
                    href="#menu"
                    onClick={() => setIsCartOpen(false)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#705B4B] text-[#F8F1E5] text-sm font-semibold hover:bg-[#5e4c3e] transition-colors"
                  >
                    Browse Sweets Menu
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-[#D5C1A5]/70">
                  {cartEntries.map(({ item, quantity }) => (
                    <li key={item.id} className="py-4 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-serif text-xl font-semibold text-[#705B4B] truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#705B4B]/80 tabular-nums">
                          {formatINR(item.price)} per {item.weight}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="inline-flex items-center rounded-lg border border-[#D5C1A5] bg-[#FCF9F3]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-8 h-8 flex items-center justify-center text-[#705B4B] hover:bg-[#D8E3D0]/60 cursor-pointer"
                            aria-label={`Remove one ${item.name}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-sm font-semibold text-[#705B4B] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-8 h-8 flex items-center justify-center text-[#705B4B] hover:bg-[#D8E3D0]/60 cursor-pointer"
                            aria-label={`Add one ${item.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="w-16 text-right">
                          <span className="text-sm font-semibold text-[#705B4B] tabular-nums">
                            {formatINR(item.price * quantity)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -quantity)}
                          className="p-1.5 text-[#705B4B]/65 hover:text-[#705B4B] cursor-pointer"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartEntries.length > 0 && (
              <div className="px-6 py-5 border-t border-[#D5C1A5] bg-[#D8E3D0]/60 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#705B4B]">
                    Estimated Total ({totalPackCount} × 500 g)
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#705B4B] tabular-nums">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleProceedToInquiry()}
                    className="w-full py-3 px-4 rounded-lg bg-[#705B4B] hover:bg-[#5e4c3e] text-[#F8F1E5] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Proceed to Order Inquiry Form
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-lg bg-[#A9BFA0] hover:bg-[#97b08d] text-[#705B4B] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors border border-[#705B4B]/15"
                  >
                    <MessageCircle className="w-4 h-4 text-[#705B4B]" aria-hidden="true" />
                    <span>Send Cart on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-semibold text-[#705B4B]/80 hover:text-[#705B4B] py-1 cursor-pointer"
                  >
                    Clear All Items
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Gallery Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#705B4B]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-xl overflow-hidden bg-[#F8F1E5] border border-[#D5C1A5] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#705B4B] text-[#F8F1E5] flex items-center justify-center hover:bg-[#5e4c3e] cursor-pointer"
              aria-label="Close photo preview"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain bg-[#D8E3D0]/30"
            />
            <div className="p-5 bg-[#F8F1E5] border-t border-[#D5C1A5]">
              <p className="text-xs font-semibold text-[#705B4B]/75 mb-1">
                {lightboxImage.category}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#705B4B]">
                {lightboxImage.title}
              </h3>
              <p className="text-sm text-[#705B4B]/85 mt-1">{lightboxImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* Inquiry Submitted Popup Modal */}
      {submittedInquiry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#705B4B]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirmation-title"
        >
          <div className="max-w-lg w-full rounded-xl bg-[#F8F1E5] border border-[#D5C1A5] shadow-xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-[#705B4B] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#705B4B]/80">
                    Inquiry Prepared · Ref {submittedInquiry.referenceId}
                  </p>
                  <h3
                    id="confirmation-title"
                    className="font-serif text-2xl font-semibold text-[#705B4B]"
                  >
                    Thank You, {submittedInquiry.name}!
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedInquiry(null)}
                className="p-1.5 text-[#705B4B]/70 hover:text-[#705B4B] cursor-pointer"
                aria-label="Close inquiry popup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#705B4B]/85 leading-relaxed mb-4">
              Your <strong className="font-bold text-[#705B4B]">{submittedInquiry.orderType}</strong> inquiry summary is ready. Send it directly to our Bada Fuhara WhatsApp counter for availability and pickup confirmation, or call us at{' '}
              <a
                href={SHOP_INFO.phoneHref}
                className="font-semibold text-[#705B4B] underline"
              >
                {SHOP_INFO.phoneDisplay}
              </a>
              .
            </p>

            <div className="p-4 rounded-lg bg-[#D8E3D0]/50 border border-[#D5C1A5] text-xs sm:text-sm space-y-1.5 mb-6">
              <p>
                <span className="font-semibold text-[#705B4B]">Phone:</span>{' '}
                {submittedInquiry.phone}
              </p>
              <p>
                <span className="font-semibold text-[#705B4B]">Order Type:</span>{' '}
                {submittedInquiry.orderType}
              </p>
              <div>
                <span className="font-semibold text-[#705B4B] block mb-1">
                  Items Summary:
                </span>
                <pre className="whitespace-pre-wrap font-sans text-xs text-[#705B4B]/90">
                  {submittedInquiry.itemsSummary}
                </pre>
              </div>
              {submittedInquiry.message && (
                <p className="pt-1">
                  <span className="font-semibold text-[#705B4B]">Message:</span>{' '}
                  {submittedInquiry.message}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl({
                  name: submittedInquiry.name,
                  phone: submittedInquiry.phone,
                  type: submittedInquiry.orderType,
                  items: submittedInquiry.itemsSummary,
                  message: submittedInquiry.message,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#705B4B] hover:bg-[#5e4c3e] text-[#F8F1E5] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F3DFA0]" aria-hidden="true" />
                <span>Send Inquiry on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmittedInquiry(null)}
                className="px-5 py-3 rounded-lg bg-[#A9BFA0] hover:bg-[#97b08d] text-[#705B4B] text-sm font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Add-to-Cart Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-4 z-40 px-4 py-3 rounded-lg bg-[#705B4B] text-[#F8F1E5] text-xs sm:text-sm font-semibold shadow-md border border-[#D5C1A5] flex items-center gap-2.5 ${
            totalPackCount > 0 ? 'bottom-36 md:bottom-20' : 'bottom-20'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-[#F3DFA0] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
