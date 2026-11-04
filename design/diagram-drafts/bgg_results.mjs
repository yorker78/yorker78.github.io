// Liked games in the top 10 at each step of the Board Game Recommender (report table, mean of
// three seeds on 61,131 held-out users). Run with node; writes bgg_results.svg next to this file.
import { writeFileSync } from 'node:fs'

const rows = [
    ['Most popular games', 0.635],
    ['Two-tower', 0.898],
    ['+ descriptions and ratios', 0.92],
    ['+ popularity-drawn negatives', 0.996],
    ['+ game family vector', 1.032],
    ['+ tuned', 1.088],
    ['+ wider tower, longer training', 1.136],
]
const font = 'font-family="system-ui, -apple-system, sans-serif"'
const W = 760, labelW = 330, barMax = 340, rowH = 46, top = 20
const H = top + rows.length * rowH + 10
const x = (v) => (v / 1.2) * barMax

let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`
rows.forEach(([label, v], i) => {
    const y = top + i * rowH, last = i === rows.length - 1
    const fill = i === 0 ? '#8f9689' : last ? '#c27a1a' : '#2e9b56'
    const w = x(v), bold = last ? ' font-weight="700"' : ''
    svg += `<text x="${labelW - 12}" y="${y + 25}" font-size="20" fill="#8f9689" ${font} text-anchor="end"${bold}>${label}</text>`
    svg += `<path d="M${labelW},${y + 4} H${labelW + w - 4} a4,4 0 0 1 4,4 V${y + 28} a4,4 0 0 1 -4,4 H${labelW} Z" fill="${fill}" fill-opacity="${last ? 1 : 0.8}"/>`
    svg += `<text x="${labelW + w + 10}" y="${y + 25}" font-size="20" fill="#8f9689" ${font}${bold}>${v.toFixed(3)}</text>`
})
svg += `<line x1="${labelW}" x2="${labelW}" y1="${top}" y2="${H - 10}" stroke="#8f9689" stroke-opacity="0.8"/></svg>\n`
writeFileSync(new URL('bgg_results.svg', import.meta.url), svg)
