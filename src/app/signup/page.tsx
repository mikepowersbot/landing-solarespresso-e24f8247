'use client';

import { useRouter } from 'next/navigation';
import AuthForm from '@/components/auth-form';
import content from '@/data/content.json';
import { ThemeToggle } from '@/components/theme-toggle';

export default function SignupPage() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--primary)' }}>
          {content.businessName}
        </h1>
        <p className="text-muted-foreground">{content.tagline}</p>
      </div>
      <AuthForm mode="signup" onSuccess={handleSuccess} />
    </div>
  );
}
