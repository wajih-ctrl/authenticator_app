import { AuthLayout } from '@/components/auth/auth-layout'
import { SignupForm } from '@/components/auth/signup-form'

export const metadata = {
  title: 'Sign Up | AuthKit',
  description: 'Create a new account',
}

export default function SignupPage() {
  return (
    <AuthLayout
      title="Create an account"
      description="Get started with your free account today"
    >
      <SignupForm />
    </AuthLayout>
  )
}
