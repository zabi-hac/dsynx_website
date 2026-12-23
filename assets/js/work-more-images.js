/**
 * DSYNZ — Work explore mosaic (3 columns)
 * Images: assets/images/more_work/
 */
const MORE_WORK_DIR = 'assets/images/more_work';

const MORE_WORK_FILES = [
  'armas_profile_01_4x5.webp',
  'devlabz_01_1x1.webp',
  'devlabz_02_4x5.webp',
  'eins_01_16x9.webp',
  'enjoytrip_01_16x9.webp',
  'enjoytrip_02_16x9.webp',
  'hadyatee_01_1x1.webp',
  'hbody_01_1x1.webp',
  'mahall_pms_01_16x9.webp',
  'mahall_pms_02_16x9.webp',
  'mahall_pms_03_16x9.webp',
  'ota_business_plan_01_4x5.webp',
  'other_cic_01_1x1.webp',
  'other_cic_02_1x1.webp',
  'other_cic_03_16x9.webp',
  'prompt_perfect_01_4x5.webp',
  'prompt_perfect_02_4x5.webp',
  'prompt_perfect_03_4x5.webp',
  'rahalah_01_16x9.webp',
  'rootsndreams_01_16x9.webp',
  'sayyaratee_01_1x1.webp',
  'teamsprint_01_16x9.webp',
  'teamsprint_02_16x9.webp',
  'teamsprint_03_4x5.webp',
];

const ALT_LABELS = {
  armas_profile: 'Armas — Company Profile',
  devlabz: 'Devlabz — Business Plan & Branding',
  eins: 'Eins — business website',
  enjoytrip: 'EnjoyTrip — Product Conceptualization',
  hadyatee: 'Hadyatee — Loyalty Program Design',
  hbody: 'Heavenly Body — Brand Design',
  mahall_pms: 'Mahall — Community Management System',
  ota_business_plan: 'OTA — Business Plan & Product Feasibility',
  other_cic: 'CIC — Program/Event Branding',
  prompt_perfect: 'Prompt Perfect — AI Bot Game to Learn Prompting',
  rahalah: 'Rahalah — Travel Agency Profile',
  rootsndreams: 'Roots N Dreams — Business Study & Branding',
  sayyaratee: 'Sayyaratee — Branding & Packaging',
  teamsprint: 'TeamSprint — Web App for Team Building',
};

function altFromFile(file) {
  const key = Object.keys(ALT_LABELS).find((label) => file.startsWith(label));
  return ALT_LABELS[key] || 'DSYNZ project visual';
}

function flexFromFile(file) {
  if (file.includes('_4x5')) return 1.2;
  if (file.includes('_1x1')) return 1;
  if (file.includes('_16x9')) return 0.88;
  return 1;
}

export const MORE_WORK_MOSAIC = MORE_WORK_FILES.map((file, index) => ({
  column: index % 3,
  flex: flexFromFile(file),
  src: `${MORE_WORK_DIR}/${file}`,
  alt: altFromFile(file),
}));

/** @deprecated Use MORE_WORK_MOSAIC — kept for any legacy imports */
export const MORE_WORK_IMAGES = MORE_WORK_MOSAIC.map(({ src, alt }) => ({ src, alt }));
