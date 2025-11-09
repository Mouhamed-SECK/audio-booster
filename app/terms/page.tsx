import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service - Audio Booster',
  description: 'Terms of Service for Audio Booster audio editing tools. Read our terms and conditions for using our services.',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link href="/" className="text-blue-600 hover:text-blue-700 mb-6 inline-block">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: January 8, 2025</p>

        <div className="bg-white rounded-lg shadow p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              By accessing and using Audio Booster ("the Service"), you accept and agree to be bound by the terms
              and conditions of this agreement. If you do not agree to these terms, please do not use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Use of Service</h2>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Permitted Use</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              You may use the Service for lawful purposes only. The Service is provided free of charge for
              processing audio files including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Trimming silence from audio files</li>
              <li>Amplifying or reducing audio volume</li>
              <li>Normalizing audio levels</li>
              <li>Boosting volume with limiting</li>
              <li>Removing background noise</li>
              <li>Converting between audio formats</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">Prohibited Use</h3>
            <p className="text-gray-700 leading-relaxed mb-4">You agree NOT to:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Use the Service for any illegal purpose</li>
              <li>Process copyrighted material without proper authorization</li>
              <li>Attempt to reverse engineer, decompile, or hack the Service</li>
              <li>Use the Service to transmit malware, viruses, or harmful code</li>
              <li>Overload or attempt to disrupt the Service infrastructure</li>
              <li>Scrape, crawl, or systematically download content from the Service</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Your Content</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              You retain all rights to audio files you process through the Service. We do not claim any ownership
              of your content. All processing happens in your browser, and we never store your audio files.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Our Content</h3>
            <p className="text-gray-700 leading-relaxed">
              The Service, including its design, code, graphics, and compilation, is protected by copyright and
              other intellectual property laws. You may not copy, modify, distribute, or create derivative works
              without our explicit permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Disclaimer of Warranties</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR
              IMPLIED, INCLUDING BUT NOT LIMITED TO:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Warranties of merchantability or fitness for a particular purpose</li>
              <li>Warranties that the Service will be uninterrupted or error-free</li>
              <li>Warranties regarding the accuracy or reliability of results</li>
              <li>Warranties that defects will be corrected</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              You use the Service at your own risk. We recommend keeping backup copies of your original audio files.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed">
              IN NO EVENT SHALL AUDIO BOOSTER, ITS OFFICERS, DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE FOR ANY
              INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS
              OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
              <li>Your use or inability to use the Service</li>
              <li>Any unauthorized access to or alteration of your transmissions or data</li>
              <li>Any errors or omissions in any content or for any loss or damage incurred as a result of the use
                of any content posted, emailed, transmitted, or otherwise made available through the Service
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Indemnification</h2>
            <p className="text-gray-700 leading-relaxed">
              You agree to indemnify, defend, and hold harmless Audio Booster and its affiliates from any claims,
              liabilities, damages, losses, and expenses, including legal fees, arising out of or in any way
              connected with your use of the Service or violation of these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Service Modifications</h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify, suspend, or discontinue the Service (or any part thereof) at any time
              with or without notice. We shall not be liable to you or any third party for any modification,
              suspension, or discontinuation of the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">File Size Limitations</h2>
            <p className="text-gray-700 leading-relaxed">
              The Service has the following file size limitations to ensure optimal performance:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
              <li>Mobile devices: Maximum 50MB per file</li>
              <li>Desktop computers: Maximum 200MB per file</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              These limitations may change without notice. Files exceeding these limits will be rejected.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy</h2>
            <p className="text-gray-700 leading-relaxed">
              Your use of the Service is also governed by our{' '}
              <Link href="/privacy-policy" className="text-blue-600 hover:text-blue-700 underline">
                Privacy Policy
              </Link>
              . Please review our Privacy Policy to understand our practices.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Governing Law</h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms shall be governed by and construed in accordance with applicable laws, without regard to
              its conflict of law provisions. Any disputes arising from these Terms or your use of the Service shall
              be resolved in the appropriate courts.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify these Terms at any time. We will notify users of any material changes
              by posting the new Terms on this page and updating the "Last updated" date. Your continued use of the
              Service after such modifications constitutes your acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Severability</h2>
            <p className="text-gray-700 leading-relaxed">
              If any provision of these Terms is found to be unenforceable or invalid, that provision shall be
              limited or eliminated to the minimum extent necessary so that these Terms shall otherwise remain in
              full force and effect.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact</h2>
            <p className="text-gray-700 leading-relaxed">
              If you have any questions about these Terms, please visit our{' '}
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
