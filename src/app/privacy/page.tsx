import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import content from '@/data/content.json';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for our platform',
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto py-12 max-w-4xl">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Privacy Policy</CardTitle>
          <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none">
          <p>
            At {content.businessName}, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            We may collect information about you in a variety of ways, including:
          </p>
          <ul>
            <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, and other similar information that you voluntarily provide to us when you register an account or fill out a form.</li>
            <li><strong>Usage Data:</strong> Information about your IP address, browser type, operating system, and other technical details about your device and internet connection.</li>
            <li><strong>Cookies:</strong> We use cookies to enhance your experience, analyze site traffic, and personalize content.</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>
            We may use the information we collect in various ways, including to:
          </p>
          <ul>
            <li>Provide, operate, and maintain our website and services</li>
            <li>Improve, personalize, and expand our website and services</li>
            <li>Communicate with you, including sending promotional emails</li>
            <li>Process transactions and send related information</li>
            <li>Find and prevent fraud</li>
          </ul>

          <h2>3. Sharing Your Information</h2>
          <p>
            We do not sell, trade, or otherwise transfer your personal information to third parties unless we provide you advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, provided they agree to keep this information confidential.
          </p>

          <h2>4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect the security of your personal information. However, please understand that no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
          </p>

          <h2>5. Your Data Protection Rights</h2>
          <p>
            Depending on your location, you may have the following rights regarding your personal data:
          </p>
          <ul>
            <li>The right to access, update, or delete your personal information</li>
            <li>The right to rectification if the information is inaccurate</li>
            <li>The right to object to processing of your personal data</li>
            <li>The right to data portability</li>
            <li>The right to withdraw consent where applicable</li>
          </ul>

          <h2>6. Children&apos;s Privacy</h2>
          <p>
            Our service is not intended for individuals under the age of 13. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us immediately.
          </p>

          <h2>7. Changes to This Privacy Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. You are advised to review this Privacy Policy periodically for any changes.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy, please contact us at: privacy@{content.businessName.toLowerCase().replace(/\s/g, '')}.com
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
