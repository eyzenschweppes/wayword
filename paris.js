// Paris seen from a bateau-mouche. The sky colour continues the level's hero background.
function parisCard(index) {
  const [sky, sun, green, river] = [
    ['#c6e7fa', '#ffcb51', '#458176', '#7cbad4'],
    ['#ffe1c9', '#ff9d67', '#82935d', '#70b8b8'],
    ['#c4e6d9', '#ffca46', '#23776b', '#6cabad'],
    ['#d8dcff', '#ff9a74', '#476683', '#959dd9'],
  ][index]
  const ink = '#143348',
    slate = '#35667c',
    cream = '#fff9e9',
    red = '#f15238'
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const group = (x, y, k, body) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
  const rect = (x, y, w, h, color, r = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`
  const dot = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
  const shape = (d, color) => `<path d="${d}" fill="${color}"/>`
  const line = (d, color, w = 2) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`

  function house(x, y, facade) {
    return group(
      x,
      y,
      1,
      [
        rect(0, 0, 56, 103, facade),
        rect(42, 0, 14, 103, '#99493529'),
        rect(9, -34, 6, 21, '#cd7148'),
        rect(8, -35, 8, 3, ink),
        shape('M-3 0L4 -21H52L59 0Z', slate),
        shape('M42 0L46 -21H52L59 0Z', ink),
        rect(3, -23, 50, 3, ink),
        repeat(3, (i) =>
          group(7 + 16 * i, -14, 1, rect(0, 0, 10, 12, cream, 4) + rect(2, 2, 6, 10, ink, 3)),
        ),
        rect(-2, -2, 60, 4, cream),
        repeat(4, (i) =>
          group(
            0,
            6 + 17 * i,
            1,
            repeat(
              4,
              (j) => rect(5 + j * 13, 0, 6, 12, slate, 2) + rect(5 + j * 13, 4, 6, 1, cream),
            ) + (i % 2 ? '' : rect(1, 8, 54, 1.5, ink) + rect(0, 12, 56, 2, ink)),
          ),
        ),
      ].join(''),
    )
  }
  function tree(x, y, k) {
    return group(
      x,
      y,
      k,
      dot(0, -26, 19, green) +
        dot(-8, -34, 12, green) +
        dot(7, -39, 12, green) +
        dot(6, -21, 14, '#14334826') +
        shape('M-2 0L0 -38L1 -24L11 -31L1 -20L2 0Z', ink),
    )
  }
  // Draw one side of the flared iron frame, then mirror it about the tower's axis.
  const frame = [
    shape('M0 17H4Q6 87 23 134L39 174L62 212H43Q34 185 0 185V174H20L10 135Q5 108 0 87Z', ink),
    line('M3 32Q8 86 19 131L33 171L55 210', slate, 3),
    line(
      'M4 54L1 69L10 83L5 96L16 107L10 120L21 130M13 140L26 149L18 158L34 168M28 181L46 188L38 195L54 201L47 207',
      '#9eb6b9',
      1.6,
    ),
    rect(42, 209, 23, 6, ink),
  ].join('')
  const tower = [
    rect(-1.5, 0, 3, 21, ink),
    dot(0, 1, 2.2, red),
    frame,
    `<g transform="scale(-1 1)">${frame}</g>`,
    rect(-7, 17, 14, 10, slate, 1),
    rect(-9, 24, 18, 4, ink),
    line('M-13 139L12 169M13 139L-12 169', slate, 3),
    rect(-27, 131, 54, 8, ink, 1),
    rect(-27, 131, 54, 2, '#74929e'),
    rect(-43, 168, 86, 11, ink, 1),
    rect(-43, 168, 86, 2, '#74929e'),
    repeat(15, (i) => rect(-36 + i * 5, 172, 2, 3, '#ecb46c')),
  ].join('')
  const boat = [
    rect(14, -43, 2, 32, ink),
    rect(-7, -43, 21, 12, cream),
    rect(-7, -43, 7, 12, red),
    rect(7, -43, 7, 12, '#244dad'),
    rect(32, -40, 90, 20, cream, 4),
    rect(28, -42, 98, 5, red, 2),
    repeat(7, (i) => rect(37 + i * 12, -34, 9, 9, slate, 2)),
    rect(18, -23, 122, 18, cream, 3),
    rect(15, -25, 129, 4, ink, 1),
    repeat(10, (i) => rect(21 + i * 12, -18, 9, 9, slate, 2)),
    shape('M0 -7H137L162 -13Q151 7 134 10H10Z', ink),
    shape('M2 -4H135L157 -9L154 -4L135 0H4Z', red),
    dot(25, -5, 7, cream),
    dot(25, -5, 4, red),
    dot(25, -5, 2, ink),
    rect(-15, 9, 159, 3, cream, 2),
    rect(-27, 14, 84, 2, '#ffffffb0', 1),
  ].join('')

  return `<svg class="post" aria-hidden="true" viewBox="0 0 640 300" preserveAspectRatio="xMaxYMax meet">
    <defs><linearGradient id="paris-wash"><stop stop-color="${sky}"/><stop offset="1" stop-color="${sky}" stop-opacity="0"/></linearGradient></defs>
    ${dot(492, 89, 61, sun)}
    ${repeat(5, (i) =>
      group(
        [84, 213, 348, 488, 575][i],
        [97, 80, 120, 71, 51][i],
        [0.9, 1.2, 0.66, 1.03, 0.76][i],
        shape('M0 0Q1 -10 14 -9C20 -36 54 -38 59 -15Q81 -21 85 -6Q103 -10 108 0Z', '#ffffffb5'),
      ),
    )}
    ${repeat(3, (i) => group(327 + i * 28, [59, 40, 68][i], 0.84, line('M0 0Q8 -1 11 5Q15 -4 23 -4', slate, 2.5)))}
    ${repeat(23, (i) => rect(i * 28, 149 + ((i * 29) % 45), 28, 80, '#60889e52'))}
    ${repeat(6, (i) => house(25 + i * 56, [134, 150, 145, 160, 122, 149][i], ['#fab26a', '#f09475', '#ffe1a3'][i % 3]))}
    ${group(449, 13, 1, tower)}
    ${house(523, 147, '#ffb578')}${house(579, 113, '#ffe4b1')}${house(635, 127, '#f39272')}
    ${rect(0, 224, 640, 19, '#b97958')}${rect(0, 224, 640, 5, '#f9c481')}
    ${repeat(12, (i) => tree([42, 95, 160, 188, 236, 300, 344, 364, 520, 548, 592, 630][i], 225, [0.9, 1.5, 0.9, 1.6, 0.9, 1.35, 1.6, 0.8, 0.65, 1.2, 1.6, 2][i]))}
    ${rect(0, 218, 640, 2, ink)}${repeat(41, (i) => rect(16 * i, 217, 2, 8, ink))}
    ${rect(0, 240, 640, 60, river)}${rect(0, 240, 640, 5, '#14334838')}
    ${repeat(6, (i) => rect(443 + 17 * (i % 3), 247 + i * 9, 97 - i * 11, 4, '#ffeac291', 2))}
    ${repeat(22, (i) => rect((i * 149) % 640, 247 + ((i * 13) % 52), 12 + ((i * 7) % 61), 2, '#ffffff99', 1))}
    ${group(246, 264, 1.08, boat)}
    ${rect(0, 0, 205, 300, 'url(#paris-wash)')}
  </svg>`
}
