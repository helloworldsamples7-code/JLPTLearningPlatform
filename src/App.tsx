import { useMemo, useState, type ReactNode } from "react";

// ICON TYPES
// Add a new name here whenever you add another icon to the icon library below.
type IconName =
  | "home"
  | "book"
  | "test"
  | "library"
  | "chart"
  | "settings"
  | "search"
  | "bell"
  | "arrow"
  | "clock"
  | "bookmark"
  | "headphones"
  | "pen"
  | "flame"
  | "menu"
  | "close";

// ICON LIBRARY
// These inline SVG paths keep the website self-contained and avoid extra icon packages.
const paths: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="m3 10.8 9-7.3 9 7.3" />
      <path d="M5.5 9.5V21h13V9.5M9 21v-7h6v7" />
    </>
  ),
  book: (
    <>
      <path d="M4 4.8A3.8 3.8 0 0 1 7 4h5v16H7a3 3 0 0 0-3 3Z" />
      <path d="M20 4.8A3.8 3.8 0 0 0 17 4h-5v16h5a3 3 0 0 1 3 3Z" />
    </>
  ),
  test: (
    <>
      <path d="M9 5h11v16H4V5h3" />
      <path d="M8 3h8v5H8zM8 13h8M8 17h5" />
    </>
  ),
  library: (
    <>
      <path d="M4 5h5v16H4zM9 5h5v16H9zM15.2 4l4.5-1 3.1 16.7-4.5.8z" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7M2 20h20" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
    </>
  ),
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  bell: (
    <>
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 7h18s-3 0-3-7M10 20h4" />
    </>
  ),
  arrow: <><path d="M5 12h14M14 7l5 5-5 5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  bookmark: <path d="M6 3h12v18l-6-4-6 4Z" />,
  headphones: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <path d="M4 14h4v6H6a2 2 0 0 1-2-2ZM20 14h-4v6h2a2 2 0 0 0 2-2Z" />
    </>
  ),
  pen: <><path d="m4 20 4.5-1 10-10-3.5-3.5-10 10Z" /><path d="m13.5 7 3.5 3.5M4 20h6" /></>,
  flame: <path d="M12.5 22c4 0 7-2.8 7-7 0-3.5-2.2-6.7-5.5-9.5.2 2-1 3.7-2.2 4.5.2-3.5-1.7-6-4-8 0 4-3.3 6.4-3.3 11.7 0 4.8 3.2 8.3 8 8.3Z" />,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
};

// REUSABLE ICON COMPONENT
// Change strokeWidth below if you want every icon to appear lighter or heavier.
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

// SIDEBAR LINKS
// Change labels, icons, or ordering here. Later, you can add a route property to each item.
const navigation = [
  { label: "Dashboard", icon: "home" as IconName },
  { label: "Reading practice", icon: "book" as IconName },
  { label: "Mock tests", icon: "test" as IconName },
  { label: "Learning material", icon: "library" as IconName },
];

// READING SHEET CONTENT
// Replace these sample objects with API or CMS data when you connect a backend.
const readingSheets = [
  {
    type: "SHORT STORY",
    title: "駅前の小さな本屋",
    subtitle: "The little bookstore by the station",
    level: "N3",
    time: "8 min",
    words: "320 words",
    accent: "coral",
    symbol: "本",
  },
  {
    type: "DAILY LIFE",
    title: "新しいアルバイト",
    subtitle: "Starting a new part-time job",
    level: "N4",
    time: "6 min",
    words: "240 words",
    accent: "blue",
    symbol: "働",
  },
  {
    type: "NEWS",
    title: "町をきれいにする日",
    subtitle: "A day to clean the neighborhood",
    level: "N3",
    time: "10 min",
    words: "410 words",
    accent: "lavender",
    symbol: "町",
  },
];

// LEARNING LIBRARY CONTENT
// Add or remove shelf items here. The tone property controls each icon's colors.
const resources = [
  {
    icon: "bookmark" as IconName,
    title: "N3 Kanji essentials",
    meta: "120 cards · 42% complete",
    tone: "bg-[#ffe7e1] text-[#e66b5e]",
  },
  {
    icon: "headphones" as IconName,
    title: "Listening drills",
    meta: "18 audio lessons",
    tone: "bg-[#e4edff] text-[#5978c9]",
  },
  {
    icon: "pen" as IconName,
    title: "Grammar notebook",
    meta: "32 patterns saved",
    tone: "bg-[#eee8ff] text-[#856bc1]",
  },
];

// SIDEBAR COMPONENT
// This component handles both desktop navigation and the slide-out mobile menu.
function Sidebar({
  active,
  setActive,
  open,
  close,
}: {
  active: string;
  setActive: (item: string) => void;
  open: boolean;
  close: () => void;
}) {
  return (
    <>
      {open && (
        <button
          className="fixed inset-0 z-30 bg-[#18213c]/30 backdrop-blur-sm lg:hidden"
          onClick={close}
          aria-label="Close navigation"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[264px] flex-col border-r border-[#e7e6ee] bg-[#fbfaf8] px-5 py-7 transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-[#202a4a] text-lg font-bold text-white shadow-[4px_4px_0_#f3a69f]">
              読
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight text-[#202a4a]">
                Yomu
              </div>
              <div className="text-[9px] font-bold tracking-[0.24em] text-[#9594a3]">
                JLPT STUDY
              </div>
            </div>
          </div>
          <button className="text-[#65677a] lg:hidden" onClick={close}>
            <Icon name="close" />
          </button>
        </div>

        <nav className="space-y-1.5">
          <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.18em] text-[#aaa8b4]">
            STUDY SPACE
          </p>
          {navigation.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setActive(item.label);
                close();
              }}
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                active === item.label
                  ? "bg-[#202a4a] text-white shadow-[0_8px_20px_rgba(32,42,74,.16)]"
                  : "text-[#6e6c7d] hover:bg-white hover:text-[#202a4a]"
              }`}
            >
              <Icon name={item.icon} size={19} />
              {item.label}
              {item.label === "Reading practice" && (
                <span className="ml-auto rounded-full bg-[#f4a098] px-2 py-0.5 text-[9px] font-bold text-white">
                  8
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <button className="flex w-full items-center gap-3 px-3 py-2 text-sm font-semibold text-[#777584] hover:text-[#202a4a]">
            <Icon name="settings" size={19} />
            Settings
          </button>
        </div>
      </aside>
    </>
  );
}

// SECTION HEADING COMPONENT
// Use this for consistent titles and optional "view all" actions throughout the page.
function SectionTitle({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: string;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-1 text-[10px] font-extrabold tracking-[0.17em] text-[#e47e75]">
            {eyebrow}
          </p>
        )}
        <h2 className="text-xl font-extrabold tracking-[-0.03em] text-[#222b49] sm:text-2xl">
          {title}
        </h2>
      </div>
      {action && (
        <button className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#5b6180] transition hover:text-[#e16f66]">
          {action} <Icon name="arrow" size={15} />
        </button>
      )}
    </div>
  );
}

// MAIN WEBSITE COMPONENT
// All page content, interactions, and custom presentation are contained in this file.
export default function App() {
  // PAGE STATE
  // Replace these local state values with routing or backend state when the site becomes functional.
  const [active, setActive] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<string[]>([]);

  // READING SEARCH
  // Filters the reading sheet cards as the user types in the header search field.
  const filteredSheets = useMemo(
    () =>
      readingSheets.filter((sheet) =>
        `${sheet.title} ${sheet.subtitle} ${sheet.level}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [search],
  );

  // BOOKMARK INTERACTION
  // This is temporary browser state; connect it to user accounts or localStorage later.
  const toggleSaved = (title: string) => {
    setSaved((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title],
    );
  };

  return (
    <div
      className="min-h-screen bg-[#f7f6f3] text-[#252943]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      {/* WEBSITE FONTS
          Replace these Google Font links if you want to change the English or Japanese typeface. */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      {/* SMALL CUSTOM STYLES
          Most styling uses Tailwind classes directly in this file. These rules cover Japanese
          typography, the subtle hero grid, and global interaction details. */}
      <style>{`
        .font-japanese {
          font-family: "Noto Sans JP", "Plus Jakarta Sans", sans-serif;
        }

        .hero-grid {
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
          background-size: 24px 24px;
        }

        button {
          cursor: pointer;
        }
      `}</style>

      {/* RESPONSIVE SIDEBAR
          Edit the navigation array near the top of this file to change these links. */}
      <Sidebar
        active={active}
        setActive={setActive}
        open={menuOpen}
        close={() => setMenuOpen(false)}
      />

      <main className="min-h-screen lg:ml-[264px]">
        {/* TOP HEADER
            Contains the mobile menu button, material search, notifications, and profile area. */}
        <header className="sticky top-0 z-20 flex h-[76px] items-center gap-3 border-b border-[#e9e7e3] bg-[#f7f6f3]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <button
            className="grid size-10 place-items-center rounded-xl border border-[#e5e2dc] bg-white text-[#303650] lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Icon name="menu" />
          </button>
          <label className="relative hidden w-full max-w-[340px] sm:block">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9898a5]">
              <Icon name="search" size={18} />
            </span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search lessons, kanji, grammar..."
              className="h-10 w-full rounded-xl border border-[#e6e3dd] bg-white pl-10 pr-4 text-xs text-[#31364f] outline-none transition placeholder:text-[#aaa8b2] focus:border-[#8b85b3] focus:ring-4 focus:ring-[#8b85b3]/10"
            />
          </label>
          <div className="ml-auto flex items-center gap-3">
            <button
              className="relative grid size-10 place-items-center rounded-xl border border-[#e5e2dc] bg-white text-[#5f6275] transition hover:border-[#cbc6bd] hover:text-[#202a4a]"
              aria-label="Notifications"
            >
              <Icon name="bell" size={19} />
              <span className="absolute right-2.5 top-2 size-1.5 rounded-full bg-[#ed7d73]" />
            </button>
            <div className="hidden h-7 w-px bg-[#dfddd8] sm:block" />
            <button className="flex items-center gap-2.5">
              <span className="grid size-10 place-items-center overflow-hidden rounded-xl bg-[#dce6f5] text-sm font-extrabold text-[#33456b]">
                AK
              </span>
              <span className="hidden text-left sm:block">
                <span className="block text-xs font-bold text-[#2b304a]">Aiko K.</span>
                <span className="block text-[10px] text-[#9997a3]">N3 learner</span>
              </span>
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-[1450px] px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
          {/* PAGE INTRODUCTION
              Change this copy to describe the focus of your Japanese study library. */}
          <section className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-[-0.045em] text-[#202a4a] sm:text-[38px]">
                Japanese study library
              </h1>
              <p className="mt-2 text-sm text-[#777584]">
                Reading practice, mock papers, and clear JLPT reference material.
              </p>
            </div>
          </section>

          {/* FEATURED STUDY GUIDE
              Use this large panel for an important guide, seasonal collection, or new resource. */}
          <section className="mb-10">
            <div className="hero-grid relative min-h-[280px] overflow-hidden rounded-[28px] bg-[#202a4a] p-6 text-white shadow-[0_20px_60px_rgba(31,40,70,.16)] sm:p-8">
              <div className="relative z-10 max-w-[530px]">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.14em] text-[#f6beb8] ring-1 ring-white/10">
                  <span className="size-1.5 rounded-full bg-[#f6a299]" />
                  FEATURED STUDY GUIDE
                </div>
                <p className="text-xs font-semibold text-white/55">JLPT N3 · Reading</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                  A practical guide to long passages
                </h2>
                <p className="mt-2 font-japanese text-lg font-semibold text-[#becbf0]">
                  長文読解のポイント
                </p>
                <p className="mt-4 max-w-md text-xs leading-5 text-white/60">
                  Learn how to identify structure, contrast markers, and the
                  author’s main point before working through an annotated example.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button className="flex items-center gap-2 rounded-xl bg-[#f29a92] px-5 py-3 text-xs font-extrabold text-[#252943] shadow-[0_8px_24px_rgba(242,154,146,.2)] transition hover:-translate-y-0.5 hover:bg-[#f5aaa3]">
                    Open study guide <Icon name="arrow" size={16} />
                  </button>
                  <div className="text-[11px] text-white/60">12 min read · Includes worksheet</div>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-10 size-[260px] rounded-full bg-[#f09b93]" />
              <div className="absolute bottom-8 right-8 grid size-[155px] place-items-center rounded-full border border-white/25 sm:right-14 sm:size-[180px]">
                <span className="font-japanese text-[72px] font-black text-[#202a4a] sm:text-[84px]">
                  学
                </span>
              </div>
              <span className="absolute right-[220px] top-10 hidden font-japanese text-2xl text-white/10 sm:block">
                日本語
              </span>
            </div>
          </section>

          {/* READING PRACTICE
              Cards are generated from the readingSheets array near the top of this file. */}
          <section className="mb-11">
            <SectionTitle
              eyebrow="CURATED FOR YOUR LEVEL"
              title="Today’s reading practice"
              action="View all sheets"
            />
            {filteredSheets.length ? (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredSheets.map((sheet) => (
                  <article
                    key={sheet.title}
                    className="group overflow-hidden rounded-2xl border border-[#e6e3dd] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(44,49,75,.09)]"
                  >
                    <div
                      className={`relative h-28 overflow-hidden ${
                        sheet.accent === "coral"
                          ? "bg-[#f8c2bc]"
                          : sheet.accent === "blue"
                            ? "bg-[#cbdaf2]"
                            : "bg-[#dcd3f2]"
                      }`}
                    >
                      <div className="absolute -right-6 -top-10 size-32 rounded-full border-[20px] border-white/25" />
                      <div className="absolute left-5 top-4 rounded-md bg-white/70 px-2 py-1 text-[8px] font-black tracking-[0.15em] text-[#4f5369]">
                        {sheet.type}
                      </div>
                      <span className="absolute bottom-[-18px] right-6 font-japanese text-[88px] font-black text-[#29304e]/15">
                        {sheet.symbol}
                      </span>
                      <span className="absolute bottom-4 left-5 rounded-md bg-[#252d4b] px-2 py-1 text-[9px] font-extrabold text-white">
                        {sheet.level}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-japanese text-base font-bold text-[#252c49]">
                            {sheet.title}
                          </h3>
                          <p className="mt-1 text-[11px] text-[#8d8a98]">{sheet.subtitle}</p>
                        </div>
                        <button
                          onClick={() => toggleSaved(sheet.title)}
                          aria-label={saved.includes(sheet.title) ? "Remove bookmark" : "Bookmark reading"}
                          className={`grid size-8 shrink-0 place-items-center rounded-lg transition ${
                            saved.includes(sheet.title)
                              ? "bg-[#202a4a] text-white"
                              : "bg-[#f6f4f0] text-[#8e8c98] hover:text-[#202a4a]"
                          }`}
                        >
                          <Icon name="bookmark" size={15} />
                        </button>
                      </div>
                      <div className="mt-4 flex items-center gap-3 text-[10px] font-semibold text-[#898795]">
                        <span className="flex items-center gap-1">
                          <Icon name="clock" size={13} /> {sheet.time}
                        </span>
                        <span className="size-1 rounded-full bg-[#d1cfd4]" />
                        <span>{sheet.words}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#d8d4cd] bg-white p-10 text-center text-sm text-[#888692]">
                No reading sheets match “{search}”.
              </div>
            )}
          </section>

          {/* MOCK TESTS AND LEARNING SHELF
              The left panel highlights a test; the right panel maps over the resources array. */}
          <section className="grid gap-8 xl:grid-cols-[1.1fr_.9fr]">
            <div>
              <SectionTitle title="Upcoming mock test" action="All mock tests" />
              <div className="relative overflow-hidden rounded-2xl border border-[#e2e0dd] bg-[#fffdf9] p-6 sm:p-7">
                <div className="absolute right-0 top-0 h-full w-1.5 bg-[#8390bd]" />
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                  <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-[#e8ebf7] text-center text-[#344065]">
                    <span>
                      <span className="block text-[9px] font-black tracking-[0.15em]">FULL TEST</span>
                      <span className="mt-1 block text-2xl font-black">N3</span>
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-extrabold text-[#272e4a]">
                      JLPT N3 Simulation · Set 04
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#858391]">
                      Vocabulary, grammar, reading and listening
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3 text-[10px] font-semibold text-[#747384]">
                      <span>95 questions</span><span>·</span><span>140 minutes</span><span>·</span><span>Not started</span>
                    </div>
                  </div>
                  <button className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#d8d6d3] bg-white px-4 py-2.5 text-xs font-bold text-[#343a55] transition hover:border-[#8b91ae]">
                    Start test <Icon name="arrow" size={15} />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle title="Your learning shelf" action="Open library" />
              <div className="space-y-2.5">
                {resources.map((resource) => (
                  <button
                    key={resource.title}
                    className="flex w-full items-center gap-3 rounded-2xl border border-[#e6e3dd] bg-white p-3.5 text-left transition hover:border-[#cac5bc] hover:shadow-sm"
                  >
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${resource.tone}`}>
                      <Icon name={resource.icon} size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-extrabold text-[#313650]">{resource.title}</span>
                      <span className="mt-1 block text-[10px] text-[#95929e]">{resource.meta}</span>
                    </span>
                    <Icon name="arrow" size={16} />
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
