import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Camera, Lock, Mail, ShieldCheck, Wifi } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { personalInfo } from "@/data/portfolio";
import { absoluteUrl } from "@/lib/site";
import { getBreadcrumbSchema } from "@/lib/structured-data";

const PAGE_PATH = "/products/ppt-remote-and-mouse/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy — PPT Remote and Mouse",
  description:
    "Privacy Policy for PPT Remote and Mouse (Android & Windows). Works 100% offline over local Wi-Fi or Bluetooth, collects or shares no personal data, and uses the camera strictly on-device to scan your local PC QR code.",
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title: "Privacy Policy — PPT Remote and Mouse | Ali Haider",
    description:
      "PPT Remote and Mouse works offline over local Wi-Fi/Bluetooth, collects no personal data, and uses the camera only on-device to scan the local PC pairing QR code.",
    url: absoluteUrl(PAGE_PATH),
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PptRemotePrivacyPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "PPT Remote and Mouse", path: "/products/ppt-remote-and-mouse" },
    { name: "Privacy Policy", path: PAGE_PATH },
  ]);

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy — PPT Remote and Mouse",
    url: absoluteUrl(PAGE_PATH),
    description:
      "Privacy Policy for PPT Remote and Mouse stating offline operation, zero personal data collection, and on-device-only camera QR scanning.",
    dateModified: "2026-12-04",
    publisher: {
      "@type": "Person",
      name: personalInfo.name,
      url: absoluteUrl("/"),
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, webPageSchema]),
        }}
      />

      <Navbar />

      <main
        id="main-content"
        className="relative flex-1 py-10 lg:py-16 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-ambient opacity-60"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-label text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-teal-300 transition-colors">
              Portfolio
            </Link>
            <span>/</span>
            <Link
              href="/products"
              className="hover:text-teal-300 transition-colors"
            >
              Products
            </Link>
            <span>/</span>
            <a
              href="/products/ppt-remote-and-mouse"
              className="hover:text-teal-300 transition-colors"
            >
              PPT Remote &amp; Mouse
            </a>
            <span>/</span>
            <span className="text-white font-medium">Privacy Policy</span>
          </nav>

          {/* Header */}
          <header className="space-y-3 border-b border-white/[0.08] pb-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-500/10 px-3 py-1 font-label text-xs text-teal-300">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>100% Offline · Zero Data Collection</span>
            </div>
            <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Privacy Policy — PPT Remote and Mouse
            </h1>
            <p className="font-body text-sm text-slate-400">
              Effective Date: December 4, 2026 &middot; Developer:{" "}
              {personalInfo.name}
            </p>
          </header>

          {/* Quick Summary Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-4 space-y-1.5">
              <Wifi className="w-4 h-4 text-teal-400" aria-hidden="true" />
              <h2 className="font-headline text-sm font-semibold text-white">
                Works Completely Offline
              </h2>
              <p className="font-body text-xs text-slate-400 leading-relaxed">
                Connects directly between your Android phone and Windows PC over
                local Wi-Fi or Bluetooth — no cloud servers.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-4 space-y-1.5">
              <Lock className="w-4 h-4 text-blue-400" aria-hidden="true" />
              <h2 className="font-headline text-sm font-semibold text-white">
                No Personal Data Collected
              </h2>
              <p className="font-body text-xs text-slate-400 leading-relaxed">
                Zero accounts, zero analytics, zero ads, and zero personal data
                collected, stored, or shared with third parties.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-4 space-y-1.5">
              <Camera className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <h2 className="font-headline text-sm font-semibold text-white">
                On-Device QR Scanning Only
              </h2>
              <p className="font-body text-xs text-slate-400 leading-relaxed">
                Camera access is used solely on-device to scan your local PC
                pairing QR code and is never saved or transmitted.
              </p>
            </div>
          </div>

          {/* Policy Body */}
          <article className="rounded-2xl border border-white/10 bg-[#0B1222] p-6 sm:p-8 space-y-6 font-body text-sm sm:text-[15px] leading-relaxed text-slate-300 card-rim">
            <section className="space-y-2">
              <h2 className="font-headline text-lg font-semibold text-white">
                1. Overview
              </h2>
              <p>
                <strong>PPT Remote and Mouse</strong> (including the Android
                mobile application and the Windows PC Companion) is an
                offline-first utility designed to control Microsoft PowerPoint,
                presentations, mouse/keyboard input, and local file transfers
                between your own devices. Your privacy is built into the
                architecture: the app operates solely on your local Wi-Fi
                network or direct Bluetooth connection without requiring an
                internet connection or external servers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-headline text-lg font-semibold text-white">
                2. Data Collection &amp; Sharing
              </h2>
              <p>
                We do <strong>not</strong> collect, store, log, sell, or share
                any personal information or device data. Specifically:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
                <li>No user accounts, sign-in, or personal profiles are required.</li>
                <li>No analytics, crash-reporting trackers, or advertising SDKs are included.</li>
                <li>No keystrokes, mouse movements, presentation slides, speaker notes, or transferred files ever leave your local network.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-headline text-lg font-semibold text-white">
                3. Device Permissions &amp; How They Are Used
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-slate-300">
                <li>
                  <strong className="text-white">Camera Permission:</strong>{" "}
                  Used strictly on-device when you tap QR pairing to scan the
                  local connection QR code displayed by your Windows PC
                  Companion. Camera frames are processed locally in real time
                  and are never recorded, stored, or sent off your device.
                </li>
                <li>
                  <strong className="text-white">Local Wi-Fi / Network Access:</strong>{" "}
                  Used exclusively for peer-to-peer discovery and low-latency
                  control/file transfer between your phone and your Windows PC
                  on the same local network or mobile hotspot.
                </li>
                <li>
                  <strong className="text-white">Bluetooth Permission:</strong>{" "}
                  Used solely to establish an offline Bluetooth Classic
                  (RFCOMM/SPP) link with your paired Windows PC when Wi-Fi is
                  unavailable.
                </li>
                <li>
                  <strong className="text-white">Files / Storage Access:</strong>{" "}
                  Used only when you explicitly initiate a two-way local Wi-Fi
                  file transfer between your Android device and your own PC.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-headline text-lg font-semibold text-white">
                4. Third-Party Services
              </h2>
              <p>
                The PPT Remote and Mouse application does not integrate any
                third-party data processors, ad networks, or cloud storage
                providers. If you voluntarily open external links (such as
                downloading updates from GitHub Releases), those websites are
                governed by their own privacy policies.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-headline text-lg font-semibold text-white">
                5. Children&apos;s Privacy
              </h2>
              <p>
                Because PPT Remote and Mouse collects no personal data from any
                user, it does not knowingly collect personal information from
                children under the age of 13.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-headline text-lg font-semibold text-white">
                6. Changes to This Policy &amp; Contact
              </h2>
              <p>
                If this Privacy Policy is ever updated, the revised version and
                effective date will be posted on this page. For any questions
                regarding privacy or security, please contact{" "}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-teal-300 hover:underline inline-flex items-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{personalInfo.email}</span>
                </a>
                .
              </p>
            </section>
          </article>

          {/* Back Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <a
              href="/products/ppt-remote-and-mouse"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-4 py-2.5 font-body text-sm font-medium text-slate-100 hover:border-teal-400/40 hover:text-teal-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to PPT Remote &amp; Mouse</span>
            </a>
            <Link
              href="/products"
              className="font-body text-sm text-slate-400 hover:text-teal-300 transition-colors"
            >
              View all products &rarr;
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
