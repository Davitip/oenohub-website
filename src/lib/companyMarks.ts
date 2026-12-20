// Local artwork and source notes are in PARTNERS.md. The proposed Wine Hub
// mark must be confirmed before it is used as official company artwork.
export const companyMarks = {
  winehub: '/brands/winehub-proposal.svg',
  winelens: '/brands/winelens.svg',
  vineai: '/brands/vineai.svg',
  agroai: '/brands/agroai.svg',
  oeno: '/brands/oeno.png',
  primelogistics: '/brands/primelogistics.svg',
  gs: '/brands/global-spirits-consulting.png',
}

export function isProposedMark(path: string) {
  return path.endsWith('-proposal.svg')
}
