// Single source for identity + outbound links (footer, hero, contact).
export const profile = {
  name: "Shao Stassen",
  // Assembled client-side only — never concatenated into prerendered HTML,
  // so harvesters scanning markup don't get a mailto or a full address.
  emailUser: "shaostassen225",
  emailDomain: "gmail.com",
  github: "https://github.com/shaostassen",
  linkedin: "https://www.linkedin.com/in/shaostassen",
  siteRepo: "https://github.com/shaostassen/shaostassen.com",
  resume: "/resume.pdf",
};

// Photography now lives in content/data/photos.ts, keyed by slug and
// backed by build-time derivatives (see scripts/process-photos.mjs).
