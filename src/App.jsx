import logo from "./assets/barts-logo.jpg";
import { useState } from "react";
import {
  ArrowRight,
  Bean,
  Building2,
  ChevronDown,
  Coffee,
  Mail,
  MapPin,
  Menu,
  PackageCheck,
  Repeat2,
  ShoppingBag,
  Star,
  Store,
  Truck,
  X,
} from "lucide-react";

const navItems = [
  ["Shop Coffee", "#shop"],
  ["Subscriptions", "#subscribe"],
  ["Our Story", "#story"],
  ["Wholesale", "#wholesale"],
  ["FAQ", "#faq"],
];

const products = [
  {
    name: "O.M.G. Special Edition",
    description: "Bright fruit notes, subtle chocolate, smooth finish.",
    meta: "Medium / Dark · Best Seller",
    tone: "dark",
  },
  {
    name: "O.M.G. Fire & Ice",
    description: "Bold flavored coffee with a memorable profile.",
    meta: "Flavored · Smooth",
    tone: "warm",
  },
  {
    name: "O.M.G. Decaf",
    description: "The Bart’s comfort profile without the caffeine.",
    meta: "Decaf · Comfort Roast",
    tone: "light",
  },
];

const trustItems = [
  {
    icon: Truck,
    title: "Free U.S. shipping",
    body: "on orders over $50",
  },
  {
    icon: Repeat2,
    title: "Subscribe & save",
    body: "built for repeat drinkers",
  },
  {
    icon: Bean,
    title: "Small-batch roasted",
    body: "cleaner, fresher profile",
  },
  {
    icon: MapPin,
    title: "Irmo, South Carolina",
    body: "garage-born coffee story",
  },
];

const reviews = [
  ["Bart’s coffee seriously is crazy good.", "Amanda U."],
  ["The dark roast is so smooth.", "C."],
  ["By far the best cup of coffee I’ve ever had.", "Maggie V."],
];

const faqs = [
  [
    "Which format should I choose?",
    "Choose whole bean if you grind fresh at home, ground for drip brewing, and K-Cups for convenience when available.",
  ],
  [
    "Which roast is best for me?",
    "Pick light roast for brighter flavor, medium roast for balanced everyday coffee, and dark roast for a fuller cup.",
  ],
  [
    "Do you offer subscriptions?",
    "Yes. Subscription options help customers save and keep their favorite coffee arriving consistently.",
  ],
  [
    "Do you sell wholesale?",
    "Yes. Business customers can request access for office, cafe, reseller, or commercial coffee needs.",
  ],
];

function Button({ children, href = "#", variant = "primary", className = "" }) {
  const styles = {
    primary:
      "bg-caramel text-cream shadow-[0_18px_45px_rgba(196,122,58,.25)] hover:bg-[#ad6631]",
    dark: "bg-espresso text-cream shadow-[0_18px_45px_rgba(44,27,16,.22)] hover:bg-bean",
    light:
      "border border-espresso/15 bg-cream text-espresso hover:border-caramel hover:bg-latte",
    outline:
      "border border-cream/35 bg-cream/5 text-cream backdrop-blur hover:border-caramel hover:text-caramel",
  };

  return (
    <a
      href={href}
      className={`inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-black uppercase tracking-[.08em] transition duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-caramel/20 ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

function ProductBag({ tone = "dark", className = "" }) {
  const palette = {
    dark: {
      bag: "from-[#15110d] to-[#5b3924]",
      label: "bg-cream text-espresso",
      text: "text-cream",
      subtitle: "SPECIAL",
    },
    warm: {
      bag: "from-[#9a5a30] to-[#321b10]",
      label: "bg-espresso text-cream",
      text: "text-cream",
      subtitle: "FIRE & ICE",
    },
    light: {
      bag: "from-[#efe0c7] to-[#b99b72]",
      label: "bg-cream text-espresso",
      text: "text-espresso",
      subtitle: "DECAF",
    },
  };

  const item = palette[tone];

  return (
    <div className={`relative h-[320px] w-[220px] ${className}`}>
      <div
        className={`absolute inset-0 rounded-[28px_28px_18px_18px] bg-gradient-to-br ${item.bag} shadow-[0_30px_70px_rgba(44,27,16,.25)]`}
      />
      <div className="absolute left-5 right-5 top-5 h-8 rounded-full bg-caramel/70" />
      <div
        className={`absolute left-7 right-7 top-24 rounded-3xl border border-caramel/60 px-4 py-7 text-center ${item.label}`}
      >
        <p className="font-display text-3xl font-black tracking-[-.04em]">
          BART’S
        </p>
        <p className="mt-2 text-[10px] font-black uppercase tracking-[.28em]">
          Crazy Good
        </p>
        <p className="mt-5 text-4xl font-black tracking-[.08em]">O.M.G.</p>
        <p className="mt-1 text-sm font-black uppercase tracking-[.2em]">
          {item.subtitle}
        </p>
      </div>
      <p
        className={`absolute bottom-8 left-0 right-0 text-center text-xs font-black uppercase tracking-[.25em] ${item.text}`}
      >
        Roasting Company
      </p>
    </div>
  );
}

function AnnouncementBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-[60] bg-espresso text-cream">
      <div className="mx-auto flex min-h-[44px] w-[min(1180px,calc(100%-32px))] items-center justify-center gap-3 text-center text-xs font-black uppercase tracking-[.16em] sm:text-sm">
        <span className="text-caramel">Now Available:</span>
        <span>K-Cups in select flavors</span>
        <a
          href="#shop"
          className="hidden rounded-full bg-caramel px-3 py-1 text-[11px] text-cream transition hover:bg-[#ad6631] sm:inline-flex"
        >
          Shop K-Cups
        </a>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-[44px] z-50">
      <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] items-center justify-between py-5 lg:py-7">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-[68px] w-[68px] place-items-center rounded-full bg-cream shadow-[0_16px_45px_rgba(31,20,13,.14)] md:h-[78px] md:w-[78px]">
            <img
              src={logo}
              alt="Bart's Coffee"
              className="h-[56px] w-[56px] rounded-full object-contain md:h-[66px] md:w-[66px]"
            />
          </span>
        </a>

        <nav className="hidden rounded-full border border-espresso/10 bg-cream/80 px-3 py-2 shadow-[0_18px_45px_rgba(31,20,13,.08)] backdrop-blur-xl lg:flex">
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-5 py-3 text-sm font-black text-espresso transition hover:bg-caramel hover:text-cream"
            >
              {label}
            </a>
          ))}
        </nav>

        <Button href="#shop" variant="dark" className="hidden lg:inline-flex">
          Shop Now
        </Button>

        <button
          type="button"
          onClick={() => setOpen((state) => !state)}
          className="grid h-12 w-12 place-items-center rounded-full bg-cream text-espresso shadow-xl lg:hidden"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-2 rounded-[28px] border border-espresso/10 bg-cream p-3 shadow-2xl lg:hidden">
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-5 py-4 font-black text-espresso transition hover:bg-latte"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function ProductStack() {
  return (
    <div className="relative mx-auto h-[470px] w-full max-w-[520px] md:h-[560px]">
      <div className="absolute -right-8 top-0 h-[470px] w-[470px] rounded-full border border-espresso/10 md:h-[560px] md:w-[560px]" />

      <div className="absolute inset-x-6 bottom-4 rounded-[42px] border border-espresso/10 bg-cream/70 p-6 shadow-[0_34px_100px_rgba(44,27,16,.18)] backdrop-blur md:inset-x-0 md:bottom-0">
        <div className="flex items-end justify-center">
          <ProductBag tone="dark" className="z-20 -mr-16 scale-[.74] -rotate-6" />
          <ProductBag tone="warm" className="z-30 scale-[.86] -translate-y-6" />
          <ProductBag tone="light" className="z-10 -ml-16 scale-[.74] rotate-6" />
        </div>

        <div className="mt-1 grid grid-cols-3 gap-3 text-center">
          {["Special", "Fire & Ice", "Decaf"].map((item) => (
            <span
              key={item}
              className="rounded-full bg-latte px-3 py-2 text-xs font-black uppercase tracking-[.12em] text-walnut"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-cream">
      <div className="absolute inset-x-0 top-0 h-[58%] bg-[linear-gradient(180deg,#F6EADB_0%,#FFF8EC_100%)]" />
      <div className="absolute left-0 top-0 h-full w-[38%] bg-[radial-gradient(circle_at_30%_30%,rgba(196,122,58,.18),transparent_34%)]" />
      <div className="absolute right-0 top-0 h-full w-[45%] bg-[radial-gradient(circle_at_55%_38%,rgba(112,81,61,.13),transparent_42%)]" />

      <AnnouncementBar />
      <Header />

      <div className="relative z-10 mx-auto grid min-h-[940px] w-[min(1180px,calc(100%-32px))] items-center gap-12 pb-20 pt-[220px] lg:grid-cols-[.95fr_1.05fr] lg:pt-[210px]">
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-espresso/10 bg-cream/80 px-5 py-3 shadow-sm">
            <Bean size={18} className="text-caramel" />
            <span className="text-xs font-black uppercase tracking-[.22em] text-espresso">
              Small-batch coffee from South Carolina
            </span>
          </div>

          <h1 className="max-w-3xl font-display text-[clamp(3.5rem,7.5vw,7.25rem)] font-black leading-[.88] tracking-[-.065em] text-espresso text-balance">
            Fresh roasted coffee that feels easy to choose.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-walnut md:text-xl">
            Choose whole bean, ground, or select K-Cup options. Bart’s Coffee
            keeps the buying path simple: pick your roast, choose your size,
            and get fresh coffee delivered to your door.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#shop" variant="dark">
              Shop Best Sellers <ArrowRight size={17} />
            </Button>
            <Button href="#subscribe" variant="light">
              Save With Subscription
            </Button>
          </div>
        </div>

        <ProductStack />
      </div>

      <div className="relative z-20 mx-auto -mt-16 grid w-[min(1180px,calc(100%-32px))] gap-4 rounded-[34px] border border-espresso/10 bg-cream p-4 shadow-[0_30px_90px_rgba(44,27,16,.12)] md:grid-cols-4">
        {trustItems.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="flex items-center gap-4 rounded-[26px] bg-latte/70 p-5"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-caramel text-cream">
              <Icon size={22} />
            </div>
            <div>
              <p className="font-black leading-tight text-espresso">{title}</p>
              <p className="text-sm font-semibold text-walnut">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Intro() {
  const cards = [
    [
      "Clear roast guidance",
      "Product cards explain flavor, roast style, and format options before the customer clicks.",
    ],
    [
      "Stronger trust signals",
      "Shipping, subscription savings, and small-batch roasting are visible near the decision path.",
    ],
    [
      "Cleaner shopping route",
      "Retail buyers, subscribers, and wholesale customers each get a dedicated path.",
    ],
    [
      "Less clutter",
      "One strong message replaces repeated promo blocks and unfinished FAQ content.",
    ],
  ];

  return (
    <section className="bg-cream px-4 py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[.24em] text-caramel">
            Simple choices. Better flavor.
          </p>
          <h2 className="font-display text-[clamp(3rem,5vw,5.6rem)] font-black leading-[.92] tracking-[-.06em] text-espresso">
            Discover coffee without the guesswork.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {cards.map(([title, body]) => (
            <article
              key={title}
              className="rounded-[30px] border border-espresso/10 bg-soft p-6 shadow-sm"
            >
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-latte text-caramel">
                <Coffee size={22} />
              </div>
              <h3 className="font-display text-2xl font-black tracking-[-.04em] text-espresso">
                {title}
              </h3>
              <p className="mt-3 text-walnut">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoffeeBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-espresso px-4 py-20 text-cream">
      <div className="coffee-texture absolute inset-0 opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/80 to-espresso" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
        <div>
          <p className="text-sm font-black uppercase tracking-[.24em] text-caramel">
            Now easier to shop
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.7rem,5vw,4.8rem)] font-black leading-none tracking-[-.055em] text-cream">
            Find your roast faster.
          </h2>
        </div>

        <Button href="#shop" variant="primary">
          See Our Coffees <ArrowRight size={17} />
        </Button>
      </div>
    </section>
  );
}

function ShopSection() {
  return (
    <section id="shop" className="bg-soft px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[.24em] text-caramel">
              Shop best sellers
            </p>
            <h2 className="font-display text-[clamp(3rem,5vw,5.6rem)] font-black leading-none tracking-[-.06em] text-espresso">
              Take it home.
            </h2>
          </div>

          <p className="max-w-xl text-lg leading-8 text-walnut">
            From O.M.G. Special Edition to smooth decaf and select K-Cup
            options, Bart’s Coffee gives customers an easy way to choose the
            right roast and format.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-[38px] border border-espresso/10 bg-cream shadow-[0_24px_70px_rgba(44,27,16,.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_34px_90px_rgba(44,27,16,.14)]"
            >
              <div className="relative grid h-80 place-items-center overflow-hidden bg-gradient-to-br from-espresso to-bean">
                <div className="coffee-texture absolute inset-0 opacity-20" />
                <ProductBag
                  tone={product.tone}
                  className="relative z-10 scale-[.78] transition duration-300 group-hover:scale-[.82]"
                />
              </div>

              <div className="p-7">
                <p className="mb-3 text-xs font-black uppercase tracking-[.2em] text-caramel">
                  {product.meta}
                </p>
                <h3 className="font-display text-3xl font-black leading-none tracking-[-.05em] text-espresso">
                  {product.name}
                </h3>
                <p className="mt-4 text-walnut">{product.description}</p>

                <div className="mt-7 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-black text-espresso">
                    <ShoppingBag size={18} className="text-caramel" />
                    Beans · Ground · K-Cups
                  </span>
                  <a
                    href="#footer"
                    className="grid h-11 w-11 place-items-center rounded-full bg-espresso text-cream transition group-hover:bg-caramel"
                  >
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SubscribeSection() {
  return (
    <section id="subscribe" className="relative isolate overflow-hidden bg-latte px-4 py-28">
      <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-caramel/15 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-espresso/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 rounded-[48px] bg-espresso p-8 text-cream shadow-[0_34px_100px_rgba(44,27,16,.18)] md:p-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-black uppercase tracking-[.24em] text-caramel">
            Subscribe and save
          </p>
          <h2 className="font-display text-[clamp(3rem,5vw,5.4rem)] font-black leading-none tracking-[-.06em] text-cream">
            Freshly delivered.
          </h2>
          <p className="mt-6 text-lg leading-8 text-cream/75">
            A dedicated subscription section helps turn one-time buyers into
            repeat customers. Customers can save on recurring orders and keep
            their favorite roast arriving consistently.
          </p>
          <Button href="#footer" variant="primary" className="mt-8">
            Start Subscription
          </Button>
        </div>

        <div className="grid gap-4">
          {[
            ["Save 10% on recurring orders", PackageCheck],
            ["Whole bean, ground, and select K-Cups", Bean],
            ["Clear roast and taste guidance before checkout", Star],
          ].map(([text, Icon]) => (
            <div
              key={text}
              className="flex items-center gap-5 rounded-[28px] border border-cream/10 bg-cream/8 p-5"
            >
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-caramel text-cream">
                <Icon size={24} />
              </div>
              <p className="text-lg font-black text-cream">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryWholesale() {
  return (
    <section id="story" className="bg-cream px-4 py-28">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
        <article className="rounded-[42px] border border-espresso/10 bg-soft p-8 shadow-sm md:p-12">
          <div className="mb-7 grid h-16 w-16 place-items-center rounded-full bg-latte text-caramel">
            <Store size={28} />
          </div>
          <h2 className="font-display text-[clamp(2.8rem,4vw,4.6rem)] font-black leading-none tracking-[-.055em] text-espresso">
            From Bart’s garage.
          </h2>
          <p className="mt-6 text-lg leading-8 text-walnut">
            Bart’s Coffee started in Irmo, South Carolina and grew through
            local coffee shops before focusing on fresh roasted coffee for
            customers at home.
          </p>
        </article>

        <article
          id="wholesale"
          className="rounded-[42px] bg-latte p-8 shadow-sm md:p-12"
        >
          <div className="mb-7 grid h-16 w-16 place-items-center rounded-full bg-espresso text-caramel">
            <Building2 size={28} />
          </div>
          <h2 className="font-display text-[clamp(2.8rem,4vw,4.6rem)] font-black leading-none tracking-[-.055em] text-espresso">
            Wholesale made easy.
          </h2>
          <p className="mt-6 text-lg leading-8 text-walnut">
            Business buyers should have a direct path. Offices, cafes, and
            resellers can request wholesale access without disrupting the
            retail shopping experience.
          </p>
          <Button href="#footer" variant="dark" className="mt-8">
            Request Wholesale Access
          </Button>
        </article>
      </div>
    </section>
  );
}

function ReviewsFaq() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="relative isolate overflow-hidden bg-espresso px-4 py-28 text-cream">
      <div className="coffee-texture absolute inset-0 opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/92 to-espresso" />

      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.08fr_.92fr]">
        <div>
          <p className="mb-3 text-sm font-black uppercase tracking-[.24em] text-caramel">
            Customer proof
          </p>
          <h2 className="font-display text-[clamp(3rem,5vw,5.4rem)] font-black leading-none tracking-[-.06em] text-cream">
            Crazy good, according to customers.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reviews.map(([quote, name]) => (
              <article
                key={name}
                className="rounded-[30px] border border-cream/10 bg-cream/8 p-6 backdrop-blur"
              >
                <div className="mb-4 flex gap-1 text-caramel">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="font-display text-2xl font-bold leading-tight tracking-[-.03em] text-cream">
                  “{quote}”
                </blockquote>
                <cite className="mt-5 block not-italic text-cream/60">
                  — {name}
                </cite>
              </article>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-black uppercase tracking-[.24em] text-caramel">
            FAQ
          </p>
          <div className="overflow-hidden rounded-[34px] border border-cream/10 bg-cream/8 backdrop-blur">
            {faqs.map(([question, answer], index) => {
              const open = active === index;

              return (
                <div
                  key={question}
                  className={index > 0 ? "border-t border-cream/10" : ""}
                >
                  <button
                    type="button"
                    onClick={() => setActive(open ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left font-black text-cream"
                  >
                    <span>{question}</span>
                    <ChevronDown
                      className={`text-caramel transition ${
                        open ? "rotate-180" : ""
                      }`}
                      size={22}
                    />
                  </button>
                  {open && (
                    <p className="px-6 pb-6 leading-7 text-cream/70">
                      {answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
    setTimeout(() => setSent(false), 2200);
  }

  return (
    <footer id="footer" className="bg-cream px-4 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-[44px] bg-espresso p-8 text-cream shadow-[0_34px_100px_rgba(44,27,16,.16)] md:p-12 lg:grid-cols-[180px_1fr_140px] lg:items-center">
        <div className="mx-auto grid h-32 w-32 place-items-center rounded-full bg-cream lg:mx-0">
          <img
            src={logo}
            alt="Bart's Coffee"
            className="h-28 w-28 rounded-full object-contain"
          />
        </div>

        <div className="text-center">
          <h2 className="font-display text-[clamp(2.6rem,4vw,4.6rem)] font-black leading-none tracking-[-.055em] text-cream">
            Get roast updates, restocks, and offers.
          </h2>
          <form
            onSubmit={submit}
            className="mx-auto mt-7 flex max-w-2xl flex-col rounded-[24px] bg-cream p-2 sm:flex-row sm:rounded-full"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="min-h-12 flex-1 bg-transparent px-5 text-center font-semibold text-espresso outline-none placeholder:text-walnut/60 sm:text-left"
            />
            <button className="rounded-full bg-caramel px-8 py-3 font-black uppercase tracking-[.08em] text-cream transition hover:bg-[#ad6631]">
              Subscribe
            </button>
          </form>
        </div>

        <div className="flex justify-center gap-3 lg:justify-end">
          <a
            href="#"
            className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition hover:bg-cream/10"
          >
            <span className="text-sm font-black">IG</span>
          </a>
          <a
            href="#"
            className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition hover:bg-cream/10"
          >
            <span className="text-lg font-black">f</span>
          </a>
        </div>
      </div>

      <nav className="mx-auto mt-9 flex max-w-4xl flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-black text-walnut">
        {[
          "Best Sellers",
          "Subscriptions",
          "Wholesale",
          "FAQ",
          "Shipping Policy",
          "Refund Policy",
          "Contact",
        ].map((link) => (
          <a
            key={link}
            href={
              link === "Subscriptions"
                ? "#subscribe"
                : link === "Wholesale"
                ? "#wholesale"
                : link === "FAQ"
                ? "#faq"
                : "#shop"
            }
            className="hover:text-caramel"
          >
            {link}
          </a>
        ))}
      </nav>

      <a
        href="mailto:orders@bartscoffee.com"
        className="mx-auto mt-5 flex w-fit items-center gap-2 font-bold text-walnut hover:text-caramel"
      >
        <Mail size={18} />
        orders@bartscoffee.com
      </a>

      {sent && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-espresso px-6 py-3 font-black text-cream shadow-2xl">
          Thanks for subscribing!
        </div>
      )}
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Hero />
      <Intro />
      <CoffeeBanner />
      <ShopSection />
      <SubscribeSection />
      <StoryWholesale />
      <ReviewsFaq />
      <Footer />
    </>
  );
}