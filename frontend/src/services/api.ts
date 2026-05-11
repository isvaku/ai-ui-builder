import {
  type Conversation,
  ConversationSchema,
  type ConversationSummary,
  ConversationSummarySchema,
  type ProviderGroup,
  ProviderGroupSchema,
  type ShowcaseItem,
  ShowcaseItemSchema,
  type SseEvent,
  SseEventSchema,
} from "../types";

// ── Real API ─────────────────────────────────────────────────────────────────

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";
const API = `${BASE_URL}/api`;

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || `Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

// ── Mock API (VITE_MOCK_API=true) ─────────────────────────────────────────────

const MOCK_MODE = import.meta.env.VITE_MOCK_API === "true";

let _mockPrompt = "";

const MOCK_SHOWCASE: ShowcaseItem[] = [
  {
    id: "mock-s1",
    title: "Create a SaaS landing page with hero, features, and CTA",
    generatedCode: `function GeneratedPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <div className="flex items-center gap-2"><div className="w-7 h-7 bg-indigo-600 rounded-lg" /><span className="font-bold text-lg">Launchpad</span></div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg">Get started free</button>
      </nav>
      <div className="max-w-4xl mx-auto px-8 pt-24 pb-16 text-center">
        <h1 className="text-6xl font-bold mb-6 leading-tight">Ship products faster<br /><span className="text-indigo-400">with your whole team</span></h1>
        <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">The all-in-one platform for modern teams. Build, deploy, and iterate at the speed of thought.</p>
        <div className="flex items-center justify-center gap-4">
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-xl">Start for free</button>
          <button className="text-slate-300 border border-slate-700 px-6 py-3 rounded-xl">Watch the demo</button>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-8 pb-24 grid grid-cols-3 gap-6">
        {[{icon:"⚡",title:"Instant deploys",desc:"Push to production in one click."},{icon:"🔒",title:"Enterprise security",desc:"SOC2, GDPR, and SSO out of the box."},{icon:"📊",title:"Analytics",desc:"Real-time dashboards and alerts."}].map((f)=>(
          <div key={f.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="font-semibold mb-2">{f.title}</h3>
            <p className="text-slate-400 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    id: "mock-s2",
    title: "Build an analytics dashboard with KPI cards and a bar chart",
    generatedCode: `function GeneratedPage() {
  const kpis = [{label:"Revenue",value:"$48,295",change:"+12.4%",up:true},{label:"Users",value:"3,842",change:"+8.1%",up:true},{label:"Conversion",value:"4.7%",change:"-0.3%",up:false},{label:"Session",value:"3m 24s",change:"+5.2%",up:true}];
  const bars = [{label:"Mon",pct:65},{label:"Tue",pct:82},{label:"Wed",pct:54},{label:"Thu",pct:91},{label:"Fri",pct:74},{label:"Sat",pct:38},{label:"Sun",pct:28}];
  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-8">Overview</h1>
        <div className="grid grid-cols-4 gap-4 mb-8">
          {kpis.map((k)=>(<div key={k.label} className="bg-neutral-900 border border-neutral-800 rounded-xl p-5"><p className="text-neutral-500 text-xs mb-1">{k.label}</p><p className="text-2xl font-bold mb-2">{k.value}</p><span className={k.up?"text-green-400 text-xs":"text-red-400 text-xs"}>{k.change}</span></div>))}
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
          <h2 className="font-semibold mb-6">Weekly Revenue</h2>
          <div className="flex items-end gap-3 h-44">
            {bars.map((b)=>(<div key={b.label} className="flex-1 flex flex-col items-center gap-2"><div className="w-full bg-indigo-600 rounded-t" style={{height:b.pct+"%"}} /><span className="text-xs text-neutral-500">{b.label}</span></div>))}
          </div>
        </div>
      </div>
    </div>
  );
}`,
  },
  {
    id: "mock-s3",
    title: "Make a pricing page with three tiers and a toggle for annual billing",
    generatedCode: `function GeneratedPage() {
  const [annual, setAnnual] = useState(false);
  const plans = [{name:"Starter",m:0,a:0,features:["3 projects","1 GB","Community support"],highlight:false},{name:"Pro",m:29,a:19,features:["Unlimited projects","50 GB","Priority support","Analytics","Custom domains"],highlight:true},{name:"Enterprise",m:99,a:79,features:["Everything in Pro","500 GB","Dedicated SLA","SSO","Audit logs"],highlight:false}];
  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-3">Simple, transparent pricing</h1>
        <div className="inline-flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 mt-4">
          <span className={"text-sm "+((!annual)?"text-white":"text-slate-500")}>Monthly</span>
          <button onClick={()=>setAnnual(!annual)} className={"relative w-11 h-6 rounded-full transition-colors "+(annual?"bg-indigo-600":"bg-slate-700")}><span className={"absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform "+(annual?"translate-x-5":"")} /></button>
          <span className={"text-sm "+(annual?"text-white":"text-slate-500")}>Annual <span className="text-green-400 text-xs">-30%</span></span>
        </div>
      </div>
      <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6">
        {plans.map((p)=>(<div key={p.name} className={"rounded-2xl p-6 border "+(p.highlight?"bg-indigo-600 border-indigo-500":"bg-slate-900 border-slate-800")}>
          <h2 className="font-semibold text-lg mb-4">{p.name}</h2>
          <div className="mb-6"><span className="text-4xl font-bold">\${annual?p.a:p.m}</span><span className="text-sm ml-1 opacity-60">/mo</span></div>
          <button className={"w-full py-2.5 rounded-xl text-sm font-medium mb-6 "+(p.highlight?"bg-white text-indigo-700":"bg-slate-800 text-white")}>Get started</button>
          <ul className="space-y-2">{p.features.map((f)=>(<li key={f} className="flex items-center gap-2 text-sm opacity-80"><span className="text-indigo-400">✓</span>{f}</li>))}</ul>
        </div>))}
      </div>
    </div>
  );
}`,
  },
];

const MOCK_CODE = `function GeneratedPage() {
  const [registered, setRegistered] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-800">
        <span className="text-indigo-400 font-bold text-lg">AI Meetup</span>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-2 rounded-lg transition-colors">
          Register Now
        </button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 py-20 text-center">
        <div className="inline-block bg-indigo-900/30 text-indigo-400 text-sm px-4 py-1.5 rounded-full mb-6 border border-indigo-800">
          June 14, 2026 · San Francisco, CA
        </div>
        <h1 className="text-5xl font-bold mb-6 leading-tight">
          The Future of AI<br />
          <span className="text-indigo-400">Starts Here</span>
        </h1>
        <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
          Join 500+ engineers, founders, and researchers exploring the cutting edge of artificial intelligence.
        </p>
        {registered ? (
          <div className="inline-flex items-center gap-2 bg-green-900/30 text-green-400 border border-green-800 px-6 py-3 rounded-xl">
            ✓ You are registered!
          </div>
        ) : (
          <button
            onClick={() => setRegistered(true)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
          >
            Reserve Your Spot
          </button>
        )}
      </div>

      <div className="max-w-4xl mx-auto px-8 pb-20 grid grid-cols-3 gap-6">
        {[
          { title: "Keynotes", desc: "World-class speakers from top AI labs" },
          { title: "Workshops", desc: "Hands-on sessions with real tools" },
          { title: "Networking", desc: "Meet your next co-founder or hire" },
        ].map((item) => (
          <div key={item.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">{item.title}</h3>
            <p className="text-gray-400 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`;

function buildMockConversation(id: string): Conversation {
  const now = new Date().toISOString();
  return ConversationSchema.parse({
    id,
    title: _mockPrompt.slice(0, 60),
    messages: [
      {
        id: "mock-u1",
        role: "user",
        content: _mockPrompt,
        generatedCode: null,
        createdAt: now,
      },
      {
        id: "mock-a1",
        role: "assistant",
        content:
          "Here's your event page with a registration button and feature highlights.",
        generatedCode: MOCK_CODE,
        createdAt: now,
      },
    ],
    createdAt: now,
    updatedAt: now,
  });
}

function mockOpenSseStream(
  id: string,
  onEvent: (event: SseEvent) => void,
): EventSource {
  const timer = setTimeout(() => onEvent({ type: "done" }), 1500);
  return { close: () => clearTimeout(timer) } as unknown as EventSource;
}

// ── Exported API ──────────────────────────────────────────────────────────────

export const api = {
  generate: (prompt: string, provider?: string, model?: string): Promise<{ id: string }> => {
    if (MOCK_MODE) {
      _mockPrompt = prompt;
      return Promise.resolve({ id: "mock-id" });
    }
    return request("/generate-ui", {
      method: "POST",
      body: JSON.stringify({ prompt, provider, model }),
    });
  },

  iterate: (id: string, message: string, provider?: string, model?: string): Promise<{ id: string }> => {
    if (MOCK_MODE) {
      _mockPrompt = message;
      return Promise.resolve({ id: "mock-id" });
    }
    return request(`/generate-ui/${id}/iterate`, {
      method: "POST",
      body: JSON.stringify({ message, provider, model }),
    });
  },

  getConversation: async (id: string): Promise<Conversation> => {
    if (MOCK_MODE) return buildMockConversation(id);
    const data = await request(`/generate-ui/${id}`);
    return ConversationSchema.parse(data);
  },

  listConversations: async (): Promise<ConversationSummary[]> => {
    if (MOCK_MODE) return [];
    const data = await request<unknown[]>("/generate-ui");
    return data.map((item) => ConversationSummarySchema.parse(item));
  },

  getModels: async (): Promise<ProviderGroup[]> => {
    if (MOCK_MODE) return [];
    const data = await request<unknown[]>("/generate-ui/models");
    return data.map((item) => ProviderGroupSchema.parse(item));
  },

  getShowcase: async (): Promise<ShowcaseItem[]> => {
    if (MOCK_MODE) return MOCK_SHOWCASE;
    const data = await request<unknown[]>("/generate-ui/showcase");
    return data.map((item) => ShowcaseItemSchema.parse(item));
  },
};

export function openSseStream(
  id: string,
  onEvent: (event: SseEvent) => void,
  onError?: (err: Event) => void,
): EventSource {
  if (MOCK_MODE) return mockOpenSseStream(id, onEvent);

  const source = new EventSource(`${API}/generate-ui/${id}/stream`);

  source.onmessage = (e: MessageEvent<string>) => {
    try {
      const result = SseEventSchema.safeParse(JSON.parse(e.data));
      if (result.success) onEvent(result.data);
    } catch {
      // malformed event — ignore
    }
  };

  if (onError) source.onerror = onError;

  return source;
}
