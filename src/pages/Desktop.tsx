import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Download, Pencil, Copy, LayoutGrid, Combine, Images, Play, Star, Crop,
  Scissors, Layers, User, Users, ScanLine, FileText, Info, Clock, Activity, Type, Globe,
  Sparkles, Zap, Wrench, ShieldCheck,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useConverterStore } from '@/store/useConverterStore';
import SEO, { softwareAppSchema, faqPageSchema, breadcrumbSchema } from '@/components/SEO';
import { useDownloadCount } from '@/hooks/useDownloadCount';
import { trackDesktopDownload } from '@/lib/gtag';

const DOWNLOAD_URL =
  'https://github.com/Kwin985/PixConvert-Releases/releases/download/v0.1.1/PixConvert_0.1.1_x64-setup.exe';
const BASE_URL = 'https://pixconvert.cn';

const TOOL_ICONS = [
  Pencil, Copy, LayoutGrid, Combine, Images, Play, Star, Crop, Scissors, Layers,
  User, Users, ScanLine, FileText, Info, Clock, Activity, Type,
];

interface NamedItem { name: string; desc: string }
interface QA { q: string; a: string }
interface TT { title: string; desc: string }
interface ReleaseGroup { title: string; items: string[] }

const RELEASE_ICONS = [Sparkles, Zap, Wrench, ShieldCheck];

export default function Desktop() {
  const isDark = useConverterStore((s) => s.isDark);
  const { t } = useTranslation();

  const badge = t('desktopPage.badge');
  const title = t('desktopPage.title');
  const subtitle = t('desktopPage.subtitle');
  const description = t('desktopPage.description');
  const downloadBtn = t('desktopPage.downloadBtn');
  const free = t('desktopPage.free');
  const version = t('desktopPage.version');
  const size = t('desktopPage.size');
  const platform = t('desktopPage.platform');
  const whyTitle = t('desktopPage.whyTitle');
  const why = (t('desktopPage.why', { returnObjects: true }) as unknown as TT[]) || [];
  const toolboxTitle = t('desktopPage.toolboxTitle');
  const toolboxDesc = t('desktopPage.toolboxDesc');
  const tools = (t('desktopPage.tools', { returnObjects: true }) as unknown as NamedItem[]) || [];
  const convertTitle = t('desktopPage.convertTitle');
  const convertFeatures = (t('desktopPage.convertFeatures', { returnObjects: true }) as unknown as TT[]) || [];
  const usageTitle = t('desktopPage.usageTitle');
  const usage = (t('desktopPage.usage', { returnObjects: true }) as unknown as NamedItem[]) || [];
  const faqTitle = t('desktopPage.faqTitle');
  const faq = (t('desktopPage.faq', { returnObjects: true }) as unknown as QA[]) || [];
  const webCta = t('desktopPage.webCta');
  const downloadCount = useDownloadCount();
  const releaseTitle = t('desktopPage.releaseTitle');
  const releaseVersion = t('desktopPage.releaseVersion');
  const releaseGroups = (t('desktopPage.releaseGroups', { returnObjects: true }) as unknown as ReleaseGroup[]) || [];

  const heading = isDark ? 'text-white' : 'text-gray-900';
  const body = isDark ? 'text-gray-400' : 'text-gray-600';
  const card = isDark ? 'bg-surface-2 border-surface-3' : 'bg-white border-light-border';
  const iconBg = isDark ? 'bg-neon/10 text-neon' : 'bg-neon/10 text-neon-dark';

  const structuredData = [
    softwareAppSchema('PixConvert Desktop', 'Free Windows desktop image converter with an 18-in-1 photo toolbox: batch rename, smart cutout, ID photos, document scan, OCR and more. Offline, private, no uploads.', 'Windows 10/11'),
    faqPageSchema(faq),
    breadcrumbSchema([
      { name: 'PixConvert', url: `${BASE_URL}/` },
      { name: 'Desktop App', url: `${BASE_URL}/desktop` },
    ]),
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title={`${title} - Free & Offline Image Converter | PixConvert`}
        description={description}
        path="/desktop"
        structuredData={structuredData}
      />

      {/* Hero */}
      <section className="pt-14 pb-10 container max-w-4xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${iconBg}`}>
            {badge} · {free}
          </span>
          <h1 className={`text-3xl md:text-4xl font-bold mb-4 ${heading}`}>{title}</h1>
          <p className={`text-base md:text-lg mb-8 ${body}`}>{subtitle}</p>
          <a
            href={DOWNLOAD_URL}
            download
            onClick={() => trackDesktopDownload('desktop-hero')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-neon text-surface-0 font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-neon/25"
          >
            <Download className="w-5 h-5" />
            {downloadBtn}
          </a>
          <div className={`mt-4 flex items-center justify-center gap-4 text-xs ${body}`}>
            <span>{version}</span>
            <span className="w-1 h-1 rounded-full bg-current" />
            <span>{size}</span>
            <span className="w-1 h-1 rounded-full bg-current" />
            <span>{platform}</span>
            {downloadCount !== null && (
              <>
                <span className="w-1 h-1 rounded-full bg-current" />
                <span>{t('desktop.downloadCount', { count: downloadCount.toLocaleString() })}</span>
              </>
            )}
          </div>
          <p className={`mt-4 text-sm ${body}`}>{description}</p>
        </motion.div>
      </section>

      {/* What's new */}
      {releaseGroups.length > 0 && (
        <section className="py-10 container max-w-5xl mx-auto px-4">
          <h2 className={`text-2xl font-bold text-center ${heading}`}>{releaseTitle}</h2>
          <p className={`text-sm text-center mt-2 mb-8 ${body}`}>{releaseVersion}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {releaseGroups.map((group, i) => {
              const Icon = RELEASE_ICONS[i % RELEASE_ICONS.length];
              return (
                <div key={group.title} className={`rounded-xl p-5 border ${card}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className={`font-semibold ${heading}`}>{group.title}</h3>
                  </div>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className={`flex gap-2 text-sm leading-relaxed ${body}`}>
                        <span className="text-neon mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Why desktop */}
      <section className="py-10 container max-w-5xl mx-auto px-4">
        <h2 className={`text-2xl font-bold mb-6 text-center ${heading}`}>{whyTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {why.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-xl p-5 border ${card}`}
            >
              <h3 className={`font-semibold mb-1.5 ${heading}`}>{w.title}</h3>
              <p className={`text-sm leading-relaxed ${body}`}>{w.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Toolbox */}
      <section className="py-10 container max-w-5xl mx-auto px-4">
        <h2 className={`text-2xl font-bold mb-2 text-center ${heading}`}>{toolboxTitle}</h2>
        <p className={`text-sm text-center mb-8 ${body}`}>{toolboxDesc}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {tools.map((tool, i) => {
            const Icon = TOOL_ICONS[i % TOOL_ICONS.length];
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.05 }}
                className={`rounded-xl p-4 border ${card}`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2.5 ${iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className={`font-semibold text-sm mb-1 ${heading}`}>{tool.name}</h3>
                <p className={`text-xs leading-relaxed ${body}`}>{tool.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Conversion features */}
      <section className="py-10 container max-w-5xl mx-auto px-4">
        <h2 className={`text-2xl font-bold mb-6 text-center ${heading}`}>{convertTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {convertFeatures.map((f) => (
            <div key={f.title} className={`rounded-xl p-4 border ${card}`}>
              <h3 className={`font-semibold text-sm mb-1 ${heading}`}>{f.title}</h3>
              <p className={`text-xs leading-relaxed ${body}`}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Usage steps */}
      <section className="py-10 container max-w-3xl mx-auto px-4">
        <h2 className={`text-2xl font-bold mb-6 text-center ${heading}`}>{usageTitle}</h2>
        <ol className="space-y-4">
          {usage.map((s, idx) => (
            <li key={s.name} className={`flex gap-4 rounded-xl p-4 border ${card}`}>
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-neon text-surface-0 font-bold text-sm flex items-center justify-center">
                {idx + 1}
              </span>
              <div>
                <h3 className={`font-semibold text-sm mb-1 ${heading}`}>{s.name}</h3>
                <p className={`text-xs leading-relaxed ${body}`}>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="py-10 container max-w-3xl mx-auto px-4">
        <h2 className={`text-2xl font-bold mb-6 text-center ${heading}`}>{faqTitle}</h2>
        <div className="space-y-3">
          {faq.map((f) => (
            <details key={f.q} className={`rounded-xl border p-4 ${card}`}>
              <summary className={`font-semibold text-sm cursor-pointer ${heading}`}>{f.q}</summary>
              <p className={`mt-2 text-sm leading-relaxed ${body}`}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 container max-w-3xl mx-auto px-4 text-center">
        <a
          href={DOWNLOAD_URL}
          download
          onClick={() => trackDesktopDownload('desktop-cta')}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-neon text-surface-0 font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-neon/25"
        >
          <Download className="w-5 h-5" />
          {downloadBtn}
        </a>
        <div className={`mt-6 text-sm ${body}`}>
          <Globe className="w-4 h-4 inline mr-1.5 -mt-0.5" />
          <Link to="/" className="underline underline-offset-2 hover:text-neon">{webCta}</Link>
        </div>
      </section>
    </div>
  );
}
