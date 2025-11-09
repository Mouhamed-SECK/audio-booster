import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy - Audio Booster',
  description: 'Privacy Policy for Audio Booster audio editing tools. Learn how we handle your data and protect your privacy.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link href="/" className="text-blue-600 hover:text-blue-700 mb-6 inline-block">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: January 8, 2025</p>

        <div className="bg-white rounded-lg shadow p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
            <p className="text-gray-700 leading-relaxed">
              Audio Booster ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy
              explains how we handle information when you use our online audio processing tools.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Collection and Processing</h2>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Audio Files</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>We do not collect, store, or upload your audio files.</strong> All audio processing happens
              entirely in your web browser using client-side JavaScript and WebAssembly technologies. Your audio
              files never leave your device and are not transmitted to our servers or any third-party servers.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Analytics Data</h3>
            <p className="text-gray-700 leading-relaxed">
              We use Google Analytics to collect anonymous usage statistics, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
              <li>Pages visited</li>
              <li>Browser type and version</li>
              <li>Device type (desktop/mobile)</li>
              <li>Geographic location (country/city level)</li>
              <li>Time spent on pages</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              This data is anonymous and helps us improve our services. No personally identifiable information is
              collected.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies</h2>
            <p className="text-gray-700 leading-relaxed">
              We use cookies for:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
              <li><strong>Google Analytics:</strong> To track anonymous usage statistics</li>
              <li><strong>Google AdSense:</strong> To serve relevant advertisements</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              You can disable cookies in your browser settings, though this may affect site functionality.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Third-Party Services</h2>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Google Analytics</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use Google Analytics 4 to understand how visitors use our site. Google Analytics collects
              information anonymously and reports website trends without identifying individual visitors.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Google AdSense</h3>
            <p className="text-gray-700 leading-relaxed">
              We use Google AdSense to display advertisements on our website. Google may use cookies to serve ads
              based on your prior visits to our website or other websites. You can opt out of personalized
              advertising by visiting Google's{' '}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 underline"
              >
                Ads Settings
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
            <p className="text-gray-700 leading-relaxed">
              Since we do not collect or store your audio files, there is no risk of your audio content being
              compromised through our service. All processing happens locally on your device using secure,
              open-source technologies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
            <p className="text-gray-700 leading-relaxed">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
              <li>Disable cookies in your browser</li>
              <li>Opt out of Google Analytics tracking</li>
              <li>Opt out of personalized advertising</li>
              <li>Request information about data we collect (analytics only)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Children's Privacy</h2>
            <p className="text-gray-700 leading-relaxed">
              Our services are not directed to children under 13. We do not knowingly collect personal information
              from children under 13. If you are a parent or guardian and believe your child has provided us with
              personal information, please contact us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Policy</h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the
              new Privacy Policy on this page and updating the "Last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-700 leading-relaxed">
              If you have any questions about this Privacy Policy, please visit our{' '}
              <Link href="/" className="text-blue-600 hover:text-blue-700 underline">
                homepage
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
