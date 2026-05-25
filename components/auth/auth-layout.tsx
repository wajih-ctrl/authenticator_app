'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ThemeToggle } from '@/components/theme-toggle'

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  description: string
}

export function AuthLayout({
  children,
  title,
  description,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-svh w-full bg-background">
      {/* Left side - Form */}
      <div className="flex w-full flex-col lg:w-1/2">
        {/* Header */}
        <header className="flex items-center justify-between p-6 lg:p-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground">
              <svg
                className="h-5 w-5 text-background"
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
          <ThemeToggle />
        </header>

        {/* Form Content */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="flex flex-1 flex-col items-center justify-center px-6 pb-12 lg:px-8"
        >
          <div className="w-full max-w-[380px] space-y-8">
            <div className="space-y-2 text-center">
              <motion.h1
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="text-2xl font-semibold tracking-tight"
              >
                {title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 }}
                className="text-sm text-muted-foreground"
              >
                {description}
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              {children}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Right side - Visual */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative hidden w-1/2 overflow-hidden bg-foreground lg:block"
      >
        {/* Decorative elements */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-full w-full">
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
              backgroundSize: '60px 60px'
            }} />
            
            {/* Floating shapes */}
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/4 top-1/4 h-32 w-32 rounded-2xl bg-background/5"
            />
            <motion.div
              animate={{ 
                y: [0, 20, 0],
                rotate: [0, -5, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute right-1/4 top-1/3 h-24 w-24 rounded-full bg-background/5"
            />
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                x: [0, 10, 0]
              }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute bottom-1/4 left-1/3 h-40 w-40 rounded-3xl bg-background/5"
            />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between p-12">
          <div />
          
          <div className="space-y-6">
            <blockquote className="space-y-4">
              <p className="text-xl font-medium leading-relaxed text-background/90">
                {'"'}Secure authentication that just works. Built for developers who care about user experience.{'"'}
              </p>
              <footer className="text-sm text-background/60">
                Modern Authentication Platform
              </footer>
            </blockquote>
          </div>

          <div className="flex items-center gap-6 text-sm text-background/50">
            <Link href="#" className="transition-colors hover:text-background/70">Privacy</Link>
            <Link href="#" className="transition-colors hover:text-background/70">Terms</Link>
            <Link href="#" className="transition-colors hover:text-background/70">Help</Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
