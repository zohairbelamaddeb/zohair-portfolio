// Illustrations SVG utilisées quand un projet n'a pas encore de vraie capture d'écran.
// Quand tu as une capture : mets-la dans /public et renseigne `images` dans projects.js.

// Motif décoratif façon QR code (grille 9×9) pour l'illustration d'EventPass AI
const QR_PATTERN = [
  '111010111',
  '101011101',
  '111001111',
  '000110010',
  '110101101',
  '001010011',
  '111000101',
  '101011010',
  '111010111',
]

const qrCells = () =>
  QR_PATTERN.flatMap((row, y) =>
    [...row].map((bit, x) =>
      bit === '1' ? `<rect x="${254 + x * 9}" y="${70 + y * 9}" width="8" height="8" rx="1.5"/>` : '',
    ),
  ).join('')

export const PROJECT_ART = {
  onboard: `<rect width="400" height="220" fill="#0b1226"/><circle cx="340" cy="30" r="110" fill="#2563eb" opacity=".22"/><circle cx="40" cy="210" r="90" fill="#8b5cf6" opacity=".16"/><rect x="24" y="20" width="352" height="180" rx="14" fill="#121c38" stroke="#2a3a6a"/><rect x="24" y="20" width="352" height="26" rx="14" fill="#18264d"/><circle cx="42" cy="33" r="4" fill="#ef4444"/><circle cx="56" cy="33" r="4" fill="#eab308"/><circle cx="70" cy="33" r="4" fill="#22c55e"/><rect x="40" y="62" width="110" height="9" rx="4" fill="#e2e8f0"/><rect x="40" y="78" width="160" height="6" rx="3" fill="#475a8f"/><rect x="40" y="96" width="200" height="8" rx="4" fill="#243257"/><rect x="40" y="96" width="130" height="8" rx="4" fill="#3b82f6"/><text x="248" y="104" font-size="10" fill="#93c5fd" font-family="sans-serif">65%</text><g fill="#22c55e"><circle cx="48" cy="130" r="8"/><circle cx="48" cy="152" r="8"/></g><circle cx="48" cy="174" r="7" fill="none" stroke="#475a8f" stroke-width="2"/><path d="M44 130l3 3 6-6M44 152l3 3 6-6" stroke="#fff" stroke-width="2" fill="none"/><g fill="#3b4f8a"><rect x="64" y="126" width="130" height="8" rx="4"/><rect x="64" y="148" width="110" height="8" rx="4"/><rect x="64" y="170" width="150" height="8" rx="4"/></g><rect x="270" y="58" width="92" height="128" rx="10" fill="#18264d"/><circle cx="316" cy="92" r="18" fill="#3b82f6"/><rect x="288" y="120" width="56" height="7" rx="3" fill="#e2e8f0"/><rect x="296" y="134" width="40" height="5" rx="2" fill="#475a8f"/><rect x="286" y="156" width="60" height="18" rx="9" fill="#2563eb"/>`,

  event: `<rect width="400" height="220" fill="#0b1226"/><circle cx="60" cy="20" r="110" fill="#8b5cf6" opacity=".22"/><circle cx="360" cy="210" r="90" fill="#2563eb" opacity=".18"/><rect x="24" y="20" width="352" height="180" rx="14" fill="#121c38" stroke="#2a3a6a"/><rect x="24" y="20" width="352" height="26" rx="14" fill="#18264d"/><circle cx="42" cy="33" r="4" fill="#ef4444"/><circle cx="56" cy="33" r="4" fill="#eab308"/><circle cx="70" cy="33" r="4" fill="#22c55e"/><g fill="#18264d"><rect x="40" y="60" width="170" height="36" rx="8"/><rect x="40" y="104" width="170" height="36" rx="8"/><rect x="40" y="148" width="170" height="36" rx="8"/></g><g fill="#8b5cf6"><rect x="48" y="67" width="22" height="22" rx="6"/><rect x="48" y="111" width="22" height="22" rx="6" fill="#3b82f6"/><rect x="48" y="155" width="22" height="22" rx="6" fill="#22c55e"/></g><g fill="#e2e8f0"><rect x="80" y="68" width="90" height="7" rx="3"/><rect x="80" y="112" width="80" height="7" rx="3"/><rect x="80" y="156" width="100" height="7" rx="3"/></g><g fill="#475a8f"><rect x="80" y="82" width="60" height="5" rx="2"/><rect x="80" y="126" width="50" height="5" rx="2"/><rect x="80" y="170" width="70" height="5" rx="2"/></g><rect x="228" y="58" width="134" height="126" rx="10" fill="#fff"/><g fill="#0f172a">${qrCells()}</g><rect x="290" y="156" width="70" height="20" rx="10" fill="#22c55e"/><text x="325" y="170" font-size="10" font-weight="700" fill="#fff" text-anchor="middle" font-family="sans-serif">Check-in ✓</text>`,

  helpdesk: `<rect width="400" height="220" fill="#0b1226"/><circle cx="60" cy="20" r="110" fill="#06b6d4" opacity=".18"/><circle cx="360" cy="200" r="100" fill="#8b5cf6" opacity=".2"/><rect x="24" y="20" width="352" height="180" rx="14" fill="#121c38" stroke="#2a3a6a"/><rect x="24" y="20" width="352" height="26" rx="14" fill="#18264d"/><circle cx="42" cy="33" r="4" fill="#ef4444"/><circle cx="56" cy="33" r="4" fill="#eab308"/><circle cx="70" cy="33" r="4" fill="#22c55e"/><g fill="#18264d"><rect x="40" y="60" width="150" height="38" rx="8"/><rect x="40" y="104" width="150" height="38" rx="8"/><rect x="40" y="148" width="150" height="38" rx="8"/></g><circle cx="54" cy="79" r="5" fill="#ef4444"/><circle cx="54" cy="123" r="5" fill="#eab308"/><circle cx="54" cy="167" r="5" fill="#22c55e"/><g fill="#e2e8f0"><rect x="66" y="70" width="90" height="7" rx="3"/><rect x="66" y="114" width="80" height="7" rx="3"/><rect x="66" y="158" width="100" height="7" rx="3"/></g><g fill="#475a8f"><rect x="66" y="83" width="60" height="5" rx="2"/><rect x="66" y="127" width="50" height="5" rx="2"/><rect x="66" y="171" width="70" height="5" rx="2"/></g><rect x="206" y="62" width="150" height="34" rx="10" fill="#18264d"/><rect x="218" y="72" width="100" height="6" rx="3" fill="#e2e8f0"/><rect x="218" y="84" width="64" height="5" rx="2" fill="#475a8f"/><rect x="236" y="104" width="120" height="30" rx="10" fill="#2563eb"/><rect x="248" y="114" width="80" height="6" rx="3" fill="#fff"/><rect x="248" y="124" width="50" height="5" rx="2" fill="#bfdbfe"/><rect x="206" y="146" width="150" height="34" rx="10" fill="#8b5cf6"/><text x="220" y="167" font-size="11" font-weight="700" fill="#fff" font-family="sans-serif">Ticket résolu ✓</text>`,
}
