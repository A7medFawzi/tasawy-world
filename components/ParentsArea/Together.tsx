'use client';

import { useCallback, useEffect, useState } from 'react';
import homework from '@/content/ui/homework.json';
import stickers from '@/content/stickers/stickers.json';
import { getSupabase } from '@/lib/supabase';
import { uiText } from '@/lib/ui-texts';
import { arDigits, type Child } from './data';
import styles from './ParentsArea.module.css';

/**
 * «حللناه معًا» (board T6-Together): the parent reviews a lesson's off-screen homework with the child and picks one
 * sticker. Only the child, the lesson id and the sticker id are stored (`homework_stickers`), visible to the family.
 * TODO(content): the sticker labels (content/stickers/stickers.json) are new text the founder has not read.
 */
const P = 'Parents-8-Together';
const t = (w: string) => uiText(P, w);
export type Homework = (typeof homework)[number];

/** The child's chosen stickers, by lesson id. */
function useStickers(childId: string) {
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);
  const load = useCallback(async () => {
    try {
      const sb = await getSupabase();
      const { data, error } = await sb.from('homework_stickers').select('lesson_id, sticker_id').eq('profile_id', childId);
      if (error) throw error;
      setChosen(Object.fromEntries((data as { lesson_id: string; sticker_id: string }[]).map((r) => [r.lesson_id, r.sticker_id])));
    } catch { setFailed(true); }
  }, [childId]);
  useEffect(() => { void load(); }, [load]);
  return { chosen, failed };
}

const Sticker = ({ id, size }: { id: string; size: number }) => {
  const s = stickers.find((x) => x.id === id);
  return s ? <img src={s.file} alt={s.alt} width={size} height={size} /> : null;
};

const chip = (h: Homework) => `${t('الدرس')} ${arDigits(h.number)} · ${h.title}`;

/** On the child's page: each finished lesson with homework, its sticker if chosen, and the way to the review. */
export function HomeworkList({ child, onOpen }: { child: Child; onOpen: (lesson: string) => void }) {
  const { chosen } = useStickers(child.id);
  const done = homework.filter((h) => child.completed.has(h.lesson));
  if (!done.length) return null;
  return (
    <section className={styles.card}>
      {done.map((h) => (
        <div key={h.lesson} className={styles.homeworkRow}>
          <span>
            <span className={styles.chip}>{chip(h)}</span>
            <b>{t('عنوان النشاط')} {h.activity}</b>
          </span>
          {chosen[h.lesson] && <Sticker id={chosen[h.lesson]!} size={48} />}
          <button type="button" className={styles.outline} onClick={() => onOpen(h.lesson)}>{t('زر')}</button>
        </div>
      ))}
    </section>
  );
}

export function Together({ child, lesson, onDone, onBack }: { child: Child; lesson: Homework; onDone: () => void; onBack: () => void }) {
  const { chosen, failed } = useStickers(child.id);
  const [picked, setPicked] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(false);
  const selected = picked ?? chosen[lesson.lesson] ?? null;

  async function save() {
    if (!selected || busy) return;
    setBusy(true); setProblem(false);
    try {
      const sb = await getSupabase();
      const row = { profile_id: child.id, lesson_id: lesson.lesson };
      // only the sticker may change on a row that exists (the table's grants)
      const { data, error } = await sb.from('homework_stickers').update({ sticker_id: selected }).match(row).select('lesson_id');
      if (error) throw error;
      if (!data?.length) {
        const added = await sb.from('homework_stickers').insert({ ...row, sticker_id: selected });
        if (added.error) throw added.error;
      }
      onDone();
    } catch { setProblem(true); setBusy(false); }
  }

  return (
    <div className={styles.together}>
      <header>
        <b>{t('اسم القسم')}</b>
        <span>{t('الطفل')} <bdi>{child.display_name}</bdi></span>
        <button type="button" className={styles.outline} onClick={onBack}>{uiText('Parents-1-Gate', 'رجوع')}</button>
      </header>
      <div className={styles.togetherBody}>
        <section className={styles.togetherCard}>
          <span className={styles.chip}>{chip(lesson)}</span>
          <h1>{t('عنوان النشاط')} {lesson.activity}</h1>
          <p>{lesson.note}</p>
          <div className={styles.togetherAct}>
            <button type="button" className={styles.deepPill} aria-disabled={!selected || busy} onClick={save}>{t('زر')}</button>
            <span>{t('بجانب الزر')}</span>
          </div>
          {(failed || problem) && <p role="alert" className={styles.error}>TODO(content)</p>}
        </section>
        <section className={styles.togetherCard}>
          <h2>{t('عنوان الملصقات')}</h2>
          <div className={styles.stickers} role="group" aria-label={t('عنوان الملصقات')}>
            {stickers.map((s) => (
              <button key={s.id} type="button" aria-pressed={selected === s.id} onClick={() => setPicked(s.id)}>
                <Sticker id={s.id} size={88} />
              </button>
            ))}
          </div>
          <p className={styles.muted}>{t('سطر الملصقات')}</p>
        </section>
      </div>
    </div>
  );
}
