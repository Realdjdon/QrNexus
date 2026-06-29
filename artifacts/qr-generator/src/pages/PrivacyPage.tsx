import { RootLayout } from '@/components/layout/RootLayout';
import { useSeo } from '@/hooks/useSeo';

export function PrivacyPage() {
  useSeo({
    title: 'Privacy Policy | NexusQR',
    description: 'Read our privacy policy to understand how we protect your data.'
  });

  return (
    <RootLayout>
      <div className="pt-24 pb-24 px-4 container mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h2>1. Introduction</h2>
          <p>
            At NexusQR, we take your privacy seriously. This policy describes what information we collect, how it is used, and what control you have over it. Because we process QR codes on the client-side, we inherently collect very little data.
          </p>

          <h2>2. Data Collection and Usage</h2>
          <p>
            <strong>QR Code Data:</strong> All data entered into the QR code generator (URLs, contact info, text, etc.) is processed locally in your web browser. We do not transmit this data to our servers, nor do we store it in a database.
          </p>
          <p>
            <strong>Analytics:</strong> We may use privacy-friendly analytics tools to track general website usage (e.g., page views, referring sites) to help us improve the service. This data is aggregated and anonymized.
          </p>

          <h2>3. Cookies and Local Storage</h2>
          <p>
            We use local storage within your browser to save your theme preferences (light/dark mode) and certain generator settings for your convenience. We do not use tracking cookies for targeted advertising.
          </p>

          <h2>4. Third-Party Services</h2>
          <p>
            We use certain third-party services to host our website and deliver fonts. These services may collect IP addresses and standard web log information as part of their normal operations.
          </p>

          <h2>5. Your Rights</h2>
          <p>
            Because we do not store your personal information on our servers, there is no account to delete or personal data to request. You are in full control of the data you input into our application, as it remains on your device.
          </p>

          <h2>6. Changes to this Policy</h2>
          <p>
            We may update this privacy policy from time to time. Any changes will be reflected on this page with an updated revision date.
          </p>
          
          <h2>7. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@nexusqr.com">privacy@nexusqr.com</a>.
          </p>
        </div>
      </div>
    </RootLayout>
  );
}
