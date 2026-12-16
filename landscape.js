// Tiny illustrated London postcards. All geometry is local.
function postcard(index) {
  const [sky, sun, park, river] = [
    ['#c6e7fa', '#ffcb51', '#458176', '#7cbad4'],
    ['#ffe1c9', '#ff9d67', '#82935d', '#70b8b8'],
    ['#c4e6d9', '#ffca46', '#23776b', '#6cabad'],
    ['#d8dcff', '#ff9a74', '#476683', '#959dd9'],
  ][index]
  const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const group = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">${c}</g>`
  const rect = (x, y, w, h, c, r = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
  const p = (d, c) => `<path d="${d}" fill="${c}"/>`
  const ink = '#143348',
    cream = '#fff9e9',
    red = '#f15238',
    blue = '#35667c'
  function tree(x, y, h) {
    return group(
      x,
      y,
      h,
      dot(0, -26, 20, park) +
        dot(-9, -16, 11, park) +
        dot(8, -33, 11, park) +
        p('M-2 0L0 -37L1 -23L9 -28L1 -19L2 0Z', ink),
    )
  }
  const house = (x, y, w, c) =>
    group(
      x,
      y,
      1,
      rect(0, 0, w, 110, c) +
        rect(w * 0.75, 0, w * 0.25, 110, '#25486233') +
        p('M-3 1L4 -11H' + (w - 4) + 'L' + (w + 3) + ' 1Z', blue) +
        rect(w * 0.7, -17, 5, 12, blue) +
        rep(3, (i) => rep(3, (j) => rect(5 + (i * (w - 11)) / 3, 7 + j * 12, 4, 7, ink, 1))),
    )
  const clock =
    rect(0, 0, 45, 165, '#e4a34e') +
    rect(4, 4, 30, 160, '#fecd75') +
    rect(36, 0, 9, 180, '#b97548') +
    rep(6, (i) => rect(4 + i * 6, 48, 3, 111, '#ae653f')) +
    rect(-3, 41, 51, 5, ink) +
    rect(-3, -4, 51, 6, ink) +
    p('M-4 -5L7 -31H38L49 -5Z', blue) +
    rect(8, -43, 29, 14, '#dc974c') +
    rep(4, (i) => rect(11 + 6 * i, -40, 3, 12, ink)) +
    p('M5 -43H40L26 -73L22 -94L18 -73Z', ink) +
    dot(22, -82, 3, '#ecaa35') +
    dot(20, 21, 17, ink) +
    dot(20, 21, 14, cream) +
    '<path d="M20 11V21L28 25" stroke="' +
    ink +
    '" fill="none" stroke-width="2.8"/>' +
    rep(12, (i) => dot(20 + 12 * Math.cos(i * 0.5236), 21 + 12 * Math.sin(i * 0.5236), 0.85, ink))
  const bus =
    rect(0, 0, 141, 72, red, 9) +
    rect(0, 28, 141, 4, '#a4352f') +
    rect(3, 62, 136, 9, '#c53022', 3) +
    rep(2, (i) => rep(6, (j) => rect(6 + j * 22, 6 + i * 30, 19, 19, ink, 3))) +
    rect(9, 33, 81, 23, cream, 2) +
    rect(98, 35, 15, 32, blue, 2) +
    rect(134, 58, 7, 4, '#ffe999') +
    rep(2, (i) => dot(25 + i * 90, 68, 12, ink) + dot(25 + i * 90, 68, 5, '#abcad3')) +
    '<text x="49" y="49" text-anchor="middle" fill="#192d43" font-family="Arial" font-size="12" font-weight="900">WAYWORD</text>'
  return `<svg class="post" aria-hidden="true" viewBox="0 0 640 300" preserveAspectRatio="xMaxYMax meet"><defs><linearGradient id="wash"><stop stop-color="${sky}"/><stop offset="1" stop-color="${sky}" stop-opacity="0"/></linearGradient></defs>
 ${dot(478, 93, 61, sun)}
 ${rep(5, (i) => group([130, 267, 404, 489, 563][i], [92, 47, 105, 73, 118][i], 0.6 + (i % 3) * 0.35, p('M0 0Q1 -10 14 -9C20 -36 54 -38 59 -15Q81 -21 85 -6Q103 -10 108 0Z', '#ffffffb5')))}
 ${rep(4, (i) => group(331 + i * 23, 86 + Math.sin(2 * i) * 12, 0.76, '<path d="M0 0Q8 -1 11 5Q15 -4 23 -4" stroke="' + blue + '" stroke-width="2.5" fill="none"/>'))}
 ${rep(22, (i) => rect(i * 31, 134 + ((i * 29) % 54), 28, 125, '#648ba44d'))}
 ${group(267, 161, 1, '<circle r="74" fill="none" stroke="#fefcf0" stroke-width="4"/>' + rep(18, (k) => '<g transform="rotate(' + k * 20 + ')"><path d="M0 0L0 -73" stroke="#ffffff" stroke-width="1"/>' + rect(-5, -78, 10, 7, blue, 3) + '</g>') + p('M-42 90L-4 0H4L42 90H30L0 22L-30 90Z', blue))}
 ${rep(12, (i) => house(65 + i * 49, 183 + ((i * 17) % 38), 48, ['#ffbd68', '#f28b65', '#f5e1b5', '#e7b367'][i % 4]))}
 ${group(457, 101, 1, clock)}
 ${rep(11, (i) => tree(i * 67, 239, 0.5 + ((i * 7) % 4) * 0.3))}
 ${rect(0, 244, 640, 56, river)}
 ${rep(16, (i) => rect((i * 149) % 640, 249 + ((i * 13) % 52), 12 + ((i * 7) % 74), 2, '#ffffff80', 1))}
 ${p('M0 231H650V249H635Q580 249 574 305H554Q552 251 486 251Q420 251 418 305H398Q393 251 326 251Q260 251 259 305H238Q234 251 166 251Q100 251 99 305H0Z', ink)}
 ${rect(0, 231, 640, 6, '#44827c')}${rep(2, (i) => group(226 + i * 314, 231, 1, rect(-2, -56, 4, 57, ink) + rect(-6, -62, 12, 13, ink, 3) + rect(-4, -60, 8, 7, '#ffe5a7') + dot(0, -63, 3, ink)))}
 ${group(288, 165, 0.85, bus)}${tree(630, 248, 2.4)}${tree(605, 258, 1.3)}
 ${rect(0, 0, 205, 300, 'url(#wash)')}</svg>`
}
