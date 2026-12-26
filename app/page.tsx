import { HomeStart } from '@/components/HomeStart';
import { getLevel } from '@/lib/content';
import styles from './page.module.css';

// TODO(content): there is no approved board or script text for the home page yet.
// Until the founder supplies it, this page uses only approved copy: the tagline
// (CLAUDE.md §1) and the level title from board Map-L1.
export default function HomePage() {
  const level1 = getLevel(1)!;
  return (
    <main className={`tasawi-kids ${styles.home}`}>
      <div className={styles.card}>
        <h1 className={styles.logo}>
          <img src="/art/brand/logo_h.webp" alt="تَسَاوِي" width={1000} height={325} />
        </h1>
        <p className={styles.tagline}>الفرص تتساوى.. والأحلام تكبر</p>
        <img
          className={styles.sawi}
          src="/art/characters/sawi_idle.webp"
          alt=""
          width={269}
          height={495}
        />
        <HomeStart className={styles.start} mapHref={`/map/${level1.level}`}>
          {level1.title}
        </HomeStart>
      </div>
    </main>
  );
}
