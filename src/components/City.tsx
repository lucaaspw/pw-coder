/**
 * São Paulo à noite, desenhada em SVG. As janelas usam a cor --glow, que muda
 * com o projeto aberto no navegador da página inicial. É gerada no build: não
 * envia JavaScript para o visitante.
 */

const WIDTH = 2400;
const HEIGHT = 510;
const CENTER = WIDTH / 2;

/** Aleatório com semente: a cidade é a mesma em todo build. */
function seeded(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
    return (seed >> 8) / 0x7fffff;
  };
}

type Building = {
  x: number;
  w: number;
  h: number;
  windows: string;
  dash: string;
  neutral: boolean;
};

/** Cada coluna de janelas é uma linha tracejada, o que deixa o SVG pequeno. */
function litWindows(random: () => number, x: number, w: number, h: number) {
  const columns = Math.floor((w - 10) / 9);
  const left = Math.round(x + (w - columns * 9 + 9) / 2);
  let windows = "";
  for (let i = 0; i < columns; i++) {
    const skip = Math.floor(random() * 6) * 14;
    if (h - skip > 40) {
      windows += `M${left + i * 9} ${HEIGHT - h + 12 + skip}V${HEIGHT}`;
    }
  }
  const dash = Array.from(
    { length: 5 },
    () => `6 ${8 + Math.floor(random() * random() * 7) * 14}`,
  ).join(" ");
  return { windows, dash };
}

function skyline(
  seed: number,
  height: (distance: number, r: number) => number,
): Building[] {
  const random = seeded(seed);
  const list: Building[] = [];
  let x = -10;
  while (x < WIDTH) {
    const w = 34 + Math.round(random() * 40);
    const distance = Math.abs(x + w / 2 - CENTER) / CENTER;
    const h = Math.round(height(distance, random()));
    list.push({
      x,
      w,
      h,
      ...litWindows(random, x, w, h),
      neutral: random() < 0.18,
    });
    x += w + (random() < 0.3 ? 8 : 1);
  }
  return list;
}

/** Contorno dos prédios, com caixa d'água, recuo ou antena em parte deles. */
const silhouette = (list: Building[]) =>
  list
    .map((b, i) => {
      const top = HEIGHT - b.h;
      const body = `M${b.x} ${HEIGHT}V${top}h${b.w}V${HEIGHT}z`;
      const roofs = [
        "",
        `M${b.x + 8} ${top}v-14h${b.w - 16}v14z`,
        `M${b.x + 6} ${top}v-9h14v9z`,
        `M${b.x + b.w / 2 - 1} ${top}v-34h2v34z`,
        `M${b.x + 5} ${top}v-12h${b.w - 10}v12zM${b.x + 12} ${top - 12}v-12h${b.w - 24}v12z`,
      ];
      return body + roofs[(i * 7) % roofs.length];
    })
    .join("");

const far = silhouette(skyline(77, (d, r) => 330 - d * 150 + r * 120));
const near = skyline(2024, (d, r) => 270 - d * 130 + r * 140);
const nearShape = silhouette(near);

/** A luz se espalha do navegador para as bordas da cidade. */
const delay = (x: number) => ({
  transitionDelay: `${Math.round((Math.abs(x - CENTER) / CENTER) * 900)}ms`,
});

const cables = [0, 1, 2, 3, 4, 5, 6, 7]
  .map(
    (i) =>
      `M1866 ${208 + i * 22} ${1660 + i * 22} 462M1934 ${208 + i * 22} ${2140 - i * 22} 462`,
  )
  .join("");

export default function City({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="chao" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#08090f" stopOpacity="0" />
          <stop offset="1" stopColor="#08090f" />
        </linearGradient>
      </defs>
      <path d={far} className="far" />

      {/* Antenas da Avenida Paulista */}
      <path
        d="M712 300 728 92l16 208M716 250h24M719 210h18M722 170h12M725 130h6M728 92V52M1672 300l14-170 14 170M1676 250h20M1679 210h14M1682 170h8M1686 130V96"
        fill="none"
        stroke="#313a5c"
        strokeWidth="2"
      />
      <circle cx="728" cy="50" r="3" className="beacon" />
      <circle cx="1686" cy="94" r="3" className="beacon" />

      <path d={nearShape} fill="#08090f" />
      {near.map((b) => (
        <path
          key={b.x}
          d={b.windows}
          strokeDasharray={b.dash}
          className={b.neutral ? "lit lit-neutral" : "lit"}
          style={delay(b.x)}
        />
      ))}

      {/* Farol Santander */}
      <path
        fill="#0e1120"
        d="M560 510V250h14v-42h14v-38h12v-26h10v-22h16v22h10v26h12v38h14v42h14v260z"
      />
      <path d="M618 122V70" stroke="#313a5c" strokeWidth="2" />
      <circle cx="618" cy="68" r="3" className="beacon" />
      <path
        d="M572 264V510M585 222V510M598 184V510M611 150V510M625 150V510M638 184V510M651 222V510M664 264V510"
        className="lit"
        strokeDasharray="6 8 6 8 6 22 6 8"
        style={delay(618)}
      />

      {/* Ponte Estaiada */}
      <path
        d="M1846 510 1900 190l54 320M1862 190l76 320M1938 190l-76 320M1640 466h520"
        fill="none"
        stroke="#313a5c"
        strokeWidth="8"
      />
      <path d={cables} className="cable" style={delay(1900)} />

      {/* As luzes somem antes do chão, que tem a cor da página */}
      <path d={`M0 380h${WIDTH}v131H0z`} fill="url(#chao)" />

      {/* MASP */}
      <path fill="#08090f" d="M410 396h158v114H410z" />
      <path
        d="M428 428h122"
        className="lit"
        strokeDasharray="11 3"
        style={{ ...delay(490), strokeWidth: 22 }}
      />
      <path
        d="M424 400v110M554 400v110M420 404h138M420 450h138"
        stroke="#d8402f"
        strokeWidth="8"
      />
    </svg>
  );
}
