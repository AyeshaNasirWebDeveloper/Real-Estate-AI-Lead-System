/* ============================================================
   AYNASIA LABS — AI Real Estate Lead Conversion System
   Demo data engine + application logic (single-file SPA)
   ============================================================ */

/* ---------- utilities ---------- */
const rand = (min,max)=>Math.floor(Math.random()*(max-min+1))+min;
const pick = arr=>arr[rand(0,arr.length-1)];
const money = n=>'$'+n.toLocaleString('en-US');
const uid = (()=>{let i=1000; return ()=> (i++).toString(36).toUpperCase();})();

const FIRST = ["James","Maria","Ahmed","Sofia","Liam","Emma","Noah","Olivia","Omar","Layla","Hassan","Fatima","Daniel","Ava","Yusuf","Zara","Ethan","Mia","Ali","Sara","Michael","Isabella","Bilal","Nadia","Ryan","Grace","Adam","Hannah","Karim","Leila","Tom","Chloe","Saad","Mariam","Jack","Zoe","Umar","Aisha","Ben","Lucy","Faisal","Rania","Sam","Emily","Talha","Sana","Nick","Lily","Waleed","Hira"];
const LAST = ["Khan","Ahmed","Malik","Sheikh","Raza","Iqbal","Chaudhry","Butt","Qureshi","Farooq","Smith","Johnson","Brown","Davis","Miller","Wilson","Anderson","Taylor","Hussain","Baig","Siddiqui","Abbasi","Warraich","Cheema","Bhatti","Gill","Rehman","Yousuf","Zafar","Nawaz"];
const CITIES = ["Karachi","Lahore","Islamabad","Dubai","Abu Dhabi","London","Toronto","New York","Miami","Los Angeles"];
const AREAS = ["DHA Phase 6","Clifton","Bahria Town","Gulberg","F-10 Islamabad","Downtown Dubai","Palm Jumeirah","Business Bay","Marina","Emaar South","Cantt","Model Town","Johar Town","Chelsea","SoHo","Beverly Hills","Brickell","North York","Yorkville","Canary Wharf"];
const SOURCES = [["Website","globe"],["WhatsApp","message-circle"],["Facebook Ads","facebook"],["Instagram","instagram"],["Zillow","home"],["Referral","users"],["Google Ads","search"],["Email Campaign","mail"],["Cold Call","phone"]];
const STAGES = ["New Lead","Qualified","Appointment","Negotiation","Closed"];
const AGENTS = [
  {name:"Sarah Chen", role:"Senior Agent", avatar:"SC", deals:38, rating:4.9},
  {name:"Omar Farooq", role:"Senior Agent", avatar:"OF", deals:31, rating:4.8},
  {name:"Maria Lopez", role:"Agent", avatar:"ML", deals:24, rating:4.7},
  {name:"David Kim", role:"Agent", avatar:"DK", deals:19, rating:4.6},
  {name:"Ayesha Raza", role:"Team Lead", avatar:"AR", deals:44, rating:5.0},
  {name:"Ryan Cole", role:"Agent", avatar:"RC", deals:15, rating:4.5},
];
const PROP_TYPES = ["Apartment","Villa","Townhouse","Penthouse","Studio","Duplex","Farmhouse","Commercial Plaza"];
const PROP_ADJ = ["Luxury","Modern","Elegant","Spacious","Waterfront","Skyline-View","Gated","Newly-Built","Contemporary","Premium"];
const PROP_IMG = [
 "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800",
 "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800",
 "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800",
 "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800",
 "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800",
 "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800",
 "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=800",
 "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800",
 "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=800",
 "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800",
];

function genLeads(n){
  const out=[];
  for(let i=0;i<n;i++){
    const f=pick(FIRST), l=pick(LAST);
    const stageIdx = Math.random()<0.42?0: Math.random()<0.6?1: Math.random()<0.5?2: Math.random()<0.55?3:4;
    const score = stageIdx===0? rand(35,70): stageIdx===1? rand(55,85): stageIdx>=2? rand(70,99): rand(60,95);
    const src = pick(SOURCES);
    const budgetBase = rand(80,900)*1000;
    const daysAgo = rand(0,120);
    const d = new Date(); d.setDate(d.getDate()-daysAgo);
    out.push({
      id:'LD-'+uid(),
      name:`${f} ${l}`,
      initials:(f[0]+l[0]).toUpperCase(),
      email:`${f.toLowerCase()}.${l.toLowerCase()}@mail.com`,
      phone:`+92 3${rand(0,9)}${rand(0,9)} ${rand(1000000,9999999)}`,
      city:pick(CITIES),
      area:pick(AREAS),
      type: Math.random()<0.6?'Buyer':'Seller',
      budget: budgetBase,
      score,
      stage: STAGES[stageIdx],
      source: src[0], sourceIcon: src[1],
      agent: pick(AGENTS).name,
      created: d,
      lastActivity: `${rand(1,23)}h ago`,
      tag: score>85?'Hot': score>65?'Warm':'Cold',
      aiHandled: Math.random()<0.72,
      notes: pick([
        "Interested in 3BR near schools, pre-approved financing.",
        "Wants waterfront view, flexible on price.",
        "Investor — looking for rental yield 7%+.",
        "First-time buyer, needs mortgage guidance.",
        "Selling current home, relocating for work.",
        "Comparing 3 properties, ready to move fast.",
        "Requested virtual tour, works late — prefers WhatsApp.",
        "Cash buyer, wants to close within 30 days."
      ])
    });
  }
  return out.sort((a,b)=>b.created-a.created);
}

function genProperties(n){
  const out=[];
  for(let i=0;i<n;i++){
    const type=pick(PROP_TYPES), adj=pick(PROP_ADJ), area=pick(AREAS), city=pick(CITIES);
    const beds = type==='Studio'?0:rand(1,6);
    const baths = Math.max(1,beds-rand(0,1));
    const sqft = rand(650,6500);
    const price = rand(120,3500)*1000;
    out.push({
      id:'PR-'+uid(),
      title:`${adj} ${beds>0?beds+'BR ':''}${type} in ${area}`,
      type, city, area, beds, baths, sqft, price,
      status: pick(['For Sale','For Sale','For Sale','For Rent','Under Offer']),
      img: pick(PROP_IMG),
      views: rand(120,9800),
      inquiries: rand(2,140),
      matchScore: rand(70,99),
      agent: pick(AGENTS).name,
      lat: 24.8 + Math.random()*2, lng: 67.0 + Math.random()*2,
      desc:`A ${adj.toLowerCase()} ${beds>0? beds+'-bedroom ':''}${type.toLowerCase()} located in the heart of ${area}, ${city}. Featuring premium finishes, ${pick(['a private pool','a rooftop terrace','smart-home automation','a landscaped garden','floor-to-ceiling windows','a dedicated parking bay'])}, and close proximity to schools, retail and transit.`,
      amenities: shuffle(["Gym","Pool","24/7 Security","Parking","Elevator","Smart Home","Balcony","Pet Friendly","Concierge","Garden"]).slice(0,rand(4,7))
    });
  }
  return out;
}
function shuffle(a){a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a;}

/* ---------- global demo state ---------- */
const DB = {
  leads: genLeads(512),
  properties: genProperties(104),
  agents: AGENTS,
};

function genAppointments(leads){
  const out=[];
  const types=["Property Viewing","Virtual Tour","Consultation Call","Contract Signing","Follow-up Meeting"];
  const pool = leads.filter(l=>['Appointment','Negotiation','Closed'].includes(l.stage)).slice(0,60);
  pool.forEach((l,i)=>{
    const d=new Date(); d.setDate(d.getDate()+rand(-4,10)); d.setHours(rand(9,18),pick([0,15,30,45]));
    out.push({id:'AP-'+uid(), lead:l.name, initials:l.initials, type:pick(types), date:d, agent:l.agent, status: d<new Date()? pick(['Completed','Completed','No-show']) : pick(['Confirmed','Confirmed','Pending']), property: pick(DB.properties).title});
  });
  return out.sort((a,b)=>a.date-b.date);
}
DB.appointments = genAppointments(DB.leads);

/* ---------- AI conversation script generator ---------- */
function genConversations(leads){
  const channels=["Website Chat","WhatsApp","Facebook","Instagram","SMS","Email"];
  const scripts = [
    [["lead","Hi, I saw the 3BR listing in DHA Phase 6, is it still available?"],
     ["ai","Yes it is! 🏡 That's a beautiful modern 3-bedroom in DHA Phase 6, listed at $410,000. Are you looking to buy for personal use or investment?"],
     ["lead","Personal use, for my family."],
     ["ai","Great choice — it's near 2 top-rated schools. Can I ask your ideal move-in timeline and if you're pre-approved for financing?"],
     ["lead","Within 2 months, and yes we're pre-approved."],
     ["ai","Perfect, that puts you in a strong position. I can book you a viewing this Thursday at 4 PM or Saturday at 11 AM — which works better?"],
     ["lead","Saturday 11 AM works."],
     ["ai","Booked ✅ Sarah Chen will meet you on-site Saturday 11 AM. I've sent the confirmation + directions to your WhatsApp. Anything else you'd like to know about the property?"]],
    [["lead","What's the price range for apartments in Clifton?"],
     ["ai","Apartments in Clifton currently range from $180K for a 1BR up to $650K for a luxury 3BR sea-view unit. What's your budget range and preferred size?"],
     ["lead","Around 300k, 2 bedrooms."],
     ["ai","I have 4 great matches in that range with sea views and gym access. Would you like me to send the top 3 with photos and a mortgage estimate?"],
     ["lead","Yes please"],
     ["ai","Sending now 📩 Based on 20% down at current rates, your estimated monthly payment would be ~$1,240/mo. Would you like to schedule a call with a mortgage advisor?"]],
    [["lead","I want to sell my house in Bahria Town, how does this work?"],
     ["ai","I can help with that! To give you an accurate valuation, could you share the size (sq ft), number of bedrooms, and any recent renovations?"],
     ["lead","2200 sqft, 4 bed, renovated kitchen last year."],
     ["ai","Thanks! Based on recent comps in Bahria Town, similar homes sold between $340K–$390K. I'll connect you with our listing specialist Ayesha Raza for a free in-person valuation — does tomorrow 3 PM work?"],
     ["lead","Yes that works"],
     ["ai","Confirmed ✅ Ayesha will call you tomorrow at 3 PM. In the meantime, I've emailed you our seller's prep checklist to help maximize your sale price."]],
    [["lead","Is financing available for foreign buyers?"],
     ["ai","Yes, several of our partner banks offer financing for non-resident buyers with 30-40% down payment. Are you looking at a specific property or exploring options?"],
     ["lead","Exploring — thinking Downtown Dubai."],
     ["ai","Downtown Dubai is one of our top-performing areas — average 7.2% rental yield. I can share 3 investor-friendly units and connect you with our mortgage partner. Want me to proceed?"],
     ["lead","Yes, sounds good."],
     ["ai","On it! I'll also flag this to a senior agent since investment purchases often move fast. Expect a call within the hour."]],
  ];
  return leads.slice(0,80).map((l,i)=>{
    const s = scripts[i%scripts.length];
    const d=new Date(); d.setHours(d.getHours()-rand(0,72));
    return {id:'CV-'+uid(), lead:l, channel:pick(channels), messages:s, time:d, unread: Math.random()<0.25, status: Math.random()<0.15?'Needs Human':'AI Handling'};
  }).sort((a,b)=>b.time-a.time);
}
DB.conversations = genConversations(DB.leads);

/* ---------- notifications ---------- */
function genNotifications(){
  const templates = [
    n=>`${n} new leads captured by AI in the last hour`,
    ()=>`Appointment confirmed with ${pick(DB.leads).name}`,
    ()=>`Lead ${pick(DB.leads).name} scored 92+ — flagged as Hot 🔥`,
    ()=>`AI transferred a conversation to ${pick(AGENTS).name} for human follow-up`,
    ()=>`Payment received — Stripe invoice #INV-${rand(1000,9999)} paid`,
    ()=>`Weekly report ready: Conversion rate up 4.2%`,
    ()=>`WhatsApp campaign "Spring Listings" sent to 1,204 leads`,
  ];
  return Array.from({length:14},(_,i)=>({id:i,text: typeof templates[i%templates.length]==='function'? templates[i%templates.length](rand(3,11)) : templates[i%templates.length], time:`${rand(1,59)}m ago`, read:i>4}));
}
DB.notifications = genNotifications();

/* ============================================================
   LANDING PAGE
   ============================================================ */
function renderLanding(){
  const el = document.getElementById('landing-page');
  el.innerHTML = `
  <nav class="fixed top-0 inset-x-0 z-50 backdrop-blur-xl border-b border-[var(--panel-border)]" style="background:color-mix(in srgb, var(--bg) 75%, transparent);">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-white font-bold font-display">A</div>
        <span class="font-display font-bold text-lg">Aynasia Labs <span class="text-dim font-medium">Real Estate</span></span>
      </div>
      <div class="hidden md:flex items-center gap-8 text-sm font-medium text-dim">
        <a href="#features" class="hover:text-[var(--text)] transition">Features</a>
        <a href="#product" class="hover:text-[var(--text)] transition">Product</a>
        <a href="#pricing" class="hover:text-[var(--text)] transition">Pricing</a>
        <a href="#faq" class="hover:text-[var(--text)] transition">FAQ</a>
      </div>
      <div class="flex items-center gap-3">
        <button onclick="toggleTheme()" class="w-9 h-9 rounded-lg btn-ghost flex items-center justify-center"><i data-lucide="moon" id="theme-icon" class="w-4 h-4"></i></button>
        <button onclick="launchApp()" class="btn-primary px-4 py-2 rounded-lg text-sm">Launch Dashboard</button>
      </div>
    </div>
  </nav>

  <header class="relative pt-40 pb-28 px-6 overflow-hidden">
    <div class="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#2563EB] opacity-20 blur-[120px]"></div>
    <div class="absolute top-40 -right-24 w-[420px] h-[420px] rounded-full bg-[#10B981] opacity-10 blur-[120px]"></div>
    <div class="max-w-7xl mx-auto relative grid lg:grid-cols-2 gap-16 items-center">
      <div class="reveal">
        <div class="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs font-semibold text-sky-300 mb-6">
          <span class="w-2 h-2 rounded-full bg-[#10B981] dot-pulse"></span> Live AI Agent &mdash; 512 leads engaged this month
        </div>
        <h1 class="font-display text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight">
          Turn Every Real Estate <span class="grad-text">Lead Into a Closed Deal</span> &mdash; On Autopilot
        </h1>
        <p class="mt-6 text-lg text-dim max-w-xl leading-relaxed">
          Aynasia Labs deploys an AI agent that qualifies buyers &amp; sellers, answers property questions instantly, books appointments, and hands off hot leads to your agents &mdash; 24/7, across every channel.
        </p>
        <div class="mt-9 flex flex-wrap gap-4">
          <button onclick="launchApp()" class="btn-primary px-7 py-3.5 rounded-xl text-sm flex items-center gap-2">Launch Live Demo <i data-lucide="arrow-right" class="w-4 h-4"></i></button>
          <button onclick="scrollToId('product')" class="btn-ghost px-7 py-3.5 rounded-xl text-sm flex items-center gap-2"><i data-lucide="play-circle" class="w-4 h-4"></i> See it in action</button>
        </div>
        <div class="mt-10 flex items-center gap-8">
          <div><p class="font-display text-2xl font-bold">3.4x</p><p class="text-xs text-dim">More conversions</p></div>
          <div class="w-px h-9 bg-[var(--panel-border)]"></div>
          <div><p class="font-display text-2xl font-bold">24/7</p><p class="text-xs text-dim">AI availability</p></div>
          <div class="w-px h-9 bg-[var(--panel-border)]"></div>
          <div><p class="font-display text-2xl font-bold">&lt;8s</p><p class="text-xs text-dim">Avg. response time</p></div>
        </div>
      </div>

      <div class="relative reveal" style="animation-delay:.15s">
        <div class="glass rounded-2xl p-4 shadow-2xl float">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-xs font-bold text-white">AI</div>
              <div><p class="text-sm font-semibold">Aynasia Assistant</p><p class="text-[11px] text-emerald-400">&#9679; Online &mdash; qualifying lead</p></div>
            </div>
            <span class="chip bg-emerald-500/15 text-emerald-400">Live</span>
          </div>
          <div id="hero-chat" class="space-y-2.5 h-64 overflow-hidden"></div>
        </div>
        <div class="absolute -bottom-8 -left-10 glass rounded-xl px-5 py-4 shadow-xl float hidden sm:block" style="animation-delay:1s">
          <p class="text-xs text-dim">Lead Score</p>
          <p class="font-display text-2xl font-bold text-emerald-400">94<span class="text-sm text-dim">/100</span></p>
        </div>
        <div class="absolute -top-8 -right-6 glass rounded-xl px-5 py-4 shadow-xl float hidden sm:block" style="animation-delay:2s">
          <p class="text-xs text-dim">Revenue this month</p>
          <p class="font-display text-xl font-bold grad-text">$482,900</p>
        </div>
      </div>
    </div>
  </header>

  <section class="border-y border-[var(--panel-border)] py-10">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      ${[["512+","Active Leads Managed"],["104","Live Property Listings"],["61%","AI Qualification Rate"],["$4.2M","Pipeline Value Tracked"]].map(s=>`
        <div><p class="font-display text-3xl font-bold grad-text">${s[0]}</p><p class="text-xs text-dim mt-1 uppercase tracking-wide">${s[1]}</p></div>
      `).join('')}
    </div>
  </section>

  <section id="features" class="max-w-7xl mx-auto px-6 py-28">
    <div class="text-center max-w-2xl mx-auto mb-16">
      <p class="text-xs font-semibold tracking-widest uppercase text-sky-400 mb-3">Platform</p>
      <h2 class="font-display text-4xl font-bold">Everything your agency needs to convert more, faster</h2>
      <p class="text-dim mt-4">One AI-native platform replacing your chatbot, CRM, dialer, and marketing stack.</p>
    </div>
    <div class="grid md:grid-cols-3 gap-6">
      ${[
        ["message-square-text","AI Chat Agent","Qualifies buyers and sellers, answers property questions, handles objections, and books appointments &mdash; in real time, across every channel."],
        ["kanban","Visual CRM Pipeline","Drag-and-drop Kanban from New Lead to Closed, with automatic stage progression driven by AI conversation outcomes."],
        ["inbox","Unified Multi-Channel Inbox","Website, WhatsApp, Facebook, Instagram, Email &amp; SMS &mdash; one inbox, zero missed leads."],
        ["building-2","Smart Property Listings","Advanced filters, virtual tours, mortgage calculator, and AI-powered property recommendations."],
        ["calendar-check","AI Appointment Booking","Auto-schedules viewings with Google Calendar / Outlook sync, reminders, and no-show protection."],
        ["phone-call","AI Voice Calling","Outbound and inbound AI voice agent with live transcripts, call summaries, and sentiment analysis."],
        ["megaphone","Marketing Automation","Multi-step Email, SMS &amp; WhatsApp follow-up sequences triggered by lead behavior."],
        ["bar-chart-3","Analytics &amp; AI Insights","Revenue, campaign ROI, lead source performance, and agent leaderboards in one view."],
        ["shield-check","Team &amp; Roles","Manage agents, permissions, and integrations &mdash; OpenAI, Twilio, Stripe, Zapier, HubSpot, Salesforce."],
      ].map(f=>`
        <div class="glass card-hover rounded-2xl p-7">
          <div class="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#38BDF8]/20 flex items-center justify-center mb-5">
            <i data-lucide="${f[0]}" class="w-5 h-5 text-sky-400"></i>
          </div>
          <h3 class="font-display font-semibold text-lg mb-2">${f[1]}</h3>
          <p class="text-sm text-dim leading-relaxed">${f[2]}</p>
        </div>
      `).join('')}
    </div>
  </section>

  <section id="product" class="max-w-7xl mx-auto px-6 py-10 pb-28">
    <div class="text-center max-w-2xl mx-auto mb-14">
      <p class="text-xs font-semibold tracking-widest uppercase text-sky-400 mb-3">Product</p>
      <h2 class="font-display text-4xl font-bold">A command center built for real estate teams</h2>
    </div>
    <div class="glass rounded-3xl p-3 shadow-2xl">
      <div class="rounded-2xl overflow-hidden border border-[var(--panel-border)]">
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600" class="w-full h-[420px] object-cover opacity-90" />
      </div>
    </div>
    <div class="flex justify-center mt-8">
      <button onclick="launchApp()" class="btn-primary px-8 py-3.5 rounded-xl text-sm">Explore the full dashboard &rarr;</button>
    </div>
  </section>

  <section class="max-w-7xl mx-auto px-6 py-24">
    <div class="text-center max-w-2xl mx-auto mb-14">
      <p class="text-xs font-semibold tracking-widest uppercase text-sky-400 mb-3">Testimonials</p>
      <h2 class="font-display text-4xl font-bold">Agencies closing more, working less</h2>
    </div>
    <div class="grid md:grid-cols-3 gap-6">
      ${[
        ["Aynasia cut our response time from hours to seconds. We are closing deals we would have lost.","Hina Sheikh","Director, Prime Realty Karachi"],
        ["The AI books appointments while my team sleeps. Our calendar has never been fuller.","Marcus Reed","Broker/Owner, Reed and Co. Miami"],
        ["We replaced 4 tools with Aynasia. The Kanban pipeline alone saved us 10 hrs/week.","Faisal Anwar","CEO, Skyline Properties Dubai"],
      ].map(t=>`
        <div class="glass rounded-2xl p-7 card-hover">
          <div class="flex gap-1 mb-4">${'12345'.split('').map(()=>`<i data-lucide="star" class="w-4 h-4 text-amber-400 fill-amber-400"></i>`).join('')}</div>
          <p class="text-sm leading-relaxed mb-6">&ldquo;${t[0]}&rdquo;</p>
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-xs font-bold text-white">${t[1].split(' ').map(x=>x[0]).join('')}</div>
            <div><p class="text-sm font-semibold">${t[1]}</p><p class="text-xs text-dim">${t[2]}</p></div>
          </div>
        </div>
      `).join('')}
    </div>
  </section>

  <section id="pricing" class="max-w-7xl mx-auto px-6 py-24">
    <div class="text-center max-w-2xl mx-auto mb-14">
      <p class="text-xs font-semibold tracking-widest uppercase text-sky-400 mb-3">Pricing</p>
      <h2 class="font-display text-4xl font-bold">Simple plans that scale with your pipeline</h2>
    </div>
    <div class="grid md:grid-cols-3 gap-6 items-start">
      ${[
        ["Starter","$299","/mo","For solo agents and small teams",["1 AI Agent","Up to 500 leads/mo","Website + WhatsApp channel","Basic CRM Kanban","Email support"],false],
        ["Growth","$799","/mo","For growing agencies",["3 AI Agents","Up to 5,000 leads/mo","All channels + Voice AI","Full CRM + Automation","Analytics and ROI reports","Priority support"],true],
        ["Enterprise","Custom",'',"For large brokerages",["Unlimited AI Agents","Unlimited leads","Custom integrations (Salesforce, HubSpot)","Dedicated success manager","SLA and onboarding"],false],
      ].map(p=>`
        <div class="rounded-2xl p-8 ${p[5]? 'glass border-2 border-[#38BDF8] relative scale-[1.03] shadow-2xl':'glass'}">
          ${p[5]?'<span class="absolute -top-3 left-1/2 -translate-x-1/2 chip bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white">Most Popular</span>':''}
          <h3 class="font-display font-semibold text-lg">${p[0]}</h3>
          <p class="text-xs text-dim mt-1 mb-5">${p[3]}</p>
          <p class="font-display text-4xl font-bold">${p[1]}<span class="text-sm text-dim font-normal">${p[2]}</span></p>
          <ul class="mt-6 space-y-3">
            ${p[4].map(f=>`<li class="flex items-center gap-2 text-sm text-dim"><i data-lucide="check" class="w-4 h-4 text-emerald-400"></i>${f}</li>`).join('')}
          </ul>
          <button onclick="launchApp()" class="w-full mt-8 py-3 rounded-xl text-sm font-semibold ${p[5]?'btn-primary':'btn-ghost'}">Get Started</button>
        </div>
      `).join('')}
    </div>
  </section>

  <section id="faq" class="max-w-4xl mx-auto px-6 py-24">
    <div class="text-center mb-14">
      <p class="text-xs font-semibold tracking-widest uppercase text-sky-400 mb-3">FAQ</p>
      <h2 class="font-display text-4xl font-bold">Questions, answered</h2>
    </div>
    <div class="space-y-3" id="faq-list">
      ${[
        ["Does the AI actually book real appointments?","Yes &mdash; the AI agent checks live calendar availability via Google Calendar / Outlook integration, confirms a slot with the lead, and syncs it to your agents' calendars automatically."],
        ["Can it handle WhatsApp and Instagram at the same time?","Yes. All channels feed into one unified inbox, and the AI maintains full context per lead regardless of which channel they message from."],
        ["What happens when a lead needs a human?","The AI detects objection complexity, high-intent signals, or explicit requests, and instantly transfers the conversation with full context to the right agent."],
        ["Do you integrate with our existing CRM?","Aynasia connects with Salesforce, HubSpot, Zapier and more &mdash; or you can run entirely on our built-in CRM."],
        ["Is my data secure?","Yes &mdash; enterprise-grade encryption at rest and in transit, role-based access control, and full audit logs."],
      ].map((f,i)=>`
        <div class="glass rounded-xl overflow-hidden">
          <button onclick="toggleFaq(${i})" class="w-full flex items-center justify-between text-left px-6 py-4">
            <span class="font-medium text-sm">${f[0]}</span>
            <i data-lucide="chevron-down" class="w-4 h-4 text-dim transition-transform" id="faq-icon-${i}"></i>
          </button>
          <div class="px-6 pb-4 text-sm text-dim leading-relaxed hide" id="faq-body-${i}">${f[1]}</div>
        </div>
      `).join('')}
    </div>
  </section>

  <section class="max-w-5xl mx-auto px-6 pb-24">
    <div class="glass rounded-3xl p-14 text-center relative overflow-hidden">
      <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#2563EB] opacity-20 blur-[100px]"></div>
      <h2 class="font-display text-3xl md:text-4xl font-bold relative">Ready to let AI close more deals for you?</h2>
      <p class="text-dim mt-3 relative">Launch the live demo &mdash; no signup required.</p>
      <button onclick="launchApp()" class="btn-primary px-8 py-3.5 rounded-xl text-sm mt-8 relative">Launch Live Demo &rarr;</button>
    </div>
  </section>

  <footer class="border-t border-[var(--panel-border)] py-14">
    <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-5 gap-10">
      <div class="md:col-span-2">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-white font-bold text-sm">A</div>
          <span class="font-display font-bold">Aynasia Labs</span>
        </div>
        <p class="text-sm text-dim max-w-xs">AI-powered lead conversion for modern real estate agencies. Built to turn conversations into closings.</p>
      </div>
      ${[["Product",["Dashboard","AI Chat Agent","CRM Pipeline","Listings","Analytics"]],["Company",["About","Careers","Blog","Contact"]],["Resources",["Docs","API","Integrations","Support"]]].map(c=>`
        <div><p class="font-semibold text-sm mb-4">${c[0]}</p><ul class="space-y-2.5">${c[1].map(l=>`<li><a href="#" class="text-sm text-dim hover:text-[var(--text)]">${l}</a></li>`).join('')}</ul></div>
      `).join('')}
    </div>
    <div class="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-[var(--panel-border)] flex flex-col md:flex-row justify-between gap-3 text-xs text-dim">
      <p>&copy; 2026 Aynasia Labs. All rights reserved.</p>
      <p>Made for real estate teams who want to win.</p>
    </div>
  </footer>
  `;
}

function toggleFaq(i){
  const body = document.getElementById('faq-body-'+i);
  const icon = document.getElementById('faq-icon-'+i);
  body.classList.toggle('hide');
  icon.style.transform = body.classList.contains('hide') ? 'rotate(0deg)' : 'rotate(180deg)';
}
function scrollToId(id){ document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); }

const HERO_SCRIPT = [
  ["lead","Hi! Is the 3BR villa in DHA still available?"],
  ["ai","Yes it is. Listed at $410,000. Buying for family or investment?"],
  ["lead","Family &mdash; we need to move in 2 months."],
  ["ai","Great, I have 2 viewing slots this week. Shall I book Saturday 11 AM?"],
  ["lead","Perfect, book it."],
  ["ai","Booked with Sarah Chen. Lead score updated to 94/100."],
];
function playHeroChat(){
  const box = document.getElementById('hero-chat');
  if(!box) return;
  box.innerHTML='';
  let i=0;
  function step(){
    if(i>=HERO_SCRIPT.length){ setTimeout(()=>{box.innerHTML=''; i=0; step();}, 2200); return; }
    const pair = HERO_SCRIPT[i];
    const who = pair[0], text = pair[1];
    const bubble = document.createElement('div');
    bubble.className = who==='ai' ? 'flex justify-start' : 'flex justify-end';
    bubble.innerHTML = '<div class="max-w-[80%] text-xs px-3 py-2 rounded-2xl ' + (who==='ai'?'bg-white/8 border border-[var(--panel-border)] rounded-tl-sm':'bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white rounded-tr-sm') + '">' + text + '</div>';
    box.appendChild(bubble);
    box.scrollTop = box.scrollHeight;
    if(box.children.length>5) box.removeChild(box.children[0]);
    i++;
    setTimeout(step, 1400);
  }
  step();
}

/* ============================================================
   APP SHELL (sidebar + topbar + router)
   ============================================================ */
const NAV = [
  {id:'dashboard', label:'Dashboard', icon:'layout-dashboard'},
  {id:'crm', label:'CRM Pipeline', icon:'kanban'},
  {id:'inbox', label:'Inbox', icon:'inbox'},
  {id:'aichat', label:'AI Chat Agent', icon:'bot'},
  {id:'listings', label:'Listings', icon:'building-2'},
  {id:'appointments', label:'Appointments', icon:'calendar-check'},
  {id:'voice', label:'AI Voice Calls', icon:'phone-call'},
  {id:'marketing', label:'Marketing', icon:'megaphone'},
  {id:'analytics', label:'Analytics', icon:'bar-chart-3'},
  {id:'team', label:'Team', icon:'users'},
  {id:'integrations', label:'Integrations', icon:'plug-zap'},
  {id:'settings', label:'Settings', icon:'settings'},
];

let currentView = 'dashboard';

function renderShell(){
  const el = document.getElementById('app-shell');
  el.innerHTML = `
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <aside id="sidebar" class="w-64 shrink-0 border-r border-[var(--panel-border)] flex flex-col fixed lg:sticky top-0 h-screen z-40 -translate-x-full lg:translate-x-0 transition-transform" style="background:var(--bg-2);">
      <div class="h-16 flex items-center gap-2 px-5 border-b border-[var(--panel-border)]">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-white font-bold text-sm">A</div>
        <span class="font-display font-bold">Aynasia <span class="text-dim font-medium text-sm">Labs</span></span>
      </div>
      <nav class="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        ${NAV.map(n=>`
          <button onclick="setView('${n.id}')" data-nav="${n.id}" class="nav-link w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-dim border border-transparent hover:text-[var(--text)] hover:bg-white/5 transition">
            <i data-lucide="${n.icon}" class="w-4 h-4"></i> ${n.label}
          </button>
        `).join('')}
      </nav>
      <div class="p-4 border-t border-[var(--panel-border)]">
        <div class="glass rounded-xl p-3 flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-xs font-bold text-white">AR</div>
          <div class="flex-1 min-w-0">
            <p class="text-xs font-semibold truncate">Ayesha Raza</p>
            <p class="text-[11px] text-dim truncate">Team Lead</p>
          </div>
          <button onclick="renderLanding(); showLanding();" title="Log out"><i data-lucide="log-out" class="w-4 h-4 text-dim"></i></button>
        </div>
      </div>
    </aside>

    <!-- Main -->
    <div class="flex-1 min-w-0">
      <header class="h-16 border-b border-[var(--panel-border)] flex items-center gap-4 px-4 lg:px-8 sticky top-0 z-30 backdrop-blur-xl" style="background:color-mix(in srgb, var(--bg) 80%, transparent);">
        <button class="lg:hidden" onclick="document.getElementById('sidebar').classList.toggle('-translate-x-full')"><i data-lucide="menu" class="w-5 h-5"></i></button>
        <div class="relative flex-1 max-w-md">
          <i data-lucide="search" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-dim"></i>
          <input id="global-search" oninput="globalSearch(this.value)" placeholder="Search leads, properties, conversations..." class="w-full pl-9 pr-3 py-2 rounded-lg text-sm" />
          <div id="search-results" class="hide absolute mt-2 w-full glass rounded-xl p-2 max-h-80 overflow-y-auto z-50 shadow-2xl"></div>
        </div>
        <div class="flex items-center gap-2 ml-auto">
          <span id="page-title" class="hidden md:block font-display font-semibold mr-2"></span>
          <button onclick="toggleTheme()" class="w-9 h-9 rounded-lg btn-ghost flex items-center justify-center"><i data-lucide="moon" id="theme-icon-2" class="w-4 h-4"></i></button>
          <div class="relative">
            <button onclick="toggleNotifPanel()" class="w-9 h-9 rounded-lg btn-ghost flex items-center justify-center relative">
              <i data-lucide="bell" class="w-4 h-4"></i>
              <span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[9px] flex items-center justify-center text-white font-bold">${DB.notifications.filter(n=>!n.read).length}</span>
            </button>
            <div id="notif-panel" class="hide absolute right-0 mt-2 w-80 glass rounded-xl p-2 max-h-96 overflow-y-auto z-50 shadow-2xl"></div>
          </div>
          <button onclick="setView('crm')" class="btn-primary px-4 py-2 rounded-lg text-sm hidden sm:flex items-center gap-1.5"><i data-lucide="plus" class="w-4 h-4"></i>New Lead</button>
        </div>
      </header>
      <main id="view-root" class="p-4 lg:p-8"></main>
    </div>
  </div>
  <!-- Lead detail drawer -->
  <div id="drawer-overlay" class="hide fixed inset-0 bg-black/50 z-50" onclick="closeDrawer()"></div>
  <div id="lead-drawer" class="hide fixed top-0 right-0 h-screen w-full max-w-md glass rounded-none z-50 overflow-y-auto shadow-2xl"></div>
  `;
}

function setView(id){
  currentView = id;
  document.querySelectorAll('[data-nav]').forEach(b=>b.classList.toggle('active', b.dataset.nav===id));
  document.getElementById('sidebar')?.classList.add('-translate-x-full');
  const titleMap = Object.fromEntries(NAV.map(n=>[n.id,n.label]));
  const pt = document.getElementById('page-title'); if(pt) pt.textContent = titleMap[id] || '';
  const root = document.getElementById('view-root');
  root.innerHTML = '<div class="reveal">'+ (VIEWS[id] ? VIEWS[id]() : '') +'</div>';
  lucide.createIcons();
  if(id==='dashboard') initDashboardCharts();
  if(id==='analytics') initAnalyticsCharts();
  if(id==='crm') initKanbanDrag();
  if(id==='listings') renderListings();
  if(id==='inbox' || id==='aichat'){ renderConvoList(); openConvo(activeConvoId); }
  window.scrollTo(0,0);
}

function toggleNotifPanel(){
  const p = document.getElementById('notif-panel');
  p.classList.toggle('hide');
  if(!p.classList.contains('hide')){
    p.innerHTML = DB.notifications.map(n=>`
      <div class="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 ${n.read?'':'bg-sky-500/5'}">
        <div class="w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.read?'bg-transparent':'bg-sky-400'}"></div>
        <div><p class="text-xs leading-relaxed">${n.text}</p><p class="text-[10px] text-dim mt-0.5">${n.time}</p></div>
      </div>
    `).join('');
  }
}

function globalSearch(q){
  const box = document.getElementById('search-results');
  if(!q || q.length<2){ box.classList.add('hide'); return; }
  const ql = q.toLowerCase();
  const leads = DB.leads.filter(l=>l.name.toLowerCase().includes(ql)).slice(0,4);
  const props = DB.properties.filter(p=>p.title.toLowerCase().includes(ql)).slice(0,4);
  if(!leads.length && !props.length){ box.classList.add('hide'); return; }
  box.classList.remove('hide');
  box.innerHTML = `
    ${leads.length?`<p class="text-[10px] uppercase text-dim px-2 pt-1 pb-1 font-semibold">Leads</p>`+leads.map(l=>`<div onclick="openLead('${l.id}')" class="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer"><div class="w-7 h-7 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-[10px] font-bold text-white">${l.initials}</div><div><p class="text-xs font-medium">${l.name}</p><p class="text-[10px] text-dim">${l.stage} &middot; ${l.city}</p></div></div>`).join(''):''}
    ${props.length?`<p class="text-[10px] uppercase text-dim px-2 pt-2 pb-1 font-semibold">Properties</p>`+props.map(p=>`<div onclick="setView('listings')" class="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer"><img src="${p.img}" class="w-9 h-7 object-cover rounded"/><div><p class="text-xs font-medium truncate max-w-[220px]">${p.title}</p><p class="text-[10px] text-dim">${money(p.price)}</p></div></div>`).join(''):''}
  `;
}

function toggleTheme(){
  document.documentElement.classList.toggle('light');
  const isLight = document.documentElement.classList.contains('light');
  ['theme-icon','theme-icon-2'].forEach(id=>{
    const elx = document.getElementById(id);
    if(elx) elx.setAttribute('data-lucide', isLight?'sun':'moon');
  });
  lucide.createIcons();
  Object.values(chartRegistry).forEach(c=>c && c.update && c.update());
}

function launchApp(){
  document.getElementById('landing-page').classList.add('hide');
  document.getElementById('app-shell').classList.remove('hide');
  renderShell();
  lucide.createIcons();
  setView('dashboard');
}
function showLanding(){
  document.getElementById('app-shell').classList.add('hide');
  document.getElementById('landing-page').classList.remove('hide');
  window.scrollTo(0,0);
  lucide.createIcons();
  playHeroChat();
}

document.addEventListener('click', (e)=>{
  if(!e.target.closest('#notif-panel') && !e.target.closest('[onclick*="toggleNotifPanel"]')) document.getElementById('notif-panel')?.classList.add('hide');
  if(!e.target.closest('#search-results') && !e.target.closest('#global-search')) document.getElementById('search-results')?.classList.add('hide');
});

const chartRegistry = {};

/* ============================================================
   DASHBOARD VIEW
   ============================================================ */
const VIEWS = {};

function kpiCard(icon, label, value, delta, color){
  const up = delta >= 0;
  return `
  <div class="glass card-hover rounded-2xl p-5">
    <div class="flex items-start justify-between">
      <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:${color}22;">
        <i data-lucide="${icon}" class="w-5 h-5" style="color:${color}"></i>
      </div>
      <span class="chip ${up?'bg-emerald-500/15 text-emerald-400':'bg-red-500/15 text-red-400'} flex items-center gap-0.5">
        <i data-lucide="${up?'trending-up':'trending-down'}" class="w-3 h-3"></i>${Math.abs(delta)}%
      </span>
    </div>
    <p class="font-display text-2xl font-bold mt-4">${value}</p>
    <p class="text-xs text-dim mt-1">${label}</p>
  </div>`;
}

VIEWS.dashboard = function(){
  const totalLeads = DB.leads.length;
  const hot = DB.leads.filter(l=>l.tag==='Hot').length;
  const closed = DB.leads.filter(l=>l.stage==='Closed').length;
  const revenue = DB.leads.filter(l=>l.stage==='Closed').reduce((s,l)=>s+l.budget*0.02,0);
  const convRate = ((closed/totalLeads)*100).toFixed(1);
  const aiConvos = DB.conversations.length*7;
  const avgScore = Math.round(DB.leads.reduce((s,l)=>s+l.score,0)/totalLeads);

  const funnelStages = STAGES.map(s=>({stage:s, count: DB.leads.filter(l=>l.stage===s).length}));
  const maxFunnel = Math.max(...funnelStages.map(f=>f.count));

  const recentLeads = DB.leads.slice(0,6);
  const recentConvos = DB.conversations.slice(0,5);

  return `
  <div class="flex items-center justify-between mb-6 flex-wrap gap-3">
    <div>
      <h1 class="font-display text-2xl font-bold">Welcome back, Ayesha 👋</h1>
      <p class="text-dim text-sm mt-1">Here's what's happening with your pipeline today.</p>
    </div>
    <div class="flex items-center gap-2">
      <select class="rounded-lg px-3 py-2 text-sm"><option>Last 30 days</option><option>Last 7 days</option><option>This quarter</option></select>
      <button class="btn-ghost px-4 py-2 rounded-lg text-sm flex items-center gap-2"><i data-lucide="download" class="w-4 h-4"></i>Export</button>
    </div>
  </div>

  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
    ${kpiCard('users','Total Leads', totalLeads.toLocaleString(), 12.4, '#38BDF8')}
    ${kpiCard('calendar-check','Appointments Booked', DB.appointments.length, 8.1, '#2563EB')}
    ${kpiCard('dollar-sign','Revenue (est.)', money(Math.round(revenue)), 21.7, '#10B981')}
    ${kpiCard('target','Conversion Rate', convRate+'%', 4.2, '#F59E0B')}
    ${kpiCard('bot','AI Conversations', aiConvos.toLocaleString(), 33.9, '#38BDF8')}
    ${kpiCard('flame','Hot Leads', hot, 6.8, '#EF4444')}
    ${kpiCard('gauge','Avg. Lead Score', avgScore+'/100', 2.3, '#2563EB')}
    ${kpiCard('percent','AI ROI', '486%', 15.0, '#10B981')}
  </div>

  <div class="grid lg:grid-cols-3 gap-6 mb-6">
    <div class="glass rounded-2xl p-6 lg:col-span-2">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="font-display font-semibold">Leads &amp; Revenue Trend</h3>
          <p class="text-xs text-dim">Last 12 weeks</p>
        </div>
        <div class="flex gap-2 text-xs">
          <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-[#38BDF8]"></span>Leads</span>
          <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-[#10B981]"></span>Revenue</span>
        </div>
      </div>
      <canvas id="chart-trend" height="110"></canvas>
    </div>
    <div class="glass rounded-2xl p-6">
      <h3 class="font-display font-semibold mb-1">Lead Sources</h3>
      <p class="text-xs text-dim mb-4">Where leads come from</p>
      <canvas id="chart-sources" height="200"></canvas>
    </div>
  </div>

  <div class="grid lg:grid-cols-3 gap-6 mb-6">
    <div class="glass rounded-2xl p-6">
      <h3 class="font-display font-semibold mb-4">Sales Funnel</h3>
      <div class="space-y-3">
        ${funnelStages.map((f,i)=>`
          <div>
            <div class="flex justify-between text-xs mb-1"><span class="text-dim">${f.stage}</span><span class="font-semibold">${f.count}</span></div>
            <div class="h-2.5 rounded-full bg-white/5 overflow-hidden"><div class="h-full rounded-full" style="width:${Math.max(6,(f.count/maxFunnel)*100)}%; background:linear-gradient(90deg,#2563EB,#38BDF8);"></div></div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="glass rounded-2xl p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-display font-semibold">Recent Leads</h3>
        <button onclick="setView('crm')" class="text-xs text-sky-400 hover:underline">View all</button>
      </div>
      <div class="space-y-3">
        ${recentLeads.map(l=>`
          <div onclick="openLead('${l.id}')" class="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-1.5 -mx-1.5 rounded-lg">
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-[11px] font-bold text-white shrink-0">${l.initials}</div>
            <div class="min-w-0 flex-1"><p class="text-xs font-medium truncate">${l.name}</p><p class="text-[10px] text-dim">${l.stage}</p></div>
            <span class="badge-score text-xs ${l.score>80?'text-emerald-400':l.score>60?'text-amber-400':'text-red-400'}">${l.score}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="glass rounded-2xl p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-display font-semibold">Live AI Conversations</h3>
        <button onclick="setView('aichat')" class="text-xs text-sky-400 hover:underline">Open inbox</button>
      </div>
      <div class="space-y-3">
        ${recentConvos.map(c=>`
          <div onclick="setView('aichat')" class="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-1.5 -mx-1.5 rounded-lg">
            <div class="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0"><i data-lucide="${channelIcon(c.channel)}" class="w-4 h-4 text-sky-400"></i></div>
            <div class="min-w-0 flex-1"><p class="text-xs font-medium truncate">${c.lead.name}</p><p class="text-[10px] text-dim truncate">${c.messages[c.messages.length-1][1]}</p></div>
            <span class="chip ${c.status==='Needs Human'?'bg-amber-500/15 text-amber-400':'bg-emerald-500/15 text-emerald-400'}">${c.status==='Needs Human'?'Human':'AI'}</span>
          </div>
        `).join('')}
      </div>
    </div>
  </div>

  <div class="glass rounded-2xl p-6">
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-display font-semibold">Agent Performance</h3>
      <button onclick="setView('team')" class="text-xs text-sky-400 hover:underline">View team</button>
    </div>
    <div class="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
      ${AGENTS.map(a=>`
        <div class="rounded-xl p-4 text-center border border-[var(--panel-border)]">
          <div class="w-11 h-11 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-xs font-bold text-white mx-auto mb-2">${a.avatar}</div>
          <p class="text-xs font-semibold">${a.name}</p>
          <p class="text-[10px] text-dim mb-2">${a.role}</p>
          <p class="font-display font-bold text-sm">${a.deals} deals</p>
          <p class="text-[10px] text-amber-400">★ ${a.rating}</p>
        </div>
      `).join('')}
    </div>
  </div>
  `;
};

function channelIcon(c){
  return {"Website Chat":"globe","WhatsApp":"message-circle","Facebook":"facebook","Instagram":"instagram","SMS":"message-square","Email":"mail"}[c] || 'message-circle';
}

function initDashboardCharts(){
  const weeks = Array.from({length:12},(_,i)=>'W'+(i+1));
  const leadsData = weeks.map(()=>rand(28,72));
  const revData = leadsData.map(v=>Math.round(v*rand(900,1800)));
  const ctx = document.getElementById('chart-trend');
  if(ctx){
    if(chartRegistry.trend) chartRegistry.trend.destroy();
    chartRegistry.trend = new Chart(ctx, {
      type:'line',
      data:{ labels:weeks, datasets:[
        {label:'Leads', data:leadsData, borderColor:'#38BDF8', backgroundColor:'rgba(56,189,248,0.15)', tension:.4, fill:true, yAxisID:'y'},
        {label:'Revenue', data:revData, borderColor:'#10B981', backgroundColor:'rgba(16,185,129,0.1)', tension:.4, fill:true, yAxisID:'y1'},
      ]},
      options:{ responsive:true, interaction:{mode:'index',intersect:false},
        plugins:{legend:{display:false}},
        scales:{
          x:{grid:{display:false}, ticks:{color:'#94A3B8', font:{size:10}}},
          y:{position:'left', grid:{color:'rgba(148,163,184,.08)'}, ticks:{color:'#94A3B8', font:{size:10}}},
          y1:{position:'right', grid:{display:false}, ticks:{color:'#94A3B8', font:{size:10}}},
        }
      }
    });
  }
  const srcCounts = {};
  DB.leads.forEach(l=>srcCounts[l.source]=(srcCounts[l.source]||0)+1);
  const ctx2 = document.getElementById('chart-sources');
  if(ctx2){
    if(chartRegistry.sources) chartRegistry.sources.destroy();
    chartRegistry.sources = new Chart(ctx2, {
      type:'doughnut',
      data:{ labels:Object.keys(srcCounts), datasets:[{data:Object.values(srcCounts), backgroundColor:['#2563EB','#38BDF8','#10B981','#F59E0B','#EF4444','#A855F7','#EC4899','#14B8A6','#6366F1'], borderWidth:0}]},
      options:{ plugins:{legend:{position:'bottom', labels:{color:'#94A3B8', boxWidth:8, font:{size:10}, padding:10}}}, cutout:'65%' }
    });
  }
}

/* ============================================================
   CRM KANBAN VIEW
   ============================================================ */
const STAGE_COLOR = {"New Lead":"#38BDF8","Qualified":"#2563EB","Appointment":"#F59E0B","Negotiation":"#A855F7","Closed":"#10B981"};

VIEWS.crm = function(){
  return `
  <div class="flex items-center justify-between mb-6 flex-wrap gap-3">
    <div>
      <h1 class="font-display text-2xl font-bold">CRM Pipeline</h1>
      <p class="text-dim text-sm mt-1">Drag leads across stages as deals progress.</p>
    </div>
    <div class="flex items-center gap-2">
      <input id="crm-filter" oninput="renderKanban()" placeholder="Filter leads..." class="rounded-lg px-3 py-2 text-sm w-52" />
      <select id="crm-agent-filter" onchange="renderKanban()" class="rounded-lg px-3 py-2 text-sm">
        <option value="">All Agents</option>
        ${AGENTS.map(a=>`<option value="${a.name}">${a.name}</option>`).join('')}
      </select>
    </div>
  </div>
  <div id="kanban-board" class="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4"></div>
  `;
};

function renderKanban(){
  const board = document.getElementById('kanban-board');
  if(!board) return;
  const filterText = (document.getElementById('crm-filter')?.value || '').toLowerCase();
  const agentFilter = document.getElementById('crm-agent-filter')?.value || '';
  board.innerHTML = STAGES.map(stage=>{
    let leads = DB.leads.filter(l=>l.stage===stage);
    if(filterText) leads = leads.filter(l=>l.name.toLowerCase().includes(filterText) || l.area.toLowerCase().includes(filterText));
    if(agentFilter) leads = leads.filter(l=>l.agent===agentFilter);
    const value = leads.reduce((s,l)=>s+l.budget,0);
    return `
    <div class="glass rounded-2xl p-3 kanban-col flex flex-col" data-stage="${stage}" ondragover="event.preventDefault(); this.classList.add('ring-2','ring-sky-400')" ondragleave="this.classList.remove('ring-2','ring-sky-400')" ondrop="dropLead(event, '${stage}')">
      <div class="flex items-center justify-between px-2 py-1 mb-2">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full" style="background:${STAGE_COLOR[stage]}"></span>
          <h3 class="font-semibold text-sm">${stage}</h3>
          <span class="chip bg-white/5 text-dim">${leads.length}</span>
        </div>
      </div>
      <p class="text-[11px] text-dim px-2 mb-3">${money(value)} pipeline value</p>
      <div class="space-y-3 overflow-y-auto flex-1 pr-1" style="max-height:65vh;">
        ${leads.slice(0,40).map(l=>`
          <div class="lead-card glass rounded-xl p-3 cursor-pointer" draggable="true" ondragstart="dragLead(event,'${l.id}')" onclick="openLead('${l.id}')">
            <div class="flex items-start justify-between mb-2">
              <div class="flex items-center gap-2 min-w-0">
                <div class="w-7 h-7 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-[10px] font-bold text-white shrink-0">${l.initials}</div>
                <div class="min-w-0"><p class="text-xs font-semibold truncate">${l.name}</p><p class="text-[10px] text-dim">${l.type}</p></div>
              </div>
              <span class="badge-score text-xs ${l.score>80?'text-emerald-400':l.score>60?'text-amber-400':'text-red-400'}">${l.score}</span>
            </div>
            <p class="text-[11px] text-dim mb-2 line-clamp-2">${l.notes}</p>
            <div class="flex items-center justify-between text-[10px] text-dim">
              <span class="flex items-center gap-1"><i data-lucide="${channelIcon(l.sourceIcon==='globe'?'Website Chat':l.source)}" class="w-3 h-3"></i>${l.source}</span>
              <span>${money(l.budget)}</span>
            </div>
            ${l.aiHandled?'<span class="chip bg-sky-500/15 text-sky-400 mt-2 inline-flex items-center gap-1"><i data-lucide="bot" class="w-3 h-3"></i>AI handled</span>':''}
          </div>
        `).join('') || `<p class="text-xs text-dim text-center py-8">No leads</p>`}
      </div>
    </div>`;
  }).join('');
  lucide.createIcons();
}

let draggedLeadId = null;
function dragLead(e,id){ draggedLeadId = id; e.target.classList.add('dragging'); }
function dropLead(e, stage){
  e.currentTarget.classList.remove('ring-2','ring-sky-400');
  const lead = DB.leads.find(l=>l.id===draggedLeadId);
  if(lead){ lead.stage = stage; }
  renderKanban();
}

function initKanbanDrag(){ renderKanban(); }

/* ---------- Lead Detail Drawer ---------- */
function openLead(id){
  const l = DB.leads.find(x=>x.id===id);
  if(!l) return;
  const drawer = document.getElementById('lead-drawer');
  const overlay = document.getElementById('drawer-overlay');
  overlay.classList.remove('hide');
  drawer.classList.remove('hide');
  const convo = DB.conversations.find(c=>c.lead.id===l.id);
  drawer.innerHTML = `
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h3 class="font-display font-semibold text-lg">Lead Details</h3>
        <button onclick="closeDrawer()"><i data-lucide="x" class="w-5 h-5 text-dim"></i></button>
      </div>
      <div class="flex items-center gap-4 mb-6">
        <div class="w-14 h-14 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-lg font-bold text-white">${l.initials}</div>
        <div>
          <p class="font-display font-bold text-lg">${l.name}</p>
          <p class="text-xs text-dim">${l.type} &middot; ${l.city}, ${l.area}</p>
        </div>
        <span class="ml-auto chip ${l.tag==='Hot'?'bg-red-500/15 text-red-400':l.tag==='Warm'?'bg-amber-500/15 text-amber-400':'bg-sky-500/15 text-sky-400'}">${l.tag}</span>
      </div>
      <div class="grid grid-cols-2 gap-3 mb-6">
        <div class="glass rounded-xl p-3"><p class="text-[10px] text-dim uppercase">Lead Score</p><p class="font-display font-bold text-xl ${l.score>80?'text-emerald-400':l.score>60?'text-amber-400':'text-red-400'}">${l.score}/100</p></div>
        <div class="glass rounded-xl p-3"><p class="text-[10px] text-dim uppercase">Budget</p><p class="font-display font-bold text-xl">${money(l.budget)}</p></div>
        <div class="glass rounded-xl p-3"><p class="text-[10px] text-dim uppercase">Stage</p><p class="font-semibold text-sm mt-1">${l.stage}</p></div>
        <div class="glass rounded-xl p-3"><p class="text-[10px] text-dim uppercase">Agent</p><p class="font-semibold text-sm mt-1">${l.agent}</p></div>
      </div>
      <div class="space-y-3 mb-6 text-sm">
        <div class="flex items-center gap-3"><i data-lucide="mail" class="w-4 h-4 text-dim"></i>${l.email}</div>
        <div class="flex items-center gap-3"><i data-lucide="phone" class="w-4 h-4 text-dim"></i>${l.phone}</div>
        <div class="flex items-center gap-3"><i data-lucide="radio-tower" class="w-4 h-4 text-dim"></i>Source: ${l.source}</div>
        <div class="flex items-center gap-3"><i data-lucide="clock" class="w-4 h-4 text-dim"></i>Last activity ${l.lastActivity}</div>
      </div>
      <div class="glass rounded-xl p-4 mb-6">
        <p class="text-[10px] text-dim uppercase mb-2">AI Notes</p>
        <p class="text-sm leading-relaxed">${l.notes}</p>
      </div>
      <div class="mb-6">
        <p class="text-[10px] text-dim uppercase mb-2">Move Stage</p>
        <div class="flex flex-wrap gap-2">
          ${STAGES.map(s=>`<button onclick="changeLeadStage('${l.id}','${s}')" class="chip px-3 py-1.5 ${l.stage===s?'tab-active':'btn-ghost'}">${s}</button>`).join('')}
        </div>
      </div>
      ${convo? `
      <div>
        <p class="text-[10px] text-dim uppercase mb-2">Conversation Preview</p>
        <div class="glass rounded-xl p-3 space-y-2 max-h-48 overflow-y-auto">
          ${convo.messages.slice(0,4).map(m=>`<div class="flex ${m[0]==='ai'?'justify-start':'justify-end'}"><div class="max-w-[85%] text-xs px-3 py-1.5 rounded-xl ${m[0]==='ai'?'bg-white/8':'bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white'}">${m[1]}</div></div>`).join('')}
        </div>
      </div>`:''}
      <div class="flex gap-2 mt-6">
        <button onclick="setView('appointments')" class="flex-1 btn-primary py-2.5 rounded-lg text-sm">Book Appointment</button>
        <button class="btn-ghost px-4 py-2.5 rounded-lg text-sm"><i data-lucide="phone" class="w-4 h-4"></i></button>
      </div>
    </div>
  `;
  lucide.createIcons();
}
function closeDrawer(){
  document.getElementById('drawer-overlay').classList.add('hide');
  document.getElementById('lead-drawer').classList.add('hide');
}
function changeLeadStage(id, stage){
  const l = DB.leads.find(x=>x.id===id);
  if(l){ l.stage = stage; }
  openLead(id);
  if(currentView==='crm') renderKanban();
}

/* ============================================================
   INBOX + AI CHAT AGENT
   ============================================================ */
let activeConvoId = null;

VIEWS.inbox = function(){ return renderInboxLike('inbox'); };
VIEWS.aichat = function(){ return renderInboxLike('aichat'); };

function renderInboxLike(mode){
  if(!activeConvoId) activeConvoId = DB.conversations[0].id;
  return `
  <div class="mb-6">
    <h1 class="font-display text-2xl font-bold">${mode==='aichat'?'AI Chat Agent':'Unified Inbox'}</h1>
    <p class="text-dim text-sm mt-1">${mode==='aichat'?'Monitor and configure your AI qualification agent.':'Website, WhatsApp, Facebook, Instagram, Email & SMS — all in one place.'}</p>
  </div>
  ${mode==='aichat' ? `
  <div class="grid md:grid-cols-4 gap-4 mb-6">
    ${kpiCard('bot','AI Conversations Today', rand(180,260), 18, '#38BDF8')}
    ${kpiCard('zap','Auto-Qualified', rand(90,140), 24, '#10B981')}
    ${kpiCard('user-check','Transferred to Human', rand(8,22), -5, '#F59E0B')}
    ${kpiCard('clock','Avg. Response Time', '6.2s', -12, '#2563EB')}
  </div>` : ''}
  <div class="glass rounded-2xl overflow-hidden grid md:grid-cols-[320px_1fr] h-[640px]">
    <div class="border-r border-[var(--panel-border)] flex flex-col">
      <div class="p-3 border-b border-[var(--panel-border)] flex gap-2 overflow-x-auto">
        ${["All","Website Chat","WhatsApp","Facebook","Instagram","Email","SMS"].map((c,i)=>`<button onclick="filterInboxChannel('${c==='All'?'':c}')" class="chip whitespace-nowrap px-3 py-1.5 ${i===0?'tab-active':'btn-ghost'}" data-channel-btn="${c}">${c}</button>`).join('')}
      </div>
      <div id="convo-list" class="flex-1 overflow-y-auto"></div>
    </div>
    <div id="convo-panel" class="flex flex-col"></div>
  </div>
  `;
}

function filterInboxChannel(ch){
  document.querySelectorAll('[data-channel-btn]').forEach(b=>b.classList.toggle('tab-active', b.dataset.channelBtn===(ch||'All')));
  document.querySelectorAll('[data-channel-btn]').forEach(b=>{ if(b.dataset.channelBtn!==(ch||'All')) b.classList.add('btn-ghost'); else b.classList.remove('btn-ghost'); });
  renderConvoList(ch);
}

function renderConvoList(channelFilter){
  const list = document.getElementById('convo-list');
  if(!list) return;
  let items = DB.conversations;
  if(channelFilter) items = items.filter(c=>c.channel===channelFilter);
  list.innerHTML = items.slice(0,60).map(c=>`
    <div onclick="openConvo('${c.id}')" class="flex items-start gap-3 p-3 cursor-pointer border-b border-[var(--panel-border)] hover:bg-white/5 ${c.id===activeConvoId?'bg-white/5':''}">
      <div class="w-9 h-9 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-[11px] font-bold text-white shrink-0 relative">
        ${c.lead.initials}
        <i data-lucide="${channelIcon(c.channel)}" class="w-3 h-3 absolute -bottom-1 -right-1 bg-[var(--bg-2)] rounded-full p-0.5" style="color:#38BDF8"></i>
      </div>
      <div class="min-w-0 flex-1">
        <div class="flex items-center justify-between">
          <p class="text-xs font-semibold truncate">${c.lead.name}</p>
          <span class="text-[10px] text-dim shrink-0">${timeAgo(c.time)}</span>
        </div>
        <p class="text-[11px] text-dim truncate">${c.messages[c.messages.length-1][1]}</p>
        <div class="flex items-center gap-1.5 mt-1">
          <span class="chip ${c.status==='Needs Human'?'bg-amber-500/15 text-amber-400':'bg-emerald-500/15 text-emerald-400'} text-[10px]">${c.status}</span>
          ${c.unread? '<span class="w-2 h-2 rounded-full bg-sky-400"></span>':''}
        </div>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

function timeAgo(d){
  const mins = Math.floor((Date.now()-d.getTime())/60000);
  if(mins<60) return mins+'m';
  const hrs = Math.floor(mins/60);
  if(hrs<24) return hrs+'h';
  return Math.floor(hrs/24)+'d';
}

function openConvo(id){
  activeConvoId = id;
  const c = DB.conversations.find(x=>x.id===id);
  const panel = document.getElementById('convo-panel');
  panel.innerHTML = `
    <div class="p-4 border-b border-[var(--panel-border)] flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-[11px] font-bold text-white">${c.lead.initials}</div>
        <div><p class="text-sm font-semibold">${c.lead.name}</p><p class="text-[11px] text-dim">${c.channel} &middot; Score ${c.lead.score}/100</p></div>
      </div>
      <div class="flex items-center gap-2">
        <span class="chip ${c.status==='Needs Human'?'bg-amber-500/15 text-amber-400':'bg-emerald-500/15 text-emerald-400'}">${c.status}</span>
        <button onclick="openLead('${c.lead.id}')" class="btn-ghost px-3 py-1.5 rounded-lg text-xs">View Lead</button>
      </div>
    </div>
    <div id="convo-messages" class="flex-1 overflow-y-auto p-4 space-y-3"></div>
    <div class="p-3 border-t border-[var(--panel-border)] flex items-center gap-2">
      <button class="w-9 h-9 rounded-lg btn-ghost flex items-center justify-center shrink-0"><i data-lucide="paperclip" class="w-4 h-4"></i></button>
      <input id="convo-input" placeholder="Type a message or let AI respond..." class="flex-1 rounded-lg px-3 py-2.5 text-sm" onkeydown="if(event.key==='Enter') sendConvoMessage()" />
      <button onclick="sendConvoMessage()" class="btn-primary w-9 h-9 rounded-lg flex items-center justify-center shrink-0"><i data-lucide="send" class="w-4 h-4"></i></button>
    </div>
  `;
  renderConvoMessages(c);
  renderConvoList();
  lucide.createIcons();
}

function renderConvoMessages(c){
  const box = document.getElementById('convo-messages');
  box.innerHTML = c.messages.map(m=>`
    <div class="flex ${m[0]==='ai'?'justify-start':'justify-end'}">
      <div class="max-w-[75%]">
        <div class="text-xs px-4 py-2.5 rounded-2xl ${m[0]==='ai'?'bg-white/8 border border-[var(--panel-border)] rounded-tl-sm':'bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white rounded-tr-sm'}">${m[1]}</div>
        <p class="text-[10px] text-dim mt-1 ${m[0]==='ai'?'text-left':'text-right'}">${m[0]==='ai'?'Aynasia AI':c.lead.name}</p>
      </div>
    </div>
  `).join('');
  box.scrollTop = box.scrollHeight;
}

function sendConvoMessage(){
  const input = document.getElementById('convo-input');
  const text = input.value.trim();
  if(!text) return;
  const c = DB.conversations.find(x=>x.id===activeConvoId);
  c.messages.push(['lead', text]);
  input.value='';
  renderConvoMessages(c);
  setTimeout(()=>{
    const replies = [
      "Got it! Let me check that for you.",
      "Great question — based on similar properties, I'd recommend scheduling a viewing to see it in person.",
      "I've noted that. Would you like me to connect you with "+c.lead.agent+" for more details?",
      "Thanks for sharing! Your lead score has been updated based on this response.",
      "I can arrange that — what day works best for you this week?",
    ];
    c.messages.push(['ai', pick(replies)]);
    renderConvoMessages(c);
    renderConvoList();
  }, 900);
}

/* ============================================================
   PROPERTY LISTINGS
   ============================================================ */
VIEWS.listings = function(){
  return `
  <div class="flex items-center justify-between mb-6 flex-wrap gap-3">
    <div>
      <h1 class="font-display text-2xl font-bold">Property Listings</h1>
      <p class="text-dim text-sm mt-1">${DB.properties.length} active listings &middot; AI-matched to your leads</p>
    </div>
    <button class="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2"><i data-lucide="plus" class="w-4 h-4"></i>Add Listing</button>
  </div>

  <div class="glass rounded-2xl p-4 mb-6 grid md:grid-cols-6 gap-3">
    <input id="f-search" oninput="renderListings()" placeholder="Search location or title..." class="rounded-lg px-3 py-2 text-sm md:col-span-2" />
    <select id="f-type" onchange="renderListings()" class="rounded-lg px-3 py-2 text-sm"><option value="">Any Type</option>${PROP_TYPES.map(t=>`<option>${t}</option>`).join('')}</select>
    <select id="f-status" onchange="renderListings()" class="rounded-lg px-3 py-2 text-sm"><option value="">Any Status</option><option>For Sale</option><option>For Rent</option><option>Under Offer</option></select>
    <select id="f-beds" onchange="renderListings()" class="rounded-lg px-3 py-2 text-sm"><option value="">Any Beds</option>${[1,2,3,4,5].map(b=>`<option value="${b}">${b}+ Beds</option>`).join('')}</select>
    <select id="f-price" onchange="renderListings()" class="rounded-lg px-3 py-2 text-sm">
      <option value="">Any Price</option>
      <option value="0-300000">Under $300K</option>
      <option value="300000-800000">$300K - $800K</option>
      <option value="800000-999999999">$800K+</option>
    </select>
  </div>

  <div id="listings-grid" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"></div>
  `;
};

function renderListings(){
  setTimeout(()=>{
    const grid = document.getElementById('listings-grid');
    if(!grid) return;
    const search = (document.getElementById('f-search')?.value||'').toLowerCase();
    const type = document.getElementById('f-type')?.value;
    const status = document.getElementById('f-status')?.value;
    const beds = document.getElementById('f-beds')?.value;
    const priceRange = document.getElementById('f-price')?.value;
    let list = DB.properties;
    if(search) list = list.filter(p=>p.title.toLowerCase().includes(search) || p.area.toLowerCase().includes(search));
    if(type) list = list.filter(p=>p.type===type);
    if(status) list = list.filter(p=>p.status===status);
    if(beds) list = list.filter(p=>p.beds>=parseInt(beds));
    if(priceRange){ const [lo,hi]=priceRange.split('-').map(Number); list = list.filter(p=>p.price>=lo && p.price<=hi); }
    grid.innerHTML = list.slice(0,60).map(p=>`
      <div class="glass rounded-2xl overflow-hidden card-hover cursor-pointer" onclick="openProperty('${p.id}')">
        <div class="relative">
          <img src="${p.img}" class="w-full h-48 object-cover" loading="lazy" />
          <span class="absolute top-3 left-3 chip ${p.status==='For Sale'?'bg-emerald-500/90':p.status==='For Rent'?'bg-sky-500/90':'bg-amber-500/90'} text-white">${p.status}</span>
          <span class="absolute top-3 right-3 chip bg-black/50 text-white flex items-center gap-1"><i data-lucide="sparkles" class="w-3 h-3"></i>${p.matchScore}% match</span>
        </div>
        <div class="p-4">
          <p class="font-display font-bold text-xl grad-text mb-1">${money(p.price)}</p>
          <p class="text-sm font-medium truncate">${p.title}</p>
          <p class="text-xs text-dim mt-1">${p.area}, ${p.city}</p>
          <div class="flex items-center gap-4 mt-3 text-xs text-dim">
            ${p.beds>0?`<span class="flex items-center gap-1"><i data-lucide="bed-double" class="w-3.5 h-3.5"></i>${p.beds}</span>`:''}
            <span class="flex items-center gap-1"><i data-lucide="bath" class="w-3.5 h-3.5"></i>${p.baths}</span>
            <span class="flex items-center gap-1"><i data-lucide="ruler" class="w-3.5 h-3.5"></i>${p.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </div>
    `).join('') || `<p class="text-dim text-sm col-span-3 text-center py-16">No properties match your filters.</p>`;
    lucide.createIcons();
  }, 0);
}
VIEWS.listings_after = renderListings;

function openProperty(id){
  const p = DB.properties.find(x=>x.id===id);
  const overlay = document.getElementById('drawer-overlay');
  const drawer = document.getElementById('lead-drawer');
  drawer.classList.remove('max-w-md'); drawer.classList.add('max-w-2xl');
  overlay.classList.remove('hide');
  drawer.classList.remove('hide');
  const monthly = mortgageMonthly(p.price*0.8, 5.5, 25);
  drawer.innerHTML = `
    <div class="relative">
      <img src="${p.img}" class="w-full h-64 object-cover" />
      <button onclick="closeDrawer(); document.getElementById('lead-drawer').classList.remove('max-w-2xl'); document.getElementById('lead-drawer').classList.add('max-w-md');" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center"><i data-lucide="x" class="w-4 h-4 text-white"></i></button>
      <span class="absolute bottom-4 left-4 chip bg-black/60 text-white">${p.status}</span>
    </div>
    <div class="p-6">
      <p class="font-display font-bold text-2xl grad-text">${money(p.price)}</p>
      <h3 class="font-display font-semibold text-lg mt-1">${p.title}</h3>
      <p class="text-sm text-dim mt-1 flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i>${p.area}, ${p.city}</p>

      <div class="grid grid-cols-3 gap-3 my-5">
        <div class="glass rounded-xl p-3 text-center"><p class="font-display font-bold text-lg">${p.beds}</p><p class="text-[10px] text-dim uppercase">Beds</p></div>
        <div class="glass rounded-xl p-3 text-center"><p class="font-display font-bold text-lg">${p.baths}</p><p class="text-[10px] text-dim uppercase">Baths</p></div>
        <div class="glass rounded-xl p-3 text-center"><p class="font-display font-bold text-lg">${p.sqft.toLocaleString()}</p><p class="text-[10px] text-dim uppercase">Sqft</p></div>
      </div>

      <p class="text-sm leading-relaxed text-dim mb-5">${p.desc}</p>

      <div class="mb-5">
        <p class="text-[10px] text-dim uppercase mb-2">Amenities</p>
        <div class="flex flex-wrap gap-2">${p.amenities.map(a=>`<span class="chip btn-ghost">${a}</span>`).join('')}</div>
      </div>

      <div class="glass rounded-xl overflow-hidden mb-5">
        <div class="h-40 relative bg-slate-800 flex items-center justify-center">
          <img src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=800" class="w-full h-full object-cover opacity-60"/>
          <div class="absolute inset-0 flex items-center justify-center"><span class="chip bg-black/60 text-white flex items-center gap-1"><i data-lucide="video" class="w-3.5 h-3.5"></i>360° Virtual Tour</span></div>
        </div>
      </div>

      <div class="glass rounded-xl p-4 mb-5">
        <p class="text-sm font-semibold mb-3 flex items-center gap-2"><i data-lucide="calculator" class="w-4 h-4 text-sky-400"></i>Mortgage Calculator</p>
        <div class="grid grid-cols-2 gap-3 mb-3 text-xs">
          <div><label class="text-dim">Down Payment %</label><input id="mc-down" type="number" value="20" oninput="updateMortgage('${p.id}')" class="w-full rounded-lg px-2 py-1.5 mt-1"/></div>
          <div><label class="text-dim">Interest Rate %</label><input id="mc-rate" type="number" value="5.5" step="0.1" oninput="updateMortgage('${p.id}')" class="w-full rounded-lg px-2 py-1.5 mt-1"/></div>
          <div><label class="text-dim">Term (years)</label><input id="mc-term" type="number" value="25" oninput="updateMortgage('${p.id}')" class="w-full rounded-lg px-2 py-1.5 mt-1"/></div>
          <div class="flex flex-col justify-end"><p class="text-dim text-[11px]">Est. Monthly Payment</p><p id="mc-result" class="font-display font-bold text-lg text-emerald-400">${money(Math.round(monthly))}</p></div>
        </div>
      </div>

      <div class="mb-5">
        <p class="text-[10px] text-dim uppercase mb-2">AI-Recommended Similar Properties</p>
        <div class="grid grid-cols-3 gap-2">
          ${DB.properties.filter(x=>x.id!==p.id && x.type===p.type).slice(0,3).map(x=>`
            <div onclick="openProperty('${x.id}')" class="cursor-pointer">
              <img src="${x.img}" class="w-full h-16 object-cover rounded-lg mb-1"/>
              <p class="text-[10px] font-medium truncate">${money(x.price)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="flex gap-2">
        <button onclick="setView('appointments')" class="flex-1 btn-primary py-2.5 rounded-lg text-sm">Book Viewing</button>
        <button class="btn-ghost px-4 py-2.5 rounded-lg text-sm"><i data-lucide="heart" class="w-4 h-4"></i></button>
        <button class="btn-ghost px-4 py-2.5 rounded-lg text-sm"><i data-lucide="share-2" class="w-4 h-4"></i></button>
      </div>
    </div>
  `;
  lucide.createIcons();
}

function mortgageMonthly(principal, ratePct, years){
  const r = (ratePct/100)/12;
  const n = years*12;
  if(r===0) return principal/n;
  return principal * r * Math.pow(1+r,n) / (Math.pow(1+r,n)-1);
}
function updateMortgage(id){
  const p = DB.properties.find(x=>x.id===id);
  const down = parseFloat(document.getElementById('mc-down').value)||0;
  const rate = parseFloat(document.getElementById('mc-rate').value)||0;
  const term = parseFloat(document.getElementById('mc-term').value)||1;
  const principal = p.price*(1-down/100);
  const m = mortgageMonthly(principal, rate, term);
  document.getElementById('mc-result').textContent = money(Math.round(m));
}

/* ============================================================
   APPOINTMENTS
   ============================================================ */
VIEWS.appointments = function(){
  const upcoming = DB.appointments.filter(a=>a.date>=new Date());
  const past = DB.appointments.filter(a=>a.date<new Date());
  return `
  <div class="flex items-center justify-between mb-6 flex-wrap gap-3">
    <div>
      <h1 class="font-display text-2xl font-bold">Appointments</h1>
      <p class="text-dim text-sm mt-1">AI-booked viewings, calls &amp; signings &middot; synced with Google Calendar &amp; Outlook</p>
    </div>
    <button class="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2"><i data-lucide="calendar-plus" class="w-4 h-4"></i>New Appointment</button>
  </div>

  <div class="grid md:grid-cols-4 gap-4 mb-6">
    ${kpiCard('calendar-check','Upcoming', upcoming.length, 9, '#38BDF8')}
    ${kpiCard('check-circle-2','Completed', DB.appointments.filter(a=>a.status==='Completed').length, 15, '#10B981')}
    ${kpiCard('user-x','No-shows', DB.appointments.filter(a=>a.status==='No-show').length, -3, '#EF4444')}
    ${kpiCard('bot','Booked by AI', Math.round(DB.appointments.length*0.78), 22, '#2563EB')}
  </div>

  <div class="grid lg:grid-cols-3 gap-6">
    <div class="glass rounded-2xl p-5 lg:col-span-2">
      <h3 class="font-display font-semibold mb-4">Upcoming Schedule</h3>
      <div class="space-y-3 max-h-[560px] overflow-y-auto pr-1">
        ${upcoming.slice(0,25).map(a=>`
          <div class="flex items-center gap-4 p-3 rounded-xl border border-[var(--panel-border)] hover:bg-white/5">
            <div class="w-14 text-center shrink-0">
              <p class="font-display font-bold text-base">${a.date.toLocaleDateString('en-US',{day:'2-digit'})}</p>
              <p class="text-[10px] text-dim uppercase">${a.date.toLocaleDateString('en-US',{month:'short'})}</p>
            </div>
            <div class="w-px h-10 bg-[var(--panel-border)]"></div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold truncate">${a.type} &middot; ${a.lead}</p>
              <p class="text-xs text-dim truncate">${a.property}</p>
              <p class="text-[11px] text-dim mt-0.5">${a.date.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})} with ${a.agent}</p>
            </div>
            <span class="chip ${a.status==='Confirmed'?'bg-emerald-500/15 text-emerald-400':'bg-amber-500/15 text-amber-400'}">${a.status}</span>
          </div>
        `).join('') || '<p class="text-dim text-sm text-center py-10">No upcoming appointments.</p>'}
      </div>
    </div>
    <div class="glass rounded-2xl p-5">
      <h3 class="font-display font-semibold mb-4">Recent Activity</h3>
      <div class="space-y-3 max-h-[560px] overflow-y-auto pr-1">
        ${past.slice(0,20).map(a=>`
          <div class="flex items-start gap-3">
            <div class="w-2 h-2 rounded-full mt-1.5 ${a.status==='Completed'?'bg-emerald-400':'bg-red-400'}"></div>
            <div class="min-w-0">
              <p class="text-xs font-medium truncate">${a.lead} &middot; ${a.type}</p>
              <p class="text-[10px] text-dim">${a.status} &middot; ${a.date.toLocaleDateString()}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </div>
  `;
};

/* ============================================================
   AI VOICE CALLING
   ============================================================ */
function genCalls(){
  const outcomes = ["Qualified Lead","Booked Appointment","Not Interested","Callback Requested","Voicemail","Transferred to Agent"];
  return DB.leads.slice(0,40).map(l=>{
    const d=new Date(); d.setHours(d.getHours()-rand(1,96));
    const dur = rand(45,420);
    return {
      id:'CL-'+uid(), lead:l, duration:dur, outcome:pick(outcomes), date:d,
      sentiment: pick(['Positive','Positive','Neutral','Negative']),
      summary: pick([
        "Lead confirmed interest in 3BR properties under $400K. Pre-approved financing. Booked a Saturday viewing.",
        "Lead is comparing multiple agencies. Requested follow-up email with listings and pricing.",
        "Lead unavailable, left voicemail introducing available listings matching their search criteria.",
        "Lead had concerns about HOA fees; AI addressed objection and offered to send a full cost breakdown.",
        "High-intent investor lead. Discussed rental yield projections, transferred to senior agent Ayesha Raza.",
      ]),
    };
  }).sort((a,b)=>b.date-a.date);
}
const DB_CALLS = genCalls();

VIEWS.voice = function(){
  return `
  <div class="flex items-center justify-between mb-6 flex-wrap gap-3">
    <div>
      <h1 class="font-display text-2xl font-bold">AI Voice Calling</h1>
      <p class="text-dim text-sm mt-1">Outbound &amp; inbound voice agent &middot; powered by Twilio + OpenAI Realtime</p>
    </div>
    <button class="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2"><i data-lucide="phone-outgoing" class="w-4 h-4"></i>Start Campaign</button>
  </div>

  <div class="grid md:grid-cols-4 gap-4 mb-6">
    ${kpiCard('phone-call','Calls Today', rand(60,140), 17, '#38BDF8')}
    ${kpiCard('clock','Avg. Call Duration', '3m 42s', 5, '#2563EB')}
    ${kpiCard('smile','Positive Sentiment', '71%', 6, '#10B981')}
    ${kpiCard('calendar-check','Appointments from Calls', rand(15,40), 12, '#F59E0B')}
  </div>

  <div class="glass rounded-2xl overflow-hidden">
    <table class="w-full text-sm">
      <thead class="text-left text-xs text-dim uppercase border-b border-[var(--panel-border)]">
        <tr><th class="p-4">Lead</th><th class="p-4">Duration</th><th class="p-4">Outcome</th><th class="p-4">Sentiment</th><th class="p-4">Date</th><th class="p-4"></th></tr>
      </thead>
      <tbody>
        ${DB_CALLS.slice(0,15).map(c=>`
        <tr class="border-b border-[var(--panel-border)] hover:bg-white/5 cursor-pointer" onclick="openCallDetail('${c.id}')">
          <td class="p-4 flex items-center gap-3"><div class="w-8 h-8 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-[10px] font-bold text-white">${c.lead.initials}</div>${c.lead.name}</td>
          <td class="p-4 text-dim">${Math.floor(c.duration/60)}m ${c.duration%60}s</td>
          <td class="p-4"><span class="chip ${c.outcome.includes('Booked')||c.outcome.includes('Qualified')?'bg-emerald-500/15 text-emerald-400':'bg-white/5 text-dim'}">${c.outcome}</span></td>
          <td class="p-4"><span class="chip ${c.sentiment==='Positive'?'bg-emerald-500/15 text-emerald-400':c.sentiment==='Negative'?'bg-red-500/15 text-red-400':'bg-white/5 text-dim'}">${c.sentiment}</span></td>
          <td class="p-4 text-dim text-xs">${c.date.toLocaleDateString()} ${c.date.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})}</td>
          <td class="p-4"><i data-lucide="chevron-right" class="w-4 h-4 text-dim"></i></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
  `;
};

function openCallDetail(id){
  const c = DB_CALLS.find(x=>x.id===id);
  const overlay = document.getElementById('drawer-overlay');
  const drawer = document.getElementById('lead-drawer');
  overlay.classList.remove('hide'); drawer.classList.remove('hide');
  drawer.innerHTML = `
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h3 class="font-display font-semibold text-lg">Call Summary</h3>
        <button onclick="closeDrawer()"><i data-lucide="x" class="w-5 h-5 text-dim"></i></button>
      </div>
      <div class="flex items-center gap-3 mb-5">
        <div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center font-bold text-white">${c.lead.initials}</div>
        <div><p class="font-semibold">${c.lead.name}</p><p class="text-xs text-dim">${c.date.toLocaleString()}</p></div>
      </div>
      <div class="grid grid-cols-3 gap-3 mb-5">
        <div class="glass rounded-xl p-3 text-center"><p class="font-display font-bold">${Math.floor(c.duration/60)}m ${c.duration%60}s</p><p class="text-[10px] text-dim uppercase">Duration</p></div>
        <div class="glass rounded-xl p-3 text-center"><p class="font-display font-bold text-xs mt-1">${c.outcome}</p><p class="text-[10px] text-dim uppercase">Outcome</p></div>
        <div class="glass rounded-xl p-3 text-center"><p class="font-display font-bold text-xs mt-1">${c.sentiment}</p><p class="text-[10px] text-dim uppercase">Sentiment</p></div>
      </div>
      <div class="glass rounded-xl p-4 mb-5">
        <p class="text-[10px] text-dim uppercase mb-2">AI Call Summary</p>
        <p class="text-sm leading-relaxed">${c.summary}</p>
      </div>
      <div class="glass rounded-xl p-4">
        <p class="text-[10px] text-dim uppercase mb-3">Transcript</p>
        <div class="space-y-2 text-xs">
          <p><span class="text-sky-400 font-semibold">AI:</span> Hi, this is Aynasia calling on behalf of Prime Realty regarding your property inquiry. Do you have a moment?</p>
          <p><span class="text-emerald-400 font-semibold">${c.lead.name}:</span> Yes, go ahead.</p>
          <p><span class="text-sky-400 font-semibold">AI:</span> Great — I see you were browsing ${pick(DB.properties).title.toLowerCase()}. Are you still exploring options in that area?</p>
          <p><span class="text-emerald-400 font-semibold">${c.lead.name}:</span> Yes, still looking.</p>
          <p><span class="text-sky-400 font-semibold">AI:</span> ${c.summary}</p>
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

/* ============================================================
   MARKETING AUTOMATION
   ============================================================ */
const CAMPAIGNS = [
  {name:"New Listing Alerts", channel:"Email", audience:512, sent:1840, opened:'62%', clicked:'24%', status:"Active"},
  {name:"Spring Open House Blast", channel:"WhatsApp", audience:340, sent:340, opened:'89%', clicked:'41%', status:"Active"},
  {name:"Cold Lead Re-engagement", channel:"SMS", audience:210, sent:210, opened:'—', clicked:'18%', status:"Active"},
  {name:"Post-Viewing Follow-up", channel:"Email + WhatsApp", audience:96, sent:96, opened:'74%', clicked:'33%', status:"Active"},
  {name:"Investor Newsletter", channel:"Email", audience:180, sent:720, opened:'58%', clicked:'21%', status:"Paused"},
  {name:"Price Drop Notifications", channel:"SMS", audience:150, sent:150, opened:'—', clicked:'29%', status:"Active"},
];
const SEQUENCE = [
  {step:1, wait:"Immediately", channel:"Email", msg:"Thanks for your interest! Here are 3 properties matching your search."},
  {step:2, wait:"+1 day", channel:"WhatsApp", msg:"Hi! Did you get a chance to check those listings? Happy to answer questions."},
  {step:3, wait:"+3 days", channel:"SMS", msg:"New listing just went live in your target area — want the details?"},
  {step:4, wait:"+7 days", channel:"Email", msg:"Still looking? Let's schedule a quick call to narrow down your options."},
];

VIEWS.marketing = function(){
  return `
  <div class="flex items-center justify-between mb-6 flex-wrap gap-3">
    <div>
      <h1 class="font-display text-2xl font-bold">Marketing Automation</h1>
      <p class="text-dim text-sm mt-1">Multi-step Email, SMS &amp; WhatsApp sequences triggered by lead behavior</p>
    </div>
    <button class="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2"><i data-lucide="plus" class="w-4 h-4"></i>New Campaign</button>
  </div>

  <div class="grid md:grid-cols-4 gap-4 mb-6">
    ${kpiCard('megaphone','Active Campaigns', CAMPAIGNS.filter(c=>c.status==='Active').length, 8, '#38BDF8')}
    ${kpiCard('mail-open','Avg. Open Rate', '68%', 4, '#10B981')}
    ${kpiCard('mouse-pointer-click','Avg. Click Rate', '27%', 6, '#2563EB')}
    ${kpiCard('users','Total Reached', '3,340', 19, '#F59E0B')}
  </div>

  <div class="glass rounded-2xl overflow-hidden mb-6">
    <table class="w-full text-sm">
      <thead class="text-left text-xs text-dim uppercase border-b border-[var(--panel-border)]">
        <tr><th class="p-4">Campaign</th><th class="p-4">Channel</th><th class="p-4">Audience</th><th class="p-4">Opened</th><th class="p-4">Clicked</th><th class="p-4">Status</th></tr>
      </thead>
      <tbody>
        ${CAMPAIGNS.map(c=>`
        <tr class="border-b border-[var(--panel-border)] hover:bg-white/5">
          <td class="p-4 font-medium">${c.name}</td>
          <td class="p-4 text-dim">${c.channel}</td>
          <td class="p-4 text-dim">${c.audience}</td>
          <td class="p-4 text-dim">${c.opened}</td>
          <td class="p-4 text-dim">${c.clicked}</td>
          <td class="p-4"><span class="chip ${c.status==='Active'?'bg-emerald-500/15 text-emerald-400':'bg-white/5 text-dim'}">${c.status}</span></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>

  <div class="glass rounded-2xl p-6">
    <h3 class="font-display font-semibold mb-1">Sample Follow-up Sequence</h3>
    <p class="text-xs text-dim mb-5">Auto-triggered when a new lead is captured and doesn't respond within 24 hours.</p>
    <div class="space-y-4">
      ${SEQUENCE.map((s,i)=>`
        <div class="flex gap-4">
          <div class="flex flex-col items-center">
            <div class="w-8 h-8 rounded-full glass flex items-center justify-center text-xs font-bold shrink-0">${s.step}</div>
            ${i<SEQUENCE.length-1?'<div class="w-px flex-1 bg-[var(--panel-border)] my-1"></div>':''}
          </div>
          <div class="glass rounded-xl p-4 flex-1 mb-2">
            <div class="flex items-center justify-between mb-1">
              <span class="chip btn-ghost flex items-center gap-1"><i data-lucide="${channelIcon(s.channel)}" class="w-3 h-3"></i>${s.channel}</span>
              <span class="text-[10px] text-dim">${s.wait}</span>
            </div>
            <p class="text-sm mt-2">${s.msg}</p>
          </div>
        </div>
      `).join('')}
    </div>
  </div>
  `;
};

/* ============================================================
   ANALYTICS
   ============================================================ */
VIEWS.analytics = function(){
  const revenue = DB.leads.filter(l=>l.stage==='Closed').reduce((s,l)=>s+l.budget*0.02,0);
  return `
  <div class="flex items-center justify-between mb-6 flex-wrap gap-3">
    <div>
      <h1 class="font-display text-2xl font-bold">Analytics &amp; AI Insights</h1>
      <p class="text-dim text-sm mt-1">Revenue, campaign ROI, lead sources, and agent performance</p>
    </div>
    <select class="rounded-lg px-3 py-2 text-sm"><option>This Quarter</option><option>Last Quarter</option><option>This Year</option></select>
  </div>

  <div class="grid md:grid-cols-4 gap-4 mb-6">
    ${kpiCard('dollar-sign','Total Revenue', money(Math.round(revenue*3.2)), 24, '#10B981')}
    ${kpiCard('percent','Marketing ROI', '486%', 31, '#38BDF8')}
    ${kpiCard('target','Close Rate', '19.8%', 3, '#2563EB')}
    ${kpiCard('timer','Avg. Days to Close', '34', -8, '#F59E0B')}
  </div>

  <div class="grid lg:grid-cols-2 gap-6 mb-6">
    <div class="glass rounded-2xl p-6">
      <h3 class="font-display font-semibold mb-4">Revenue by Month</h3>
      <canvas id="chart-revenue" height="200"></canvas>
    </div>
    <div class="glass rounded-2xl p-6">
      <h3 class="font-display font-semibold mb-4">Conversion by Lead Source</h3>
      <canvas id="chart-conv-source" height="200"></canvas>
    </div>
  </div>

  <div class="grid lg:grid-cols-3 gap-6 mb-6">
    <div class="glass rounded-2xl p-6 lg:col-span-2">
      <h3 class="font-display font-semibold mb-4">Agent Leaderboard</h3>
      <div class="space-y-3">
        ${[...AGENTS].sort((a,b)=>b.deals-a.deals).map((a,i)=>`
          <div class="flex items-center gap-4">
            <span class="w-5 text-dim text-sm font-semibold">${i+1}</span>
            <div class="w-9 h-9 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center text-[11px] font-bold text-white">${a.avatar}</div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium">${a.name}</p>
              <div class="h-1.5 rounded-full bg-white/5 mt-1 overflow-hidden"><div class="h-full rounded-full" style="width:${(a.deals/44)*100}%; background:linear-gradient(90deg,#2563EB,#38BDF8);"></div></div>
            </div>
            <span class="text-sm font-semibold shrink-0">${a.deals} deals</span>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="glass rounded-2xl p-6">
      <h3 class="font-display font-semibold mb-4">AI Insights</h3>
      <div class="space-y-3">
        ${[
          ["trending-up","WhatsApp leads convert 2.1x faster than Email leads this month."],
          ["clock","Response times under 10s correlate with a 38% higher booking rate."],
          ["flame","Leads with score 85+ close in an average of 12 days."],
          ["alert-triangle","Facebook Ads CPL up 14% — consider reallocating budget to WhatsApp."],
        ].map(t=>`
          <div class="flex items-start gap-3 rounded-xl p-3 border border-[var(--panel-border)]">
            <i data-lucide="${t[0]}" class="w-4 h-4 text-sky-400 mt-0.5 shrink-0"></i>
            <p class="text-xs leading-relaxed">${t[1]}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </div>
  `;
};

function initAnalyticsCharts(){
  const months = ["Jan","Feb","Mar","Apr","May","Jun"];
  const rev = months.map(()=>rand(180000,520000));
  const ctx = document.getElementById('chart-revenue');
  if(ctx){
    if(chartRegistry.revenue) chartRegistry.revenue.destroy();
    chartRegistry.revenue = new Chart(ctx, {
      type:'bar',
      data:{ labels:months, datasets:[{data:rev, backgroundColor:'#2563EB', borderRadius:8, maxBarThickness:36}]},
      options:{ plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}, ticks:{color:'#94A3B8'}}, y:{grid:{color:'rgba(148,163,184,.08)'}, ticks:{color:'#94A3B8'}} } }
    });
  }
  const srcConv = {};
  DB.leads.forEach(l=>{ srcConv[l.source] = srcConv[l.source] || {total:0, closed:0}; srcConv[l.source].total++; if(l.stage==='Closed') srcConv[l.source].closed++; });
  const labels = Object.keys(srcConv);
  const data = labels.map(k=>((srcConv[k].closed/srcConv[k].total)*100).toFixed(1));
  const ctx2 = document.getElementById('chart-conv-source');
  if(ctx2){
    if(chartRegistry.convSource) chartRegistry.convSource.destroy();
    chartRegistry.convSource = new Chart(ctx2, {
      type:'bar',
      data:{ labels, datasets:[{data, backgroundColor:'#10B981', borderRadius:8, maxBarThickness:24}]},
      options:{ indexAxis:'y', plugins:{legend:{display:false}}, scales:{ x:{grid:{color:'rgba(148,163,184,.08)'}, ticks:{color:'#94A3B8'}}, y:{grid:{display:false}, ticks:{color:'#94A3B8', font:{size:10}}} } }
    });
  }
}

/* ============================================================
   TEAM
   ============================================================ */
VIEWS.team = function(){
  return `
  <div class="flex items-center justify-between mb-6 flex-wrap gap-3">
    <div>
      <h1 class="font-display text-2xl font-bold">Team Management</h1>
      <p class="text-dim text-sm mt-1">Manage agents, roles, and permissions</p>
    </div>
    <button class="btn-primary px-4 py-2 rounded-lg text-sm flex items-center gap-2"><i data-lucide="user-plus" class="w-4 h-4"></i>Invite Member</button>
  </div>
  <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
    ${AGENTS.map(a=>`
      <div class="glass rounded-2xl p-5 card-hover">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center font-bold text-white">${a.avatar}</div>
          <div><p class="font-semibold text-sm">${a.name}</p><p class="text-xs text-dim">${a.role}</p></div>
          <span class="ml-auto chip bg-emerald-500/15 text-emerald-400">Active</span>
        </div>
        <div class="grid grid-cols-3 gap-2 text-center mb-4">
          <div><p class="font-display font-bold">${a.deals}</p><p class="text-[10px] text-dim">Deals</p></div>
          <div><p class="font-display font-bold">${rand(20,80)}</p><p class="text-[10px] text-dim">Leads</p></div>
          <div><p class="font-display font-bold">★${a.rating}</p><p class="text-[10px] text-dim">Rating</p></div>
        </div>
        <div class="flex gap-2">
          <button class="btn-ghost flex-1 py-1.5 rounded-lg text-xs">Message</button>
          <button class="btn-ghost flex-1 py-1.5 rounded-lg text-xs">Edit Role</button>
        </div>
      </div>
    `).join('')}
  </div>
  `;
};

/* ============================================================
   INTEGRATIONS
   ============================================================ */
const INTEGRATIONS = [
  {name:"OpenAI", desc:"Powers the AI chat & voice agent", icon:"brain-circuit", connected:true},
  {name:"Twilio", desc:"SMS & voice calling infrastructure", icon:"phone-call", connected:true},
  {name:"Stripe", desc:"Billing & subscription payments", icon:"credit-card", connected:true},
  {name:"Zapier", desc:"Connect 5,000+ apps & automate workflows", icon:"zap", connected:true},
  {name:"Google Calendar", desc:"Two-way appointment sync", icon:"calendar", connected:true},
  {name:"Outlook", desc:"Calendar & email sync", icon:"mail", connected:false},
  {name:"HubSpot", desc:"Sync leads & marketing data", icon:"database", connected:false},
  {name:"Salesforce", desc:"Enterprise CRM sync", icon:"cloud", connected:false},
  {name:"WhatsApp Business", desc:"Official WhatsApp API channel", icon:"message-circle", connected:true},
  {name:"Meta Ads", desc:"Facebook & Instagram lead ads", icon:"instagram", connected:true},
];
VIEWS.integrations = function(){
  return `
  <div class="mb-6">
    <h1 class="font-display text-2xl font-bold">Integrations</h1>
    <p class="text-dim text-sm mt-1">Connect the tools your agency already uses</p>
  </div>
  <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
    ${INTEGRATIONS.map(i=>`
      <div class="glass rounded-2xl p-5 flex items-center gap-4">
        <div class="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center shrink-0"><i data-lucide="${i.icon}" class="w-5 h-5 text-sky-400"></i></div>
        <div class="flex-1 min-w-0">
          <p class="font-semibold text-sm">${i.name}</p>
          <p class="text-xs text-dim truncate">${i.desc}</p>
        </div>
        <button onclick="this.textContent=this.textContent==='Connect'?'Connected':'Connect'; this.classList.toggle('btn-primary'); this.classList.toggle('btn-ghost');" class="chip px-3 py-1.5 shrink-0 ${i.connected?'btn-primary':'btn-ghost'}">${i.connected?'Connected':'Connect'}</button>
      </div>
    `).join('')}
  </div>
  `;
};

/* ============================================================
   SETTINGS
   ============================================================ */
VIEWS.settings = function(){
  return `
  <div class="mb-6">
    <h1 class="font-display text-2xl font-bold">Settings</h1>
    <p class="text-dim text-sm mt-1">Manage your workspace, AI behavior, and notifications</p>
  </div>
  <div class="grid lg:grid-cols-3 gap-6">
    <div class="glass rounded-2xl p-6 lg:col-span-2">
      <h3 class="font-display font-semibold mb-4">Workspace</h3>
      <div class="grid md:grid-cols-2 gap-4 mb-6">
        <div><label class="text-xs text-dim">Agency Name</label><input value="Aynasia Labs Demo Agency" class="w-full rounded-lg px-3 py-2 text-sm mt-1"/></div>
        <div><label class="text-xs text-dim">Timezone</label><input value="Asia/Karachi (GMT+5)" class="w-full rounded-lg px-3 py-2 text-sm mt-1"/></div>
        <div><label class="text-xs text-dim">Default Currency</label><input value="USD" class="w-full rounded-lg px-3 py-2 text-sm mt-1"/></div>
        <div><label class="text-xs text-dim">Support Email</label><input value="support@aynasialabs.com" class="w-full rounded-lg px-3 py-2 text-sm mt-1"/></div>
      </div>
      <h3 class="font-display font-semibold mb-4">AI Agent Behavior</h3>
      <div class="space-y-4">
        ${[
          ["Auto-qualify new leads","AI scores and tags leads immediately on capture", true],
          ["Auto-book appointments","Let AI confirm calendar slots without human approval", true],
          ["Auto-transfer hot leads","Instantly notify agents when score exceeds 85", true],
          ["After-hours auto-reply","AI responds 24/7 even outside business hours", true],
          ["Objection handling mode","AI attempts to resolve pricing/financing objections before transfer", false],
        ].map(t=>`
          <div class="flex items-center justify-between">
            <div><p class="text-sm font-medium">${t[0]}</p><p class="text-xs text-dim">${t[1]}</p></div>
            <button onclick="this.classList.toggle('bg-emerald-500'); this.classList.toggle('bg-white/10'); this.firstElementChild.classList.toggle('translate-x-5')" class="w-11 h-6 rounded-full relative transition ${t[2]?'bg-emerald-500':'bg-white/10'}">
              <span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${t[2]?'translate-x-5':''}"></span>
            </button>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="glass rounded-2xl p-6">
      <h3 class="font-display font-semibold mb-4">Billing</h3>
      <div class="glass rounded-xl p-4 mb-4">
        <p class="text-xs text-dim">Current Plan</p>
        <p class="font-display font-bold text-lg grad-text">Growth &mdash; $799/mo</p>
        <p class="text-xs text-dim mt-1">Renews Aug 1, 2026</p>
      </div>
      <button class="w-full btn-ghost py-2.5 rounded-lg text-sm mb-2">Manage Subscription</button>
      <button class="w-full btn-ghost py-2.5 rounded-lg text-sm">View Invoices</button>
    </div>
  </div>
  `;
};

/* ============================================================
   BOOTSTRAP
   ============================================================ */
window.addEventListener('DOMContentLoaded', ()=>{
  renderLanding();
  lucide.createIcons();
  setTimeout(()=>{
    document.getElementById('loader').style.opacity='0';
    setTimeout(()=>document.getElementById('loader').remove(), 400);
    playHeroChat();
  }, 500);
});
