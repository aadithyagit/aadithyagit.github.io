import React, { useState } from 'react';
import { ArrowUpRight, Layers, ShieldCheck, BookOpen, Wrench, PlayCircle } from 'lucide-react';
import {
  architectureViews,
  challengesAndFailures,
  engineeringEvidence,
  technicalDecisions,
} from '../data/portfolioData';

type TabId = 'architecture' | 'evidence' | 'adrs' | 'challenges' | 'demohub';

const TABS: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
  { id: 'architecture', label: 'Architecture Explorer', icon: <Layers size={14} aria-hidden="true" /> },
  { id: 'evidence', label: 'Verified Evidence', icon: <ShieldCheck size={14} aria-hidden="true" /> },
  { id: 'adrs', label: 'Decision Records (ADRs)', icon: <BookOpen size={14} aria-hidden="true" /> },
  { id: 'challenges', label: 'Challenges & Fixes', icon: <Wrench size={14} aria-hidden="true" /> },
  { id: 'demohub', label: 'Demo Hub', icon: <PlayCircle size={14} aria-hidden="true" /> },
];

const EngineeringInsights: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('architecture');
  const [selectedArch, setSelectedArch] = useState(architectureViews[0].id);

  const currentArch = architectureViews.find((a) => a.id === selectedArch) || architectureViews[0];

  return (
    <section id="engineering" className="section-padding px-5 border-t border-zinc-900 bg-[#060b16]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-2">
            {'// Verification & Trade-Offs'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Engineering Evidence &amp; Architecture
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            Every metric below links to a reproducible test command, evaluation report, or CI workflow — with known limitations stated plainly.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Engineering evidence tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-sky-500 text-slate-950'
                  : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Panel: Interactive Architecture Explorer */}
        {activeTab === 'architecture' && (
          <div className="rounded-2xl border border-slate-800 bg-[#0a1020]/90 p-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {architectureViews.map((arch) => (
                <button
                  key={arch.id}
                  type="button"
                  onClick={() => setSelectedArch(arch.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    selectedArch === arch.id
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/50'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  {arch.name}
                </button>
              ))}
            </div>
            <ol className="space-y-3">
              {currentArch.layers.map((layer, idx) => (
                <li
                  key={layer.label}
                  className="rounded-xl bg-[#060b16] border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center gap-3"
                >
                  <span className="font-mono text-xs text-sky-400 w-40 shrink-0">
                    {idx + 1}. {layer.label}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-300">{layer.detail}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Panel: Verified Engineering Evidence */}
        {activeTab === 'evidence' && (
          <div className="rounded-2xl border border-slate-800 bg-[#0a1020]/90 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#060b16] text-slate-400 border-b border-slate-800 font-mono text-[11px] uppercase">
                <tr>
                  <th className="px-5 py-3">Project</th>
                  <th className="px-5 py-3">Verified Tests</th>
                  <th className="px-5 py-3">Coverage</th>
                  <th className="px-5 py-3">Benchmark / Outcome</th>
                  <th className="px-5 py-3">Honest Caveat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {engineeringEvidence.map((row) => (
                  <tr key={row.project} className="hover:bg-slate-900/40">
                    <td className="px-5 py-4 font-semibold text-white whitespace-nowrap">
                      <a href={row.repo} target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 inline-flex items-center gap-1">
                        {row.project} <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    </td>
                    <td className="px-5 py-4 text-emerald-300 font-mono text-xs">{row.tests}</td>
                    <td className="px-5 py-4 text-slate-300 font-mono text-xs">{row.coverage}</td>
                    <td className="px-5 py-4 text-slate-200 text-xs">{row.benchmark}</td>
                    <td className="px-5 py-4 text-amber-300/90 text-xs">{row.caveat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Panel: ADRs */}
        {activeTab === 'adrs' && (
          <div className="grid md:grid-cols-2 gap-4">
            {technicalDecisions.map((adr) => (
              <div key={adr.id} className="rounded-2xl border border-slate-800 bg-[#0a1020]/90 p-5">
                <div className="flex items-center justify-between text-[11px] font-mono text-sky-400 mb-2">
                  <span>{adr.id}</span>
                  <span>{adr.project}</span>
                </div>
                <h3 className="text-base font-bold text-white mb-2">{adr.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{adr.why}</p>
              </div>
            ))}
          </div>
        )}

        {/* Panel: Challenges & Failures */}
        {activeTab === 'challenges' && (
          <div className="grid md:grid-cols-2 gap-4">
            {challengesAndFailures.map((c) => (
              <div key={c.project} className="rounded-2xl border border-slate-800 bg-[#0a1020]/90 p-5 space-y-2">
                <p className="font-mono text-[11px] uppercase text-amber-400">{c.project}</p>
                <p className="text-xs text-slate-200"><strong>Issue found:</strong> {c.issue}</p>
                <p className="text-xs text-slate-300 leading-relaxed"><strong>Resolution:</strong> {c.resolution}</p>
              </div>
            ))}
          </div>
        )}

        {/* Panel: Demo Hub */}
        {activeTab === 'demohub' && (
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: 'ExecutionOps',
                status: 'Local / Docker / Streamlit Cloud Ready',
                links: [
                  { label: 'GitHub Repository', href: 'https://github.com/aadithyagit/executionops' },
                  { label: 'Architecture Diagram', href: 'https://github.com/aadithyagit/executionops/blob/main/ARCHITECTURE.md' },
                  { label: 'Evaluation Report (n=168)', href: 'https://github.com/aadithyagit/executionops/blob/main/docs/EVALUATION.md' },
                  { label: 'Interview & Demo Script', href: 'https://github.com/aadithyagit/executionops/blob/main/INTERVIEW_PREPARATION.md' },
                ],
              },
              {
                title: 'RecoverAI',
                status: 'Simulation Mode (No Real Money)',
                links: [
                  { label: 'GitHub Repository', href: 'https://github.com/aadithyagit/recover-ai' },
                  { label: 'Architecture Diagram', href: 'https://github.com/aadithyagit/recover-ai/blob/main/ARCHITECTURE.md' },
                  { label: 'ML & Strategy Eval', href: 'https://github.com/aadithyagit/recover-ai/blob/main/docs/EVALUATION.md' },
                  { label: 'Security & Boundaries', href: 'https://github.com/aadithyagit/recover-ai/blob/main/SECURITY.md' },
                ],
              },
              {
                title: 'SpaceBook (Booking)',
                status: 'Node.js / MySQL 8 / OpenAPI 3.0',
                links: [
                  { label: 'GitHub Repository', href: 'https://github.com/aadithyagit/private-space-booking-system' },
                  { label: 'OpenAPI 3.0 Spec', href: 'https://github.com/aadithyagit/private-space-booking-system/blob/main/docs/openapi.yaml' },
                  { label: 'EXPLAIN Query Guide', href: 'https://github.com/aadithyagit/private-space-booking-system/blob/main/docs/QUERY_OPTIMIZATION.md' },
                  { label: 'Security Advisory', href: 'https://github.com/aadithyagit/private-space-booking-system/blob/main/SECURITY.md' },
                ],
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-800 bg-[#0a1020]/90 p-5 space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-[11px] font-mono text-slate-400">{item.status}</p>
                </div>
                <ul className="space-y-2">
                  {item.links.map((lk) => (
                    <li key={lk.label}>
                      <a
                        href={lk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
                      >
                        {lk.label} <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default EngineeringInsights;
