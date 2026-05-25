'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { ArrowRight, Shield, Zap, Lock, Check } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Built on Supabase Auth with row-level security and encryption at rest.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized for Next.js 15 with edge runtime and streaming.',
  },
  {
    icon: Lock,
    title: 'OAuth Ready',
    description: 'Google and GitHub OAuth configured out of the box.',
  },
]

const benefits = [
  'Email and password authentication',
  'Social login with Google & GitHub',
  'Password reset flow',
  'Email verification',
  'Protected routes',
  'Dark mode support',
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground">
              <svg
                className="h-4.5 w-4.5 text-background"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <span className="text-lg font-semibold tracking-tight">AuthKit</span>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
              <Link href="/login">Log in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/signup">
                Get Started
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  Production-ready authentication
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-8 text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
              >
                Authentication that just works
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-balance text-lg text-muted-foreground md:text-xl"
              >
                A complete auth solution built with Next.js 15, Supabase, and shadcn/ui. 
                Secure, fast, and ready for production.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
              >
                <Button size="lg" className="h-12 px-8 text-base" asChild>
                  <Link href="/signup">
                    Start for free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base border-border/60" asChild>
                  <Link href="/login">
                    Sign in to your account
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-border/40 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-2xl text-center"
            >
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Everything you need
              </h2>
              <p className="mt-4 text-muted-foreground">
                Built with modern best practices and security in mind.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group rounded-2xl border border-border/60 bg-card p-6 transition-colors hover:border-border"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary">
                    <feature.icon className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="border-t border-border/40 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Built for developers, loved by users
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Focus on building your product while we handle authentication. 
                  Every feature you need, none that you don&apos;t.
                </p>
                <ul className="mt-8 space-y-3">
                  {benefits.map((benefit, index) => (
                    <motion.li
                      key={benefit}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center gap-3 text-sm"
                    >
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground">
                        <Check className="h-3 w-3 text-background" />
                      </div>
                      {benefit}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative rounded-2xl border border-border/60 bg-foreground p-8 lg:p-12"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-background/10" />
                    <div className="space-y-1.5">
                      <div className="h-3 w-24 rounded bg-background/20" />
                      <div className="h-2 w-32 rounded bg-background/10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-10 w-full rounded-lg bg-background/10" />
                    <div className="h-10 w-full rounded-lg bg-background/10" />
                  </div>
                  <div className="h-10 w-full rounded-lg bg-background/20" />
                  <div className="flex items-center justify-center gap-2 pt-2 text-sm text-background/50">
                    <span className="h-px w-12 bg-background/20" />
                    <span>or</span>
                    <span className="h-px w-12 bg-background/20" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-10 rounded-lg bg-background/10" />
                    <div className="h-10 rounded-lg bg-background/10" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border/40 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl bg-foreground p-8 text-center md:p-16"
            >
              <h2 className="text-2xl font-semibold text-background md:text-3xl">
                Ready to get started?
              </h2>
              <p className="mt-3 text-background/70 md:text-lg">
                Create your free account and start building today.
              </p>
              <Button size="lg" variant="secondary" className="mt-8 h-12 px-8" asChild>
                <Link href="/signup">
                  Create free account
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
          <p>Built with Next.js, Supabase, and shadcn/ui</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="transition-colors hover:text-foreground">Privacy</Link>
            <Link href="#" className="transition-colors hover:text-foreground">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
