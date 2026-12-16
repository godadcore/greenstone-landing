import { useEffect, useRef, useState } from "react"

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`
const products = [
  { name: "Cold-Pressed Moringa Oil", short: "Moringa Oil", image: "d577404230bdbad0.png", description: "100% pure botanical oil to deeply nourish, repair, and protect your skin and hair.", use: "Massage a few drops into skin, or smooth over the ends of your hair.", crop: ["116.24%", "114.59%", "-8.29%", "-7.32%"], ratio: 625 / 633.971 },
  { name: "Organic Leaf Powder", short: "Leaf Powder", image: "bbea140c79ee4820.png", description: "Finely milled raw superfood to boost daily immunity, energy, and nutrient intake.", use: "Stir into a smoothie, yogurt, or a favorite dressing.", crop: ["115.45%", "115.84%", "-7.89%", "-8.26%"], ratio: 625 / 622.886 },
  { name: "Herbal Moringa Tea", short: "Herbal Tea", image: "6d2986075a9a81ec.png", description: "A soothing, caffeine-free herbal infusion packed with natural antioxidants.", use: "Steep in hot water and enjoy as part of your daily ritual.", crop: ["114.41%", "116.76%", "-6.93%", "-8.1%"], ratio: 625 / 612.43 },
]
const partners = [
  ["Nexora", "2fdbd3c42fa8dbcf.svg", "Antonio:Regular", 400, 33.97, 41.88],
  ["Nexivo", "60043ee40d92f86f.svg", "Cabin:SemiBold", 600, 41.81, 51.545],
  ["Nexora", "346986e2f2bec477.svg", "Antonio:Regular", 400, 33.97, 41.88],
  ["Braina", "53075eb1a04c5540.svg", "Farro:Medium", 500, 40.273, 53.489],
  ["Fluxenta", "0c11fc818867c468.svg", "Arial", 400, 33.97, 41.88],
  ["Synthora", "8131d0e64feebd48.svg", "Antonio:Regular", 400, 36.235, 40.484],
] as const
const methods = [
  { title: "Cold-Pressed Purity", icon: "383d0f08efe6f72f.svg", description: "Seeds are cold-pressed at low heat to keep natural nutrients and skin-nourishing oils intact." },
  { title: "Farm-to-Shelf Traceability", icon: "31630e2a5252ea2a.svg", description: "Sourced directly from trusted growers and processed in clean batches for consistent quality." },
]
const qualities = [
  ["Cold-Pressed Purity", "2588b8c0f7b3e6e3.svg"], ["Farm-to-Shelf Traceability", "94b1b9753d954738.svg"],
  ["Small Batch Tested", "c5dbfc3c4288cf10.svg"], ["Nutrient Dense", "723b4bd20217320e.svg"], ["Zero Additives", "175c1e0d49e98dd4.svg"],
] as const
const promises = [
  ["100% Pure & Cold-Pressed", "5dd77b935b7ec7f1.svg"], ["Direct From Local Farms", "c7ca012cc97bc07f.svg"], ["Zero Fillers or Additives", "5a5443d81c3d80b8.svg"],
] as const
const quotes = [
  "Switching to Greenstone changed how we formulate. What used to take hours of sourcing and testing is now handled cleanly, with better purity and consistency.",
  "What used to take hours of sourcing and testing is now handled cleanly, with better purity and consistency.",
]
const faqs = [
  ["Where is Greenstone moringa sourced?", "We source our moringa directly from trusted local growers in Nigeria and process it in small batches."],
  ["What’s the difference between the oil, powder, and tea?", "The oil is cold-pressed from moringa seeds for skin and hair. The powder is made from finely milled leaves, while the herbal tea is a caffeine-free infusion."],
  ["Do your products contain fillers or additives?", "No. Greenstone products are made without fillers or additives."],
  ["Can I place an order here?", "This is an interactive preview. You can explore products and try the bag, but no orders or payments are accepted."],
]
const navigation = [["Products", "#products"], ["Sourcing", "#sourcing"], ["Benefits", "#benefits"], ["FAQ", "#faq"]] as const
type Panel = "shop" | "faq" | "sourcing" | number | null

function Icon({ file, className = "" }: { file: string; className?: string }) {
  return <img src={asset(file)} alt="" aria-hidden="true" className={`block h-auto shrink-0 ${className}`} />
}

function Photo({ file, alt, className = "", crop }: { file: string; alt: string; className?: string; crop?: string[] }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role={alt ? "img" : undefined} aria-label={alt || undefined} className={`grid place-items-center bg-[#e3eadc] p-3 text-center text-sm text-greenstone ${className}`}>{alt || "Image unavailable"}</div>
  return <img src={asset(file)} alt={alt} onError={() => setFailed(true)} className={`block ${className}`} style={crop ? { width: crop[0], height: crop[1], left: crop[2], top: crop[3] } : undefined} />
}

function Logo({ variant = "header" }: { variant?: "header" | "cta" | "footer" }) {
  const footer = variant === "footer"
  return <span className={`flex items-center ${footer ? "gap-[calc(22.521*var(--u))]" : "gap-[max(8px,calc(30.054*var(--u)))]"}`} role="img" aria-label="Greenstone">
    <Icon file={footer ? "962f7b60f36a5eb8.svg" : variant === "cta" ? "def88d0305666bea.svg" : "a48380fb98b257f6.svg"} className={footer ? "w-[max(23px,calc(45.071*var(--u)))]" : "w-[max(24px,calc(60.148*var(--u)))]"} />
    <Icon file={footer ? "be9aa716c463c20d.svg" : "a7f9b77f1ade9a1a.svg"} className={footer ? "w-[max(110px,calc(216.408*var(--u)))]" : "w-[max(116px,calc(288.799*var(--u)))]"} />
  </span>
}

const action = "inline-flex min-h-11 items-center justify-center gap-1 rounded-[max(9px,calc(19.605*var(--u)))] px-[max(14px,calc(32.675*var(--u)))] py-2 font-['Geist:Medium'] text-[max(14px,calc(22.872*var(--u)))] leading-[1.4] font-medium tracking-[.02em] transition-colors"
const primary = `${action} bg-[#000d14] text-white hover:bg-[#294c39]`
const outline = `${action} border border-[#ededed] text-black hover:bg-[#e8f1e5]`
const secondary = `${outline} bg-white`
const badge = "inline-block rounded-full border border-[#f2f2f2] bg-[#fafafa] px-4 py-1 font-['Inter:Regular'] text-[max(12px,calc(22.872*var(--u)))] tracking-[.03em] uppercase text-[#61615d]"
const heading = "text-[max(32px,calc(65.349*var(--u)))] leading-[1.15] [font-feature-settings:'ordn'_1,'dlig'_1]"
const body = "text-[max(14px,calc(26.14*var(--u)))] leading-[1.5] text-[#555651]"
const outer = "mx-auto w-[90%] max-w-[1760px]"

function Explore({ alternate = false }: { alternate?: boolean }) {
  return <a className={primary} href="#products">Explore Products <Icon file={alternate ? "605596594f2a0130.svg" : "a7b48a229bfbf5c0.svg"} className={alternate ? "w-[max(18px,calc(34.696*var(--u)))]" : "w-[max(18px,calc(32.675*var(--u)))]"} /></a>
}

function ProductPhoto({ index }: { index: number }) {
  const product = products[index]
  return <div className="relative w-full overflow-hidden" style={{ aspectRatio: product.ratio }}>
    <Photo key={product.image} file={product.image} alt={product.name} crop={product.crop} className="absolute inset-0 h-full w-full max-w-none" />
  </div>
}

export default function App() {
  const [panel, setPanel] = useState<Panel>(null)
  const [cart, setCart] = useState([0, 0, 0])
  const [quote, setQuote] = useState(0)
  const [menu, setMenu] = useState(false)
  const [notice, setNotice] = useState("")
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const modalTitle = useRef<HTMLHeadingElement>(null)
  const count = cart.reduce((sum, item) => sum + item, 0)
  const panelOpen = panel !== null

  useEffect(() => {
    const node = dialog.current
    if (panelOpen && node && !node.open) node.showModal()
    if (!panelOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = previous }
  }, [panelOpen])

  useEffect(() => {
    if (panel !== null) modalTitle.current?.focus()
  }, [panel])

  const show = (value: NonNullable<Panel>) => {
    if (!dialog.current?.open) opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setNotice("")
    setPanel(value)
  }
  const updateCart = (index: number, delta: number) => {
    setCart(current => current.map((quantity, i) => i === index ? Math.max(0, quantity + delta) : quantity))
    setNotice(delta > 0 ? `${products[index].short} added to your bag.` : `${products[index].short} removed from your bag.`)
  }

  useEffect(() => {
    if (!menu) return
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenu(false) }
    const previous = document.body.style.overflow
    if (!panelOpen) document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      if (!panelOpen) document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [menu, panelOpen])

  const closeMenu = () => setMenu(false)

  const navLinks = (links: readonly (readonly [string, string])[], className = "inline-flex min-h-11 items-center hover:underline") => links.map(([label, href]) =>
    href === "#faq"
      ? <button key={label} type="button" onClick={() => { closeMenu(); show("faq") }} className={`cursor-pointer ${className}`}>FAQ</button>
      : <a key={label} href={href} onClick={closeMenu} className={className}>{label}</a>,
  )

  return (
    <div id="top" className="bg-paper text-[#0b1713]">
      <header className="relative z-30 bg-white">
        <div className={`${outer} flex min-h-[72px] items-center justify-between gap-x-4 py-[max(10px,calc(28.9*var(--u)))]`}>
          <a href="#top" aria-label="Greenstone home" className="inline-flex min-h-11 items-center"><Logo /></a>
          <nav aria-label="Primary" className="hidden items-center gap-[calc(54.4*var(--u))] font-['Inter:Semi_Bold'] text-[max(14px,calc(24*var(--u)))] font-semibold text-greenstone md:flex">{navLinks(navigation)}</nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => show("shop")} className="inline-flex min-h-11 cursor-pointer items-center gap-[max(7px,calc(23.8*var(--u)))] rounded-[max(9px,calc(20*var(--u)))] bg-greenstone px-[max(11px,calc(35.7*var(--u)))] py-2 font-['Inter:Bold'] text-[max(14px,calc(24*var(--u)))] font-bold text-paper hover:bg-[#1b4327]">
              <Icon file="2e4df51afbe87a99.svg" className="w-[max(19px,calc(48*var(--u)))]" /><span className="hidden sm:inline">Shop Pure Moringa</span><span className="sm:hidden">Shop</span>{count > 0 && <span>({count})</span>}
            </button>
            <button
              type="button"
              aria-label={menu ? "Close navigation" : "Open navigation"}
              aria-expanded={menu}
              aria-controls="mobile-nav"
              onClick={() => setMenu(open => !open)}
              className="relative z-50 flex min-h-11 min-w-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-lg border border-[#dfe7dd] bg-white text-greenstone md:hidden"
            >
              <span className={`block h-[1.5px] w-5 origin-center rounded-full bg-current transition-transform duration-300 ease-out ${menu ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`block h-[1.5px] w-5 rounded-full bg-current transition-opacity duration-200 ${menu ? "opacity-0" : "opacity-100"}`} />
              <span className={`block h-[1.5px] w-5 origin-center rounded-full bg-current transition-transform duration-300 ease-out ${menu ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-[#0b1713]/40 transition-opacity duration-300 md:hidden ${menu ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!menu}
        onClick={closeMenu}
      />
      <aside
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(20rem,86vw)] flex-col bg-paper shadow-[-12px_0_40px_rgba(11,23,19,.12)] transition-transform duration-300 ease-out md:hidden ${menu ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-[#dfe7dd] px-5 py-4">
          <Logo />
          <button
            type="button"
            aria-label="Close navigation"
            onClick={closeMenu}
            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-[#dfe7dd] text-greenstone"
          >
            <span className="relative block h-5 w-5">
              <span className="absolute top-1/2 left-0 block h-[1.5px] w-5 -translate-y-1/2 rotate-45 rounded-full bg-current" />
              <span className="absolute top-1/2 left-0 block h-[1.5px] w-5 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
            </span>
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-5 py-6 font-['Inter:Semi_Bold'] text-[1.05rem] font-semibold text-greenstone">
          {navLinks(navigation, "inline-flex min-h-12 items-center border-b border-[#e8eee6] py-3 tracking-[-.01em] hover:text-[#1b4327]")}
          <button
            type="button"
            onClick={() => { closeMenu(); show("shop") }}
            className="mt-6 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-[max(9px,calc(20*var(--u)))] bg-greenstone px-5 font-['Inter:Bold'] text-base font-bold text-paper hover:bg-[#1b4327]"
          >
            Shop Pure Moringa{count > 0 ? ` (${count})` : ""}
          </button>
        </nav>
      </aside>

      <main>
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-white px-[7.7%] pt-8 pb-8 lg:h-[calc(1426.922*var(--u))] lg:pt-[calc(95.502*var(--u))] lg:pb-0">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden mask-size-[100%_100%]" style={{ maskImage: `url("${asset("16567a0fcaa36249.svg")}")` }}>
            <Photo file="3f928c347f816989.png" alt="" className="absolute bottom-0 h-full w-full object-cover object-bottom lg:-left-[15.27%] lg:-top-[26%] lg:h-[133.25%] lg:w-[138.1%] lg:max-w-none lg:object-fill" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,white_0%,white_73%,rgba(255,255,255,.91)_90%,rgba(255,255,255,.65)_100%)]" />
          </div>
          <h1 id="hero-title" className="relative font-['Inter:Medium'] text-[clamp(32px,5.7vw,63px)] leading-[1.18] font-medium tracking-[-.027em] lg:text-[calc(115.44*var(--u))]">
            Moringa, made for every day.
            <span className="block font-['Times_New_Roman',serif] font-normal tracking-[-.05357em] text-[#808080] italic">Pure moringa, From Harvest to shelf</span>
          </h1>
          <p className="relative mt-4 max-w-[calc(1657.346*var(--u))] min-w-[min(100%,28rem)] font-['Inter:Regular'] text-[max(16px,calc(43.814*var(--u)))] leading-[1.39] tracking-[-.016em] text-greenstone lg:mt-0 lg:absolute lg:top-[calc(409.339*var(--u))]">{`Cold-pressed moringa oil, organic leaf powder, and herbal teas sourced directly from Nigerian farms and crafted for daily wellness.`}</p>
          <div className="relative mt-6 flex flex-wrap items-start gap-2 lg:absolute lg:top-[calc(726.248*var(--u))] lg:mt-0 lg:flex-col lg:gap-[calc(34.291*var(--u))]">
            <Explore />
            <a className={`${outline} bg-[#f4fff4]`} href="#sourcing">Our Sourcing</a>
          </div>
          <div className="mx-auto mt-8 flex max-w-[520px] items-center justify-center gap-[7%] px-[5%] pb-4 lg:absolute lg:top-[calc(576.5*var(--u))] lg:left-[40.48%] lg:mt-0 lg:h-[calc(826*var(--u))] lg:w-[51.5%] lg:max-w-none lg:gap-[10%] lg:px-0 lg:pb-0">
            <Photo file="a6169d3be73c5b8e.png" alt="Greenstone moringa products and fresh ingredients" className="aspect-[2/3] w-[42%] -rotate-[10.99deg] rounded-[min(4.1vw,80px)] object-cover lg:w-[calc(495*var(--u))]" />
            <Photo file="2a1f6db59463169f.png" alt="A farm worker harvesting fresh moringa leaves" className="aspect-[2/3] w-[42%] rotate-[12.07deg] rounded-[min(4.1vw,80px)] object-cover lg:w-[calc(495*var(--u))]" />
          </div>
          <div className="relative mt-5 flex flex-col items-start gap-4 lg:absolute lg:top-[calc(1063.134*var(--u))] lg:left-[4.41%] lg:mt-0 lg:w-[calc(789*var(--u))] lg:items-center lg:gap-[calc(59.331*var(--u))]">
            <p className="font-['Inter:Medium'] text-[max(14px,calc(31.41*var(--u)))] leading-[1.22] font-medium text-[#676b65]">Trusted by Leading <span className="text-[#4d4d4d]">Companies</span> Worldwide</p>
            <ul className="grid grid-cols-3 gap-[max(4px,calc(17.45*var(--u)))]">
              {partners.map(([name, icon, family, weight, size, width], index) => <li key={icon} className="flex items-center justify-center gap-[max(3px,calc(10.47*var(--u)))] rounded-[4px] border border-[#e5e5e5] bg-[#fcfcfc] px-[max(4px,calc(26*var(--u)))] py-[max(6px,calc(27*var(--u)))] text-[#333]" style={{ "--brand-width": `max(13px, calc(${width} * var(--u)))`, fontFamily: `"${family}", Arial, sans-serif`, fontWeight: weight, fontSize: `max(12px, calc(${size} * var(--u)))`, lineHeight: 1, fontVariationSettings: index === 1 ? '"wdth" 100' : undefined } as React.CSSProperties}>
                <Icon file={icon} className="w-(--brand-width)" /><span>{name === "Fluxenta" ? <><strong>Flux</strong>enta</> : name}</span>
              </li>)}
            </ul>
          </div>
        </section>

        <section id="products" aria-labelledby="products-title" className="bg-greenstone py-[max(48px,calc(120*var(--u)))]">
          <div className="mx-auto w-[90%] max-w-[1568px] lg:w-[80.1%]">
            <div className="relative inline-grid min-h-[max(37px,calc(88.233*var(--u)))] min-w-[max(155px,calc(331*var(--u)))] place-items-center">
              <Icon file="f62037db534a5125.svg" className="absolute w-full" />
              <span className="relative font-['Inter:Semi_Bold'] text-[max(14px,calc(28.237*var(--u)))] font-semibold text-black">Nigeria Moringa</span>
            </div>
            <h2 id="products-title" className="mt-[max(12px,calc(25.98*var(--u)))] font-['Geist:SemiBold'] text-[max(29px,calc(60.602*var(--u)))] leading-[1.15] font-semibold text-black [font-feature-settings:'ordn'_1,'dlig'_1]">Crafted for Health, Straight From the Soil</h2>
            <p className="mt-[max(12px,calc(35*var(--u)))] max-w-[920px] font-['Geist:Medium'] text-[max(16px,calc(34.523*var(--u)))] leading-[1.5] font-medium text-[#fbff00]">Rich in 92 nutrients, 46 antioxidants, and essential amino acids. Pure Nigerian moringa made into everyday wellness essentials.</p>
            <div className="mt-[max(28px,calc(77.94*var(--u)))] grid gap-7 sm:grid-cols-3 lg:gap-[calc(51.96*var(--u))]">
              {products.map((product, index) => <button key={product.name} onClick={() => show(index)} type="button" className="group mx-auto flex w-full max-w-[430px] cursor-pointer flex-col items-center rounded-xl text-center focus-visible:outline-white">
                <div className="w-full transition-transform group-hover:-translate-y-1"><ProductPhoto index={index} /></div>
                <h3 className="mt-[max(9px,calc(20*var(--u)))] font-['Inter:Semi_Bold'] text-[max(15px,calc(25.98*var(--u)))] leading-[1.5] font-semibold text-white group-hover:underline">{product.name}</h3>
                <p className="mt-1 max-w-[95%] font-['Inter:Medium'] text-[max(14px,calc(25.98*var(--u)))] leading-[1.5] font-medium text-[#e3ebdf]">{product.description}</p>
              </button>)}
            </div>
          </div>
        </section>

        <section id="sourcing" aria-labelledby="sourcing-title" className="mx-auto grid w-[90%] max-w-[1568px] gap-8 pt-[max(52px,calc(156.838*var(--u)))] lg:w-[80%] lg:grid-cols-[1fr_57.26%] lg:gap-[calc(78.419*var(--u))]">
          <div className="flex flex-col items-start justify-between gap-6">
            <div>
              <span className={badge}>Our Mission</span>
              <h2 id="sourcing-title" className={`${heading} mt-[max(12px,calc(26.14*var(--u)))] text-black`}>Our mission to bring pure Nigerian moringa to daily life</h2>
              <p className={`${body} mt-[max(8px,calc(13.07*var(--u)))]`}>From carefully tended local farms to cold-pressing and gentle milling, we craft clean botanical products without shortcuts or fillers.</p>
              <div className="mt-[max(14px,calc(39.21*var(--u)))] flex flex-wrap gap-2"><Explore /><button type="button" className={`${secondary} cursor-pointer`} onClick={() => show("sourcing")}>Our Sourcing</button></div>
            </div>
            <div className="grid w-full gap-2 min-[420px]:grid-cols-2">
              {methods.map(method => <article key={method.title} className="rounded-[max(9px,calc(19.605*var(--u)))] border border-[#ededed] bg-[#fafafa] p-[max(12px,calc(32.675*var(--u)))] text-[max(14px,calc(22.872*var(--u)))] leading-[1.4]">
                <Icon file={method.icon} className="w-[max(21px,calc(39.168*var(--u)))]" />
                <h3 className="mt-[max(8px,calc(19.605*var(--u)))] font-['Inter:Medium'] font-medium tracking-[.02em] text-black">{method.title}</h3>
                <p className="mt-1 text-[#555651]">{method.description}</p>
              </article>)}
            </div>
          </div>
          <Photo file="a473df20f9d981e3.png" alt="Moringa leaves, seeds, powder, and oil" className="aspect-[1121.184/981.281] w-full rounded-[max(18px,calc(50*var(--u)))] object-cover" />
        </section>

        <section id="benefits" aria-labelledby="benefits-title" className="mx-auto grid w-[90%] max-w-[1346px] items-center gap-8 pt-[max(62px,calc(432*var(--u)))] pb-[max(62px,calc(335*var(--u)))] lg:w-[68.74%] lg:grid-cols-[61%_1fr] lg:gap-[calc(83.269*var(--u))]">
          <Photo file="751c5eabf75c1601.png" alt="A woman applying Greenstone cold-pressed moringa oil" className="aspect-square w-full rounded-[max(18px,calc(50*var(--u)))] object-cover" />
          <div>
            <span className={badge}>Quality &amp; Purity</span>
            <h2 id="benefits-title" className={`${heading} mt-[max(12px,calc(27.756*var(--u)))] text-[max(32px,calc(69.391*var(--u)))] text-black`}>More Vitality.<br />Less Friction. Better Harvest.</h2>
            <p className={`${body} mt-2 text-[max(14px,calc(27.756*var(--u)))]`}>Greenstone is built for wellness consumers, skincare formulators, and retail buyers who want pure, traceable Nigerian moringa without harsh processing or fillers.</p>
            <div className="mt-[max(14px,calc(41.635*var(--u)))] flex flex-wrap gap-2"><Explore alternate /><a className={secondary} href="#sourcing">Our Sourcing</a></div>
            <ul className="mt-[max(12px,calc(25*var(--u)))] flex flex-col items-start gap-[max(5px,calc(10.409*var(--u)))]">
              {qualities.map(([label, icon]) => <li key={label} className="flex items-center gap-[max(6px,calc(10.409*var(--u)))] rounded-[max(8px,calc(20.817*var(--u)))] border border-[#ededed] bg-[#fafafa] px-[max(9px,calc(20.817*var(--u)))] py-[max(5px,calc(13.878*var(--u)))] font-['Inter:Medium'] text-[max(14px,calc(24.287*var(--u)))] leading-[1.4] font-medium tracking-[.02em] text-black">
                <span className="grid h-[max(21px,calc(49.174*var(--u)))] w-[max(16px,calc(35.251*var(--u)))] place-items-center"><Icon file={icon} className={label === "Nutrient Dense" ? "w-[72%]" : "w-full"} /></span>{label}
              </li>)}
            </ul>
          </div>
        </section>

        <div className={`${outer} pb-[max(55px,calc(149.6*var(--u)))]`}>
          <section aria-labelledby="testimonial-title" className="grid items-start gap-4 lg:grid-cols-[21.46%_1fr] lg:gap-0">
            <h2 id="testimonial-title" className="w-fit rounded-[4px] border border-[#ccc] bg-white px-[max(10px,calc(22.806*var(--u)))] py-[max(5px,calc(11.403*var(--u)))] text-[max(14px,calc(26.607*var(--u)))] leading-[1.5] text-[#333] lg:col-start-1 lg:row-start-1">Testimonial</h2>
            <figure aria-live="polite" className="relative flex min-w-0 flex-col rounded-[4px] border border-[#e5e5e5] bg-white p-[max(18px,calc(46.7*var(--u)))] lg:col-start-2 lg:row-start-1 lg:min-h-[calc(1037.412*var(--u))]">
              <div className="flex items-start justify-between gap-5">
                <div className="relative aspect-[329.4/367.208] w-[max(92px,calc(329.4*var(--u)))] overflow-hidden rounded-[6px] bg-[#f6f6f6]">
                  <Photo file="2730dd0f9482d450.png" alt="Amaka Okafor" crop={["169.27%", "201.58%", "-35.08%", "-55.58%"]} className="absolute inset-0 h-full w-full max-w-none object-cover" />
                </div>
                <Icon file="a9363e653ed80687.svg" className="w-[min(29%,calc(454*var(--u)))] min-w-[60px] rotate-180" />
              </div>
              <blockquote className="mt-[max(16px,calc(59*var(--u)))] text-[max(23px,calc(68.418*var(--u)))] leading-[1.333] tracking-[-.0139em]">{quotes[quote]}</blockquote>
              <figcaption className="mt-auto pt-4 font-['Inter:Medium'] font-medium"><span className="block text-[max(17px,calc(45.612*var(--u)))]">Amaka Okafor</span><span className="block text-[max(14px,calc(30.408*var(--u)))] text-[#676767]">CTO, Aura Botanicals{quote === 1 && " · Testimonial excerpt"}</span></figcaption>
            </figure>
            <div className="flex gap-[max(10px,calc(34*var(--u)))] lg:col-start-1 lg:row-start-1 lg:self-end">
              {[{ text: "Previous testimonial", delta: -1, file: "a5fe72c7dc202ea7.svg" }, { text: "Next testimonial", delta: 1, file: "c9a4aa0d0c64f2fa.svg" }].map(({ text, delta, file }) =>
                <button key={text} type="button" aria-label={text} disabled={quote + delta < 0 || quote + delta >= quotes.length} onClick={() => setQuote(quote + delta)} className="grid size-[max(44px,calc(114.03*var(--u)))] cursor-pointer place-items-center rounded-full border border-[#0b1713] hover:bg-white disabled:cursor-default disabled:border-[#beb4b4] disabled:hover:bg-transparent">
                  <Icon file={file} className={`w-[max(15px,calc(38.01*var(--u)))] ${delta < 0 ? "-scale-x-100" : ""}`} />
                </button>,
              )}
            </div>
          </section>
          <section aria-labelledby="cta-title" className="mt-[max(22px,calc(40.8*var(--u)))] flex flex-col items-center rounded-[max(20px,calc(50*var(--u)))] border border-[#e5e5e5] bg-[#eae7e3] px-5 py-[max(38px,calc(132.896*var(--u)))] text-center">
            <Logo variant="cta" />
            <h2 id="cta-title" className="mt-[max(20px,calc(49*var(--u)))] font-['Inter:Medium'] text-[max(30px,calc(88.597*var(--u)))] leading-[1.125] font-medium tracking-[-.04167em]">Experience Pure Nigerian Moringa Today</h2>
            <p className="mt-[max(14px,calc(44.299*var(--u)))] max-w-[calc(1403.652*var(--u))] min-w-[min(100%,22rem)] text-[max(15px,calc(33.224*var(--u)))] leading-[1.333] text-greenstone">Shop our cold-pressed moringa oil, organic leaf powder, and herbal teas, or inquire for wholesale supply.</p>
            <div className="mt-[max(18px,calc(49*var(--u)))]"><Explore alternate /></div>
            <p className="mt-[max(12px,calc(32*var(--u)))] text-[max(14px,calc(29.532*var(--u)))]">Our Promise</p>
            <ul className="mt-[max(12px,calc(36.916*var(--u)))] flex flex-wrap justify-center gap-x-[max(18px,calc(90*var(--u)))] gap-y-2">
              {promises.map(([label, file]) => <li key={label} className="flex items-center gap-2 font-['Inter:Medium'] text-[max(14px,calc(33.224*var(--u)))] font-medium"><Icon file={file} className="w-[max(17px,calc(42.643*var(--u)))]" />{label}</li>)}
            </ul>
          </section>
        </div>
      </main>

      <footer className="bg-greenstone text-white">
        <div className={`${outer} py-[max(28px,calc(76.5*var(--u)))]`}>
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-[1fr_12.35%_12.35%] md:gap-x-[calc(93.5*var(--u))]">
            <div className="col-span-2 md:col-span-1">
              <a href="#top" aria-label="Greenstone home" className="inline-flex min-h-11 items-center"><Logo variant="footer" /></a>
              <p className="mt-2 font-['Plus_Jakarta_Sans:Bold'] text-[max(19px,calc(40.8*var(--u)))] font-bold tracking-[-.03333em]">Greenstone Agriculture</p>
              <p className="mt-1 text-[max(14px,calc(25.5*var(--u)))] text-[#dce6d9]">Nigerian moringa for everyday rituals.</p>
            </div>
            <nav aria-label="Shop" className="flex flex-col items-start text-[max(14px,calc(23.8*var(--u)))] text-[#dce6d9]">
              <p className="font-['Plus_Jakarta_Sans:Bold'] text-[max(15px,calc(27.2*var(--u)))] font-bold text-white">Shop</p>
              {products.map(({ short }, i) => <button key={short} type="button" onClick={() => show(i)} className="min-h-11 cursor-pointer text-left hover:underline">{short}</button>)}
            </nav>
            <nav aria-label="Explore" className="flex flex-col items-start text-[max(14px,calc(23.8*var(--u)))] text-[#dce6d9]">
              <p className="font-['Plus_Jakarta_Sans:Bold'] text-[max(15px,calc(27.2*var(--u)))] font-bold text-white">Explore</p>
              {navLinks(navigation.slice(1))}
            </nav>
          </div>
          <div className="mt-[max(18px,calc(47.6*var(--u)))] flex flex-wrap justify-between gap-2 border-t border-white/25 pt-[max(18px,calc(47.6*var(--u)))] text-[max(14px,calc(22.1*var(--u)))]">
            <p className="text-[#dce6d9]">© Greenstone Agriculture</p>
            <p className="font-['Inter:Semi_Bold'] text-[max(12px,calc(20.4*var(--u)))] font-semibold tracking-[.1em]">NIGERIAN MORINGA</p>
          </div>
        </div>
      </footer>

      <dialog id="faq" ref={dialog} aria-labelledby="dialog-title" onClose={() => { setPanel(null); opener.current?.focus(); opener.current = null }} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }} className="fixed inset-0 m-auto max-h-[min(90dvh,800px)] w-[min(92%,640px)] max-w-none overflow-y-auto rounded-2xl bg-paper text-[#0b1713] shadow-2xl backdrop:bg-[#0b1713]/60">
        <div className="p-5 sm:p-8">
          <div className="mb-5 flex items-start justify-between gap-3">
            <h2 id="dialog-title" ref={modalTitle} tabIndex={-1} className="text-2xl leading-tight font-semibold">{typeof panel === "number" ? products[panel].name : panel === "faq" ? "Frequently asked questions" : panel === "sourcing" ? "Our Sourcing" : "Shop Pure Moringa"}</h2>
            <button type="button" aria-label="Close dialog" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[#bdc9b9] text-2xl hover:bg-white">×</button>
          </div>
          {panel === "faq" && <div className="divide-y divide-[#dbe2d7]">{faqs.map(([question, answer]) => <details key={question} className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-3 text-base font-medium">{question}<span aria-hidden="true" className="group-open:hidden">+</span><span aria-hidden="true" className="hidden group-open:inline">−</span></summary>
            <p className="pb-4 text-sm leading-relaxed text-[#555651]">{answer}</p>
          </details>)}</div>}
          {panel === "sourcing" && <div className="space-y-4">
            <p className={body}>From carefully tended local farms to cold-pressing and gentle milling, we craft clean botanical products without shortcuts or fillers.</p>
            {methods.map(method => <div key={method.title} className="rounded-xl bg-white p-4"><h3 className="font-medium">{method.title}</h3><p className="mt-1 text-sm leading-relaxed text-[#555651]">{method.description}</p></div>)}
          </div>}
          {typeof panel === "number" && <div className="grid gap-5 sm:grid-cols-[40%_1fr]">
            <ProductPhoto key={panel} index={panel} />
            <div><p className={body}>{products[panel].description}</p><p className="mt-3 text-sm leading-relaxed">How to use: {products[panel].use}</p>
              <div className="mt-4 flex flex-wrap gap-2"><button className={`${primary} cursor-pointer`} type="button" onClick={() => updateCart(panel, 1)}>Add to bag</button><button className={`${secondary} cursor-pointer`} type="button" onClick={() => show("shop")}>View bag ({count})</button></div>
            </div>
          </div>}
          {panel === "shop" && <div>
            <p className="mb-4 text-sm leading-relaxed text-[#555651]">Try the shopping bag in this preview. Selections reset when you reload, and no orders or payments are taken.</p>
            <ul className="divide-y divide-[#dbe2d7]">{products.map((product, i) => <li key={product.name} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <button type="button" onClick={() => show(i)} className="min-h-11 cursor-pointer text-left text-sm font-semibold hover:underline">{product.name}</button>
              <div className="flex items-center gap-2">
                <button type="button" aria-label={`Remove one ${product.short}`} disabled={!cart[i]} className="size-11 cursor-pointer rounded-lg border border-[#bdc9b9] hover:bg-white disabled:cursor-default disabled:text-[#606861]" onClick={() => updateCart(i, -1)}>−</button>
                <span aria-label={`${product.short} quantity`} className="min-w-5 text-center text-sm tabular-nums">{cart[i]}</span>
                <button type="button" aria-label={`Add one ${product.short}`} className="size-11 cursor-pointer rounded-lg border border-[#bdc9b9] hover:bg-white" onClick={() => updateCart(i, 1)}>+</button>
              </div>
            </li>)}</ul>
            <p className="mt-4 border-t border-[#dbe2d7] pt-4 text-sm font-semibold">{count === 0 ? "Your bag is empty." : `${count} ${count === 1 ? "item" : "items"} in your bag`}</p>
          </div>}
          {panel !== null && <p role="status" className={notice ? "mt-4 text-sm font-medium text-greenstone" : "sr-only"}>{notice}</p>}
        </div>
      </dialog>
    </div>
  )
}
