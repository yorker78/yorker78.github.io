import { writeFileSync } from 'node:fs'
const GREEN = '#2e9b56', PURPLE = '#9d6fd9', AMBER = '#c27a1a', INK = '#8f9689'
const sans = 'font-family="system-ui, -apple-system, Helvetica, sans-serif"'
const t = (x, y, s, size, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${INK}" ${sans} ${extra}>${s}</text>`
// default 4 KB page, half width 15: 12 bytes of fields, 30 child indices, 29 key/value pairs, then padding
const W = 760, L = 20, R = 20, scale = (W - L - R) / 4096
let s = ''
const seg = (x0, bytes, y, h, fill, label, sub, opacity = 1) => {
  const x = L + x0 * scale, w = bytes * scale
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" fill-opacity="${opacity}" stroke="#0a2011" stroke-opacity="0.15"/>`
  return { x, w }
}
// header page
s += t(L, 30, 'Page 0: header', 22, 'font-weight="600"')
seg(0, 4, 44, 46, PURPLE); seg(4, 4, 44, 46, PURPLE); seg(8, 4088, 44, 46, INK, '', '', 0.25)
s += t(L, 116, 'root page index, node count (4 bytes each), then unused', 18)
// node page
s += t(L, 170, 'Page n: one node', 22, 'font-weight="600"')
const y = 184, h = 70
seg(0, 12, y, h, PURPLE)
seg(12, 120, y, h, AMBER)
const kv = seg(132, 29 * 128, y, h, GREEN)
for (let i = 1; i < 29; i++) s += `<line x1="${L + (132 + i * 128) * scale}" x2="${L + (132 + i * 128) * scale}" y1="${y}" y2="${y + h}" stroke="#0a2011" stroke-opacity="0.25"/>`
seg(132 + 29 * 128, 4096 - 132 - 29 * 128, y, h, INK, '', '', 0.25)
s += `<text x="${kv.x + kv.w / 2}" y="${y + h / 2 + 8}" text-anchor="middle" font-size="22" fill="white" ${sans}>29 key/value pairs (64 + 64 bytes)</text>`
// zoomed view of the first 132 bytes, which are a sliver at true scale
const zx = L, zy = 278, zw = 440, zh = 40, zs = zw / 132
s += `<path d="M${L},${y + h} L${zx},${zy} M${L + 132 * scale},${y + h} L${zx + zw},${zy}" stroke="${INK}" stroke-opacity="0.6" stroke-dasharray="4 4" fill="none"/>`
s += `<rect x="${zx}" y="${zy}" width="${12 * zs}" height="${zh}" fill="${PURPLE}"/><rect x="${zx + 12 * zs}" y="${zy}" width="${120 * zs}" height="${zh}" fill="${AMBER}"/>`
s += `<text x="${zx + 6 * zs}" y="${zy + 26}" text-anchor="middle" font-size="15" fill="white" ${sans}>12 B</text><text x="${zx + 72 * zs}" y="${zy + 26}" text-anchor="middle" font-size="16" fill="white" ${sans}>30 child page indices (120 B)</text>`
s += t(zx + zw + 14, zy + 26, 'first 132 bytes, zoomed', 17)
// legend under the strip
const items = [[PURPLE, 'index, occupancy, leaf flag'], [AMBER, '30 child page indices'], [GREEN, 'keys and values'], [INK, 'padding']]
items.forEach(([c, label], i) => { const x = L + (i % 2) * 380, ly = 360 + Math.floor(i / 2) * 34; s += `<rect x="${x}" y="${ly - 16}" width="18" height="18" rx="4" fill="${c}" fill-opacity="${c === INK ? 0.4 : 1}"/>` + t(x + 28, ly, label, 19) })
s += t(L, 442, '4 KB page, half width 15, drawn to scale', 17, 'fill-opacity="0.85"')
writeFileSync('btree_page.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 456" width="${W}" height="456">${s}</svg>`)
