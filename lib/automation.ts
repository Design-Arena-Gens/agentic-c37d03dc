export type CadenceOption = "daily" | "twice_weekly" | "three_per_week";

export interface ChannelProfile {
  name: string;
  niche: string;
  audiencePersona: string;
  tone: string;
  cadence: CadenceOption;
  monetization: string[];
  keywords: string[];
  revenueStreams: string[];
}

export interface VideoIdea {
  id: string;
  title: string;
  hook: string;
  synopsis: string;
  retentionBeats: string[];
  shortsAngle: string;
  thumbnailPrompt: string;
  sponsorFit: string;
}

export interface ScriptSection {
  title: string;
  goal: string;
  beats: string[];
}

export interface ScriptOutline {
  ideaId: string;
  title: string;
  pacingNotes: string[];
  sections: ScriptSection[];
  callToAction: string;
  productionPrompts: {
    voiceOver: string;
    bRollPrompts: string[];
    aiAssets: string[];
  };
}

export interface ScheduleEntry {
  publishDate: string;
  pillar: string;
  concept: string;
  format: "longform" | "shorts";
  checklist: string[];
}

export interface AutomationTask {
  id: string;
  label: string;
  owner: "Host" | "Automation" | "VA" | "Editor";
  dueInHours: number;
  dependencies: string[];
}

type NichePreset = {
  pillars: string[];
  usTrends: string[];
  retentionAngles: string[];
  sponsorAngles: string[];
};

const CORE_PRESETS: Record<string, NichePreset> = {
  "AI Productivity": {
    pillars: [
      "High-ROI Automation Workflows",
      "AI Tool Stack Breakdowns",
      "Case Studies With Metrics",
      "No-Face Tutorial Systems",
    ],
    usTrends: [
      "Workforce upskilling and prompt literacy",
      "Solopreneur automation playbooks",
      "AI side hustle validation by revenue proof",
      "Enterprise adoption benchmarks released in Q1 reports",
    ],
    retentionAngles: [
      "Visual dashboards that update mid-video",
      "Split-screen before/after workflows",
      "Time-lapse of automation build-out",
      "Recurring progress updates and KPIs",
    ],
    sponsorAngles: [
      "Alignment with SaaS automation suites",
      "Cross-promo with AI newsletter collectives",
      "Finance apps proving ROI of subscriptions",
      "Cloud platforms offering GPU credits",
    ],
  },
  "Finance & Investing": {
    pillars: [
      "Macro to Micro Breakdowns",
      "Passive Income Automation",
      "Recession-Proof Systems",
      "Wealth Psychology Frameworks",
    ],
    usTrends: [
      "Fed rate cuts probability and CPI releases",
      "ETF launches with option overlays",
      "AI quant tools for retail investors",
      "Millennial homeownership data swings",
    ],
    retentionAngles: [
      "Show portfolio dashboards updating in real time",
      "Contrast popular advice vs the data",
      "Use US economic calendar as chapter markers",
      "End with next catalyst investors must track",
    ],
    sponsorAngles: [
      "Brokerages offering free US share slices",
      "Tax strategy platforms for LLC owners",
      "Credit unions marketing high-yield accounts",
      "CPA firms targeting creator economy clients",
    ],
  },
  "Health & Wellness": {
    pillars: [
      "Science-Backed Habit Loops",
      "AI-Personalized Meal Systems",
      "Biohacking Protocols",
      "Recovery & Stress Optimization",
    ],
    usTrends: [
      "Longevity clinics expanding into mid-tier cities",
      "Wearable data integrations with insurance perks",
      "Gut health research trending in US universities",
      "Remote coaching recession-proof packages",
    ],
    retentionAngles: [
      "Before/after metrics overlays every 30 seconds",
      "Countdown graphics for challenge-based videos",
      "Myth-busting segments with fact overlays",
      "Next-step teaser that unlocks in description",
    ],
    sponsorAngles: [
      "Supplement brands providing US lab testing",
      "Tele-health platforms expanding in HIPAA compliant stacks",
      "Sleep tech hardware with affiliate rev-share",
      "Mindfulness apps targeting corporate burnout",
    ],
  },
};

const UNIVERSAL_HOOKS = [
  "I automated {percent}% of this process and the metrics shocked me.",
  "This is how faceless creators in the US are {result} without showing up on camera.",
  "Turn {timeframe} of work into a system that compounds while you sleep.",
  "The exact workflow I used to {achievement} in 30 days.",
  "Everyone talks about {buzzword}, but nobody shows the pipeline. Let's fix that.",
];

const STRUCTURE_BEATS = [
  "Open with a data-backed tension point relevant to US viewers.",
  "Introduce the repeatable system within 45 seconds.",
  "Stack proof (screenshots, dashboards, testimonials).",
  "Add an automation or template viewers can copy instantly.",
  "End with forward momentum and the next video breadcrumb.",
];

const SHORTS_CONVERSIONS = [
  "Repurpose the main hook into a 30-second teaser ending on a cliffhanger.",
  "Highlight one automation step with kinetic typography.",
  "Overlay a countdown timer paired with on-screen subtitled commands.",
];

const CHECKLIST_TEMPLATES: Record<string, string[]> = {
  longform: [
    "Source trend data and fact-check against US reports",
    "Auto-generate voice narration in Descript with stored voiceprint",
    "Assemble B-roll using stock dashboards and motion templates",
    "Render faceless avatar scenes with consistent lighting",
    "Upload with chapters, pinned resource stack, and community CTA",
  ],
  shorts: [
    "Trim longform hook into <34s vertical cut",
    "Layer bold kinetic captions with Adobe Essential Graphics template",
    "Add staccato risers synced to beat markers",
    "Auto-publish to TikTok & Reels after YouTube posting",
  ],
};

const DEFAULT_PRESET: NichePreset = {
  pillars: [
    "Evergreen Problem/Solution Systems",
    "Income Proof & Analytics Breakdowns",
    "Audience Building Flywheel",
    "Offer + Funnel Remix",
  ],
  usTrends: [
    "Rise of AI-assisted solo businesses in the US",
    "TikTok monetization shifts after recent policy updates",
    "Creator economy tax incentives rolling out state by state",
    "Platform algorithm updates impacting US watch times",
  ],
  retentionAngles: [
    "Pattern interrupt with metric reveals every 40 seconds",
    "Use on-screen progress bars tied to deliverables",
    "Create narrative loops referencing earlier scenes",
    "Tease monetization results and payoff in the final chapter",
  ],
  sponsorAngles: [
    "Fintech tools supporting 1099 creators",
    "US-friendly fulfillment & automation platforms",
    "Newsletter ad networks ready for creator collabs",
    "AI SaaS companies targeting the US SMB market",
  ],
};

export const AVAILABLE_NICHES = Object.keys(CORE_PRESETS);

const TITLE_FRAMEWORKS = [
  "How I Built a {result} Machine That Runs While I Sleep",
  "The {number}-Step Automation US Creators Are Copying",
  "{timeframe} to Replace a {amount}/month Job with AI Systems",
  "Nobody is Talking About This {trend} Workflow",
  "The Bulletproof {niche} SOP You Can Steal Today",
];

const CTA_LIBRARY = [
  "Download the automation SOP template in the description.",
  "Comment 'SYSTEM' and I'll DM you the Notion board.",
  "Join the newsletter for weekly faceless channel prompts.",
  "Grab the resource bundle pinned below before it expires.",
];

function getPreset(niche: string): NichePreset {
  const match = CORE_PRESETS[niche as keyof typeof CORE_PRESETS];
  return match ?? DEFAULT_PRESET;
}

function interpolate(template: string, replacements: Record<string, string>) {
  return template.replace(/{(\w+)}/g, (_, key) => replacements[key] ?? "");
}

function titleFromFramework(
  framework: string,
  niche: string,
  preset: NichePreset,
  keywords: string[],
) {
  const replacements: Record<string, string> = {
    niche,
    result:
      keywords[0]?.charAt(0).toUpperCase() + keywords[0]?.slice(1) ||
      "Automation",
    number: (Math.floor(Math.random() * 3) + 3).toString(),
    timeframe: ["30 Days", "1 Week", "Weekend Build"][Math.floor(Math.random() * 3)],
    amount: ["$5k", "$7.5k", "$10k"][Math.floor(Math.random() * 3)],
    trend:
      preset.usTrends[Math.floor(Math.random() * preset.usTrends.length)] ??
      "YouTube trend",
  };

  return interpolate(framework, replacements);
}

export function suggestPillars(profile: ChannelProfile): string[] {
  const preset = getPreset(profile.niche);
  if (profile.keywords.length === 0) {
    return preset.pillars.slice(0, 4);
  }

  const keywordBoost = profile.keywords
    .slice(0, 3)
    .map(
      (kw) =>
        `${kw.charAt(0).toUpperCase()}${kw
          .slice(1)
          .toLowerCase()} Systems That Scale`,
    );

  return Array.from(new Set([...keywordBoost, ...preset.pillars])).slice(0, 4);
}

export function generateVideoIdeas(
  profile: ChannelProfile,
  count = 4,
): VideoIdea[] {
  const preset = getPreset(profile.niche);
  const keywords = profile.keywords.length
    ? profile.keywords
    : ["automation", "scripts", "US audience"];

  const ideas: VideoIdea[] = [];

  for (let i = 0; i < count; i += 1) {
    const framework =
      TITLE_FRAMEWORKS[i % TITLE_FRAMEWORKS.length] ??
      TITLE_FRAMEWORKS[0];
    const title = titleFromFramework(framework, profile.niche, preset, keywords);
    const hook = interpolate(UNIVERSAL_HOOKS[i % UNIVERSAL_HOOKS.length], {
      percent: (70 + i * 5).toString(),
      result: keywords[(i + 1) % keywords.length] ?? "grow on YouTube",
      timeframe: ["48 hours", "1 week", "7 days"][i % 3],
      achievement:
        ["added 10k subscribers", "doubled watch time", "hit $5k MRR"][i % 3],
      buzzword: keywords[i % keywords.length] ?? "AI workflow",
    });

    const synopsis = `Faceless breakdown showing exactly how a US-based creator can leverage ${keywords[i % keywords.length]} to drive growth without appearing on camera.`;

    const retentionBeats = [
      preset.retentionAngles[i % preset.retentionAngles.length],
      STRUCTURE_BEATS[(i + 1) % STRUCTURE_BEATS.length],
      STRUCTURE_BEATS[(i + 2) % STRUCTURE_BEATS.length],
    ];

    const shortsAngle = SHORTS_CONVERSIONS[i % SHORTS_CONVERSIONS.length];

    const thumbnailPrompt = `High-contrast faceless thumbnail, bold text "${title
      .split(" ")
      .slice(0, 3)
      .join(" ")}", analytics dashboard glow, US dollar elements, cinematic neon palette.`;

    const sponsorFit =
      preset.sponsorAngles[i % preset.sponsorAngles.length];

    ideas.push({
      id: `${Date.now()}-${i}`,
      title,
      hook,
      synopsis,
      retentionBeats,
      shortsAngle,
      thumbnailPrompt,
      sponsorFit,
    });
  }

  return ideas;
}

export function buildOutline(
  idea: VideoIdea,
  profile: ChannelProfile,
): ScriptOutline {
  const pacingNotes = [
    "Hook within first 5 seconds using metric reveal.",
    "Deliver core value by 45 seconds and loop back to intro tension.",
    "Maintain 150-160 words per minute for AI generated narration.",
    "Insert pattern interrupt every 30 seconds with dashboard cutaways.",
  ];

  const sections: ScriptSection[] = [
    {
      title: "Hook & Tension",
      goal: "Prove the outcome is real for US-based viewers.",
      beats: [
        idea.hook,
        "Flash metric overlay from analytics dashboard with US audience filter.",
        "Preview the automation pipeline and tease the final asset giveaway.",
      ],
    },
    {
      title: "System Architecture",
      goal: "Map out the full stack from trigger to monetization.",
      beats: [
        "Share the three building blocks backed by US market trend data.",
        "Show the software stack, include pricing snapshots for American viewers.",
        "Explain how the workflow stays faceless with AI voices & avatar B-roll.",
      ],
    },
    {
      title: "Proof & Optimization",
      goal: "Back every claim with data or repeatable SOPs.",
      beats: [
        "Open Notion/ClickUp board with template viewers can duplicate.",
        "Insert retention boost pattern from preset: call out metric jumps.",
        "Add optional upgrade path: newsletter, course, community.",
      ],
    },
    {
      title: "Call to Action",
      goal: "Move viewers into ecosystem without breaking faceless positioning.",
      beats: [
        CTA_LIBRARY[Math.floor(Math.random() * CTA_LIBRARY.length)],
        "Mention automation toolkit download gated by email.",
        "Bridge to the next video in the series for binge watch behavior.",
      ],
    },
  ];

  return {
    ideaId: idea.id,
    title: idea.title,
    pacingNotes,
    sections,
    callToAction: sections[sections.length - 1]?.beats[0] ?? CTA_LIBRARY[0],
    productionPrompts: {
      voiceOver: `Generate a ${profile.tone.toLowerCase()} US-accent AI narration that stays under 160 words per minute. Highlight every statistic in the script using a punchier delivery.`,
      bRollPrompts: [
        "Cinematic screen recordings of dashboards with parallax zooms.",
        "Stock footage of hands on keyboard with neon lighting.",
        "Motion graphics of workflow arrows animating in sync with narration.",
      ],
      aiAssets: [
        "Use ElevenLabs cloned voice preset with subtle compression.",
        "Render 16:9 capcut template featuring split comparisons.",
        "Subtitle file exported for auto-upload to YouTube Studio.",
      ],
    },
  };
}

export function buildSchedule(
  profile: ChannelProfile,
  pillars: string[],
  startDate: Date,
): ScheduleEntry[] {
  const cadenceMap: Record<CadenceOption, number> = {
    daily: 1,
    twice_weekly: 3,
    three_per_week: 2,
  };

  const gap = cadenceMap[profile.cadence] ?? 2;
  const entries: ScheduleEntry[] = [];

  const totalVideos = 8;

  for (let i = 0; i < totalVideos; i += 1) {
    const publishDate = new Date(startDate);
    publishDate.setDate(startDate.getDate() + i * gap);

    const isShort = i % 2 === 1;
    const format = isShort ? "shorts" : "longform";

    const pillar = pillars[i % pillars.length] ?? pillars[0] ?? "Growth System";

    entries.push({
      publishDate: publishDate.toISOString(),
      pillar,
      concept: `${pillar} — focus on ${profile.keywords[i % profile.keywords.length] ?? "automation"}`,
      format,
      checklist: CHECKLIST_TEMPLATES[format],
    });
  }

  return entries;
}

export function buildAutomationPipeline(idea: VideoIdea): AutomationTask[] {
  const researchId = `${idea.id}-research`;
  const scriptId = `${idea.id}-script`;
  const voiceId = `${idea.id}-voice`;
  const editId = `${idea.id}-edit`;
  const distributionId = `${idea.id}-distribution`;

  return [
    {
      id: researchId,
      label: "Pull US trend data & validate hook tension",
      owner: "VA",
      dueInHours: 6,
      dependencies: [],
    },
    {
      id: scriptId,
      label: "Feed outline into script generator & polish CTA",
      owner: "Automation",
      dueInHours: 12,
      dependencies: [researchId],
    },
    {
      id: voiceId,
      label: "Produce AI narration and loudness normalize",
      owner: "Automation",
      dueInHours: 18,
      dependencies: [scriptId],
    },
    {
      id: editId,
      label: "Drop assets into CapCut template + overlay metrics",
      owner: "Editor",
      dueInHours: 30,
      dependencies: [voiceId],
    },
    {
      id: distributionId,
      label: "Schedule multi-platform release & community post",
      owner: "Host",
      dueInHours: 42,
      dependencies: [editId],
    },
  ];
}

export function buildDistributionStack(profile: ChannelProfile) {
  const flagshipOffer = profile.monetization[0] ?? "Automation Toolkit";
  const primaryStream = profile.revenueStreams[0] ?? "Newsletter sponsorships";
  return [
    {
      title: "US Momentum Windows",
      bullets: [
        "Upload between 3-5pm EST to ride East-to-West view velocity.",
        `Pair drop with ${primaryStream.toLowerCase()} mention by 7pm EST.`,
        "Schedule community post teasing KPI reveal in 24 hours.",
      ],
    },
    {
      title: `${profile.niche} Automation Layer`,
      bullets: [
        `Zapier workflow mirrors description + CTA into blog CMS promoting ${flagshipOffer}.`,
        "Repurpose script into LinkedIn carousel for US professionals.",
        "Trigger cold outreach to sponsors tagged for this pillar.",
      ],
    },
    {
      title: "Retention Loop",
      bullets: [
        "End screen links to next SOP video with proven watch-through.",
        "Collect emails via gated SOP and send 3-step nurture.",
        "Prompt comments with a binary question to juice engagement.",
      ],
    },
  ];
}
