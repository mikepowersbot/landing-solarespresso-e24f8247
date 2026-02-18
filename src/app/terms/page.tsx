import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import content from '@/data/content.json';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for using our platform',
};

export default function TermsPage() {
  return (
    <div className="container mx-auto py-12 max-w-4xl">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Terms of Service</CardTitle>
          <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none">
          <p>
            Welcome to {content.businessName}. These Terms of Service govern your use of our website and services. By accessing or using our service, you agree to be bound by these terms.
          </p>

          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using this service, you accept and agree to be bound by the terms and conditions of this agreement. If you do not agree to these Terms of Service, you must not access or use the service.
          </p>

          <h2>2. Description of Service</h2>
          <p>
            {content.businessName} provides a platform that allows users to {content.description.slice(0, 100)}... Our service may include various features, functionalities, and content that may be updated from time to time.
          </p>

          <h2>3. User Responsibilities</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. You agree to provide accurate and complete information when creating an account and to update such information as needed.
          </p>

          <h2>4. Acceptable Use</h2>
          <p>
            You agree not to use our service for any unlawful purpose or in any way that could damage, disable, overburden, or impair our servers or networks. You must not attempt to gain unauthorized access to any part of the service.
          </p>

          <h2>5. Intellectual Property</h2>
          <p>
            The service and its original content, features, and functionality are owned by {content.businessName} and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
          </p>

          <h2>6. Termination</h2>
          <p>
            We may terminate or suspend your account and access to the service immediately, without prior notice or liability, for any reason including, but not limited to, a breach of these Terms of Service.
          </p>

          <h2>7. Limitation of Liability</h2>
          <p>
            In no event shall {content.businessName}, its directors, employees, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, or goodwill, arising out of or in connection with your use of the service.
          </p>

          <h2>8. Changes to Terms</h2>
          <p>
            We reserve the right to modify or replace these Terms of Service at any time. It is your responsibility to review these Terms of Service periodically for changes. Your continued use of the service following the posting of any changes constitutes acceptance of those changes.
          </p>

          <h2>9. Contact Information</h2>
          <p>
            If you have any questions about these Terms of Service, please contact us at {content.businessName.toLowerCase().replace(/\s/g, '')}@example.com.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
