// Local artwork and source notes are in PARTNERS.md. The two proposed
// marks must be confirmed before they are used as official company artwork.
export const companyMarks = {
  winehub: '/brands/winehub-proposal.svg',
  winelens: '/brands/winelens.svg',
  vineai: '/brands/vineai.svg',
  agroai: '/brands/agroai.svg',
  oeno: '/brands/oeno.png',
  primelogistics: '/brands/primelogistics.svg',
  gs: '/brands/gs-proposal.svg',
}

export function isProposedMark(path: string) {
  return path.endsWith('-proposal.svg')
}
