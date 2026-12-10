// The home page's sections, in order. The header shows them as numbered workspaces and the
// number keys jump to them. Their names are `header.sections` in the message files.
export const sections = ['glide', 'new', 'tiling', 'keys', 'download', 'platforms'] as const;
export type SectionId = (typeof sections)[number];
