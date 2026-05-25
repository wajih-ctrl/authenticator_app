import { Suspense } from 'react'
import { AuthLayout } from '@/components/auth/auth-layout'
import { VerifyEmailForm } from '@/components/auth/verify-email-form'

export const metadata = {
  title: 'Verify Email | AuthKit',
  description: 'Verify your email address',
}

export default function VerifyEmailPage() {
  return (
    <AuthLayout
      title="Verify your email"
      description="Enter the verification code sent to your email"
    >
      <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-muted" />}>
        <VerifyEmailForm />
      </Suspense>
    </AuthLayout>
  )
}
