export interface SeedConversation {
  title: string;
  prompt: string;
  message: string;
  code: string;
}

export const SEED_CONVERSATIONS: SeedConversation[] = [
  // 1 — SaaS landing page
  {
    title: 'Create a SaaS landing page with hero, features, and CTA',
    prompt: 'Create a SaaS landing page with hero, features, and CTA',
    message: "Here's a SaaS landing page with a hero section, three feature cards, and a call-to-action.",
    code: `function GeneratedPage() {
  const features = [
    { icon: "⚡", title: "Instant deploys", desc: "Push to production in one click with zero downtime and automatic rollbacks." },
    { icon: "🔒", title: "Enterprise security", desc: "SOC2 Type II, GDPR, and SSO out of the box. Security you can trust at scale." },
    { icon: "📊", title: "Real-time analytics", desc: "Understand every user action with live dashboards, funnels, and retention charts." },
  ];
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-600 rounded-lg" />
          <span className="font-bold text-lg">Launchpad</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-slate-400">
          <a className="hover:text-white cursor-pointer">Features</a>
          <a className="hover:text-white cursor-pointer">Pricing</a>
          <a className="hover:text-white cursor-pointer">Docs</a>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          Get started free
        </button>
      </nav>
      <div className="max-w-4xl mx-auto px-8 pt-24 pb-16 text-center">
        <span className="inline-block bg-indigo-950 text-indigo-400 text-xs font-medium px-3 py-1 rounded-full border border-indigo-800 mb-8">
          Now in public beta — free for teams under 5
        </span>
        <h1 className="text-6xl font-bold mb-6 leading-tight tracking-tight">
          Ship products faster<br />
          <span className="text-indigo-400">with your whole team</span>
        </h1>
        <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Launchpad connects your design, engineering, and product teams in one collaborative workspace.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-xl transition-colors">
            Start for free
          </button>
          <button className="text-slate-300 border border-slate-700 hover:border-slate-500 px-6 py-3 rounded-xl transition-colors">
            Watch the demo
          </button>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-8 pb-24 grid grid-cols-3 gap-6">
        {features.map((f) => (
          <div key={f.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-colors">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-white mb-2">{f.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`,
  },

  // 2 — Analytics dashboard
  {
    title: 'Build an analytics dashboard with KPI cards and a bar chart',
    prompt: 'Build an analytics dashboard with KPI cards and a bar chart',
    message: "Here's an analytics dashboard with four KPI cards and a weekly revenue bar chart.",
    code: `function GeneratedPage() {
  const kpis = [
    { label: "Total Revenue", value: "$48,295", change: "+12.4%", up: true },
    { label: "Active Users", value: "3,842", change: "+8.1%", up: true },
    { label: "Conversion Rate", value: "4.7%", change: "-0.3%", up: false },
    { label: "Avg. Session", value: "3m 24s", change: "+5.2%", up: true },
  ];
  const bars = [
    { label: "Mon", pct: 65 },
    { label: "Tue", pct: 82 },
    { label: "Wed", pct: 54 },
    { label: "Thu", pct: 91 },
    { label: "Fri", pct: 74 },
    { label: "Sat", pct: 38 },
    { label: "Sun", pct: 28 },
  ];
  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Overview</h1>
            <p className="text-neutral-500 text-sm mt-0.5">Week of May 5–11, 2026</p>
          </div>
          <button className="bg-neutral-800 hover:bg-neutral-700 text-sm px-4 py-2 rounded-lg transition-colors">Export</button>
        </div>
        <div className="grid grid-cols-4 gap-4 mb-8">
          {kpis.map((k) => (
            <div key={k.label} className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
              <p className="text-neutral-500 text-xs mb-1">{k.label}</p>
              <p className="text-2xl font-bold mb-2">{k.value}</p>
              <span className={k.up ? "text-green-400 text-xs font-medium" : "text-red-400 text-xs font-medium"}>{k.change}</span>
            </div>
          ))}
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold">Weekly Revenue</h2>
            <span className="text-xs text-neutral-500">May 5–11</span>
          </div>
          <div className="flex items-end gap-3 h-44">
            {bars.map((b) => (
              <div key={b.label} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-indigo-600 hover:bg-indigo-500 rounded-t transition-colors"
                  style={{ height: b.pct + "%" }}
                />
                <span className="text-xs text-neutral-500">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}`,
  },

  // 3 — Sign-up form
  {
    title: 'Design a sign-up form with email, password, and social login',
    prompt: 'Design a sign-up form with email, password, and social login',
    message: "Here's a sign-up form with email and password fields, password visibility toggle, and social login buttons.",
    code: `function GeneratedPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-green-400 text-2xl">✓</span>
          </div>
          <h2 className="text-white text-xl font-semibold mb-2">Account created!</h2>
          <p className="text-neutral-400 text-sm">Check your inbox to verify your email.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl mx-auto mb-4" />
          <h1 className="text-white text-2xl font-bold mb-1">Create an account</h1>
          <p className="text-neutral-500 text-sm">Start your 14-day free trial</p>
        </div>
        <div className="flex gap-3 mb-6">
          <button className="flex-1 flex items-center justify-center gap-2 border border-neutral-800 hover:border-neutral-700 text-neutral-300 text-sm py-2.5 rounded-lg transition-colors">
            <span>G</span> Google
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 border border-neutral-800 hover:border-neutral-700 text-neutral-300 text-sm py-2.5 rounded-lg transition-colors">
            <span>⌥</span> GitHub
          </button>
        </div>
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-neutral-800" />
          <span className="text-neutral-600 text-xs">or continue with email</span>
          <div className="flex-1 h-px bg-neutral-800" />
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-neutral-400 text-xs mb-1.5">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-neutral-900 border border-neutral-800 focus:border-indigo-500 text-white text-sm px-3 py-2.5 rounded-lg outline-none transition-colors placeholder:text-neutral-600"
            />
          </div>
          <div>
            <label className="block text-neutral-400 text-xs mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="8+ characters"
                className="w-full bg-neutral-900 border border-neutral-800 focus:border-indigo-500 text-white text-sm px-3 py-2.5 rounded-lg outline-none transition-colors placeholder:text-neutral-600 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 text-xs"
              >
                {showPw ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm py-2.5 rounded-lg transition-colors mt-2"
          >
            Create account
          </button>
        </form>
        <p className="text-neutral-600 text-xs text-center mt-6">
          Already have an account? <span className="text-indigo-400 cursor-pointer hover:underline">Sign in</span>
        </p>
      </div>
    </div>
  );
}`,
  },

  // 4 — Pricing page
  {
    title: 'Make a pricing page with three tiers and a toggle for annual billing',
    prompt: 'Make a pricing page with three tiers and a toggle for annual billing',
    message: "Here's a pricing page with Starter, Pro, and Enterprise tiers plus a monthly/annual billing toggle.",
    code: `function GeneratedPage() {
  const [annual, setAnnual] = useState(false);
  const plans = [
    {
      name: "Starter",
      monthly: 0,
      annually: 0,
      desc: "For individuals and small experiments.",
      features: ["3 projects", "1 GB storage", "Community support", "Basic analytics"],
      cta: "Get started",
      highlight: false,
    },
    {
      name: "Pro",
      monthly: 29,
      annually: 19,
      desc: "For growing teams shipping fast.",
      features: ["Unlimited projects", "50 GB storage", "Priority support", "Advanced analytics", "Custom domains", "Team collaboration"],
      cta: "Start free trial",
      highlight: true,
    },
    {
      name: "Enterprise",
      monthly: 99,
      annually: 79,
      desc: "For organisations that need control.",
      features: ["Everything in Pro", "500 GB storage", "Dedicated support", "SLA guarantee", "SSO / SAML", "Audit logs"],
      cta: "Contact sales",
      highlight: false,
    },
  ];
  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-3">Simple, transparent pricing</h1>
        <p className="text-slate-400 mb-8">No surprises. Cancel any time.</p>
        <div className="inline-flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-full px-4 py-2">
          <span className={"text-sm " + (!annual ? "text-white" : "text-slate-500")}>Monthly</span>
          <button
            onClick={() => setAnnual(!annual)}
            className={"relative w-11 h-6 rounded-full transition-colors " + (annual ? "bg-indigo-600" : "bg-slate-700")}
          >
            <span className={"absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform shadow " + (annual ? "translate-x-5" : "translate-x-0")} />
          </button>
          <span className={"text-sm " + (annual ? "text-white" : "text-slate-500")}>
            Annual <span className="text-green-400 text-xs ml-1">-30%</span>
          </span>
        </div>
      </div>
      <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.name} className={"rounded-2xl p-6 border " + (p.highlight ? "bg-indigo-600 border-indigo-500" : "bg-slate-900 border-slate-800")}>
            <h2 className="font-semibold text-lg mb-1">{p.name}</h2>
            <p className={"text-sm mb-4 " + (p.highlight ? "text-indigo-200" : "text-slate-500")}>{p.desc}</p>
            <div className="mb-6">
              <span className="text-4xl font-bold">\${annual ? p.annually : p.monthly}</span>
              <span className={"text-sm ml-1 " + (p.highlight ? "text-indigo-200" : "text-slate-500")}>/mo</span>
            </div>
            <button className={"w-full py-2.5 rounded-xl text-sm font-medium mb-6 transition-colors " + (p.highlight ? "bg-white text-indigo-700 hover:bg-indigo-50" : "bg-slate-800 hover:bg-slate-700 text-white")}>
              {p.cta}
            </button>
            <ul className="space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className={"flex items-center gap-2 text-sm " + (p.highlight ? "text-indigo-100" : "text-slate-400")}>
                  <span className={p.highlight ? "text-indigo-200" : "text-indigo-500"}>✓</span> {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}`,
  },

  // 5 — E-commerce product card
  {
    title: 'Create an e-commerce product card with image, rating, and add-to-cart',
    prompt: 'Create an e-commerce product card with image, rating, and add-to-cart',
    message: "Here's a product detail card with a colour picker, quantity selector, star ratings, and an add-to-cart button.",
    code: `function GeneratedPage() {
  const [color, setColor] = useState("Midnight Black");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const colors = ["Midnight Black", "Arctic White", "Ocean Blue"];
  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };
  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-3xl w-full flex">
        <div className="w-1/2 bg-neutral-200 flex items-center justify-center min-h-80">
          <div className="text-6xl">🎧</div>
        </div>
        <div className="w-1/2 p-8 flex flex-col">
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">Premium Audio</span>
          <h1 className="text-2xl font-bold text-neutral-900 mb-2">Noise-Cancel Pro X</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-amber-400 text-sm">{"★★★★★"}</div>
            <span className="text-neutral-500 text-sm">(238 reviews)</span>
          </div>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-3xl font-bold text-neutral-900">$299</span>
            <span className="text-neutral-400 line-through text-sm">$399</span>
            <span className="text-green-600 text-sm font-medium">25% off</span>
          </div>
          <div className="mb-6">
            <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Color — <span className="text-neutral-800 normal-case font-medium">{color}</span></p>
            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={"px-3 py-1.5 rounded-lg text-xs border transition-colors " + (color === c ? "border-indigo-600 bg-indigo-50 text-indigo-700" : "border-neutral-200 text-neutral-600 hover:border-neutral-400")}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-neutral-200 rounded-lg">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-neutral-600 hover:bg-neutral-50 rounded-l-lg">−</button>
              <span className="px-4 py-2 text-sm font-medium">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3 py-2 text-neutral-600 hover:bg-neutral-50 rounded-r-lg">+</button>
            </div>
            <span className="text-sm text-green-600 font-medium">In stock</span>
          </div>
          <button
            onClick={handleAdd}
            className={"w-full py-3 rounded-xl font-semibold text-sm transition-colors " + (added ? "bg-green-600 text-white" : "bg-indigo-600 hover:bg-indigo-500 text-white")}
          >
            {added ? "✓ Added to cart" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}`,
  },

  // 6 — Team directory
  {
    title: 'Build a team directory with avatars, names, and role badges',
    prompt: 'Build a team directory with avatars, names, and role badges',
    message: "Here's a team directory with avatar cards, role badges, and a department filter.",
    code: `function GeneratedPage() {
  const [dept, setDept] = useState("All");
  const team = [
    { name: "Alicia Park", role: "Engineering", title: "Staff Engineer", color: "bg-violet-600", initials: "AP" },
    { name: "Marcus Webb", role: "Design", title: "Lead Designer", color: "bg-pink-600", initials: "MW" },
    { name: "Sofia Reyes", role: "Product", title: "Product Manager", color: "bg-amber-500", initials: "SR" },
    { name: "James Okafor", role: "Engineering", title: "Senior Engineer", color: "bg-cyan-600", initials: "JO" },
    { name: "Priya Menon", role: "Data", title: "Data Scientist", color: "bg-emerald-600", initials: "PM" },
    { name: "Lucas Ferreira", role: "Design", title: "UX Researcher", color: "bg-rose-500", initials: "LF" },
    { name: "Nina Choi", role: "Product", title: "Product Analyst", color: "bg-indigo-600", initials: "NC" },
    { name: "Omar Hassan", role: "Engineering", title: "Platform Engineer", color: "bg-orange-500", initials: "OH" },
    { name: "Elena Volkov", role: "Data", title: "ML Engineer", color: "bg-teal-600", initials: "EV" },
  ];
  const depts = ["All", "Engineering", "Design", "Product", "Data"];
  const filtered = dept === "All" ? team : team.filter((m) => m.role === dept);
  const badgeColor = { Engineering: "bg-cyan-900 text-cyan-300", Design: "bg-pink-900 text-pink-300", Product: "bg-amber-900 text-amber-300", Data: "bg-emerald-900 text-emerald-300" };
  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Our Team</h1>
            <p className="text-neutral-500 text-sm mt-0.5">{filtered.length} people</p>
          </div>
          <div className="flex gap-2">
            {depts.map((d) => (
              <button
                key={d}
                onClick={() => setDept(d)}
                className={"text-xs px-3 py-1.5 rounded-full transition-colors " + (dept === d ? "bg-indigo-600 text-white" : "bg-neutral-800 text-neutral-400 hover:text-white")}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {filtered.map((m) => (
            <div key={m.name} className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 hover:border-neutral-700 transition-colors">
              <div className={"w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold mb-3 " + m.color}>
                {m.initials}
              </div>
              <p className="font-semibold text-white">{m.name}</p>
              <p className="text-neutral-500 text-sm mb-3">{m.title}</p>
              <span className={"text-xs px-2 py-0.5 rounded-full font-medium " + (badgeColor[m.role] || "bg-neutral-800 text-neutral-400")}>
                {m.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`,
  },

  // 7 — FAQ accordion
  {
    title: 'Design a FAQ accordion with expand/collapse animations',
    prompt: 'Design a FAQ accordion with expand/collapse animations',
    message: "Here's a FAQ accordion with smooth expand/collapse and a gradient hero header.",
    code: `function GeneratedPage() {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: "How does the free trial work?", a: "Your 14-day trial includes full access to every Pro feature with no credit card required. At the end of the trial you can choose to upgrade or stay on the free tier." },
    { q: "Can I change my plan later?", a: "Absolutely. You can upgrade, downgrade, or cancel at any time from your account settings. Changes take effect immediately and we pro-rate any billing differences." },
    { q: "Is my data secure?", a: "Yes. All data is encrypted at rest with AES-256 and in transit with TLS 1.3. We are SOC 2 Type II certified and undergo annual third-party penetration testing." },
    { q: "Do you offer volume discounts?", a: "Yes — teams of 20 or more receive a 20% discount automatically applied at checkout. For enterprise pricing with custom SLAs, contact our sales team." },
    { q: "What payment methods do you accept?", a: "We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, and wire transfer for annual enterprise contracts." },
    { q: "How do I export my data?", a: "You can export all your data at any time from Settings → Data Export. We support JSON, CSV, and direct database snapshots depending on your plan." },
  ];
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="bg-gradient-to-br from-indigo-900 to-slate-950 px-8 py-20 text-center">
        <h1 className="text-4xl font-bold mb-3">Frequently asked questions</h1>
        <p className="text-slate-400 text-lg">Everything you need to know about our product.</p>
      </div>
      <div className="max-w-2xl mx-auto px-6 py-12 space-y-3">
        {faqs.map((f, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-slate-800/50 transition-colors"
            >
              <span className="font-medium text-white">{f.q}</span>
              <span className={"text-slate-400 text-xl transition-transform " + (open === i ? "rotate-45" : "")}>+</span>
            </button>
            {open === i && (
              <div className="px-6 pb-5">
                <p className="text-slate-400 text-sm leading-relaxed">{f.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}`,
  },

  // 8 — Kanban board
  {
    title: 'Create a Kanban board with three columns and draggable-style cards',
    prompt: 'Create a Kanban board with three columns and draggable-style cards',
    message: "Here's a Kanban board with To Do, In Progress, and Done columns with task cards and priority badges.",
    code: `function GeneratedPage() {
  const columns = [
    {
      id: "todo",
      label: "To Do",
      color: "bg-slate-500",
      cards: [
        { id: 1, title: "Redesign onboarding flow", tag: "Design", priority: "High", avatar: "MW" },
        { id: 2, title: "Write API documentation", tag: "Docs", priority: "Medium", avatar: "JO" },
        { id: 3, title: "Add dark mode support", tag: "Engineering", priority: "Low", avatar: "AP" },
      ],
    },
    {
      id: "inprogress",
      label: "In Progress",
      color: "bg-indigo-500",
      cards: [
        { id: 4, title: "Implement SSO login", tag: "Engineering", priority: "High", avatar: "EV" },
        { id: 5, title: "Q2 growth report", tag: "Data", priority: "High", avatar: "PM" },
        { id: 6, title: "Mobile nav redesign", tag: "Design", priority: "Medium", avatar: "LF" },
      ],
    },
    {
      id: "done",
      label: "Done",
      color: "bg-green-500",
      cards: [
        { id: 7, title: "Set up CI/CD pipeline", tag: "Engineering", priority: "High", avatar: "OH" },
        { id: 8, title: "User interview synthesis", tag: "Product", priority: "Medium", avatar: "SR" },
        { id: 9, title: "Update brand guidelines", tag: "Design", priority: "Low", avatar: "NC" },
      ],
    },
  ];
  const priorityColor = { High: "text-red-400 bg-red-900/30", Medium: "text-amber-400 bg-amber-900/30", Low: "text-slate-400 bg-slate-800" };
  const tagColor = { Engineering: "bg-cyan-900/50 text-cyan-300", Design: "bg-pink-900/50 text-pink-300", Docs: "bg-violet-900/50 text-violet-300", Data: "bg-emerald-900/50 text-emerald-300", Product: "bg-amber-900/50 text-amber-300" };
  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold">Sprint Board</h1>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-sm px-4 py-2 rounded-lg transition-colors">+ Add task</button>
        </div>
        <div className="grid grid-cols-3 gap-5">
          {columns.map((col) => (
            <div key={col.id} className="bg-neutral-900 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-4">
                <div className={"w-2.5 h-2.5 rounded-full " + col.color} />
                <span className="font-semibold text-sm">{col.label}</span>
                <span className="ml-auto bg-neutral-800 text-neutral-400 text-xs w-5 h-5 rounded-full flex items-center justify-center">{col.cards.length}</span>
              </div>
              <div className="space-y-3">
                {col.cards.map((card) => (
                  <div key={card.id} className="bg-neutral-800 hover:bg-neutral-750 border border-neutral-700 hover:border-neutral-600 rounded-lg p-3 cursor-pointer transition-colors">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p className="text-sm font-medium text-white leading-snug">{card.title}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={"text-xs px-2 py-0.5 rounded-full " + (tagColor[card.tag] || "bg-neutral-700 text-neutral-300")}>{card.tag}</span>
                      <span className={"text-xs px-2 py-0.5 rounded-full " + (priorityColor[card.priority] || "")}>{card.priority}</span>
                      <div className="ml-auto w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-semibold">{card.avatar}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`,
  },
];
