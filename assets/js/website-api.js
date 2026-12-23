/**
 * DSYNZ — Public website CMS API (portal.dsynz.com)
 * Work projects, work gallery images, and testimonials.
 */
import { SITE_PORTAL } from './site-config.js';

const FETCH_TIMEOUT_MS = 12000;
const WORK_VISUALS = ['deep', 'indigo', 'plum', 'violet'];

function unwrapList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  return fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    signal: controller.signal,
  }).finally(() => window.clearTimeout(timer));
}

function shortCategory(label = '') {
  const text = String(label).trim();
  if (!text) return '';
  if (text.length <= 28) return text;
  const cut = text.slice(0, 28);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 12 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function flexFromRatio(ratio) {
  if (ratio === '4:5') return 1.2;
  if (ratio === '1:1') return 1;
  if (ratio === '16:9') return 0.88;
  return 1;
}

export function mapPortalWorkProject(project, index = 0) {
  const id = String(project?.id || '').trim();
  const title = String(project?.title || '').trim();
  const category = String(project?.category_label || project?.category || '').trim();
  const image = String(project?.image_url || '').trim();
  const services = Array.isArray(project?.services)
    ? project.services.map((name) => String(name || '').trim()).filter(Boolean)
    : [];

  return {
    id,
    projectType: category,
    previewProjectType: shortCategory(category),
    title,
    challenge: String(project?.challenge || '').trim(),
    created: String(project?.what_we_created || '').trim(),
    value: String(project?.business_value || '').trim(),
    services,
    tags: [],
    visual: WORK_VISUALS[index % WORK_VISUALS.length],
    screenshot: image,
    screenshots: [],
  };
}

export function mapPortalWorkImage(image, index = 0) {
  const src = String(image?.url || '').trim();
  const ratio = String(image?.aspect_ratio || '').trim();
  return {
    id: String(image?.id || `${image?.row_id || 'img'}-${index}`),
    rowId: String(image?.row_id || ''),
    column: index % 3,
    flex: flexFromRatio(ratio),
    aspectRatio: ratio,
    src,
    alt: String(image?.alt || '').trim() || 'DSYNZ project visual',
  };
}

export function mapPortalTestimonial(item) {
  const name = String(item?.author_name || '').trim();
  const company = String(item?.company_name || '').trim();
  const role = String(item?.designation || '').trim();
  const location = String(item?.location || '').trim();
  const quote = String(item?.content || '').trim();
  const image = String(item?.photo_url || '').trim();

  return {
    id: String(item?.id || '').trim(),
    quote,
    name,
    role,
    company,
    location,
    image,
    imageAlt: name
      ? `Testimonial from ${name}${role ? `, ${role}` : ''}${company ? ` at ${company}` : ''}`
      : 'Client testimonial',
  };
}

export async function fetchPublishedWork() {
  const response = await fetchWithTimeout(SITE_PORTAL.publicWorkUrl);
  if (!response.ok) throw new Error(`Work list failed (${response.status})`);
  return unwrapList(await response.json())
    .map(mapPortalWorkProject)
    .filter((card) => card.id && card.title);
}

export async function fetchPublishedWorkImages() {
  const response = await fetchWithTimeout(SITE_PORTAL.publicWorkImagesUrl);
  if (!response.ok) throw new Error(`Work images failed (${response.status})`);
  return unwrapList(await response.json())
    .map(mapPortalWorkImage)
    .filter((image) => image.src);
}

export async function fetchPublishedTestimonials() {
  const response = await fetchWithTimeout(SITE_PORTAL.publicTestimonialsUrl);
  if (!response.ok) throw new Error(`Testimonials failed (${response.status})`);
  return unwrapList(await response.json())
    .map(mapPortalTestimonial)
    .filter((item) => item.id && item.quote && item.name);
}

export async function fetchPublishedWebsite() {
  const response = await fetchWithTimeout(SITE_PORTAL.publicWebsiteUrl);
  if (!response.ok) throw new Error(`Website content failed (${response.status})`);
  const payload = await response.json();
  return {
    work: unwrapList(payload?.work).map(mapPortalWorkProject).filter((card) => card.id && card.title),
    workImages: unwrapList(payload?.work_images)
      .map(mapPortalWorkImage)
      .filter((image) => image.src),
    testimonials: unwrapList(payload?.testimonials)
      .map(mapPortalTestimonial)
      .filter((item) => item.id && item.quote && item.name),
  };
}
