'use client'

import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [showMeridianFallbackImage, setShowMeridianFallbackImage] = useState(false)
  const [showFallbackImage, setShowFallbackImage] = useState(false)

  return (
    <section id="projects" ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/10">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-16"
        >
          Projects
        </motion.h2>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-muted/30 border border-border rounded-xl p-6 sm:p-8 hover:border-primary/50 transition-all duration-300"
        >
          <div className="grid lg:grid-cols-[480px_1fr] gap-8 items-start">
            <div className="w-full max-w-[480px]">
              {showMeridianFallbackImage ? (
                <div className="rounded-lg border border-border w-full aspect-video bg-background/70 flex items-center justify-center">
                  <div className="text-center text-foreground/70">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-12 h-12 mx-auto mb-2"
                      aria-hidden="true"
                    >
                      <path d="M6.5 8h11a3.5 3.5 0 0 1 3.4 4.3l-1 4a3.5 3.5 0 0 1-5.8 1.8L12 16l-2.1 2.1a3.5 3.5 0 0 1-5.8-1.8l-1-4A3.5 3.5 0 0 1 6.5 8Z" />
                      <path d="M8 12h3M9.5 10.5v3M15.5 12h.01M18 10.5h.01" />
                    </svg>
                    <p className="text-sm font-medium">Meridian preview</p>
                  </div>
                </div>
              ) : (
                <Image
                  src="/projects/meridian.png"
                  alt="Meridian — AI inference observability dashboard"
                  width={480}
                  height={270}
                  className="rounded-lg border border-border object-cover w-full"
                  priority={false}
                  onError={() => setShowMeridianFallbackImage(true)}
                />
              )}
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2">Meridian — AI Inference Observability</h3>
              <p className="text-foreground/70 mb-5">
                Python · Flask · OpenTelemetry (OTLP/gRPC + JSON) · Railway
              </p>

              <ul className="space-y-2 mb-6 list-disc list-inside text-foreground/80">
                <li>Built a real-time observability platform for LLM inference servers that ingests OTLP traces over gRPC and HTTP/JSON, persists them to an append-only JSONL store, and renders incidents on a single-page dashboard within about 5 seconds of arrival.</li>
                <li>Implemented an incident detector that scans incoming metrics every 10 seconds for correlated spikes such as latency surges, GPU memory exhaustion, error-rate jumps, queue backups, and OOM/CUDA log signatures, then groups them under a stable incident ID with CRITICAL/WARNING severity.</li>
                <li>Designed a pluggable integration surface across five inference stacks: native OTLP for vLLM and TGI, a Python sidecar agent for Ollama and non-OTLP systems, and a documented OTLP/JSON contract for custom servers.</li>
                <li>Shipped an LLM-backed explainer that converts anomaly clusters into structured WHAT HAPPENED / WHY IT HAPPENED / FIXES output, shown alongside live GPU telemetry in a terminal-style monospace footer that updates every second.</li>
                <li>Deployed end-to-end on Railway with a public gRPC TCP proxy and HTTPS Flask app in one process, plus a health integration endpoint that verifies the onboarding loop in under two minutes.</li>
              </ul>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://meridian-production-07f0.up.railway.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded-lg border border-border hover:border-primary/50 text-foreground/90 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                  aria-label="Open Meridian live application"
                >
                  View Live Demo
                </a>
              </div>
            </div>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="mt-8 bg-muted/30 border border-border rounded-xl p-6 sm:p-8 hover:border-primary/50 transition-all duration-300"
        >
          <div className="grid lg:grid-cols-[480px_1fr] gap-8 items-start">
            <div className="w-full max-w-[480px]">
              {showFallbackImage ? (
                <div className="rounded-lg border border-border w-full aspect-video bg-background/70 flex items-center justify-center">
                  <div className="text-center text-foreground/70">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-12 h-12 mx-auto mb-2"
                      aria-hidden="true"
                    >
                      <path d="M6.5 8h11a3.5 3.5 0 0 1 3.4 4.3l-1 4a3.5 3.5 0 0 1-5.8 1.8L12 16l-2.1 2.1a3.5 3.5 0 0 1-5.8-1.8l-1-4A3.5 3.5 0 0 1 6.5 8Z" />
                      <path d="M8 12h3M9.5 10.5v3M15.5 12h.01M18 10.5h.01" />
                    </svg>
                    <p className="text-sm font-medium">Nightfall Ops preview</p>
                  </div>
                </div>
              ) : (
                <Image
                  src="/projects/nightfall-ops.png"
                  alt="Nightfall Ops — browser FPS game"
                  width={480}
                  height={270}
                  className="rounded-lg border border-border object-cover w-full"
                  priority={false}
                  onError={() => setShowFallbackImage(true)}
                />
              )}
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2">Nightfall Ops (Warzone)</h3>
              <p className="text-foreground/70 mb-5">
                Browser-based 3D FPS built with Three.js and vanilla JavaScript, featuring campaign and open-world survival modes with real-time combat systems.
              </p>

              <ul className="space-y-2 mb-6 list-disc list-inside text-foreground/80">
                <li>Built with Three.js + JavaScript with no game engine and no backend.</li>
                <li>Implemented campaign missions and wave-survival gameplay with enemy AI.</li>
                <li>Engineered FPS controls, HUD/minimap, weapons, vehicles, and Web Audio effects.</li>
                <li>Optimized browser rendering and gameplay loop for smooth real-time interactions.</li>
                <li>Maintained self-contained web builds with local run documentation.</li>
              </ul>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://karun2328.github.io/Warzone/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded-lg border border-border hover:border-primary/50 text-foreground/90 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                  aria-label="Open Nightfall Ops live demo"
                >
                  View Live Demo
                </a>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
