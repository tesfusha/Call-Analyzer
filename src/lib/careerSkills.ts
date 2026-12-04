export interface CareerSkillSuggestion {
  skill: string;
  category: string;
  isActiveCategory: boolean;
}

export const CAREER_SKILLS_BY_CATEGORY: Record<string, readonly string[]> = {
  'Design & Creative': [
    'Illustrator',
    'Adobe Illustrator',
    'Photoshop',
    'Figma',
    'UI/UX',
    'Graphic Design',
    'Logo Design',
    'Brand Identity',
    'InDesign',
    'CorelDRAW',
    'After Effects',
    'Premiere Pro',
    'Motion Graphics',
    'Blender 3D',
    'Canva',
    'Print Design',
    'Packaging Design',
    'Photography',
    'Lightroom',
    'Typography',
  ],
  'Software & Tech': [
    'React',
    'TypeScript',
    'JavaScript',
    'Python',
    'Node.js',
    'Next.js',
    'Flutter',
    'Kotlin',
    'Android Development',
    'Firebase',
    'SQL / PostgreSQL',
    'Tailwind CSS',
    'HTML / CSS',
    'REST APIs',
    'Git & GitHub',
    'Docker',
    'AWS / Cloud',
    'UI Testing / QA',
    'Cybersecurity',
    'IT Support',
  ],
  'Business & Finance': [
    'Accounting',
    'Peachtree / Sage',
    'QuickBooks',
    'IFRS Reporting',
    'Excel & Pivot Tables',
    'Financial Modeling',
    'Tax & VAT Filing',
    'Auditing',
    'Business Plan Writing',
    'Procurement',
    'Supply Chain',
    'HR Management',
    'Payroll',
    'Sales Strategy',
    'Operations',
  ],
  'Marketing & Media': [
    'Digital Marketing',
    'Social Media Management',
    'Meta / Facebook Ads',
    'Google Ads',
    'SEO',
    'Content Writing',
    'Copywriting',
    'Video Editing',
    'CapCut',
    'TikTok Production',
    'YouTube Production',
    'Telegram Marketing',
    'Brand Strategy',
    'PR & Communications',
    'Amharic / English Copy',
  ],
  'Engineering & Trades': [
    'AutoCAD',
    'Revit',
    'ETABS',
    'SAP2000',
    'Civil Engineering',
    'Architecture',
    'Structural Design',
    'Quantity Surveying',
    'Construction Management',
    'Electrical Installation',
    'Solar PV Systems',
    'HVAC',
    'Plumbing',
    'Land Surveying',
    'Machine Maintenance',
  ],
  'Education & Consulting': [
    'Amharic / English',
    'Translation',
    'Project Management',
    'M&E (Monitoring & Evaluation)',
    'NGO / Grant Writing',
    'Business Consulting',
    'Data Analysis',
    'SPSS / Stata',
    'Curriculum Design',
    'IELTS / TOEFL Prep',
    'Math & Science Tutoring',
    'Corporate Training',
    'Research & Reporting',
    'Public Speaking',
  ],
};

export function getCategoryQuickSkills(
  category: string,
  existingSkills: readonly string[],
  limit = 8,
): string[] {
  const existingLower = new Set(existingSkills.map((s) => s.trim().toLowerCase()));
  const categoryList = CAREER_SKILLS_BY_CATEGORY[category] ?? [];
  const fallbackList = Object.values(CAREER_SKILLS_BY_CATEGORY).flat();
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of [...categoryList, ...fallbackList]) {
    const key = item.toLowerCase();
    if (seen.has(key) || existingLower.has(key)) continue;
    seen.add(key);
    result.push(item);
    if (result.length >= limit) break;
  }

  return result;
}

export function suggestCareerSkills(
  rawQuery: string,
  activeCategory: string,
  existingSkills: readonly string[],
  limit = 8,
): CareerSkillSuggestion[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const existingLower = new Set(existingSkills.map((s) => s.trim().toLowerCase()));
  const candidates: Array<CareerSkillSuggestion & { rank: number }> = [];
  const seen = new Set<string>();

  for (const [cat, skills] of Object.entries(CAREER_SKILLS_BY_CATEGORY)) {
    const isActiveCategory = cat === activeCategory;
    for (const skill of skills) {
      const lower = skill.toLowerCase();
      if (seen.has(lower) || existingLower.has(lower)) continue;

      const idx = lower.indexOf(q);
      if (idx === -1) continue;

      seen.add(lower);
      // Lower score = higher priority
      const startsMatch = idx === 0 ? 0 : lower.includes(` ${q}`) || lower.includes(`/${q}`) ? 1 : 2;
      const categoryPenalty = isActiveCategory ? 0 : 10;
      candidates.push({
        skill,
        category: cat,
        isActiveCategory,
        rank: categoryPenalty + startsMatch * 2 + (lower === q ? -1 : 0),
      });
    }
  }

  candidates.sort((a, b) => a.rank - b.rank || a.skill.localeCompare(b.skill));
  return candidates.slice(0, limit).map(({ skill, category, isActiveCategory }) => ({
    skill,
    category,
    isActiveCategory,
  }));
}

export interface CropGeometry {
  baseWidth: number;
  baseHeight: number;
  scaledWidth: number;
  scaledHeight: number;
  offsetX: number;
  offsetY: number;
}

/**
 * Computes cover-fitted dimensions and clamped pan offsets for a 1:1 square crop frame
 * so the source image always completely covers the crop box with zero empty gaps.
 */
export function computeSquareCropGeometry(params: {
  naturalWidth: number;
  naturalHeight: number;
  frameSize: number;
  zoom: number;
  offsetX: number;
  offsetY: number;
}): CropGeometry {
  const nw = Math.max(1, params.naturalWidth);
  const nh = Math.max(1, params.naturalHeight);
  const frame = Math.max(1, params.frameSize);
  const zoom = Math.min(3, Math.max(1, params.zoom));

  const coverScale = Math.max(frame / nw, frame / nh);
  const baseWidth = nw * coverScale;
  const baseHeight = nh * coverScale;
  const scaledWidth = baseWidth * zoom;
  const scaledHeight = baseHeight * zoom;

  const maxOffsetX = Math.max(0, (scaledWidth - frame) / 2);
  const maxOffsetY = Math.max(0, (scaledHeight - frame) / 2);

  return {
    baseWidth,
    baseHeight,
    scaledWidth,
    scaledHeight,
    offsetX: Math.max(-maxOffsetX, Math.min(maxOffsetX, params.offsetX)),
    offsetY: Math.max(-maxOffsetY, Math.min(maxOffsetY, params.offsetY)),
  };
}

/**
 * Converts square crop frame geometry into source-pixel rectangle (sx, sy, sWidth, sHeight)
 * for CanvasRenderingContext2D.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, targetSize, targetSize).
 */
export function computeSourceCropRect(params: {
  naturalWidth: number;
  naturalHeight: number;
  frameSize: number;
  zoom: number;
  offsetX: number;
  offsetY: number;
}): { sx: number; sy: number; sWidth: number; sHeight: number } {
  const geom = computeSquareCropGeometry(params);
  const frame = Math.max(1, params.frameSize);
  const scaleToNatural = params.naturalWidth / geom.scaledWidth;

  // Top-left of the image relative to the crop box top-left
  const imgLeft = (frame - geom.scaledWidth) / 2 + geom.offsetX;
  const imgTop = (frame - geom.scaledHeight) / 2 + geom.offsetY;

  const sx = Math.max(0, -imgLeft * scaleToNatural);
  const sy = Math.max(0, -imgTop * scaleToNatural);
  const sWidth = Math.min(params.naturalWidth - sx, frame * scaleToNatural);
  const sHeight = Math.min(params.naturalHeight - sy, frame * scaleToNatural);

  return { sx, sy, sWidth, sHeight };
}
