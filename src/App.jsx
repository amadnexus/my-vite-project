import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from "react";

function App() {}
  const [count, setCount] = useState(0)

  return (
/* ----------------------------- Shared UI ----------------------------- */

function Button({ className = "", ...props }) {
  return (
    <button
      className={
        "bg-cta text-[#001f3f] rounded px-6 py-3 font-extrabold tracking-wider hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-cta/60 " +
        className
      }
      {...props}
    />
  ); 
}

// Accessible Modal (role=dialog, aria-modal), with focus trap and ESC to close 
function Modal({ open, onClose, titleId, title, children, panelClass = "" }) {
  const overlayRef = React.useRef(null);
  const panelRef = React.useRef(null);
  const lastActiveRef = React.useRef(null);

  React.useEffect(() => {
    function onKeyDown(e) {
      if (!open) return;
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose?.();
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        const list = Array.from(focusables);
        if (list.length === 0) return;
        const first = list;
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    if (open) {
      lastActiveRef.current = document.activeElement;
      setTimeout(() => {
        const firstFocusable =
          panelRef.current?.querySelector(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          ) || panelRef.current;
        firstFocusable?.focus?.();
      }, 0);
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      lastActiveRef.current?.focus?.();
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  function handleOverlayClick(e) {
    if (e.target === overlayRef.current) onClose?.();
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z- bg-black/60 flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onMouseDown={handleOverlayClick}
    >
      <div
        ref={panelRef}
        className={
          "bg-white rounded-xl w-full max-w-[920px] max-h-[90vh] overflow-auto shadow-2xl outline-none " +
          panelClass
        }
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <h3 id={titleId} className="text-brand text-xl font-bold">
            {title}
          </h3>
          <button
            aria-label="Close"
            className="text-brand text-2xl leading-none px-2 py-1 hover:text-cta focus:outline-none focus:ring-2 focus:ring-cta/50 rounded"
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

/* ----------------------------- Header ----------------------------- */

function Header({ onOpenContact }) {
  return (
    <header className="sticky top-0 z-50 bg-brand text-white flex items-center justify-between gap-6 px-6 py-3">
      <img
        src="https://i.ibb.co/23sZZH2D/LOGO.jpg"
        alt="AMAD NEXUS Logo"
        className="h-14 object-contain"
      />
      <nav className="font-semibold">
        <a href="#about" className="ml-6 hover:text-cta underline-offset-2 hover:underline">
          About Us
        </a>
        <a href="#services" className="ml-6 hover:text-cta underline-offset-2 hover:underline">
          Services
        </a>
        <a href="#products" className="ml-6 hover:text-cta underline-offset-2 hover:underline">
          Products
        </a>
        <a href="#contact" className="ml-6 hover:text-cta underline-offset-2 hover:underline">
          Contact
        </a>
      </nav>
    </header>
  );
}

/* ----------------------------- Hero ----------------------------- */

function Hero({ onOpenContact }) {
  const slides = React.useMemo(
    () => [
      "https://i.ibb.co/Nd1hx4x0/IMG-20250901-WA0012.jpg",
      "https://i.ibb.co/yFmhKbP0/IMG-20250901-WA0013.jpg",
      "https://i.ibb.co/cSCHxqBm/IMG-20250901-WA0016.jpg",
      "https://i.ibb.co/8n5GvkMm/shutterstock-1167387610-spice-retailers-17-9gh9o.jpg",
      "https://i.ibb.co/6JfMY0rJ/europeon-cumin-seed-high-purity-export-variety-500x500.webp",
      "https://i.ibb.co/NnpvxLDK/natural-turmeric-finger-500x500.webp",
      "https://i.ibb.co/TMQR6z6g/IMG-20250901-WA0017.jpg",
    ],
    []
  );

  const [index, setIndex] = React.useState(0);
  const [fade, setFade] = React.useState(true);

  React.useEffect(() => {
    // Preload
    slides.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    const t = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % slides.length);
        setFade(true);
      }, 500);
    }, 6000);
    return () => clearInterval(t);
  }, [slides]);

  const current = slides[index];
  const next = slides[(index + 1) % slides.length];

  return (
    <section
      aria-label="Hero Banner"
      className="relative h-[460px] text-white text-center overflow-hidden flex items-center justify-center px-5"
    >
      <div
        className="absolute inset-0 bg-center bg-cover transition-opacity duration-700"
        style={{ backgroundImage: `url(${current})`, opacity: fade ? 1 : 0 }}
      />
      <div
        className="absolute inset-0 bg-center bg-cover transition-opacity duration-700"
        style={{ backgroundImage: `url(${next})`, opacity: fade ? 0 : 1 }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(31,66,135,.55)] to-[rgba(161,202,255,.55)]" />
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-[3rem] tracking-[2px] font-bold mb-2">AMAD NEXUS</h1>
        <p className="text-[1.35rem] font-semibold mb-6">Connecting Markets</p>
        <Button onClick={onOpenContact}>Contact Us</Button>
      </div>
    </section>
  );
}

/* ----------------------------- About ----------------------------- */

function About() {
  const slides = [
    {
      text: (
        <>
          <strong>At AMAD NEXUS</strong>, business is about building bridges across borders—not just
          transactions, connecting markets, cultures, and opportunities with integrity and speed.
        </>
      ),
    },
    {
      text: (
        <>
          <strong>AMAD NEXUS LLP</strong> is a dynamic, forward‑thinking trading company founded by{" "}
          <strong>Mohammad Amir Kamran</strong> and <strong>Adil Gulzar</strong> to bridge markets
          and deliver value; headquartered in India, we trade, export, import, buy, sell, market,
          distribute, and deal in all kinds of goods—manufactured, semi‑manufactured, or raw.
        </>
      ),
    },
    {
      text: (
        <>
          Our mission is to create seamless trade networks connecting suppliers and buyers across
          industries with quality, reliability, and timely delivery—guided by strong ethics and a
          hands‑on entrepreneurial approach for trusted domestic and global sourcing partnerships.
        </>
      ),
    },
  ];
  const [i, setI] = React.useState(0);

  React.useEffect(() => {
    const t = setInterval(() => {
      setI((v) => (v + 1) % slides.length);
    }, 4500);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section id="about" aria-label="About Us" className="max-w-[1150px] mx-auto my-10 md:my-14 px-5">
      <h2 className="text-3xl text-brand font-extrabold border-b-4 border-cta pb-2 mb-6">About Us</h2>
      <div className="max-w-[900px] mx-auto bg-panel rounded-xl shadow-panel p-7">
        <div className="relative min-h-[170px]">
          {slides.map((s, idx) => (
            <div key={idx} className={`${idx === i ? "block animate-fadeIn" : "hidden"}`}>
              <p className="m-0 leading-[1.65] text-[1.12rem]">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-2.5 mt-4" role="tablist" aria-label="About Us slide navigation">
          {slides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`w-[14px] h-[14px] rounded-full border-0 ${
                idx === i ? "bg-cta" : "bg-[#bbb] hover:bg-cta"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Services ----------------------------- */

function ServiceCard({ title, desc, bgUrl, iconPath }) {
  return (
    <article
      tabIndex={0}
      className="relative rounded-xl overflow-hidden min-h-[240px] p-6 grid grid-cols-[48px_1fr] grid-rows-[auto_1fr] gap-x-4 gap-y-2 text-white shadow-md hover:-translate-y-1.5 hover:shadow-2xl transition"
    >
      <div className="absolute inset-0 bg-center bg-cover" style={{ backgroundImage: `url(${bgUrl})` }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 to-black/60" />
      <svg viewBox="0 0 64 64" aria-hidden="true" className="w-11 h-11 fill-cta drop-shadow">
        <path d={iconPath} />
      </svg>
      <h3 className="m-0 text-[1.25rem] font-extrabold z-10">{title}</h3>
      <p className="m-0 text-[1rem] leading-snug z-10 text-white drop-shadow">{desc}</p>
    </article>
  );
}

function Services() {
  return (
    <section id="services" aria-label="Services" className="max-w-[1150px] mx-auto my-14 px-5">
      <h2 className="text-3xl text-brand font-extrabold border-b-4 border-cta pb-2 mb-6">Our Services</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 items-stretch">
        <ServiceCard
          title="Global Trading"
          desc="End‑to‑end Global Trade execution with documentation, compliance, and multi‑model fulfillment across categories."
          bgUrl="https://i.ibb.co/pBsykvJ1/Whats-App-Image-2025-09-01-at-08-06-00-cf503119.jpg"
          iconPath="M32 2a30 30 0 1030 30A30 30 0 0032 2zm14 18l-5 13-5-3-9 12-6-6-13 3 16 5 6 6 12-9-3-5 7-16z"
        />
        <ServiceCard
          title="Sourcing & Procurement"
          desc="We discover and qualify vendors, negotiate competitive terms, and ensure quality supply with cost optimization and risk management."
          bgUrl="https://i.ibb.co/gbfKLybF/Whats-App-Image-2025-09-01-at-14-18-00-90e0b2d1.jpg"
          iconPath="M10 18l-3 4v20l3 4h44l3-4V22l-3-4H10zm36 12h-8v6h8v-6z"
        />
        <ServiceCard
          title="Logistics & Distribution"
          desc="Shipping, warehousing, and last‑mile distribution with milestone visibility and on‑time performance."
          bgUrl="https://i.ibb.co/SXjCngdG/Whats-App-Image-2025-09-01-at-08-05-11-e5918dea.jpg"
          iconPath="M8 40h48v6H8zm6-18h36v10H14zM8 26h4v6H8z"
        />
        <ServiceCard
          title="Marketing & Representation"
          desc="We bring your brand to life in new markets—building awareness and trusted connections to turn presence into profit."
          bgUrl="https://i.ibb.co/zVspX2zg/Whats-App-Image-2025-09-01-at-14-47-11-55350ac5.jpg"
          iconPath="M32 12a20 20 0 1014 34L45 40h-3l-3 6h-4l-3-6h-3l-2 7A20 20 0 0132 12z"
        />
        <ServiceCard
          title="Consulting"
          desc="Trade strategy, risk management, and regulatory guidance to optimize costs and timelines."
          bgUrl="https://i.ibb.co/1V1cXjj/Whats-App-Image-2025-09-01-at-14-50-11-2b3c8f4a.jpg"
          iconPath="M12 12h40v4H12zm0 12h40v4H12zm0 12h40v4H12zm0 12h40v4H12z"
        />
      </div>
    </section>
  );
}

/* ----------------------------- Products ----------------------------- */

function ProductCard({ title, img, items = [], onClick }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick?.()}
      className="bg-white rounded shadow-md overflow-hidden hover:-translate-y-1.5 hover:shadow-2xl transition cursor-pointer"
      aria-label={`Open ${title} details`}
    >
      <img src={img} alt={title} className="w-full h-[190px] object-cover border-b-4 border-cta" />
      <h4 className="m-4 mb-2 text-brand font-semibold">{title}</h4>
      <ul className="m-0 mb-4 ml-9 mr-4 text-[#444] list-disc">
        {items.map((it, idx) => (
          <li key={idx} className="my-1.5">
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Products({ onOpenAgri, onOpenMedical, onOpenCraft }) {
  return (
    <section id="products" aria-label="Products" className="max-w-[1150px] mx-auto my-14 px-5">
      <h2 className="text-3xl text-brand font-extrabold border-b-4 border-cta pb-2 mb-6">Our Products</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
        <ProductCard
          title="Agri & Food Products"
          img="https://i.ibb.co/ymZd6KD6/agri-food-product-division-1569186.jpg"
          items={[
            "Spices & Masalas",
            "Basmati & Non‑Basmati Rice",
            "Pulses & Lentils",
            "Dry Fruits & Nuts",
            "Jaggery & Organic Sugar",
          ]}
          onClick={onOpenAgri}
        />
        <ProductCard
          title="Handicrafts & Home Decor"
          img="https://i.ibb.co/1fGSf3nY/Adobe-Stock-549310892-Preview.jpg"
          items={[
            "Wooden Crafts & Furniture",
            "Metalware & Brassware",
            "Textiles & Soft Furnishings",
            "Pottery & Ceramics",
            "Sustainable & Eco Decor",
          ]}
          onClick={onOpenCraft}
        />
        <ProductCard
          title="Medical, Wellness & Pharmaceuticals"
          img="https://i.ibb.co/v43cGpV7/IMG-20250819-WA0040.jpg"
          items={[
            "Disposables & Respiratory",
            "Transfusion & IV Therapy",
            "Surgery & Drainage",
            "Urology & Dialysis",
            "Gastroenterology & General",
          ]}
          onClick={onOpenMedical}
        />
        <ProductCard
          title="Leather, Fashion & Apparel"
          img="https://i.ibb.co/SD1yF74w/Leather-Being-Made.jpg"
          items={[
            "Belts, wallets, handbags",
            "Kolhapuris & juttis",
            "Scarves, shawls, stoles",
            "Costume jewellery",
            "Casual, ethnic, workwear",
          ]}
        />
        <ProductCard
          title="Consumer Electronics"
          img="https://i.ibb.co/vCKJYgQK/shutterstock-1393465571.jpg"
          items={["Power banks, smartwatches, earphones", "Chargers, cables, cases", "Fans, LED lights"]}
        />
        <ProductCard
          title="Automotive Parts & Industrial"
          img="https://i.ibb.co/kV7kKZHH/Adobe-Stock-1102805644-Preview.jpg"
          items={[
            "Filters, brake pads, bearings, clutch plates",
            "Seat covers, lighting kits",
            "Tyres & tubes",
            "Minerals, dyes, pigments",
            "Tiles, sanitary fittings",
          ]}
        />
        <ProductCard
          title="Machinery, Tools & Equipment"
          img="https://i.ibb.co/Dfgphbtv/pmkvy-lab-tools-equipment-and-machinery-1000x1000.jpg"
          items={["Small industrial machinery", "Power tools", "Agricultural machinery"]}
        />
        <ProductCard
          title="Building & Construction Materials"
          img="https://i.ibb.co/KpLJsPMP/building-under-construction.jpg"
          items={["Cement, steel bars, rebar", "Ceramic tiles, sanitaryware", "Doors, windows, roofing sheets", "Paints & coatings"]}
        />
        <ProductCard
          title="Chemicals & Allied Products"
          img="https://i.ibb.co/v6p4wfCY/Chemicals-Allied-Products2.jpg"
          items={["Industrial acids & solvents", "Dyes & pigments", "Fertilisers & pesticides"]}
        />
      </div>
    </section>
  );
}

/* ----------------------------- Agri Modal (Tabs) ----------------------------- */

function AgriTabs() {
  const tabs = [
    { id: "spices", label: "Spices & Condiments", panelId: "tp-spices" },
    { id: "grains", label: "Grains, Cereals & Pulses", panelId: "tp-grains" },
    { id: "nuts", label: "Nuts & Dry Fruits", panelId: "tp-nuts" },
    { id: "oils", label: "Oilseeds & Edible Oils", panelId: "tp-oils" },
    { id: "processed", label: "Processed Food & Beverages", panelId: "tp-processed" },
    { id: "frozen", label: "Frozen Food", panelId: "tp-frozen" },
  ];
  const [active, setActive] = React.useState("spices");
  const listRef = React.useRef(null);

  function onKeyDown(e) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const order = tabs.map((t) => t.id);
    const i = order.indexOf(active);
    const nextIdx =
      e.key === "Home"
        ? 0
        : e.key === "End"
        ? order.length - 1
        : e.key === "ArrowRight"
        ? (i + 1) % order.length
        : (i - 1 + order.length) % order.length;
    setActive(order[nextIdx]);
    const buttons = listRef.current?.querySelectorAll('[role="tab"]');
    setTimeout(() => buttons?.[nextIdx]?.focus?.(), 0);
  }

  return (
    <div>
      <div
        ref={listRef}
        className="flex flex-wrap gap-2 p-1 border-b border-gray-200"
        role="tablist"
        aria-label="Agri categories"
        onKeyDown={onKeyDown}
      >
        {tabs.map((t) => {
          const selected = active === t.id;
          return (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              role="tab"
              aria-selected={selected}
              aria-controls={t.panelId}
              className={`px-3 py-2 rounded-lg font-bold border text-brand ${
                selected ? "bg-amber-100 border-amber-300" : "bg-[#f1f5fb] border-[#dbe6ff] hover:bg-amber-50"
              }`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Spices */}
      <div
        id="tp-spices"
        role="tabpanel"
        aria-labelledby="tab-spices"
        aria-hidden={active !== "spices"}
        className={`${active === "spices" ? "block" : "hidden"} p-3`}
      >
        <div className="flex items-center gap-4 bg-[#f9fbff] border border-[#eef2ff] rounded-lg p-3 mb-4">
          <img
            src="https://i.ibb.co/8n5GvkMm/shutterstock-1167387610-spice-retailers-17-9gh9o.jpg"
            alt="Assorted Indian spices"
            className="w-[120px] h-[84px] object-cover rounded"
          />
          <p className="m-0">
            India is globally recognized as the “Land of Spices,” and we bring a curated selection of whole and powdered spices known for high quality and potent flavor.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/JFpM7KCF/6mm-extra-bold-black-pepper-500x500.webp"
              alt="Black Pepper"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Black Pepper</h5>
              <p className="m-0">
                <strong>Varieties:</strong> Malabar, Tellicherry, TGEB, TGSEB
              </p>
              <p className="m-0">
                <strong>Grades:</strong> 550 GL, 500 GL
              </p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img src="https://i.ibb.co/s9L5Tzz7/cardamon.webp" alt="Cardamom" className="w-full h-[150px] object-cover" />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Cardamom</h5>
              <p className="m-0">
                <strong>Varieties:</strong> Green (Small), Black (Large)
              </p>
              <p className="m-0">
                <strong>Grades:</strong> 8mm, 7.5mm, 7mm
              </p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/PGvLD8JC/natural-turmeric-finger-500x500.webp"
              alt="Turmeric"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Turmeric</h5>
              <p className="m-0">
                <strong>Varieties:</strong> Erode, Sangli, Nizamabad
              </p>
              <p className="m-0">
                <strong>Forms:</strong> Whole Dried Fingers, Powder (Curcumin specific)
              </p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/0pjxBSqh/europeon-cumin-seed-high-purity-export-variety-500x500.webp"
              alt="Cumin Seeds"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Cumin Seeds</h5>
              <p className="m-0">
                <strong>Varieties:</strong> 99% purity, 98% purity
              </p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img src="https://i.ibb.co/ZRRjNdLv/vl-product-20-07-24975.jpg" alt="Red Chilli" className="w-full h-[150px] object-cover" />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Red Chilli</h5>
              <p className="m-0">
                <strong>Varieties:</strong> Byadagi, Guntur Sannam S4, Kashmiri
              </p>
              <p className="m-0">
                <strong>Forms:</strong> Whole, Flakes, Powder
              </p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/RkF7JX5t/spices-spice-blend-garam-masala.webp"
              alt="Other key spices"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Other Key Spices</h5>
              <p className="m-0">
                Whole/Powdered Coriander, Fennel, Fenugreek, Clove, Cassia Cinnamon, Star Anise, Nutmeg
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grains */}
      <div
        id="tp-grains"
        role="tabpanel"
        aria-labelledby="tab-grains"
        aria-hidden={active !== "grains"}
        className={`${active === "grains" ? "block" : "hidden"} p-3`}
      >
        <div className="flex items-center gap-4 bg-[#f9fbff] border border-[#eef2ff] rounded-lg p-3 mb-4">
          <img
            src="https://i.ibb.co/1GnF9X0k/istock-000020447381-medium.webp"
            alt="Grains and pulses assortment"
            className="w-[120px] h-[84px] object-cover rounded"
          />
          <p className="m-0">
            Our portfolio includes staples that form the backbone of global diets, processed and packaged to retain natural goodness.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/xSczdx62/different-varieties-of-basmati-rice.jpg"
              alt="Basmati Rice"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Basmati Rice</h5>
              <p className="m-0">
                <strong>Varieties:</strong> 1121 (Sella, Golden Sella, Steam), 1509, Pusa, Traditional
              </p>
              <p className="m-0">
                <strong>Specialty:</strong> Parboiled, White, Brown
              </p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/8LF6z7kq/types-of-dals-with-names.webp"
              alt="Pulses and Lentils"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Pulses & Lentils</h5>
              <p className="m-0">
                <strong>Lentils:</strong> Masoor, Moong, Toor Dal
              </p>
              <p className="m-0">
                <strong>Beans & Peas:</strong> Kabuli/Desi Chickpeas, Rajma, Black‑Eyed Peas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Nuts */}
      <div
        id="tp-nuts"
        role="tabpanel"
        aria-labelledby="tab-nuts"
        aria-hidden={active !== "nuts"}
        className={`${active === "nuts" ? "block" : "hidden"} p-3`}
      >
        <div className="flex items-center gap-4 bg-[#f9fbff] border border-[#eef2ff] rounded-lg p-3 mb-4">
          <img
            src="https://i.ibb.co/CsnGj9p7/istockphoto-1154896831-612x612.jpg"
            alt="Nuts and dry fruits"
            className="w-[120px] h-[84px] object-cover rounded"
          />
          <p className="m-0">
            We source high‑quality nuts and dry fruits for direct consumption and for confectionery and bakery industries worldwide.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/Hp481rdn/high-protein-runner-types-bold-raw-groundnut-for-human-consumption-872.jpg"
              alt="Peanuts"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Peanuts</h5>
              <p className="m-0">
                <strong>Varieties:</strong> Bold, Java, Runner
              </p>
              <p className="m-0">
                <strong>Forms:</strong> Raw, Blanched, Roasted
              </p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img src="https://i.ibb.co/YTWLv6c8/blog-cashew-grade.jpg" alt="Cashew Nuts" className="w-full h-[150px] object-cover" />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Cashew Nuts</h5>
              <p className="m-0">
                <strong>Grades:</strong> W180, W240, W320, SW, LWP
              </p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img src="https://i.ibb.co/NnVQBd0K/almonds-9.jpg" alt="Almonds" className="w-full h-[150px] object-cover" />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Almonds</h5>
              <p className="m-0">
                <strong>Forms:</strong> Raw, Blanched, Sliced
              </p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/3mmgpZzG/600-combo-pack-of-almonds-cashews-raisins-walnuts-kaju-badam-original-imah6ex7gb5hsuwa.webp"
              alt="Other Dry Fruits"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Other Dry Fruits</h5>
              <p className="m-0">Raisins, Walnuts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Oils */}
      <div
        id="tp-oils"
        role="tabpanel"
        aria-labelledby="tab-oils"
        aria-hidden={active !== "oils"}
        className={`${active === "oils" ? "block" : "hidden"} p-3`}
      >
        <div className="flex items-center gap-4 bg-[#f9fbff] border border-[#eef2ff] rounded-lg p-3 mb-4">
          <img
            src="https://i.ibb.co/tMjYPjkK/edible-oil-industry-urges-government-to-resume-futures-trading-for-farmers-support.webp"
            alt="Oilseeds and oils"
            className="w-[120px] h-[84px] object-cover rounded"
          />
        <p className="m-0">Catering to culinary and industrial sectors with high‑grade oilseeds and refined oils.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img src="https://i.ibb.co/hJFHvpMH/oil-seed-650.jpg" alt="Oilseeds" className="w-full h-[150px] object-cover" />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Oilseeds</h5>
              <p className="m-0">Sesame (Hulled & Natural), Groundnuts, Castor Seeds</p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img src="https://i.ibb.co/0jRzyf0N/About-Us.jpg" alt="Edible Oils" className="w-full h-[150px] object-cover" />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Edible Oils</h5>
              <p className="m-0">Sesame Oil, Castor Oil, Mustard Oil, Groundnut Oil</p>
            </div>
          </div>
        </div>
      </div>

      {/* Processed */}
      <div
        id="tp-processed"
        role="tabpanel"
        aria-labelledby="tab-processed"
        aria-hidden={active !== "processed"}
        className={`${active === "processed" ? "block" : "hidden"} p-3`}
      >
        <div className="flex items-center gap-4 bg-[#f9fbff] border border-[#eef2ff] rounded-lg p-3 mb-4">
          <img
            src="https://i.ibb.co/Qjx1Nvt5/processed-food.webp"
            alt="Processed foods"
            className="w-[120px] h-[84px] object-cover rounded"
          />
          <p className="m-0">Convenience without compromising on authentic taste, packed for extended shelf life.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/Y4jZwcP2/istockphoto-157418534-612x612.jpg"
              alt="Tea and coffee"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Tea & Coffee</h5>
              <p className="m-0">
                <strong>Tea:</strong> CTC, Green, Darjeeling, Assam
              </p>
              <p className="m-0">
                <strong>Coffee:</strong> Arabica & Robusta (Green & Roasted)
              </p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/3mZmsHfg/360-F-173416361-2-YCa-Yy-Xr-Vk6nh-No-Ikg21515-HUWseyqyr.jpg"
              alt="Snacks and confectionery"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Snacks & Confectionery</h5>
              <p className="m-0">Namkeen, Biscuits, and Confectionery</p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img src="https://i.ibb.co/PZx4Ys76/800-5d63f42f318ad.webp" alt="Fruit pulps" className="w-full h-[150px] object-cover" />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Fruit Pulp & Concentrates</h5>
              <p className="m-0">Mango (Alphonso, Totapuri), Guava, Pomegranate Concentrate</p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img
              src="https://i.ibb.co/1NKY5dq/health-benefits-of-jaggery.webp"
              alt="Natural sweeteners"
              className="w-full h-[150px] object-cover"
            />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Natural Sweeteners</h5>
              <p className="m-0">Jaggery (Block & Powder), Organic Cane Sugar</p>
            </div>
          </div>
        </div>
      </div>

      {/* Frozen */}
      <div
        id="tp-frozen"
        role="tabpanel"
        aria-labelledby="tab-frozen"
        aria-hidden={active !== "frozen"}
        className={`${active === "frozen" ? "block" : "hidden"} p-3`}
      >
        <div className="flex items-center gap-4 bg-[#f9fbff] border border-[#eef2ff] rounded-lg p-3 mb-4">
          <img
            src="https://i.ibb.co/WWKWtTwP/foodtechbiz-2023-05-975d1722-0a25-44cb-ad4b-3bef6ae4479b-frozen-food-table-arrangement.jpg"
            alt="Frozen foods"
            className="w-[120px] h-[84px] object-cover rounded"
          />
          <p className="m-0">Integrity maintained through a reliable cold chain for quality and freshness on arrival.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img src="https://i.ibb.co/6JtsKFhS/frozen-meat.png" alt="Frozen meat" className="w-full h-[150px] object-cover" />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Meat Products</h5>
              <p className="m-0">Frozen Buffalo Meat (Boneless), Processed Chicken</p>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow">
            <img src="https://i.ibb.co/M58prLr8/stir-fry-macro.jpg" alt="Frozen vegetables" className="w-full h-[150px] object-cover" />
            <div className="p-3">
              <h5 className="text-brand font-semibold mb-2">Frozen Vegetables</h5>
              <p className="m-0">Green Peas, Corn, Mixed Vegetables</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Medical Modal (Tabs) ----------------------------- */

function MedicalTabs() {
  const tabs = [
    { id: "anes", label: "Anesthesia", panelId: "tp-anes" },
    { id: "trans", label: "Transfusion", panelId: "tp-trans" },
    { id: "surg", label: "Surgery", panelId: "tp-surg" },
    { id: "urol", label: "Urology", panelId: "tp-urol" },
    { id: "gastro", label: "Gastroenterology", panelId: "tp-gastro" },
    { id: "general", label: "General Medical", panelId: "tp-general" },
  ];
  const [active, setActive] = React.useState("anes");
  const listRef = React.useRef(null);

  function onKeyDown(e) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const order = tabs.map((t) => t.id);
    const i = order.indexOf(active);
    const nextIdx =
      e.key === "Home"
        ? 0
        : e.key === "End"
        ? order.length - 1
        : e.key === "ArrowRight"
        ? (i + 1) % order.length
        : (i - 1 + order.length) % order.length;
    setActive(order[nextIdx]);
    const buttons = listRef.current?.querySelectorAll('[role="tab"]');
    setTimeout(() => buttons?.[nextIdx]?.focus?.(), 0);
  }

  const TabBar = (
    <div
      ref={listRef}
      className="flex flex-wrap gap-2 p-1 border-b border-gray-200"
      role="tablist"
      aria-label="Medical categories"
      onKeyDown={onKeyDown}
    >
      {tabs.map((t) => {
        const selected = active === t.id;
        return (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            role="tab"
            aria-selected={selected}
            aria-controls={t.panelId}
            className={`px-3 py-2 rounded-lg font-bold border text-brand ${
              selected ? "bg-amber-100 border-amber-300" : "bg-[#f1f5fb] border-[#dbe6ff] hover:bg-amber-50"
            }`}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );

  const ListBlock = ({ children }) => (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">{children}</div>
  );
  const Block = ({ title, items }) => (
    <div className="border border-gray-200 rounded-lg p-3 bg-white shadow">
      <h5 className="text-brand font-semibold mb-2">{title}</h5>
      <ul className="m-0 ml-5 list-disc text-[#444]">
        {items.map((it, idx) => (
          <li key={idx} className="my-1">
            {it}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div>
      {TabBar}

      {/* Anesthesia */}
      <div id="tp-anes" role="tabpanel" aria-labelledby="tab-anes" aria-hidden={active !== "anes"} className={`${active === "anes" ? "block" : "hidden"} p-3`}>
        <ListBlock>
          <Block title="Suction Catheter" items={["Removes airway secretions", "Effective length 50 cm (total 53 cm)", "Sizes 5–18 FG"]} />
          <Block title="Guedel Airways" items={["Maintains oropharyngeal airway", "Sizes 000–5"]} />
          <Block title="Nebulizer Masks (Aerosol Kits)" items={["Mask + chamber + 210 cm tube", "Nebulization ~3 cc/10 mins"]} />
          <Block title="HI MASK / OXY LOCK" items={["Variable venturi; transparent mask", "Adjustable strap; 210 cm tube"]} />
          <Block title="Epidural Kit" items={["Tuohy needle, epidural catheter", "LOR syringe and filter"]} />
          <Block title="RESQ BAG (Manual Resuscitators)" items={["Disposable/reusable; pressure limit", "360° swivel; adult/child/infant"]} />
          <Block title="FLEXI MASK (Oxygen)" items={["Medical‑grade PVC; adjustable strap", "210 cm tube"]} />
          <Block title="OXY SET (Twin Bore)" items={["Twin nasal tips; continuous equal flow", "Adult/child/infant/neonate; 210 cm"]} />
        </ListBlock>
      </div>

      {/* Transfusion */}
      <div id="tp-trans" role="tabpanel" aria-labelledby="tab-trans" aria-hidden={active !== "trans"} className={`${active === "trans" ? "block" : "hidden"} p-3`}>
        <ListBlock>
          <Block title="I.V. Cannula" items={["Kink‑resistant FEP‑Teflon; smooth flow", "Gauges 14,16,18,20,22,24,26"]} />
          <Block title="RMS Vented Infusion Set" items={["Air vent, barrier filter, roller controller", "Flash ball port; 150 cm tube"]} />
          <Block title="STERIFLO (Premium)" items={["DEHP‑free; rotating luer lock", "1.2 μm air vent; Y‑injection"]} />
          <Block title="BURETTA (Measured Volume)" items={["DEHP‑free 150 ml burette; clear scale", "Auto shut‑off valve; 60 drops/ml"]} />
          <Block title="VOLUFIX PLUS (Paediatric)" items={["DEHP‑free 100 ml microdrip 60 drops/ml", "Patented hanger"]} />
          <Block title="CVP Manometer" items={["Monitoring −4 cm to +34 cm", "Sliding indicator"]} />
          <Block title="CENTRO (CVC Kit)" items={["Soft “J” tip guide wire", "Central access for fluids/meds"]} />
          <Block title="BI‑VALVE (3‑Way Stopcock)" items={["Lipid‑resistant; smooth rotation", "Pressure infusion/IBP"]} />
          <Block title="EXTEENA (Needle‑Free)" items={["Clear‑body IV connector"]} />
          <Block title="PM‑O‑LINE / VEIN‑O‑LINE" items={["High‑pressure extension lines"]} />
          <Block title="HI LINE / HI LINE SPIRAL" items={["Protects cannula with movement"]} />
          <Block title="Peritoneal Dialysis Set" items={["Catheter + connector"]} />
          <Block title="Umbilical Catheter" items={["Neonatal arterial/venous access"]} />
        </ListBlock>
      </div>

      {/* Surgery */}
      <div id="tp-surg" role="tabpanel" aria-labelledby="tab-surg" aria-hidden={active !== "surg"} className={`${active === "surg" ? "block" : "hidden"} p-3`}>
        <ListBlock>
          <Block title="Romo Vac Set" items={["Closed‑wound suction"]} />
          <Block title="ROMO SEAL" items={["Under‑water seal drainage"]} />
          <Block title="Chest Drainage Catheters" items={["Thoracic drainage"]} />
          <Block title="Thoracic Trocar Catheter" items={["Trocar for safe insertion"]} />
          <Block title="Yankaur Suction Set" items={["High‑capacity bulb; flexible tube"]} />
          <Block title="VACCU SUCK Set" items={["Rigid transparent handle"]} />
          <Block title="Suction Connecting Tubes" items={["Device connectors"]} />
          <Block title="Tracheostomy Tubes" items={["Bypass obstruction / long‑term support"]} />
        </ListBlock>
      </div>

      {/* Urology */}
      <div id="tp-urol" role="tabpanel" aria-labelledby="tab-urol" aria-hidden={active !== "urol"} className={`${active === "urol" ? "block" : "hidden"} p-3`}>
        <ListBlock>
          <Block title="Urine Collecting Bags" items={["Standard urine bags"]} />
          <Block title="Male Cath / Sil Cath" items={["External catheters"]} />
          <Block title="Urometer" items={["Measured volume chamber"]} />
          <Block title="Urometer 500" items={["500 ml volume chamber"]} />
          <Block title="Nelaton Catheter" items={["Short‑term bladder drainage"]} />
          <Block title="Uro Cath (Foley)" items={["Balloon retention in bladder"]} />
        </ListBlock>
      </div>

      {/* Gastro */}
      <div id="tp-gastro" role="tabpanel" aria-labelledby="tab-gastro" aria-hidden={active !== "gastro"} className={`${active === "gastro" ? "block" : "hidden"} p-3`}>
        <ListBlock>
          <Block title="Nasogastric Tube" items={["Feeding or decompression"]} />
          <Block title="Salem Sump Tube" items={["Double‑lumen suction"]} />
          <Block title="Infant Feeding Tube" items={["Soft, flexible feeding tube"]} />
          <Block title="COLO Bag (Colostomy)" items={["Waste collection from stoma"]} />
        </ListBlock>
      </div>

      {/* General */}
      <div id="tp-general" role="tabpanel" aria-labelledby="tab-general" aria-hidden={active !== "general"} className={`${active === "general" ? "block" : "hidden"} p-3`}>
        <ListBlock>
          <Block title="Respirometer" items={["Measures lung capacity"]} />
          <Block title="Syringes & Needles" items={["Full range of sizes"]} />
          <Block title="Face Masks, Gloves & PPE" items={["Personal protective equipment"]} />
          <Block title="Cotton, Gauze, Dressings" items={["Wide variety of surgical dressings"]} />
          <Block title="Hospital Furniture & Equipment" items={["Beds, trolleys, equipment"]} />
          <Block title="Clamps" items={["Clamping devices"]} />
          <Block title="ECG Electrodes" items={["Disposable electrodes"]} />
          <Block title="Trimmer (Prep Razor)" items={["Pre‑op hair removal"]} />
          <Block title="Adult Diapers" items={["Incontinence care"]} />
          <Block title="Disposable Underpads" items={["Leak protection"]} />
          <Block title="INTRA SHIELD (IV Dressing)" items={["Transparent dressing for IV sites"]} />
        </ListBlock>
      </div>
    </div>
  );
}

/* ----------------------------- Handicrafts Modal (Tabs) ----------------------------- */

function HandicraftsTabs() {
  const tabs = [
    { id: "wood", label: "Wooden Crafts & Furniture", panelId: "hc-wood" },
    { id: "metal", label: "Metalware & Brassware", panelId: "hc-metal" },
    { id: "textile", label: "Textiles & Soft Furnishings", panelId: "hc-textile" },
    { id: "pottery", label: "Pottery & Ceramics", panelId: "hc-pottery" },
    { id: "sustain", label: "Sustainable & Eco Decor", panelId: "hc-sustain" },
  ];
  const [active, setActive] = React.useState("wood");
  const listRef = React.useRef(null);

  function onKeyDown(e) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const order = tabs.map((t) => t.id);
    const i = order.indexOf(active);
    const nextIdx =
      e.key === "Home"
        ? 0
        : e.key === "End"
        ? order.length - 1
        : e.key === "ArrowRight"
        ? (i + 1) % order.length
        : (i - 1 + order.length) % order.length;
    setActive(order[nextIdx]);
    const buttons = listRef.current?.querySelectorAll('[role="tab"]');
    setTimeout(() => buttons?.[nextIdx]?.focus?.(), 0);
  }

  const TabBar = (
    <div
      ref={listRef}
      className="flex flex-wrap gap-2 p-1 border-b border-gray-200"
      role="tablist"
      aria-label="Handicrafts categories"
      onKeyDown={onKeyDown}
    >
      {tabs.map((t) => {
        const selected = active === t.id;
        return (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            role="tab"
            aria-selected={selected}
            aria-controls={t.panelId}
            className={`px-3 py-2 rounded-lg font-bold border text-brand ${
              selected ? "bg-amber-100 border-amber-300" : "bg-[#f1f5fb] border-[#dbe6ff] hover:bg-amber-50"
            }`}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );

  const Intro = ({ src, alt, text }) => (
    <div className="flex items-center gap-4 bg-[#f9fbff] border border-[#eef2ff] rounded-lg p-3 mb-4">
      <img src={src} alt={alt} className="w-[120px] h-[84px] object-cover rounded" />
      <p className="m-0">{text}</p>
    </div>
  );
  const ListBlock = ({ children }) => (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">{children}</div>
  );
  const Block = ({ title, items }) => (
    <div className="border border-gray-200 rounded-lg p-3 bg-white shadow">
      <h5 className="text-brand font-semibold mb-2">{title}</h5>
      <ul className="m-0 ml-5 list-disc text-[#444]">
        {items.map((it, idx) => (
          <li key={idx} className="my-1">
            {it}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div>
      <p>
        India’s handicrafts blend timeless artistry and cultural richness with modern aesthetics; AMAD NEXUS connects
        authentic pieces to elevate interiors.
      </p>
      {TabBar}

      <div></div> id="hc-wood" role="tabpanel" aria-labelledby="tab-wood" aria-hidden={active !== "wood"} className={`${active === "wood" ? "block" : "hidden"} p-3`}
        <Intro
          src="https://picsum.photos/seed/woodcraft/800/600"
          alt="Wooden carving and furniture"
          text="Sheesham, Mango, Teak, and Kashmir Walnut with carving, inlay, and jali work from artisan clusters across India."
        />
        <ListBlock>
          <Block title="General Wooden Crafts" items={["Decor and utility in classic motifs"]} />
          <Block
            title="Furniture"
            items={["Hand‑carved coffee/console tables, accent chairs, antique cabinets with brass inlay"]}
          />
          <Block
            title="Decorative Items"
            items={["Jewelry boxes, carved wall panels, animal figurines (elephants, camels)"]}
          />
          <Block title="Utility & Decor" items={["Wooden bowls, trays, candle holders, picture frames"]} />
        </ListBlock>
        <h5 className="text-brand font-semibold mt-4">Kashmiri</h5>
      </div>  
  );
}