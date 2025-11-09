'use client';

import { format } from 'date-fns';
import { useMemo, useState } from 'react';
import {
  AVAILABLE_NICHES,
  type AutomationTask,
  type CadenceOption,
  type ChannelProfile,
  type ScheduleEntry,
  type ScriptOutline,
  type VideoIdea,
  buildAutomationPipeline,
  buildDistributionStack,
  buildOutline,
  buildSchedule,
  generateVideoIdeas,
  suggestPillars,
} from '@/lib/automation';

const cadenceOptions: { label: string; value: CadenceOption }[] = [
  { label: 'Daily drops', value: 'daily' },
  { label: '3x weekly', value: 'three_per_week' },
  { label: '2 videos weekly', value: 'twice_weekly' },
];

const defaultProfile: ChannelProfile = {
  name: 'Automation Atlas',
  niche: 'AI Productivity',
  audiencePersona: 'US-based solopreneurs scaling faceless channels',
  tone: 'Bold Mentor',
  cadence: 'three_per_week',
  monetization: ['Paid Notion dashboards', 'Automation coaching', 'Affiliate stacks'],
  keywords: ['automation', 'ai tools', 'youtube growth'],
  revenueStreams: ['Newsletter sponsorships', 'Digital systems', 'Affiliate retainer'],
};

const gradientClasses =
  'bg-gradient-to-br from-black via-slate-900 to-slate-800 text-slate-100';

function splitInput(value: string): string[] {
  return value
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function Home() {
  const [profile, setProfile] = useState<ChannelProfile>(defaultProfile);
  const [keywordsInput, setKeywordsInput] = useState(profile.keywords.join(', '));
  const [monetizationInput, setMonetizationInput] = useState(
    profile.monetization.join(', '),
  );
  const [revenueStreamsInput, setRevenueStreamsInput] = useState(
    profile.revenueStreams.join(', '),
  );

  const [ideas, setIdeas] = useState<VideoIdea[]>(() => generateVideoIdeas(profile, 4));
  const [selectedIdeaId, setSelectedIdeaId] = useState<string>(() => ideas[0]?.id ?? '');

  const pillars = useMemo(
    () => suggestPillars(profile),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [profile.niche, profile.keywords.join('|')],
  );

  const selectedIdea = useMemo(
    () => ideas.find((idea) => idea.id === selectedIdeaId) ?? ideas[0] ?? null,
    [ideas, selectedIdeaId],
  );

  const outline = useMemo<ScriptOutline | null>(
    () => (selectedIdea ? buildOutline(selectedIdea, profile) : null),
    [selectedIdea, profile],
  );

  const schedule = useMemo<ScheduleEntry[]>(
    () => buildSchedule(profile, pillars, new Date()),
    [profile, pillars],
  );

  const pipeline = useMemo<AutomationTask[]>(
    () => (selectedIdea ? buildAutomationPipeline(selectedIdea) : []),
    [selectedIdea],
  );

  const distribution = useMemo(() => buildDistributionStack(profile), [profile]);

  const handleProfileChange = <K extends keyof ChannelProfile>(
    key: K,
    value: ChannelProfile[K],
  ) => {
    setProfile((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleRegenerateIdeas = () => {
    const nextIdeas = generateVideoIdeas(profile, 6);
    setIdeas(nextIdeas);
    setSelectedIdeaId(nextIdeas[0]?.id ?? '');
  };

  const handleKeywordCommit = (value: string) => {
    const parsed = splitInput(value);
    setKeywordsInput(value);
    handleProfileChange(
      'keywords',
      parsed.length ? parsed : defaultProfile.keywords,
    );
  };

  const handleMonetizationCommit = (value: string) => {
    const parsed = splitInput(value);
    setMonetizationInput(value);
    handleProfileChange(
      'monetization',
      parsed.length ? parsed : defaultProfile.monetization,
    );
  };

  const handleRevenueCommit = (value: string) => {
    const parsed = splitInput(value);
    setRevenueStreamsInput(value);
    handleProfileChange(
      'revenueStreams',
      parsed.length ? parsed : defaultProfile.revenueStreams,
    );
  };

  return (
    <div className={`min-h-screen ${gradientClasses}`}>
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-16">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-emerald-300/80">
                Faceless YouTube Command Center
              </p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-50 md:text-5xl">
                US-Based Automation Operating System
              </h1>
            </div>
            <button
              type="button"
              onClick={handleRegenerateIdeas}
              className="inline-flex items-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300"
            >
              Refresh Idea Slate
            </button>
          </div>
          <p className="max-w-3xl text-lg text-slate-200/80">
            Deploy a faceless YouTube machine designed for American audiences. Generate
            validated ideas, production-ready scripts, and automation pipelines tuned for
            US release windows without ever stepping on camera.
          </p>
        </header>

        <main className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
          <section className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-lg shadow-black/20">
              <h2 className="text-xl font-semibold text-white">Channel Blueprint</h2>
              <p className="mt-2 text-sm text-slate-200/70">
                Update the persona, cadence, and monetization levers driving your faceless
                brand. All downstream automation responds instantly.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm">
                  <span className="text-slate-200/80">Channel name</span>
                  <input
                    value={profile.name}
                    onChange={(event) => handleProfileChange('name', event.target.value)}
                    className="rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-base text-white placeholder:text-white/40 focus:border-emerald-400/70 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  <span className="text-slate-200/80">Cadence</span>
                  <select
                    value={profile.cadence}
                    onChange={(event) =>
                      handleProfileChange('cadence', event.target.value as CadenceOption)
                    }
                    className="rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-base text-white focus:border-emerald-400/70 focus:outline-none"
                  >
                    {cadenceOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                        className="bg-slate-900 text-white"
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm md:col-span-2">
                  <span className="text-slate-200/80">Primary niche</span>
                  <div className="flex gap-3">
                    <select
                      value={profile.niche}
                      onChange={(event) => handleProfileChange('niche', event.target.value)}
                      className="flex-1 rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-base text-white focus:border-emerald-400/70 focus:outline-none"
                    >
                      {AVAILABLE_NICHES.map((niche) => (
                        <option key={niche} value={niche} className="bg-slate-900 text-white">
                          {niche}
                        </option>
                      ))}
                      {!AVAILABLE_NICHES.includes(profile.niche) && (
                        <option value={profile.niche} className="bg-slate-900 text-white">
                          {profile.niche}
                        </option>
                      )}
                    </select>
                    <input
                      placeholder="or type a custom focus"
                      value={profile.niche}
                      onChange={(event) => handleProfileChange('niche', event.target.value)}
                      className="flex-1 rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-base text-white placeholder:text-white/40 focus:border-emerald-400/70 focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-2 text-sm md:col-span-2">
                  <span className="text-slate-200/80">Audience persona</span>
                  <textarea
                    value={profile.audiencePersona}
                    onChange={(event) =>
                      handleProfileChange('audiencePersona', event.target.value)
                    }
                    rows={2}
                    className="rounded-lg border border-white/10 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40 focus:border-emerald-400/70 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm md:col-span-2">
                  <span className="text-slate-200/80">Keywords to emphasize</span>
                  <input
                    value={keywordsInput}
                    onChange={(event) => setKeywordsInput(event.target.value)}
                    onBlur={(event) => handleKeywordCommit(event.target.value)}
                    placeholder="automation, ai tools, youtube systems"
                    className="rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-base text-white placeholder:text-white/40 focus:border-emerald-400/70 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  <span className="text-slate-200/80">Voice & tone</span>
                  <input
                    value={profile.tone}
                    onChange={(event) => handleProfileChange('tone', event.target.value)}
                    className="rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-base text-white placeholder:text-white/40 focus:border-emerald-400/70 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  <span className="text-slate-200/80">Monetization stack</span>
                  <input
                    value={monetizationInput}
                    onChange={(event) => setMonetizationInput(event.target.value)}
                    onBlur={(event) => handleMonetizationCommit(event.target.value)}
                    className="rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-base text-white placeholder:text-white/40 focus:border-emerald-400/70 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm md:col-span-2">
                  <span className="text-slate-200/80">Revenue flywheel</span>
                  <input
                    value={revenueStreamsInput}
                    onChange={(event) => setRevenueStreamsInput(event.target.value)}
                    onBlur={(event) => handleRevenueCommit(event.target.value)}
                    className="rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-base text-white placeholder:text-white/40 focus:border-emerald-400/70 focus:outline-none"
                  />
                </label>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-6">
                <h3 className="text-base font-semibold text-emerald-300">
                  Suggested Pillars
                </h3>
                <p className="mt-1 text-sm text-slate-200/70">
                  Tailored to the US market and the automation promises your channel makes.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {pillars.map((pillar) => (
                    <span
                      key={pillar}
                      className="rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-100"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-lg shadow-black/20">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-white">Video Idea Lab</h2>
                <p className="text-xs uppercase tracking-[0.35em] text-emerald-200">
                  AI-Assisted Slate
                </p>
              </div>
              <p className="mt-2 text-sm text-slate-200/70">
                Each idea pairs a retention plan, US trend justification, and a sponsor-ready
                angle.
              </p>

              <div className="mt-6 space-y-4">
                {ideas.map((idea) => {
                  const isActive = idea.id === selectedIdea?.id;
                  return (
                    <button
                      type="button"
                      key={idea.id}
                      onClick={() => setSelectedIdeaId(idea.id)}
                      className={`w-full rounded-2xl border px-5 py-4 text-left transition ${
                        isActive
                          ? 'border-emerald-400/60 bg-black/60 shadow-lg shadow-emerald-500/20'
                          : 'border-white/10 bg-black/30 hover:border-emerald-300/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-lg font-semibold text-white">{idea.title}</h3>
                        {isActive && (
                          <span className="rounded-full border border-emerald-300/30 bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-100">
                            Selected
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-slate-200/70">{idea.hook}</p>
                      <div className="mt-3 grid gap-4 md:grid-cols-2">
                        <div className="rounded-xl bg-white/5 p-3 text-xs text-slate-200/70">
                          <p className="font-semibold uppercase tracking-wide text-emerald-200">
                            Retention Beats
                          </p>
                          <ul className="mt-2 space-y-1">
                            {idea.retentionBeats.map((beat) => (
                              <li key={beat} className="leading-relaxed">
                                • {beat}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-3">
                          <div className="rounded-xl bg-white/5 p-3 text-xs text-slate-200/70">
                            <p className="font-semibold uppercase tracking-wide text-emerald-200">
                              Thumbnail Prompt
                            </p>
                            <p className="mt-1 leading-relaxed">{idea.thumbnailPrompt}</p>
                          </div>
                          <div className="rounded-xl bg-white/5 p-3 text-xs text-slate-200/70">
                            <p className="font-semibold uppercase tracking-wide text-emerald-200">
                              Sponsor Fit
                            </p>
                            <p className="mt-1 leading-relaxed">{idea.sponsorFit}</p>
                          </div>
                          <div className="rounded-xl bg-white/5 p-3 text-xs text-slate-200/70">
                            <p className="font-semibold uppercase tracking-wide text-emerald-200">
                              Shorts Conversion
                            </p>
                            <p className="mt-1 leading-relaxed">{idea.shortsAngle}</p>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {outline && (
              <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-lg shadow-black/20">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-semibold text-white">Narrative Blueprint</h2>
                  <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-200">
                    Automation Ready
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-200/70">
                  Structured outline engineered for AI narration, KPI reveals, and faceless
                  storytelling.
                </p>
                <div className="mt-6 space-y-5">
                  {outline.sections.map((section) => (
                    <div
                      key={section.title}
                      className="rounded-2xl border border-white/5 bg-black/40 p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                        <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-100">
                          {section.goal}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-2 text-sm text-slate-200/70">
                        {section.beats.map((beat) => (
                          <li key={beat} className="leading-relaxed">
                            • {beat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl border border-white/5 bg-black/40 p-5 text-sm text-slate-200/70">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-200">
                      Pacing Notes
                    </h3>
                    <ul className="mt-2 space-y-2">
                      {outline.pacingNotes.map((note) => (
                        <li key={note}>• {note}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-white/5 bg-black/40 p-5 text-sm text-slate-200/70">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-200">
                      Production Prompts
                    </h3>
                    <p className="mt-2 font-medium text-white">Voice Over</p>
                    <p className="text-sm text-slate-200/70">
                      {outline.productionPrompts.voiceOver}
                    </p>
                    <p className="mt-3 font-medium text-white">B-roll</p>
                    <ul className="mt-1 space-y-2">
                      {outline.productionPrompts.bRollPrompts.map((prompt) => (
                        <li key={prompt}>• {prompt}</li>
                      ))}
                    </ul>
                    <p className="mt-3 font-medium text-white">AI Assets</p>
                    <ul className="mt-1 space-y-2">
                      {outline.productionPrompts.aiAssets.map((asset) => (
                        <li key={asset}>• {asset}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/30">
              <h2 className="text-lg font-semibold text-white">Publishing Timeline</h2>
              <p className="mt-1 text-xs uppercase tracking-[0.3em] text-emerald-200">
                US Prime Time
              </p>
              <ul className="mt-5 space-y-4">
                {schedule.map((entry) => (
                  <li
                    key={`${entry.publishDate}-${entry.pillar}`}
                    className="rounded-2xl border border-white/5 bg-black/40 p-4 text-sm text-slate-200/70"
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">
                      {entry.format === 'longform' ? 'Longform' : 'Shorts'}
                    </p>
                    <p className="mt-1 text-base font-semibold text-white">{entry.pillar}</p>
                    <p className="text-sm text-slate-300/70">{entry.concept}</p>
                    <p className="mt-2 text-xs text-slate-400">
                      {format(new Date(entry.publishDate), 'PPP p')} EST
                    </p>
                    <div className="mt-3 space-y-1 text-xs text-slate-200/60">
                      {entry.checklist.slice(0, 3).map((item) => (
                        <p key={item}>• {item}</p>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {pipeline.length > 0 && (
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/30">
                <h2 className="text-lg font-semibold text-white">Automation Pipeline</h2>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-emerald-200">
                  {selectedIdea?.title}
                </p>
                <ul className="mt-5 space-y-3 text-sm text-slate-200/70">
                  {pipeline.map((task) => (
                    <li
                      key={task.id}
                      className="rounded-2xl border border-white/5 bg-black/40 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-white">{task.label}</p>
                        <span className="rounded-full bg-emerald-500/20 px-2 py-1 text-xs text-emerald-100">
                          {task.owner}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        Due in ~{task.dueInHours}h • Depends on{' '}
                        {task.dependencies.length || '0'} task
                        {task.dependencies.length === 1 ? '' : 's'}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/30">
              <h2 className="text-lg font-semibold text-white">Distribution Stack</h2>
              <p className="mt-1 text-xs uppercase tracking-[0.3em] text-emerald-200">
                Multi-channel Flywheel
              </p>
              <div className="mt-4 space-y-4 text-sm text-slate-200/70">
                {distribution.map((block) => (
                  <div key={block.title} className="rounded-2xl border border-white/5 bg-black/40 p-4">
                    <p className="text-sm font-semibold text-white">{block.title}</p>
                    <ul className="mt-2 space-y-2">
                      {block.bullets.map((bullet) => (
                        <li key={bullet}>• {bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
