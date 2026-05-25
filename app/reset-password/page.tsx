import { AuthLayout } from '@/components/auth/auth-layout'
import { ResetPasswordForm } from '@/components/auth/reset-password-form'

export const metadata = {
  title: 'Reset Password | AuthKit',
  description: 'Create a new password',
}

export default function ResetPasswordPage() {
  return (
    <AuthLayout
      title="Reset your password"
      description="Enter your new password below"
    >
      <ResetPasswordForm />
    </AuthLayout>
  )
}
