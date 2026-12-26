import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, ArrowUpRight, Layers, FileText } from 'lucide-react';
import { projects } from '../data/portfolioData';

type Status = 'all' | 'completed' | 'planned';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<Status>('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Featured public GitHub flagships read directly from the single source of truth
  const featured = projects.filter((p) => p.github && p.status === 'completed');
  const standardProjects = projects.filter((p) => !(p.github && p.status === 'completed'));

  const filteredStandard =
    filter === 'all' ? standardProjects : standardProjects.filter((p) => p.status === filter);

  return (
    <section id="projects" className="section-padding px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-2 font-semibold">
            {'// Engineering Case Studies'}
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
            Stuff I <span className="text-sky-400">Built</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl mx-auto">
            Three inspectable public repositories with automated tests, reproducible benchmarks, architecture docs, and documented limitations.
          </p>
        </div>

        {/* Flagship GitHub Projects */}
        <div className="space-y-10 mb-20">
          {featured.map((p, idx) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-3xl border border-slate-800 bg-[#0a1020]/90 p-6 sm:p-8 lg:p-10 shadow-xl"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-6">
                <div className="space-y-2 max-w-3xl">
                  <p className="text-xs font-mono uppercase tracking-wider text-sky-400">{p.category}</p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">{p.fullName || p.name}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{p.description}</p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 text-slate-950 font-semibold text-xs hover:bg-sky-400 transition-colors"
                    >
                      GitHub Repo <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  {p.archUrl && (
                    <a
                      href={p.archUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-700 text-slate-200 text-xs hover:border-sky-400/60 transition-colors"
                    >
                      <Layers size={14} aria-hidden="true" /> Architecture
                    </a>
                  )}
                  {p.docsUrl && (
                    <a
                      href={p.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-700 text-slate-200 text-xs hover:border-sky-400/60 transition-colors"
                    >
                      <FileText size={14} aria-hidden="true" /> Eval / API Spec
                    </a>
                  )}
                </div>
              </div>

              {p.stats && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {p.stats.map((s) => (
                    <div key={s.label} className="rounded-xl bg-[#060b16] border border-slate-800 px-4 py-3">
                      <p className="text-[11px] font-mono uppercase text-slate-400">{s.label}</p>
                      <p className="text-lg font-bold text-white mt-0.5">{s.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Recruiter-friendly concise summary */}
              <div className="grid md:grid-cols-2 gap-4 text-xs text-slate-300 bg-[#060b16]/70 border border-slate-800/80 rounded-2xl p-5 mb-5">
                <div><span className="font-mono text-sky-400">Problem:</span> {p.problem}</div>
                <div><span className="font-mono text-sky-400">My Contribution:</span> {p.contribution}</div>
                <div><span className="font-mono text-sky-400">Hardest Challenge:</span> {p.technicalChallenge}</div>
                <div><span className="font-mono text-sky-400">Key Decision:</span> {p.keyDecision}</div>
                <div><span className="font-mono text-emerald-400">Measured Outcome:</span> {p.measuredOutcome}</div>
                <div><span className="font-mono text-amber-400">Limitations:</span> {p.limitations}</div>
              </div>

              <ul className="grid sm:grid-cols-2 gap-2 text-xs text-slate-300 mb-5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="text-sky-400 mt-0.5">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900 border border-slate-800 text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {'screenshots' in p && Array.isArray(p.screenshots) && p.screenshots.length > 0 && (
                <div className="grid sm:grid-cols-2 gap-4 mt-6">
                  {p.screenshots.map((shot) => (
                    <figure
                      key={shot.src}
                      className="rounded-xl overflow-hidden border border-slate-800 bg-[#060b16]"
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        className="w-full h-auto block"
                      />
                    </figure>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Supporting Research, Internships & Roadmap Cards */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="text-xl font-bold text-white">Research, Internships &amp; Roadmap</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Supporting work without public GitHub repos (certificates linked below where permitted).
            </p>
          </div>
          <div className="flex gap-2" role="group" aria-label="Filter supporting projects">
            {(['all', 'completed', 'planned'] as Status[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono capitalize transition-colors ${
                  filter === s
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {filteredStandard.map((p) => {
            const isExpanded = expandedId === p.id;
            return (
              <div
                key={p.id}
                className="rounded-2xl border border-slate-800 bg-[#0a1020]/70 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="text-[11px] font-mono text-sky-400">{p.category}</p>
                      <h4 className="text-lg font-bold text-white mt-0.5">{p.name}</h4>
                    </div>
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                        p.status === 'planned'
                          ? 'border-amber-600/50 text-amber-300 bg-amber-950/30'
                          : 'border-emerald-600/50 text-emerald-300 bg-emerald-950/30'
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{p.description}</p>
                </div>

                <div>
                  {isExpanded && (
                    <ul className="space-y-1.5 text-xs text-slate-300 mb-4 border-t border-slate-800 pt-3">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="text-sky-400">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {p.tech.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : p.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 text-xs font-mono text-sky-400 hover:text-sky-300"
                    >
                      {isExpanded ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
                      {isExpanded ? 'Hide details' : 'Show details'}
                    </button>
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-slate-300 hover:text-white"
                      >
                        Base repo <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
