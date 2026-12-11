import { features, trades, compares } from '../lib/data';
import { tutorials } from '../lib/tutorials';
import { getAllPosts } from '../lib/posts';

const base = 'https://subtradesoftware.com';
const img = (p) => `${base}${p}`;

const pageImages = {
  '': [img('/subtrade-foreman-using-app-jobsite.webp'), img('/subtrade-app-project-tools-home.webp'), img('/subtrade-worker-capturing-site-photo.webp')],
  '/construction-management-features': [img('/subtrade-worker-capturing-site-photo-wide.webp')],
  '/explore-the-app': [img('/subtrade-app-project-tools-home.webp'), img('/subtrade-app-construction-drawing-markup.webp')],
  '/construction-management-features/takeoff-and-estimating-software': [img('/subtrade-takeoff-software-wall-takeoff.webp'), img('/subtrade-estimate-markups.webp'), img('/subtrade-cost-library-item-quantity.webp')],
  '/construction-management-features/site-photos': [img('/subtrade-before-after-construction-photos.webp'), img('/subtrade-photo-markup-install-access-panel.webp'), img('/subtrade-gps-site-photos-worker.webp')],
  '/construction-management-features/change-order-management': [img('/subtrade-change-order-from-the-field.webp')],
  '/construction-management-features/daily-logs': [img('/subtrade-daily-log-foreman-end-of-day.webp')],
  '/construction-management-features/construction-crew-scheduling': [img('/subtrade-crew-scheduling-jobsite.webp')],
  '/construction-management-features/construction-gantt-chart-software': [
    img('/subtrade-schedule-gantt.webp'),
    img('/subtrade-schedule-baseline.webp'),
    img('/subtrade-schedule-master.webp'),
  ],
  '/construction-management-features/asset-management': [
    img('/subtrade-asset-management-register.webp'),
    img('/subtrade-deploy-equipment-to-site.webp'),
    img('/subtrade-asset-qr-labels-avery-sheet.webp'),
  ],
  '/time-tracking': [img('/subtrade-gps-time-tracking-clock-in.webp')],
  '/about': [img('/fabian-v-subtrade-cofounder.webp')],
};

export default function sitemap() {
  const staticPaths = [
    '', '/construction-management-features', '/explore-the-app', '/time-tracking', '/pricing-plans',
    '/compare', '/blog', '/about', '/construction-templates',
    '/construction-holdback-calculator',
    '/construction-retainage-calculator',
    '/construction-software-15min-demo', '/contact-us', '/how-to-tutorials',
    '/builders-night',
    '/the-ultimate-guide-to-choosing-subcontractor-management-software-for-efficient-project-oversight',
    '/terms-and-conditions', '/privacy-policy', '/fair-billing-policy',
  ];
  const featurePaths = features.map((f) => `/construction-management-features/${f.slug}`);
  const tradePaths = trades.map((t) => `/${t.slug}`);
  const comparePaths = compares.map((c) => `/compare/${c.slug}`);
  const tutorialPaths = tutorials.map((t) => `/tutorials/${t.slug}`);
  // Markdown blog posts add themselves — publishing never means editing this file.
  const postPaths = getAllPosts().map((p) => `/blog/${p.slug}`);
  return [...staticPaths, ...featurePaths, ...tradePaths, ...comparePaths, ...tutorialPaths, ...postPaths].map((p) => ({
    url: p === '' ? `${base}/` : `${base}${p}/`,
    changeFrequency: 'weekly',
    priority: p === '' ? 1 : 0.8,
    ...(pageImages[p] ? { images: pageImages[p] } : {}),
  }));
}
