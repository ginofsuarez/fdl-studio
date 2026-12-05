/**
 * Site-wide settings. Values marked TODO are placeholders to complete later.
 */
export const site = {
  name: 'FDL Studio',
  email: 'contact@fdlstudio.net',
  // TODO: form backend URL (e.g. Formspree). While empty, the contact form opens the visitor's email app.
  formEndpoint: '',
  social: {
    linkedin: '#', // TODO: real LinkedIn company URL
    github: '#',   // TODO: real GitHub organization URL
  },
  // TODO: real names, roles, skills and photos. Put photos in public/team/ (square, ~400×400) and set `photo`.
  // `office` must match an office `key` below; the member card hangs off that office in the Team section.
  team: [
    { name: 'Team member', photo: '', office: 'canada', role: { en: 'Role', es: 'Cargo', fr: 'Poste' }, skills: 'apex · pl/sql · ords', linkedin: '' },
    { name: 'Team member', photo: '', office: 'peru', role: { en: 'Role', es: 'Cargo', fr: 'Poste' }, skills: 'oci · devops · ai', linkedin: '' },
  ],
  offices: [
    { key: 'canada', entity: 'FDL Studio', city: 'Québec', timeZone: 'America/Toronto', country: { en: 'Canada', es: 'Canadá', fr: 'Canada' } },
    { key: 'peru', entity: 'FDL LATAM S.A.C.S.', city: 'Lima', timeZone: 'America/Lima', country: { en: 'Peru', es: 'Perú', fr: 'Pérou' } }, // TODO: confirm city
  ],
} as const;
