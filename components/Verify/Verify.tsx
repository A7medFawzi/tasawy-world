import Link from 'next/link';
import { IssuedCertificatePreview } from '@/components/lesson/awards';
import { certificateDate } from '@/lib/certificate-date';
import { uiText } from '@/lib/ui-texts';
import type { Verification } from '@/lib/verify';
import styles from './Verify.module.css';

/**
 * What anyone who scans a certificate sees (boards Verify-1-Valid, Verify-2-Hidden, Verify-3-NotFound): only
 * valid or not, the name (unless the parent hid it), the level and the date. Never school, age, grade or avatar.
 */
const V = 'Verify-1-Valid', H = 'Verify-2-Hidden', N = 'Verify-3-NotFound';
const Mark = ({ d }: { d: string }) => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

export function VerifyView({ result, typed }: { result: Verification | null; typed?: string }) {
  return (
    <main className={`tasawi-parents ${styles.page}`}>
      <header className={styles.header}><img src="/art/brand/logo_h.webp" alt="عالم تساوي" /></header>
      <div className={`${styles.body} ${(result?.status === 'valid' && result.name) || result?.status === 'notfound' ? styles.wide : ''}`}>
        {result?.status === 'valid' && <Valid result={result} />}
        {result?.status === 'unavailable' && <section className={styles.card}><p role="alert">TODO(content)</p></section>}
        {(!result || result.status === 'notfound') && (
          <>
            <div className={styles.column}>
            {result && (
              <section className={styles.card}>
                <span className={`${styles.icon} ${styles.iconNo}`}><Mark d="M12 7v6M12 17v.01" /></span>
                <h1>{uiText(N, 'عنوان')}</h1>
                <p>{uiText(N, 'سطر')}</p>
              </section>
            )}
            <form className={`${styles.card} ${styles.form}`} action="/verify" method="get">
              <label htmlFor="cert-id">{uiText(N, 'حقل')}</label>
              <input id="cert-id" name="id" dir="ltr" defaultValue={typed} autoComplete="off" maxLength={24} required />
              <p>{uiText(N, 'تلميح')}</p>
              <button type="submit">{uiText(N, 'زر')}</button>
            </form>
            </div>
            {result && (
              <section className={`${styles.card} ${styles.why}`}>
                <b>{uiText(N, 'لماذا')}</b>
                <ul>{[0, 1, 2].map((i) => <li key={i}>{uiText(N, 'سبب', i)}</li>)}</ul>
              </section>
            )}
          </>
        )}
        <div className={styles.foot}>
          <Link href="/" className={styles.more}>{uiText(V, 'زر')}</Link>
          <p className={styles.note}>{uiText(V, 'سطر المنصة')}</p>
        </div>
      </div>
    </main>
  );
}

function Valid({ result }: { result: Extract<Verification, { status: 'valid' }> }) {
  const rows = [
    [uiText(V, 'حقل', 0), result.name ?? uiText(H, 'الاسم')],
    [uiText(V, 'حقل', 1), uiText(V, 'المستوى')],
    [uiText(V, 'حقل', 2), certificateDate(result.issuedAt)],
    [uiText(V, 'حقل', 3), result.id],
  ];
  return (
    <>
      <div className={styles.column}>
      <section className={`${styles.card} ${styles.ok}`}>
        <span className={styles.icon}><Mark d="M5 12.5l4.5 4.5L19 7.5" /></span>
        <h1>{uiText(V, 'عنوان')}</h1>
        <p>{uiText(V, 'سطر')}</p>
      </section>
      <dl className={`${styles.card} ${styles.rows}`}>
        {rows.map(([k, v], i) => <div key={k}><dt>{k}</dt><dd><bdi dir={i === 3 ? 'ltr' : undefined}>{v}</bdi></dd></div>)}
      </dl>
      </div>
      <div className={styles.column}>
      {result.name ? (
        <>
          <b>{uiText(V, 'صورة')}</b>
          <IssuedCertificatePreview level={result.level} issued={{ id: result.id, name: result.name, issuedAt: result.issuedAt }} />
          <p className={styles.note}>{uiText(V, 'قارن')}</p>
        </>
      ) : (
        <p className={styles.note}>{uiText(H, 'سطر')}</p>
      )}
      </div>
    </>
  );
}
