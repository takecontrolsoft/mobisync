import type {JSX} from 'react';
import styles from './styles.module.css';

type Star = {
  x: number;
  y: number;
  r: number;
  color: string;
};

const Colors = {
  cyan: 'var(--ms-cyan)',
  pink: 'var(--ms-pink)',
  lime: 'var(--ms-lime)',
  purple: 'var(--ms-purple)',
};

const LeftStars: Star[] = [
  {x: 20, y: 30, r: 5, color: Colors.cyan},
  {x: 70, y: 45, r: 5, color: Colors.cyan},
  {x: 130, y: 25, r: 5, color: Colors.pink},
  {x: 170, y: 80, r: 5, color: Colors.cyan},
  {x: 110, y: 100, r: 2.5, color: Colors.lime},
  {x: 25, y: 140, r: 3, color: Colors.purple},
  {x: 70, y: 160, r: 3.5, color: Colors.pink},
  {x: 160, y: 190, r: 5, color: Colors.lime},
  {x: 90, y: 225, r: 5, color: Colors.pink},
  {x: 130, y: 255, r: 3.5, color: Colors.lime},
];

const LeftLines: [number, number][] = [
  [0, 1], [1, 2], [1, 4], [4, 3], [4, 5], [5, 6], [6, 8], [8, 7], [7, 9], [9, 8],
];

const RightStars: Star[] = [
  {x: 60, y: 20, r: 3.5, color: Colors.purple},
  {x: 205, y: 15, r: 3, color: Colors.lime},
  {x: 50, y: 70, r: 2.5, color: Colors.pink},
  {x: 160, y: 85, r: 3, color: Colors.pink},
  {x: 55, y: 175, r: 3, color: Colors.cyan},
  {x: 135, y: 160, r: 3.5, color: Colors.purple},
  {x: 170, y: 210, r: 3.5, color: Colors.lime},
  {x: 75, y: 215, r: 4, color: Colors.purple},
  {x: 35, y: 255, r: 3, color: Colors.pink},
  {x: 115, y: 252, r: 5, color: Colors.pink},
  {x: 40, y: 300, r: 3.5, color: Colors.cyan},
  {x: 105, y: 295, r: 2.5, color: Colors.purple},
  {x: 125, y: 350, r: 5, color: Colors.cyan},
  {x: 180, y: 380, r: 2.5, color: Colors.cyan},
  {x: 145, y: 400, r: 3.5, color: Colors.lime},
];

const RightLines: [number, number][] = [
  [0, 3], [3, 1], [3, 5], [0, 4], [4, 5], [5, 6], [6, 9], [4, 7], [7, 8], [8, 10],
  [10, 11], [9, 11], [11, 12], [12, 13], [13, 14], [14, 12], [7, 9],
];

const SparkleCount = 6;

function Constellation({stars, lines, className}: {stars: Star[]; lines: [number, number][]; className: string}): JSX.Element {
  const width = Math.max(...stars.map((s) => s.x)) + 20;
  const height = Math.max(...stars.map((s) => s.y)) + 20;
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {lines.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={stars[a].x}
          y1={stars[a].y}
          x2={stars[b].x}
          y2={stars[b].y}
          stroke={stars[b].color}
          className={styles.line}
        />
      ))}
      {stars.map((s) => (
        <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} fill={s.color} color={s.color} className={styles.star} />
      ))}
    </svg>
  );
}

export default function StarField(): JSX.Element {
  return (
    <div className={styles.field} aria-hidden="true">
      <Constellation stars={LeftStars} lines={LeftLines} className={styles.left} />
      <Constellation stars={RightStars} lines={RightLines} className={styles.right} />
      {Array.from({length: SparkleCount}, (_, i) => (
        <svg key={i} className={`${styles.sparkle} ${styles[`sparkle${i + 1}`]}`} viewBox="0 0 24 24">
          <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" />
        </svg>
      ))}
    </div>
  );
}
