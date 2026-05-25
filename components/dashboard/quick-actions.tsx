'use client'

import { motion } from 'framer-motion'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Shield, Key, Smartphone, ChevronRight } from 'lucide-react'
import Link from 'next/link'

const securityItems = [
  {
    title: 'Two-Factor Authentication',
    description: 'Add extra security',
    icon: Smartphone,
    enabled: false,
  },
  {
    title: 'Change Password',
    description: 'Last changed 30 days ago',
    icon: Key,
    enabled: true,
  },
  {
    title: 'Active Sessions',
    description: '2 devices logged in',
    icon: Shield,
    enabled: true,
  },
]

export function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
    >
      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="text-base font-medium">Security</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {securityItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
              >
                <Button
                  variant="ghost"
                  className="h-auto w-full justify-between px-3 py-3 hover:bg-secondary"
                  asChild
                >
                  <Link href="#">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
