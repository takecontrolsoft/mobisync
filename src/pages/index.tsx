import type {JSX} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import NeonIcons from '@site/src/components/NeonIcons';
import StarField from '@site/src/components/StarField';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const videosUrl = siteConfig.customFields?.videosUrl as string;
  return (
    <header className={styles.hero}>
      <StarField />
      <div className={styles.content}>
        <p className={styles.kicker}>MobiSync</p>
        <Heading as="h1" className={styles.title}>
          Apps that bring people <span className={styles.accent}>together</span>
        </Heading>
        <p className={styles.subtitle}>Social media · Photography · Marketing · Messaging</p>
        <NeonIcons />
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/docs/intro">
            Getting started
          </Link>
          <Link className={`button button--lg ${styles.videos}`} href={videosUrl}>
            <svg className={styles.playIcon} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
            Videos
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description="Mobile devices sync to local server">
      <HomepageHeader />
    </Layout>
  );
}
