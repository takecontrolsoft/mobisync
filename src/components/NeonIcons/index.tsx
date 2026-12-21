import type {JSX, ReactNode} from 'react';
import styles from './styles.module.css';

type NeonColor = 'cyan' | 'pink' | 'lime' | 'purple';

type NeonIcon = {
  label: string;
  color: NeonColor;
  paths: ReactNode;
};

const IconList: NeonIcon[] = [
  {
    label: 'Photography',
    color: 'cyan',
    paths: (
      <>
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <circle cx="12" cy="13" r="3.5" />
      </>
    ),
  },
  {
    label: 'Video',
    color: 'pink',
    paths: (
      <>
        <rect x="3" y="6.5" width="12.5" height="11" rx="2" />
        <path d="M15.5 10.5l5.5-3v9l-5.5-3z" />
      </>
    ),
  },
  {
    label: 'Games',
    color: 'lime',
    paths: (
      <>
        <rect x="2.5" y="7.5" width="19" height="9" rx="4.5" />
        <path d="M7.5 10.5v3M6 12h3" />
        <circle cx="15.5" cy="12" r="0.9" />
        <circle cx="18" cy="12" r="0.9" />
      </>
    ),
  },
  {
    label: 'Messaging',
    color: 'purple',
    paths: (
      <>
        <path d="M4 5h16v11H9l-4 3.5V16H4z" />
        <path d="M8 9h8M8 12.5h5" />
      </>
    ),
  },
  {
    label: 'Marketing',
    color: 'cyan',
    paths: (
      <>
        <path d="M4 10v4h3l7 4.5v-13L7 10z" />
        <path d="M7 14l1.5 5h2.5l-1.3-4" />
        <path d="M17.5 9.5c1 .8 1 4.2 0 5" />
      </>
    ),
  },
  {
    label: 'Social media',
    color: 'pink',
    paths: (
      <>
        <circle cx="17.5" cy="6" r="2.5" />
        <circle cx="6.5" cy="12" r="2.5" />
        <circle cx="17.5" cy="18" r="2.5" />
        <path d="M8.7 10.8l6.6-3.6M8.7 13.2l6.6 3.6" />
      </>
    ),
  },
  {
    label: 'Sync',
    color: 'lime',
    paths: (
      <>
        <path d="M5 11a7 7 0 0 1 12.5-4.3M19 13a7 7 0 0 1-12.5 4.3" />
        <path d="M17.5 3.5v3.2h-3.2M6.5 20.5v-3.2h3.2" />
      </>
    ),
  },
];

export default function NeonIcons(): JSX.Element {
  return (
    <ul className={styles.icons}>
      {IconList.map(({label, color, paths}) => (
        <li key={label} className={`${styles.icon} ${styles[color]}`}>
          <svg viewBox="0 0 24 24" role="img" aria-label={label}>
            {paths}
          </svg>
        </li>
      ))}
    </ul>
  );
}
