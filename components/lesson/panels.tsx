'use client';

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Panel, PanelItem, ParentNote, SceneCard, Slide, Tone } from '@/lib/lesson-types';
import { lessonNumber, toArabicDigits } from '@/lib/arabic';
import { characterSrc, propSrc } from '@/lib/characters';
import { CheckIcon, LampGrid, PAINT_TOOLS, PaintIcon, ReplayIcon, type PaintTool, ReadAlong } from './parts';
import { PixelGrid, type ActivityResult } from './activities';
import { savedCard } from './activities2';
import { usePropStyle } from './prop-sizes';
import { GridExample } from './grid';
import { PrintBadgeButton } from './awards';
import type { Unit } from '@/lib/content-types';
import { AskIcon, CloudIcon, KeyWords, RepeatIcon, SunIcon } from './routine';
import styles from './lesson.module.css';
import { ltr } from './ltr';
import { splitWords } from '@/engine/speech';

/** Explain panels: parts appear one per narrated sentence (item.at ≤ reached). */
/** 1.3 s5: a smiling face in squares, what the phone's screen looks like up close. */
const PIXEL_FACE = [
  [0, 0, 0, 0, 0, 0, 0],
  [0, 0, 1, 0, 1, 0, 0],
  [0, 0, 1, 0, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0],
  [0, 1, 0, 0, 0, 1, 0],
  [0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0],
];

export function ExplainPanel({ panel, reached, all, solved = false, lit = 0, onSolved = () => {}, onResult }: { lit?: number; panel: Panel; reached: number; all: boolean; solved?: boolean; onSolved?: () => void; onResult?: (r: ActivityResult) => void }) {
  const on = (at: number) => all || at <= reached;
  const items = panel.items ?? [];
  const [thought, setThought] = useState(false); // detective: «فكّرتُ!» was pressed
  switch (panel.layout) {
    case 'worked':
      // Template T1: a solved example, one numbered row per part, each shown with the sentence that explains it
      return (
        <div className={styles.worked} data-big={panel.big || undefined}>
          <div className={styles.kindRow}>
            <span className={styles.kindChip} data-kind="worked">
              <LineIcon name="check" size={18} />
              {panel.badge}
            </span>
            <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>
          </div>
          {(panel.groups ?? []).map((g, i) => (
            <Appear key={g.label} on={on(g.at)} className={styles.workedRow} >
              <div className={styles.workedInner} data-tone={g.tone}>
                <div className={styles.workedName}>
                  <span className={styles.workedNumber} aria-hidden="true">{(i + 1).toLocaleString('ar-EG')}</span>
                  <b>{ltr(g.label)}</b>
                </div>
                <ul className={styles.workedItems}>
                  {g.items.map((it) => (
                    <li key={it.label} data-on={on(it.at)}>
                      {it.image?.startsWith('icon:') ? <LineIcon name={it.image.slice(5)} size={34} color="#2E8BC0" /> : it.image && <img src={propSrc(it.image)} alt="" draggable={false} />}
                      <span>{ltr(it.label)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Appear>
          ))}
        </div>
      );
    case 'detective':
      // Template T2: a «what if?» question with no options; the child only thinks
      return (
        <div className={styles.detective}>
          <span className={styles.kindChip} data-kind="detective">
            <LineIcon name="search" size={18} />
            {panel.badge}
          </span>
          <h2>{ltr(panel.title)}</h2>
          <div className={styles.detectiveBody} data-steps={panel.steps ? '' : undefined}>
            {panel.steps?.map((step, i) => (
              <Fragment key={step.image ?? 'lens'}>
                {i > 0 && (
                  <svg width="44" height="30" viewBox="0 0 44 30" fill="none" stroke="#A998D0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M40 15H6M16 5L6 15l10 10" />
                  </svg>
                )}
                {step.image ? (
                  <span className={styles.stepPicture} data-lit={solved || i < lit || undefined}>
                    <img src={propSrc(step.image)} alt={step.alt} draggable={false} />
                    {/* the same frame with the change the answer makes, laid exactly over it */}
                    {step.after && <img className={styles.stepAfter} src={propSrc(step.after)} alt="" draggable={false} />}
                  </span>
                ) : (
                  // T2-Detective-L13: a magnifier over the screen's small squares
                  <span className={styles.stepLens} data-lit={solved || i < lit || undefined} role="img" aria-label={step.alt}>
                    <span aria-hidden="true">
                      {step.lens!.flat().map((v, k) => (
                        <span key={k} data-on={v === 1 || undefined} />
                      ))}
                    </span>
                  </span>
                )}
              </Fragment>
            ))}
            {panel.image && (
              <span className={styles.crossedOut} data-lit={solved || thought || undefined} aria-hidden="true">
                <img src={propSrc(panel.image)} alt="" draggable={false} />
              </span>
            )}
            {panel.lines && (
              <div>
                {panel.lines?.[0] && <p className={styles.detectiveStatement}>{ltr(panel.lines[0])}</p>}
                {panel.lines?.[1] && (
                  <p className={styles.detectiveQuestion}>
                    <span aria-hidden="true">؟</span>
                    {ltr(panel.lines[1])}
                  </p>
                )}
              </div>
            )}
          </div>
          {panel.button && !solved && !thought && (
            <button
              type="button"
              className={styles.thoughtButton}
              aria-disabled={!all || undefined}
              onClick={() => {
                if (!all || !panel.answer) return;
                setThought(true);
                onResult?.({ tone: 'ok', title: null, line: panel.answer, talk: true });
              }}
            >
              {panel.button}
            </button>
          )}
        </div>
      );
    case 'flow':
      return (
        <div className={styles.explain}>
          {panel.badge ? (
            <div className={styles.kindRow}>
              <span className={styles.kindChip} data-kind="worked">
                <LineIcon name="check" size={18} />
                {panel.badge}
              </span>
              <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>
            </div>
          ) : (
            panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>
          )}
          <div className={styles.flow} data-plain={panel.plain || undefined}>
            {items.map((it, i) => (
              <FlowItem key={i} item={it} index={i} last={i === items.length - 1} on={on(it.at)} numbered={panel.numbered} plain={panel.plain} />
            ))}
          </div>
          {panel.footer && (
            <Appear on={on(panel.footer.at)} className={styles.flowFooter} >
              {panel.footer.image && <img src={propSrc(panel.footer.image)} alt="" />}
              {panel.footer.spaces ? (
                // 2.2: the spaces between words and the full stop are marked
                <span className={styles.spacedSentence}>
                  <b>
                    {panel.footer.text.split(' ').map((w, k, all) => (
                      <span key={k}>
                        {w.replace(/\.$/, '')}
                        {w.endsWith('.') && <mark className={styles.stopMark}>.</mark>}
                        {k < all.length - 1 && <mark className={styles.spaceMark} />}
                      </span>
                    ))}
                  </b>
                  {panel.footer.legend && (
                    // founder: two separate tips, each with its own mark, never read as one sentence
                    <span className={styles.sentenceTips}>
                      <small>
                        <mark className={styles.spaceMark} aria-hidden="true" /> {panel.footer.legend[0]}
                      </small>
                      <small>
                        <mark className={styles.stopMark} aria-hidden="true">.</mark> {panel.footer.legend[1]}
                      </small>
                    </span>
                  )}
                </span>
              ) : (
                <b>{panel.footer.text}</b>
              )}
            </Appear>
          )}
        </div>
      );
    case 'cards':
      return (
        <div className={styles.explain}>
          <PanelHead panel={panel} />
          <div className={styles.cards} data-big={panel.big || undefined} data-plain={panel.plain || undefined} data-wide={panel.wide || undefined} data-look={panel.look}>
            {panel.lead && (
              <span className={styles.leadImage}>
                <img src={propSrc(panel.lead)} alt="" draggable={false} />
              </span>
            )}
            {items.map((it, i) => (
              <Frag key={i}>
                {panel.equals && i > 0 && (
                  <span className={styles.equals} aria-hidden="true">
                    =
                  </span>
                )}
                <Appear on={on(it.at)} className={styles.card} tone={it.tone}>
                  {panel.numbered && <span className={styles.cardNumber}>{toArabicDigits(i + 1)}</span>}
                  {it.image === 'icon:lock' ? (
                    // Board L33-02: a lock on a white tile over six password dots.
                    <>
                      <span className={styles.lockTile}>
                        <LineIcon name="lock" size={54} color="var(--tasawi-purple)" />
                      </span>
                      <span className={styles.passDots} aria-hidden="true">
                        {[0, 1, 2, 3, 4, 5].map((d) => (
                          <span key={d} />
                        ))}
                      </span>
                    </>
                  ) : panel.look && it.image?.startsWith('icon:') ? (
                    // Boards L34-02 (white disk, icon in the card's colour) and L35-02 (tinted tile).
                    <span className={styles.lookIcon} aria-hidden="true">
                      <LineIcon name={it.image.slice(5)} size={panel.look === 'steps' ? 52 : 36} />
                    </span>
                  ) : (
                    <ItemImage image={it.image} big={panel.big} />
                  )}
                  {panel.wide ? (
                    <span className={styles.cardWords}>
                      <b className={styles.cardLabel}>{ltr(it.label)}</b>
                      {it.sub && <span className={styles.cardSub}>{it.sub}</span>}
                    </span>
                  ) : (
                    <>
                      <b className={styles.cardLabel}>{ltr(it.label)}</b>
                      {it.sub && <span className={styles.cardSub}>{it.sub}</span>}
                    </>
                  )}
                  {it.button && (
                    <span className={styles.saveChip}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 3h11l3 3v15H5z" />
                        <path d="M8 3v6h8V3M8 21v-7h8v7" />
                      </svg>
                      {it.button}
                    </span>
                  )}
                </Appear>
              </Frag>
            ))}
          </div>
          {panel.names && (
            <Appear on={on(panel.names.at)} className={styles.namesExample}>
              <span>{panel.names.intro}</span>
              <span className={styles.goodName}>
                <span className={styles.nameIcon} aria-hidden="true">
                  <CheckIcon size={16} color="#fff" />
                </span>
                {panel.names.good}
              </span>
              <span className={styles.badName}>
                <span className={styles.nameIcon} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </span>
                {panel.names.bad}
              </span>
            </Appear>
          )}
          {panel.note && (
            <Appear
              on={on(panel.note.at)}
              className={panel.note.icon ? `${styles.noteHint} ${panel.note.icon === 'candy' ? styles.noteCandy : ''}` : panel.note.plain ? styles.notePlain : styles.note}
            >
              {/* Board L35-02: an orange sweet on a peach line («مثل الحلوى…»). */}
              {panel.note.icon && (
                <LineIcon name={panel.note.icon} size={30} color={panel.note.icon === 'candy' ? 'var(--tasawi-orange)' : 'var(--tasawi-deep)'} width={panel.note.icon === 'candy' ? 2.2 : 2.4} />
              )}
              {!panel.note.plain && !panel.note.icon && <CheckIcon size={16} color="var(--feedback-correct-text)" />}
              {panel.note.text}
            </Appear>
          )}
        </div>
      );
    case 'body': {
      // Board L12-05: the body in the middle, inputs on the right (eyes, ears), outputs on the left.
      const [inputs, outputs] = panel.groups ?? [];
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <div className={styles.body}>
            {panel.image && <img className={styles.bodyImage} src={characterSrc(panel.image)} alt="" draggable={false} />}
            <svg className={styles.bodyLines} width="756" height="380" viewBox="0 0 756 380" aria-hidden="true">
              <g data-on={inputs ? on(inputs.at) : true}>
                <path d="M520 52 Q460 48 398 70" stroke="#E09A00" />
                <circle cx="398" cy="70" r="7" fill="#E09A00" />
                <path d="M520 150 Q478 108 421 84" stroke="#E09A00" />
                <circle cx="421" cy="84" r="7" fill="#E09A00" />
              </g>
              <g data-on={outputs ? on(outputs.at) : true}>
                <path d="M236 70 Q310 86 379 92" stroke="#2E9E6A" />
                <circle cx="379" cy="92" r="7" fill="#2E9E6A" />
                <path d="M236 200 Q300 196 318 122" stroke="#2E9E6A" />
                <circle cx="318" cy="122" r="7" fill="#2E9E6A" />
              </g>
            </svg>
            {[inputs, outputs].map((g, gi) =>
              g ? (
                <Appear key={g.label} on={on(g.at)} className={styles.bodySide} tone={g.tone}>
                  {g.items.map((it, k) => (
                    <span key={it.label} className={styles.bodyItem} data-side={gi === 0 ? 'in' : 'out'} data-row={k} data-tone={g.tone}>
                      <b>{ltr(it.label)}</b>
                      {it.sub && <span>{it.sub}</span>}
                    </span>
                  ))}
                  <span className={styles.bodyGroupLabel} data-side={gi === 0 ? 'in' : 'out'}>
                    {ltr(g.label)}
                  </span>
                </Appear>
              ) : null,
            )}
          </div>
        </div>
      );
    }
    case 'feature':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <div className={styles.feature}>
            {panel.image && (
              <span className={styles.featureImage}>
                <img src={panel.image.startsWith('prop_') ? propSrc(panel.image) : characterSrc(panel.image)} alt="" />
              </span>
            )}
            {panel.mark && (
              <span className={styles.featureMark} aria-hidden="true">
                {panel.mark}
              </span>
            )}
            {items.length > 0 && (
            <ul className={styles.featureList}>
              {items.map((it, i) => (
                <Appear key={i} as="li" on={on(it.at)} className={it.image?.startsWith('icon:') ? styles.featureItem : undefined}>
                  {it.image?.startsWith('icon:') && (
                    <span className={styles.featureIcon}>
                      <LineIcon name={it.image.slice(5)} color="var(--tasawi-deep)" />
                    </span>
                  )}
                  {ltr(it.label)}
                </Appear>
              ))}
            </ul>
            )}
          </div>
        </div>
      );
    case 'boxes':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <div className={styles.boxes}>
            {items.map((it, i) => (
              // Board L32-02: the chest first, then the list; a lock beside each private thing and a
              // tick beside each thing we may share.
              <Appear key={i} on={on(it.at)} className={styles.box} tone={it.tone}>
                {it.image && <img className={styles.boxImage} src={propSrc(it.image)} alt="" draggable={false} />}
                <span className={styles.boxText}>
                  <b>{ltr(it.label)}</b>
                  <ul>
                    {it.list?.map((x) => (
                      <li key={x}>
                        {it.tone === 'mint' ? (
                          <LineIcon name="check" size={18} color="var(--feedback-correct)" width={2.4} />
                        ) : (
                          <LineIcon name="lock" size={18} color="var(--gold-shadow)" />
                        )}
                        {x}
                      </li>
                    ))}
                  </ul>
                </span>
              </Appear>
            ))}
          </div>
        </div>
      );
    case 'statement':
      return (
        <div className={styles.statement}>
          <span className={styles.statementIcon} data-icon={panel.icon} aria-hidden="true">
            {panel.icon === 'heart' ? '♥' : '?'}
          </span>
          <p>
            {panel.lines?.map((l, i) => (
              <span key={i}>{ltr(l)}</span>
            ))}
          </p>
        </div>
      );
    case 'term':
      // Board L43-02: a new word with its picture, then numbered steps in a row.
      return (
        <div className={styles.explain}>
          <div className={styles.termHead}>
            {panel.image && <img src={propSrc(panel.image)} alt={panel.imageAlt ?? ''} className={styles.termImage} draggable={false} />}
            <div>
              {panel.tag?.text && <span className={styles.wordTag}>{panel.tag.text}</span>}
              {panel.title && (
                <h2 className={styles.termTitle}>
                  {ltr(panel.title)}
                  {panel.latin && (
                    <span lang="en" dir="ltr" className={styles.termLatin}>
                      {' '}
                      {panel.latin}
                    </span>
                  )}
                </h2>
              )}
            </div>
          </div>
          <ol className={styles.termSteps}>
            {items.map((it, i) => (
              <Appear key={i} as="li" on={on(it.at)} className={styles.termStep}>
                {i > 0 && (
                  <svg className={styles.termArrow} width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#B9AFCB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                )}
                <span className={styles.termCard}>
                  <span className={styles.seqNumber} aria-hidden="true">
                    {toArabicDigits(i + 1)}
                  </span>
                  <b>{ltr(it.label)}</b>
                </span>
              </Appear>
            ))}
          </ol>
        </div>
      );
    case 'tree': {
      // Board L44-02: the big task, its parts below, and the first part split again (764×290 area).
      const groups = panel.groups ?? [];
      const W = 764;
      const childLeft = (i: number) => 550 - i * 176; // right to left, 148 px wide
      const kids = groups[0]?.items ?? [];
      const kidLeft = (k: number) => childLeft(0) + 74 - 44 + (1 - k) * 96; // 88 px wide, under the first part
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <div className={styles.tree} style={{ width: W }}>
            <svg width={W} height="290" viewBox={`0 0 ${W} 290`} className={styles.treeLines} aria-hidden="true">
              {groups.length > 0 && <path d={`M382 52V78M${childLeft(groups.length - 1) + 74} 78H${childLeft(0) + 74}`} data-on={on(groups[0]!.at)} />}
              {groups.map((g, i) => (
                <path key={i} d={`M${childLeft(i) + 74} 78V104`} data-on={on(g.at)} />
              ))}
              {kids.length > 0 && (
                <path
                  d={`M${childLeft(0) + 74} 146V170M${kidLeft(kids.length - 1) + 44} 170H${kidLeft(0) + 44}${kids.map((_, k) => `M${kidLeft(k) + 44} 170V196`).join('')}`}
                  data-on={on(kids[0]!.at)}
                  data-tone="gold"
                />
              )}
            </svg>
            {panel.card && <span className={styles.treeRoot}>{panel.card}</span>}
            {groups.map((g, i) => (
              <Appear key={i} on={on(g.at)} className={styles.treeNode} tone={g.tone}>
                <span style={{ left: childLeft(i) }}>{ltr(g.label)}</span>
              </Appear>
            ))}
            {kids.map((it, k) => (
              <Appear key={`k${k}`} on={on(it.at)} className={styles.treeLeaf}>
                <span style={{ left: kidLeft(k) }}>{ltr(it.label)}</span>
              </Appear>
            ))}
          </div>
        </div>
      );
    }
    case 'sequence':
      // Board L42-02: the same steps in two orders, a picture card per step; one row right, one wrong.
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          {panel.groups?.map((g, k) => (
            <Appear key={k} on={on(g.at)} className={styles.seqRow} tone={g.tone}>
              <ol className={styles.seqSteps} aria-label={g.label}>
                {g.items.map((it, i) => (
                  <li key={i} className={styles.seqStep}>
                    {i > 0 && (
                      <svg className={styles.seqArrow} width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#B9AFCB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M19 12H5M11 6l-6 6 6 6" />
                      </svg>
                    )}
                    <span className={styles.seqCard}>
                      <span className={styles.seqNumber} aria-hidden="true">
                        {toArabicDigits(i + 1)}
                      </span>
                      {it.image && <img src={propSrc(it.image)} alt={it.label} draggable={false} />}
                    </span>
                  </li>
                ))}
              </ol>
              <span className={styles.seqMark} aria-hidden="true">
                {g.tone === 'mint' ? (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                ) : (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                )}
              </span>
            </Appear>
          ))}
        </div>
      );
    case 'grid':
      return panel.grid ? <GridExample title={panel.title} map={panel.grid} program={panel.program ?? []} solution={panel.solution} on={all || reached >= 0} solved={solved} onSolved={onSolved} retry={panel.retry ?? null} retryOver={panel.retryOver ?? null} success={panel.success ?? null} onResult={onResult} /> : null;
    case 'condition':
      // Board L45-02: the orange condition card, then «cold → coat» and «sunny → no coat».
      return (
        <div className={styles.explain}>
          <KindHead panel={panel} kind="condition" />
          {panel.card && (
            <Appear on={on(0)} className={styles.kindCard} tone="orange">
              <KeyWords text={panel.card} kind="condition" />
            </Appear>
          )}
          <div className={styles.conditionCases}>
            {items.map((it, i) => (
              <Appear key={i} on={on(it.at)} className={styles.conditionCase}>
                {i === 0 ? <CloudIcon size={70} /> : <SunIcon size={70} />}
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#B9AFCB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
                <span className={styles.conditionCoat} data-no={i > 0 || undefined}>
                  <img src={propSrc('prop_coat')} alt="" draggable={false} />
                  {i > 0 && (
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#E5534B" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  )}
                </span>
                <b>{ltr(it.label)}</b>
              </Appear>
            ))}
          </div>
        </div>
      );
    case 'repeat':
      // Board L45-03: the mint repeat card and the long way it replaces, Sawi doing it three times,
      // then the condition / repetition contrast strip.
      return (
        <div className={styles.explain}>
          <KindHead panel={panel} kind="repeat" />
          <div className={styles.repeatRow}>
            {panel.card && (
              <Appear on={on(0)} className={styles.kindCard} tone="mint">
                <KeyWords text={panel.card} kind="repeat" />
              </Appear>
            )}
            {panel.strike && (
              <Appear on={on(panel.strike.at)} className={styles.repeatStrike}>
                <s>{panel.strike.text}</s>
              </Appear>
            )}
          </div>
          {panel.times && (
            <Appear on={on(panel.times.at)} className={styles.repeatTimes}>
              {Array.from({ length: panel.times.count }, (_, i) => (
                <span key={i} data-lift={i % 2 === 1 || undefined}>
                  <img src={characterSrc(panel.times!.image)} alt="" draggable={false} />
                  <b aria-hidden="true">{toArabicDigits(i + 1)}</b>
                </span>
              ))}
            </Appear>
          )}
          {panel.contrast && (
            <div className={styles.contrast}>
              {panel.contrast.map((c, i) => (
                <Appear key={i} on={on(c.at)} className={styles.contrastItem} tone={c.tone}>
                  <b>{c.label}</b>
                  {(c.ask || c.text) && <span>{[c.ask, c.text].filter(Boolean).join(' ')}</span>}
                </Appear>
              ))}
            </div>
          )}
        </div>
      );
    case 'word':
      // Board L41-02: a new word with its meaning, beside a recipe card that starts the steps.
      return (
        <div className={styles.wordPanel}>
          <div className={styles.wordSide}>
            {panel.tag?.text && <span className={styles.wordTag}>{panel.tag.text}</span>}
            {panel.title && <h2 className={styles.wordTitle}>{ltr(panel.title)}</h2>}
            {panel.lines?.map((l, i) => (
              <p key={i} className={styles.wordMeaning}>
                {ltr(l)}
              </p>
            ))}
          </div>
          <div className={styles.recipe}>
            {panel.card && <b className={styles.recipeTitle}>{panel.card}</b>}
            <ol>
              {items.map((it, i) => (
                <Appear key={i} as="li" on={on(it.at)}>
                  <span className={styles.recipeNumber} aria-hidden="true">
                    {toArabicDigits(i + 1)}
                  </span>
                  {ltr(it.label)}
                </Appear>
              ))}
            </ol>
            <span className={styles.recipeMore} aria-hidden="true">
              …
            </span>
          </div>
        </div>
      );
    case 'guess':
      // Board L33-03: easy-to-guess passwords in groups, each card marked with a red ✗.
      return (
        <div className={styles.explain}>
          <PanelHead panel={panel} />
          {panel.groups?.map((g, k) => (
            <Appear key={k} on={on(g.at)} className={styles.guessGroup}>
              <span className={styles.guessHead}>
                {g.icon && (
                  <span className={styles.guessIcon} aria-hidden="true">
                    <LineIcon name={g.icon} size={18} color="var(--tasawi-purple)" />
                  </span>
                )}
                {ltr(g.label)}
              </span>
              <ul className={styles.guessCards} style={{ '--cols': g.items.length } as CSSProperties}>
                {g.items.map((it, i) => (
                  <li key={i} className={styles.guessCard}>
                    <span className={styles.guessX} aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </span>
                    <b dir="auto" data-latin={/^[\x20-\x7E]+$/.test(it.label) || undefined}>
                      {ltr(it.label)}
                    </b>
                  </li>
                ))}
              </ul>
            </Appear>
          ))}
        </div>
      );
    case 'mix':
      // Board L33-04: letters, numbers, symbols; then a lock grows stronger, one row at a time.
      return (
        <div className={styles.explain}>
          <PanelHead panel={panel} />
          <div className={styles.mixParts}>
            {items.map((it, i) => (
              <Appear key={i} on={on(it.at)} className={styles.mixPart}>
                <b>{ltr(it.label)}</b>
                <span dir="ltr">{it.sub}</span>
              </Appear>
            ))}
          </div>
          <ol className={styles.ladder}>
            {panel.ladder?.map((r, i) => (
              <li key={i} className={`${styles.appear} ${styles.ladderRow}`} data-on={on(r.at)} style={{ transitionDelay: all ? undefined : `${i * 0.4}s` }}>
                <span className={styles.ladderWord}>{r.text}</span>
                <span className={styles.ladderMeter}>
                  <LineIcon name="lock" size={18} color={r.level > 1 ? 'var(--feedback-correct-text)' : 'var(--feedback-retry-text)'} />
                  <span dir="ltr">
                    {[1, 2, 3, 4].map((d) => (
                      <i key={d} data-on={d <= r.level || undefined} />
                    ))}
                  </span>
                </span>
                <b className={styles.ladderLabel} data-strong={r.strong || undefined}>
                  {r.label}
                </b>
              </li>
            ))}
          </ol>
        </div>
      );
    case 'checks':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <div className={styles.checks}>
            {items.map((it, i) => (
              <Appear key={i} on={on(it.at)} className={styles.check}>
                <CheckIcon size={18} />
                {ltr(it.label)}
              </Appear>
            ))}
          </div>
          {panel.example && (
            <Appear on={on(panel.example.at)} className={styles.example}>
              <span>{panel.example.intro}</span>
              <b>{panel.example.text}</b>
              {panel.warning && <span className={styles.warning}>{panel.warning}</span>}
            </Appear>
          )}
        </div>
      );
    case 'rules':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <div className={styles.rules}>
            {panel.card && <h3 className={styles.rulesTitle}>{panel.card}</h3>}
            <ul>
              {items.map((it, i) => (
                <Appear key={i} as="li" on={on(it.at)}>
                  {/* Board L35-05: each rule with its picture (table, bed, clock) on a peach tile. */}
                  {it.image?.startsWith('icon:') && (
                    <span className={styles.ruleIcon} aria-hidden="true">
                      <LineIcon name={it.image.slice(5)} size={28} color="var(--tasawi-orange)" />
                    </span>
                  )}
                  <span>{ltr(it.label)}</span>
                </Appear>
              ))}
            </ul>
          </div>
        </div>
      );
    case 'donut':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <div className={styles.donutWrap}>
            <Donut items={items} />
            <ul className={styles.donutLegend}>
              {items.map((it) => (
                <li key={it.label}>
                  <span style={{ background: DONUT_COLORS[it.tone ?? 'lilac'] }} aria-hidden="true" />
                  {ltr(it.label)}
                </li>
              ))}
            </ul>
          </div>
          {panel.note && (
            <Appear on={on(panel.note.at)} className={styles.donutNote}>
              {panel.note.text}
            </Appear>
          )}
        </div>
      );
    case 'network':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <Network mode={panel.mode ?? 'network'} origin={panel.origin} glow={all || reached >= 1} />
        </div>
      );
    case 'keyboard': {
      // 2.1 s5 (board L21-05): each key lights up as it is named (one per sentence); its card is
      // the highlighted one, the others keep their colour dot.
      const current = [...items].reverse().find((it) => on(it.at)) ?? null;
      const now = all ? null : current;
      return (
        <div className={styles.explain}>
          <MiniKeyboard lit={now?.key ?? null} />
          <div className={styles.keyLegend}>
            {items.map((it) => (
              <Appear key={it.label} on={on(it.at)} className={styles.keyCard}>
                <span className={styles.keyCardInner} data-now={now === it || undefined}>
                  <span className={styles.keyDot} style={{ background: KEY_DOT[it.key!] ?? 'var(--tasawi-border)' }} aria-hidden="true" />
                  <span>
                    <b className={styles.keyName}>{ltr(it.label)}</b>
                    {/* the key's own name as a small keycap, on its own line in every card (never split) */}
                    <bdi className={styles.keyCap}>{it.key}</bdi>
                    <span className={styles.keySub}>{it.sub}</span>
                  </span>
                </span>
              </Appear>
            ))}
          </div>
        </div>
      );
    }
    case 'pixels':
      // 1.3 s5: a phone, then its screen seen very close: small squares, one of them named «بكسل»
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <div className={styles.pixels} role="img" aria-label={panel.imageAlt}>
            {panel.image && <img src={propSrc(panel.image)} alt="" draggable={false} />}
            <svg width="60" height="30" viewBox="0 0 44 30" fill="none" stroke="#A998D0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M40 15H6M16 5L6 15l10 10" />
            </svg>
            <Appear on={on(items[0]?.at ?? 0)} className={styles.pixelZoom}>
              <span className={styles.pixelScreen} data-lit={on(items[1]?.at ?? 0) || undefined} aria-hidden="true">
                {PIXEL_FACE.flat().map((v, i) => (
                  <span key={i} data-on={v === 1} />
                ))}
              </span>
              <span className={styles.pixelName}>{items[0]?.label}</span>
            </Appear>
          </div>
        </div>
      );
    case 'pixelrows': {
      // 1.3 s6 (worked example): the «+» is lit row by row, each with its three digits beside it
      const rows = panel.pixelRows ?? [];
      return (
        <div className={styles.explain}>
          <div className={styles.kindRow}>
            <span className={styles.kindChip} data-kind="worked">
              <LineIcon name="check" size={18} />
              {panel.badge}
            </span>
            <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>
          </div>
          <ol className={styles.pixelRows}>
            {rows.map((row, r) => {
              const lit = on(items[r]?.at ?? r);
              return (
                <li key={r} data-lit={lit || undefined} aria-label={`الصف ${toArabicDigits(r + 1)}: ${lit ? row.join(' ') : row.map(() => 0).join(' ')}`}>
                  <span className={styles.pixelRowCells} aria-hidden="true">
                    {row.map((v, c) => (
                      <span key={c} data-on={(lit && v === 1) || undefined} />
                    ))}
                  </span>
                  <b aria-hidden="true">{lit ? row.join(' ') : ''}</b>
                </li>
              );
            })}
          </ol>
        </div>
      );
    }
    case 'faces':
      // 1.3 s4 (board L13-04): Sawi's faces as lamp grids, each with its name, one per narrated part
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <div className={styles.faces}>
            {items.map((it, i) => (
              <Appear key={i} on={on(it.at)} className={styles.faceCard}>
                {it.grid && <LampGrid grid={it.grid} dot={22} gap={8} pad={14} radius={22} glow={11} />}
                <span>{ltr(it.label)}</span>
              </Appear>
            ))}
          </div>
        </div>
      );
    case 'bin':
      // 2.3 s3: a file goes to the recycle bin, and comes back.
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
          <div className={styles.binDemo}>
            <span className={styles.binDemoFile}>
              <svg width="80" height="80" viewBox="0 0 64 64" aria-hidden="true">
                <path d="M14 6h24l12 12v38a2 2 0 01-2 2H14a2 2 0 01-2-2V8a2 2 0 012-2z" fill="#fff" stroke="#F7A9C4" strokeWidth="3" strokeLinejoin="round" />
                <path d="M38 6v12h12" fill="#F7A9C4" stroke="#F7A9C4" strokeWidth="3" strokeLinejoin="round" />
                <circle cx="31" cy="38" r="8" fill="#FFBE21" />
              </svg>
              <span className={styles.binFileName}>{panel.file}</span>
            </span>
            <span className={styles.binArrows} aria-hidden="true">
              <span className={`${styles.binArrow} ${styles.binDelete}`}>
                <ArrowIcon color="var(--tasawi-orange)" size={40} />
                {panel.deleteLabel}
              </span>
              <Appear on={on(1)} className={`${styles.binArrow} ${styles.binRestore}`}>
                <ArrowIcon color="var(--feedback-correct)" size={40} toEnd={false} />
                {panel.restoreLabel}
              </Appear>
            </span>
            <span className={styles.binDemoFile} data-bin="">
              <svg width="72" height="72" viewBox="0 0 64 64" aria-hidden="true">
                <path d="M16 20h32l-3 34a3 3 0 01-3 3H22a3 3 0 01-3-3z" fill="#DDF0FB" stroke="#240F60" strokeWidth="3" strokeLinejoin="round" />
                <path d="M12 20h40M26 14h12" stroke="#240F60" strokeWidth="3" strokeLinecap="round" />
                <path d="M27 28v22M37 28v22" stroke="#7CC3EA" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <b>{panel.binLabel}</b>
            </span>
          </div>
          {panel.note && (
            <Appear on={on(panel.note.at)} className={styles.binNote}>
              <LineIcon name="restore" color="var(--tasawi-deep)" width={2.4} />
              {panel.note.text}
            </Appear>
          )}
        </div>
      );
    default:
      return null;
  }
}

/** Board L21-05: a physical keyboard (left to right, as on a real one), key widths in px. */
const MINI_KEYS: [string, number][][] = [
  [...'١٢٣٤٥٦٧٨٩٠'].map((k): [string, number] => [k, 50]).concat([['Backspace', 130]]),
  [...'ضصثقفغعهخحج'].map((k): [string, number] => [k, 50]).concat([['', 74]]),
  [...'شسيبلاتنمكط'].map((k): [string, number] => [k, 50]).concat([['Enter', 74]]),
  [['⇧', 106] as [string, number]].concat([...'ءؤرىةوزظ'].map((k): [string, number] => [k, 50]), [['⇧', 130]]),
  [['ع / E', 106], ['Space', 400], ['', 130]],
];
/** The special keys keep their colour (board L21-05); the one being named glows gold. */
const KEY_DOT: Record<string, string> = { Space: '#FFBE21', Enter: '#7CC3EA', Backspace: '#FF8A65', 'ع / E': '#9EE0D6' };
const KEY_TONE: Record<string, string> = { Space: '#E09A00', Enter: '#7CC3EA', Backspace: '#FF8A65', 'ع / E': '#9EE0D6' };

function MiniKeyboard({ lit }: { lit: string | null }) {
  return (
    <div className={styles.miniKeyboard} aria-hidden="true">
      {MINI_KEYS.map((row, r) => (
        <div key={r}>
          {row.map(([k, w], i) => (
            <span
              key={i}
              style={{ width: w, ...(KEY_TONE[k] ? ({ '--key-tone': KEY_TONE[k] } as CSSProperties) : {}) }}
              data-special={KEY_TONE[k] ? '' : undefined}
              data-lit={lit === k || undefined}
            >
              {k === 'Backspace' ? (
                <>
                  ⌫ <small>Backspace</small>
                </>
              ) : k === 'Enter' ? (
                <>
                  ↵ <small>Enter</small>
                </>
              ) : k === 'Space' ? (
                <small>Space</small>
              ) : (
                k
              )}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** The panel title, with a small tag at the far side when the board has one (L33-02, L33-04). */
function PanelHead({ panel }: { panel: Panel }) {
  if (!panel.title) return null;
  if (!panel.tag?.text) return <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>;
  return (
    <div className={styles.panelHead}>
      <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>
      <span className={styles.panelTag} data-strong={panel.tag.strong ? '' : undefined}>
        {panel.tag.text}
        {panel.tag.strong && <b> {panel.tag.strong}</b>}
      </span>
    </div>
  );
}

/** The title with the kind's chip «يسأل: هل…؟» / «يسأل: كم مرة؟» (boards L45-02, L45-03). */
function KindHead({ panel, kind }: { panel: Panel; kind: 'condition' | 'repeat' }) {
  if (!panel.title && !panel.tag?.text) return null;
  return (
    <div className={styles.panelHead}>
      {panel.title && <h2 className={styles.panelTitle}>{ltr(panel.title)}</h2>}
      {panel.tag?.text && (
        <span className={styles.kindChip} data-kind={kind}>
          {kind === 'condition' ? <AskIcon /> : <RepeatIcon />}
          {panel.tag.text}
        </span>
      )}
    </div>
  );
}

function Frag({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

function Appear({
  on,
  className,
  tone,
  children,
  as = 'div',
}: {
  on: boolean;
  className?: string;
  tone?: Tone;
  children: ReactNode;
  as?: 'div' | 'li';
}) {
  const Tag = as;
  return (
    <Tag className={`${styles.appear} ${className ?? ''}`} data-on={on} data-tone={tone}>
      {children}
    </Tag>
  );
}

function FlowItem({ item, index, last, on, numbered, plain }: { item: PanelItem; index: number; last: boolean; on: boolean; numbered?: boolean; plain?: boolean }) {
  return (
    <>
      <Appear on={on} className={styles.flowItem} tone={item.tone}>
        {numbered && <span className={styles.cardNumber}>{toArabicDigits(index + 1)}</span>}
        <ItemImage image={item.image} />
        <b className={styles.flowLabel} data-small={(numbered && !item.big) || undefined}>
          {ltr(item.label)}
        </b>
        {item.sub && <span className={styles.cardSub}>{item.sub}</span>}
      </Appear>
      {!last && (
        <span className={styles.flowArrow} aria-hidden="true">
          <ArrowIcon color={plain ? '#B9AFCB' : 'var(--tasawi-purple)'} size={plain ? 30 : undefined} />
        </span>
      )}
    </>
  );
}

const ICONS: Record<string, string> = {
  lock: 'M7.5 11h9a2.5 2.5 0 012.5 2.5v5a2.5 2.5 0 01-2.5 2.5h-9A2.5 2.5 0 015 18.5v-5A2.5 2.5 0 017.5 11zM8 11V8a4 4 0 018 0v3',
  person: 'M12 4a4 4 0 100 8 4 4 0 000-8zM5 20c1-4 4-6 7-6s6 2 7 6',
  trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  finger: 'M9 11V5.5a1.5 1.5 0 013 0V11M12 10V4a1.5 1.5 0 013 0v7M15 10.5V7a1.5 1.5 0 013 0v7.5c0 4-2.5 6.5-6 6.5s-5-1.5-7-5l-1.5-2.5a1.5 1.5 0 012.5-1.5L9 14',
  // Unit 3 icons, as drawn on boards L34-02, L35-02, L35-05 and L32-02.
  hand: 'M9 11V5.5a1.5 1.5 0 013 0V11M12 10V4a1.5 1.5 0 013 0v7M15 10.5V7a1.5 1.5 0 013 0v7.5c0 4-2.5 6.5-6 6.5s-5-1.5-7-5l-1.5-2.5a1.5 1.5 0 012.5-1.5L9 14',
  block: 'M12 3a9 9 0 100 18 9 9 0 000-18zM5.6 5.6l12.8 12.8',
  talk: 'M4 5h16v11H9l-5 4zM8 10h8M8 13h5',
  code: 'M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12',
  pencil: 'M14 4l6 6-9 9H5v-6z',
  video: 'M5 6h9a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2zM16 10l5-3v10l-5-3z',
  candy: 'M12 7a5 5 0 100 10 5 5 0 000-10zM7 12L3 9v6zM17 12l4-3v6z',
  food: 'M4 11h16M6 11v8M18 11v8M8 4v4M12 4v4M16 4v4',
  bed: 'M3 18v-7a2 2 0 012-2h14a2 2 0 012 2v7M3 14h18M7 9V6',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4',
  sun: 'M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1',
  click1: 'M9 3v4M5 5l2 2M3 9h4M10 9l9 4-4 1-1 4z',
  click2: 'M8 3v3M4 5l2 2M2 9h3M9 9l9 4-4 1-1 4zM16 4l1 1M19 7l1 1',
  drag: 'M8 13V6a1.5 1.5 0 013 0v6M11 11V5a1.5 1.5 0 013 0v6M14 11V7a1.5 1.5 0 013 0v7c0 4-2 7-6 7-3 0-4-2-6-5l-2-3a1.5 1.5 0 012.5-1.5L8 13',
  file: 'M7 3h7l5 5v13H7zM14 3v5h5',
  folder: 'M3 7a2 2 0 012-2h5l2 2h7a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  bin: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
  brush: 'M4 20c2 0 4-1 4-3a2 2 0 10-4 0M8 17L19 6a2 2 0 00-3-3L5 14',
  eraser: 'M7 20h10M5 15l8-8 5 5-6 6H8z',
  bucket: 'M5 11l7-7 7 7-7 7zM19 15s2 2 2 3a2 2 0 01-4 0c0-1 2-3 2-3',
  shapes: 'M4 13h7v7H4zM17 4a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM17 14l4 6h-8z',
  undo: 'M9 7L4 12l5 5M4 12h11a5 5 0 010 10h-3',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z',
  next: 'M9 6l6 6-6 6',
  calc: 'M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2zM8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2',
  restore: 'M20 12a8 8 0 11-2.3-5.6M20 4v5h-5',
};

/** Board icons drawn as line art at 24×24 (L14-05 item tiles, L23-03 note). */
function LineIcon({ name, size = 26, color = 'currentColor', width = 2.2 }: { name: string; size?: number; color?: string; width?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

/** A padlock, closed or open (as on boards L33-01 and L33-06). */
function LockIcon({ open, size, color }: { open: boolean; size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2.5" />
      <path d={open ? 'M8 11V8a4 4 0 017.5-2' : 'M8 11V8a4 4 0 018 0v3'} />
    </svg>
  );
}

/** A long arrow pointing to the inline end (left in RTL), as on boards L11-03 and L23-03. */
function ArrowIcon({ color, size = 38, toEnd = true }: { color: string; size?: number; toEnd?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={toEnd ? 'M19 12H5M11 6l-6 6 6 6' : 'M5 12h14M13 6l6 6-6 6'} />
    </svg>
  );
}

/** Board L21-02: the mouse with its click arcs (one, two) or a drag arrow. */
function MouseIcon({ kind }: { kind: string }) {
  const body = (wheel: string) => (
    <>
      <rect x="20" y="10" width="24" height="40" rx="12" fill="#fff" stroke="#240F60" strokeWidth="3" />
      <path d="M32 10v14M20 24h24" stroke="#240F60" strokeWidth="3" />
      <rect x="29.5" y="15" width="5" height="7" rx="2.5" fill={wheel} />
    </>
  );
  return (
    <svg className={styles.mouseIcon} width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      {kind === 'drag' ? (
        <>
          <g transform="translate(-6 4)">{body('#2BB3A3')}</g>
          <path d="M42 40h14M50 34l6 6-6 6" fill="none" stroke="#FE7101" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          {body('#FFBE21')}
          <path d="M14 16 a8 8 0 0 1 8 -8" fill="none" stroke="#FE7101" strokeWidth="3" strokeLinecap="round" />
          {kind === 'click2' && <path d="M9 16 a13 13 0 0 1 13 -13" fill="none" stroke="#FE7101" strokeWidth="3" strokeLinecap="round" />}
        </>
      )}
    </svg>
  );
}

/** Board L23-01: the cluttered desktop's files, each a different colour and kind, in board order. */
const MESSY: [string, 'lines' | 'plain' | 'dot' | 'photo'][] = [
  ['#B9AFCB', 'lines'],
  ['#FF8A65', 'plain'],
  ['#7CC3EA', 'dot'],
  ['#B9AFCB', 'plain'],
  ['#9EE0D6', 'lines'],
  ['#FFBE21', 'plain'],
  ['#F7A9C4', 'photo'],
  ['#B9AFCB', 'lines'],
];
function MessyFile({ k }: { k: number }) {
  const [color, kind] = MESSY[k % MESSY.length]!;
  return (
    <svg width="40" height="40" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 6h24l12 12v38a2 2 0 01-2 2H14a2 2 0 01-2-2V8a2 2 0 012-2z" fill="#fff" stroke={color} strokeWidth="3" strokeLinejoin="round" />
      <path d="M38 6v12h12" fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round" />
      {kind === 'lines' && <path d="M20 30h22M20 37h22M20 44h16" stroke="#B9AFCB" strokeWidth="3" strokeLinecap="round" />}
      {kind === 'dot' && <circle cx="31" cy="38" r="8" fill="#FFBE21" />}
      {kind === 'photo' && (
        <>
          <rect x="19" y="28" width="24" height="22" rx="3" fill="#B9D7FF" />
          <circle cx="31" cy="40" r="6" fill="#8C84A3" />
          <path d="M26 35l2-4 2 4M32 35l2-4 2 4" fill="#8C84A3" />
        </>
      )}
    </svg>
  );
}

/** Board L23-02: a sheet of paper with a folded corner and a gold dot. */
function FileSheet() {
  return (
    <svg width="110" height="110" viewBox="0 0 64 64" aria-hidden="true" style={{ flex: 'none' }}>
      <path d="M14 6h24l12 12v38a2 2 0 01-2 2H14a2 2 0 01-2-2V8a2 2 0 012-2z" fill="#fff" stroke="#7CC3EA" strokeWidth="3" strokeLinejoin="round" />
      <path d="M38 6v12h12" fill="#7CC3EA" stroke="#7CC3EA" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="31" cy="38" r="8" fill="#FFBE21" />
    </svg>
  );
}

function ItemImage({ image, big }: { image?: string; big?: boolean }) {
  const sized = usePropStyle(image);
  if (!image) return null;
  if (image.startsWith('icon:') && PAINT_TOOLS.has(image.slice(5))) {
    return (
      <span className={styles.itemIcon} aria-hidden="true">
        <PaintIcon tool={image.slice(5) as PaintTool} size={44} />
      </span>
    );
  }
  if (image.startsWith('icon:')) {
    const d = ICONS[image.slice(5)];
    return (
      <span className={styles.itemIcon} aria-hidden="true">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} />
        </svg>
      </span>
    );
  }
  if (image.startsWith('mouse:')) return <MouseIcon kind={image.slice(6)} />;
  if (image === 'sheet') return <FileSheet />;
  if (image.startsWith('bulbs:')) {
    const n = Number(image.slice(6));
    const pattern = n === 1 ? [1] : [1, 0, 1, 1, 0];
    return (
      <span className={styles.bulbs} aria-hidden="true">
        {pattern.map((on, i) => (
          <img key={i} src={propSrc(on ? 'prop_bulb_on' : 'prop_bulb_off')} alt="" style={{ height: n === 1 ? 96 : 46 }} />
        ))}
      </span>
    );
  }
  if (image === 'pixels') {
    return <PixelGrid grid={[[0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0], [0, 0, 1, 0, 0]]} size={14} />;
  }
  return (
    <span className={styles.itemImage} data-big={big || undefined} style={sized ? { height: 'auto' } : undefined}>
      <img src={propSrc(image)} alt="" style={sized} />
    </span>
  );
}

const TONE_COLORS: Record<Tone, string> = { sky: '#7CC3EA', gold: '#FFBE21', mint: '#5DC28E', rose: '#F27BA8', lilac: '#B9A3E3', orange: '#FE7101' };

/** Board L35-03: pastel slices, drawn clockwise from the top. */
const DONUT_COLORS: Record<Tone, string> = { sky: '#B9D7FF', gold: '#FFD36B', mint: '#9EE0D6', rose: '#F7A9C4', lilac: '#C9B8EC', orange: '#FFC08A' };

function Donut({ items }: { items: PanelItem[] }) {
  const total = items.reduce((a, b) => a + (b.value ?? 1), 0);
  const r = 100;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg className={styles.donut} width="240" height="240" viewBox="-28 -28 276 276" role="img" aria-label={items.map((i) => i.label).join('، ')}>
      {items.map((it) => {
        const len = ((it.value ?? 1) / total) * c;
        const el = (
          <circle
            key={it.label}
            cx="110"
            cy="110"
            r={r}
            fill="none"
            stroke={DONUT_COLORS[it.tone ?? 'lilac']}
            strokeWidth="44"
            strokeDasharray={`${len} ${c - len}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 110 110)"
          />
        );
        offset += len;
        return el;
      })}
    </svg>
  );
}

/** The unknown sender's picture on the message cards (boards L31-01, L32-01, L34-07): a grey person. */
function Avatar({ size, icon }: { size: number; icon: number }) {
  return (
    <span className={styles.avatarDot} style={{ width: size, height: size }} aria-hidden="true">
      <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none" stroke="#B9AFCB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="4" />
        <path d="M5 20c1-4 4-6 7-6s6 2 7 6" />
      </svg>
    </span>
  );
}

/** Device pictures on the 3.1 boards (24×24 line art). */
const DEVICE: Record<'phone' | 'laptop' | 'tablet', ReactNode> = {
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2 19h20" />
    </>
  ),
  tablet: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),
};

/** A white 64px tile with a coloured border and pressed shadow, and a device in it (boards L31-02, L31-03). */
function DeviceTile({ x, y, color, kind }: { x: number; y: number; color: string; kind: keyof typeof DEVICE }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="5" width="64" height="64" rx="20" fill={color} />
      <rect x="1.5" y="1.5" width="61" height="61" rx="18.5" fill="#fff" stroke={color} strokeWidth="3" />
      <svg x="16" y="16" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#240F60" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {DEVICE[kind]}
      </svg>
    </g>
  );
}

/** A message on a gold tile (board L31-03): size, tile colour, icon size. */
function Envelope({ x, y, size, fill, icon }: { x: number; y: number; size: number; fill: string; icon: number }) {
  const at = (size - icon) / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="4" width={size} height={size} rx="12" fill="rgba(36,15,96,.12)" />
      <rect x="0" y="0" width={size} height={size} rx="12" fill={fill} />
      <svg x={at} y={at} width={icon} height={icon} viewBox="0 0 24 24" fill="none" stroke="#240F60" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    </g>
  );
}

/**
 * 3.1, as drawn on the boards: devices on coloured tiles joined to the globe (L31-02, "network"),
 * or one message from «جهازي» copied to more and more devices (L31-03, "spread").
 * Coordinates are the board's (764 wide). The lines light up when the voice reaches the drawing.
 */
function Network({ mode, origin, glow }: { mode: 'network' | 'spread'; origin?: string; glow: boolean }) {
  if (mode === 'spread') {
    // The board's curves: from the phone to the first copies, then from each copy to two more.
    const curve = (x1: number, y1: number, c1: number, c2: number, x2: number, y2: number) => `M${x1} ${y1} C ${c1} ${y1}, ${c2} ${y2}, ${x2} ${y2}`;
    const middle = [40, 145, 250];
    const ends = [
      [40, 10],
      [40, 80],
      [145, 120],
      [145, 175],
      [250, 215],
      [250, 280],
    ];
    return (
      <svg className={styles.network} data-mode="spread" data-glow={glow || undefined} viewBox="0 0 764 290" role="img" aria-label="رسالة تخرج من جهاز، ثم تُنسخ وتصل إلى أجهزة كثيرة">
        <g className={styles.netPaths}>
          {middle.map((y) => (
            <path key={y} d={curve(640, 145, 520, 420, 300, y)} />
          ))}
          {ends.map(([from, to]) => (
            <path key={`${from}-${to}`} d={curve(260, from!, 200, 160, 110, to!)} />
          ))}
        </g>
        <DeviceTile x={648} y={113} color="#6D2EC1" kind="phone" />
        <text x="680" y="205" textAnchor="middle" className={styles.netLabel}>
          {origin}
        </text>
        <Envelope x={470} y={122} size={46} fill="#FFBE21" icon={27} />
        {[17, 122, 227].map((y) => (
          <Envelope key={y} x={276} y={y} size={40} fill="#FFD36B" icon={24} />
        ))}
        {[-6, 64, 104, 160, 200, 264].map((y) => (
          <Envelope key={y} x={80} y={y} size={34} fill="#FFE6A8" icon={20} />
        ))}
      </svg>
    );
  }
  const lines: [number, number, number, number, string][] = [
    [382, 150, 120, 70, '#FFD36B'],
    [382, 150, 120, 230, '#9EE0D6'],
    [382, 150, 640, 70, '#FFD36B'],
    [382, 150, 640, 230, '#9EE0D6'],
    [382, 150, 250, 40, '#B9D7FF'],
    [382, 150, 520, 260, '#B9D7FF'],
    [120, 70, 250, 40, '#EDE6F9'],
    [640, 230, 520, 260, '#EDE6F9'],
  ];
  const devices: [number, number, string, keyof typeof DEVICE][] = [
    [88, 38, '#FFD36B', 'phone'],
    [88, 198, '#9EE0D6', 'laptop'],
    [608, 38, '#FFD36B', 'tablet'],
    [608, 198, '#9EE0D6', 'phone'],
    [218, 8, '#B9D7FF', 'laptop'],
    [488, 228, '#B9D7FF', 'tablet'],
  ];
  return (
    <svg className={styles.network} data-mode="network" data-glow={glow || undefined} viewBox="0 0 764 300" role="img" aria-label="أجهزة كثيرة متصلة بالإنترنت بخطوط ملوّنة">
      <defs>
        <radialGradient id="netGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F3EDF9" />
          <stop offset="0.7" stopColor="#fff" />
        </radialGradient>
      </defs>
      <rect width="764" height="300" rx="24" fill="url(#netGlow)" />
      <g className={styles.netLines}>
        {lines.map(([x1, y1, x2, y2, c], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} />
        ))}
      </g>
      <circle cx="382" cy="150" r="62" fill="rgba(109,46,193,.15)" />
      <circle cx="382" cy="150" r="50" fill="#6D2EC1" />
      <svg x="355" y="123" width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </svg>
      {devices.map(([x, y, c, k], i) => (
        <DeviceTile key={i} x={x} y={y} color={c} kind={k} />
      ))}
    </svg>
  );
}

/** Salma's drawing in 2.4: a sun with a black line across it. */
function SunScribble() {
  return (
    <svg width="260" height="190" viewBox="0 0 320 250" role="img" aria-label="شمس، وفوقها خط أسود">
      <circle cx="150" cy="110" r="46" fill="#FFBE21" />
      {Array.from({ length: 8 }, (_, k) => (
        <rect key={k} x="147" y="30" width="6" height="22" rx="3" fill="#FFBE21" transform={`rotate(${k * 45} 150 110)`} />
      ))}
      <path d="M40 150c40-60 80 30 120-10s80-60 120-20" fill="none" stroke="#262039" strokeWidth="12" strokeLinecap="round" />
    </svg>
  );
}

/* ================= other templates ================= */

/** Where the voice is in the panel: sentence of the slide, and the word in that sentence. */
export interface PanelRead {
  sentence: number;
  word: number;
  length: number;
}

/** Words of a text with the read-along states: all upcoming, the k-th now, or all read. */
function PanelWords({ text, current }: { text: string; current: number | 'next' | 'read' }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((w, k) => (
        <span
          key={k}
          className={styles.word}
          data-state={current === 'read' ? 'read' : current === 'next' ? 'next' : k === current ? 'now' : k < current ? 'read' : 'next'}
        >
          {w}
          {k < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

/**
 * Off-screen activity (CLAUDE.md §8): the spoken steps are read along in the panel; the gold
 * highlight runs on the step text. A sentence said for two steps (2.2) is shared between them by
 * word count; a sentence that is no step (the opening call, e.g. «حان وقت المغامرة!») lights the title.
 */
export function OffscreenPanel({
  title,
  steps,
  stepAt,
  stepTo,
  note,
  moreNotes,
  printCard,
  reached,
  all,
  read,
  onReplay,
}: {
  title: string | null;
  steps: string[];
  /** Sentence of the slide at which each step appears (the step is shown as its sentence is read). */
  stepAt: number[];
  /** Last sentence of a step that spans several sentences (defaults to `stepAt`). */
  stepTo?: number[];
  note: string | null;
  /** Further parent notes with a topic (2.2: keyboard language on real devices); folded, opened by the parent. */
  moreNotes?: ParentNote[];
  /** «اطبع بطاقتك»: the welcome card's printed line and its «من:» label (2.4). */
  /** «اطبع بطاقتك» beside step 1, and its print sheet (2.4). */
  printCard?: { texts: PrintTexts; cardText: string; fromLabel: string };
  reached: number;
  all: boolean;
  /** The voice in the panel, or null when no panel line is being read. */
  read: PanelRead | null;
  /** «اسمع مرة أخرى» in the panel, when no bubble carries it. */
  onReplay?: () => void;
}) {
  const count = (t: string) => t.split(/\s+/).filter(Boolean).length;
  // highlight position for each step (and the title) for the sentence being read
  const stepState = (i: number): number | 'next' | 'read' => {
    if (!read) return 'read';
    const last = stepTo?.[i] ?? stepAt[i]!;
    if (last < read.sentence) return 'read';
    if (stepAt[i]! > read.sentence) return 'next';
    if (last > stepAt[i]!) {
      // a step of several sentences: its text is split at the full stops, one part per sentence
      const parts = steps[i]!.split(/(?<=[.!؟])\s+/);
      const j = Math.min(read.sentence - stepAt[i]!, parts.length - 1);
      const before = parts.slice(0, j).reduce((a, p) => a + count(p), 0);
      return read.word < 0 ? (j === 0 ? -1 : before) : before + Math.floor((Math.min(read.word, read.length) / Math.max(1, read.length)) * count(parts[j]!));
    }
    const group = steps.map((_, k) => k).filter((k) => stepAt[k] === read.sentence);
    const total = group.reduce((a, k) => a + count(steps[k]!), 0);
    const pos = read.word < 0 ? -1 : Math.floor((Math.min(read.word, read.length) / Math.max(1, read.length)) * total);
    let from = 0;
    for (const k of group) {
      const n = count(steps[k]!);
      if (k === i) return pos < from ? 'next' : pos >= from + n ? 'read' : pos - from;
      from += n;
    }
    return 'read';
  };
  const titleState: number | 'read' =
    read && title && !steps.some((_, k) => stepAt[k]! <= read.sentence && read.sentence <= (stepTo?.[k] ?? stepAt[k]!)) && read.word >= 0 && read.word < read.length
      ? Math.floor((read.word / Math.max(1, read.length)) * count(title))
      : 'read';
  return (
    <div className={styles.offscreen}>
      <h2 className={styles.panelTitle} data-offscreen="" data-missing={title ? undefined : 'TODO(content)'}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FE7101" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 11l8-7 8 7" />
          <path d="M6 10v10h12V10" />
        </svg>
        {title && <PanelWords text={title} current={titleState} />}
        {/* the steps have no bubble, so «اسمع مرة أخرى» sits in the panel */}
        {all && onReplay && (
          <button type="button" className={styles.panelReplay} onClick={onReplay}>
            <ReplayIcon />
            اسمع مرة أخرى
          </button>
        )}
      </h2>
      <ol className={styles.steps} aria-live="polite">
        {steps.map((s, i) => (
          <Appear key={i} as="li" on={all || reached >= (stepAt[i] ?? i + 1)}>
            <span className={styles.stepNumber} aria-hidden="true">
              {toArabicDigits(i + 1)}
            </span>
            <span>
              <PanelWords text={s} current={stepState(i)} />
            </span>
            {i === 0 && printCard && <PrintCardButton {...printCard} />}
          </Appear>
        ))}
      </ol>
      {note && (
        // The parent note comes last, after the last step has been read.
        <Appear on={all} className={styles.parentNote}>
          <b>ملاحظة للأهل:</b> {note}
          {moreNotes?.map((m, i) => <MoreNote key={i} note={m} />)}
        </Appear>
      )}
    </div>
  );
}

/** Latin key names (Alt, Shift, Control) drawn as small keys, read left to right inside the Arabic line. */
function withKeys(text: string) {
  // two letters or more: «ع / E» stays as written
  return text.split(/([A-Za-z]{2,}(?:\s*\+\s*[A-Za-z]{2,})*)/).map((part, i) =>
    /^[A-Za-z]{2}/.test(part) ? (
      <bdi key={i} dir="ltr" className={styles.noteKeys}>
        {part.split(/\s*\+\s*/).map((k, j) => (
          <span key={j}>
            {j > 0 && ' + '}
            <kbd>{k}</kbd>
          </span>
        ))}
      </bdi>
    ) : (
      part.replace(/\u200f/g, '')
    ),
  );
}

/**
 * A further parent note (2.2 «لغة الكتابة», also shown in 2.1): a button under the main note; it opens
 * a card over the steps, and any tap anywhere closes it again (founder, Dec 2026).
 */
function MoreNote({ note }: { note: ParentNote }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (button.current?.contains(e.target as Node)) return; // the button toggles by itself
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('pointerdown', close, true);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', close, true);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  const p = note.parts;
  return (
    <span className={styles.moreNote}>
      <button ref={button} type="button" className={styles.moreNoteButton} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v6M12 7.5v.01" />
        </svg>
        <b>ملاحظة للأهل{note.topic ? `: ${note.topic}` : ''}</b>
        <svg className={styles.moreNoteChevron} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <span className={styles.moreNoteCard} role="note">
          {p ? (
            <>
              <span className={styles.moreNoteIntro}>{withKeys(p.intro)}</span>
              <span className={styles.moreNoteLead}>{p.lead}</span>
              <span className={styles.moreNoteRows}>
                {p.rows.map((r) => (
                  <span key={r.device} className={styles.moreNoteRow}>
                    <b>{r.device}</b>
                    <span>{withKeys(r.text)}</span>
                  </span>
                ))}
              </span>
              {p.outro && <span className={styles.moreNoteOutro}>{p.outro}</span>}
            </>
          ) : (
            withKeys(note.text)
          )}
        </span>
      )}
    </span>
  );
}

export function ReflectionCard({
  label,
  question,
  hint,
  titleSize,
  icon,
  quote,
  read = null,
  along = false,
  onReplay,
}: {
  label?: string;
  question: string | null;
  hint?: string;
  titleSize?: number;
  icon?: 'pixels' | 'squares';
  quote?: string | null;
  /** quote: the word being read (whole line), or null when nothing is read. */
  read?: number | null;
  /** The question is also the spoken line: it is read along inside the card (no bubble). */
  along?: boolean;
  onReplay?: () => void;
}) {
  if (quote !== undefined) {
    // Board L43-07: the lesson message in big words, its last sentence quieter, signed by the speaker.
    const parts = (question ?? '').split(/(?<=[.!؟])\s+/);
    const end = parts.length > 1 ? parts.pop()! : null;
    const main = parts.join(' ');
    const mainWords = main.split(/\s+/).filter(Boolean).length;
    const state = (offset: number, count: number): number | 'next' | 'read' =>
      read === null ? 'read' : read < offset ? (read < 0 && offset === 0 ? -1 : 'next') : read >= offset + count ? 'read' : read - offset;
    return (
      <figure className={styles.quoteCard}>
        <span className={styles.quoteMark} aria-hidden="true">
          ”
        </span>
        <blockquote>
          <p className={styles.quoteMain}>
            <PanelWords text={main} current={state(0, mainWords)} />
          </p>
          {end && (
            <p className={styles.quoteEnd}>
              <PanelWords text={end} current={state(mainWords, end.split(/\s+/).length)} />
            </p>
          )}
        </blockquote>
        {quote && <figcaption>{quote}</figcaption>}
        {onReplay && read === null && (
          <button type="button" className={styles.panelReplay} onClick={onReplay}>
            <ReplayIcon />
            اسمع مرة أخرى
          </button>
        )}
      </figure>
    );
  }
  return (
    <div className={styles.reflection} data-labelled={Boolean(label) || undefined}>
      {label && <span className={styles.reflectionLabel}>{label}</span>}
      <h2 style={titleSize ? { fontSize: titleSize } : undefined}>
        {along ? (
          <PanelWords
            text={question ?? ''}
            current={read === null ? 'read' : read < 0 ? 'next' : read}
          />
        ) : (
          question
        )}
      </h2>
      {hint &&
        (label ? (
          // «لا تكتب»: a quiet row with a thinking face (board L31-07)
          <div className={styles.reflectionHint}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--tasawi-purple)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3a9 9 0 100 18 9 9 0 000-18z" />
              <path d="M9 10h.01M15 10h.01M8.5 14.5c2 2 5 2 7 0" />
            </svg>
            <p>{hint}</p>
          </div>
        ) : icon === 'squares' ? (
          // board L13-08: floor tiles and a squared notebook page with a smile, beside the hint
          <div className={styles.reflectionRow}>
            <span className={styles.squarePics} aria-hidden="true">
              <span className={styles.floorTiles}>
                {Array.from({ length: 16 }, (_, i) => (
                  <span key={i} data-dark={(Math.floor(i / 4) + i) % 2 === 1 || undefined} />
                ))}
              </span>
              <span className={styles.notebook}>
                {[0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0].map((v, i) => (
                  <span key={i} data-on={v === 1 || undefined} />
                ))}
              </span>
            </span>
            <p>{hint}</p>
          </div>
        ) : icon === 'pixels' ? (
          // board L13-08: a small dot picture beside the hint
          <div className={styles.reflectionRow}>
            <PixelGrid grid={[[0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0], [0, 0, 1, 0, 0]]} size={14} />
            <p>{hint}</p>
          </div>
        ) : (
          <p>{hint}</p>
        ))}
      {along && onReplay && read === null && (
        <div className={styles.reflectionReplay}>
          <button type="button" className={styles.panelReplay} onClick={onReplay}>
            <ReplayIcon />
            اسمع مرة أخرى
          </button>
        </div>
      )}
    </div>
  );
}

const STAR_PATH = 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z';
const Star = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d={STAR_PATH} fill="var(--tasawi-gold)" stroke="#E09A00" strokeWidth="1" strokeLinejoin="round" />
  </svg>
);
const CONFETTI: [number, number, string, number][] = [
  [120, 30, '#FFBE21', 20], [200, 70, '#FE7101', -30], [330, 40, '#6D2EC1', 45], [420, 24, '#16A36F', -15], [560, 52, '#FFBE21', 60],
  [640, 30, '#FE7101', 10], [700, 80, '#6D2EC1', -50], [60, 110, '#16A36F', 25], [740, 120, '#FFBE21', -20], [250, 20, '#E5534B', 35],
];
const Confetti = () => (
  <span className={styles.confettiStill} aria-hidden="true">
    {CONFETTI.map(([x, y, color, turn]) => (
      <i key={`${x}-${y}`} style={{ left: x, top: y, background: color, transform: `rotate(${turn}deg)` }} />
    ))}
  </span>
);
type Celebrate = NonNullable<NonNullable<Slide['closing']>['celebrate']>;

/** Template T4: the lesson star. */
export function CelebrateCard({ celebrate }: { celebrate: Celebrate }) {
  return (
    <div className={styles.celebrate}>
      <span className={styles.rays} aria-hidden="true" />
      <Confetti />
      <span className={styles.celebrateStar}>
        <Star size={180} />
      </span>
      <span className={styles.ribbon}>
        <h2>{ltr(celebrate.title)}</h2>
      </span>
      <p className={styles.starLine}>
        <Star size={26} />
        {celebrate.chip}
      </p>
    </div>
  );
}

/** Template T4c, the unit's last lesson: the badge on its lanyard, one star per lesson of the unit, and printing. */
export function BadgeCard({ celebrate, printButton }: { celebrate: Celebrate; printButton: ReactNode }) {
  const badge = celebrate.badge!;
  return (
    <div className={styles.badgeSlide}>
      <span className={styles.badgeRays} aria-hidden="true" />
      <Confetti />
      <span className={styles.medal}>
        {/* the lanyard and ring, as drawn on T4c */}
        <svg width="460" height="150" viewBox="0 0 460 150" aria-hidden="true">
          <polygon points="118,0 178,0 246,128 214,140" fill="#6D2EC1" />
          <polygon points="342,0 282,0 214,128 246,140" fill="#5223A0" />
          <path d="M148 0 L230 134" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeDasharray="7 7" fill="none" />
          <path d="M312 0 L230 134" stroke="#fff" strokeOpacity=".45" strokeWidth="3" strokeDasharray="7 7" fill="none" />
          <circle cx="230" cy="136" r="15" fill="none" stroke="#FFBE21" strokeWidth="7" />
        </svg>
        <img src={badge.image.src} alt={badge.image.alt} />
      </span>
      <div className={styles.badgeText}>
        <h2>{ltr(celebrate.title)}</h2>
        <p className={styles.starLine}>
          <Star size={20} />
          {celebrate.chip}
        </p>
        <span className={styles.unitStars} aria-hidden="true" data-many={badge.stars > 5 || undefined}>
          {Array.from({ length: badge.stars }, (_, i) => (
            <Star key={i} size={badge.stars > 5 ? 34 : 44} />
          ))}
        </span>
        {/* TODO(content): the linking line is new text the founder has not read in full (screens.md, T4c) */}
        <p className={styles.badgeLink}>
          {badge.line[0]}
          <br />
          {badge.line[1]}
        </p>
        <h3>{badge.name}</h3>
        {printButton}
      </div>
    </div>
  );
}

/** Where the narration is: the line being read, and its word (null once everything is read). */
export type LineRead = { line: number; word: number } | null;

const started = (read: LineRead, line: number) => !read || read.line > line || (read.line === line && read.word >= 0);

/** Once true it stays true: «اسمع مرة أخرى» never hides what was already shown (CLAUDE.md §8). */
function useLatch(on: boolean) {
  const [was, setWas] = useState(on);
  if (on && !was) setWas(true);
  return was || on;
}

/** The mission card of board T4b-Next-Mission; its words light up while Sawi reads them. */
export function MissionCard({ title, text, line, read }: { title: string; text: string; line: number; read: LineRead }) {
  const shown = useLatch(started(read, line));
  return (
    <div className={styles.mission} data-visible={shown} data-long={text.length > 100 || undefined}>
      <h2>
        <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 3v18" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M6 4h12l-3 4.5 3 4.5H6z" fill="#FFBE21" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        {title}
      </h2>
      <p>
        <ReadAlong words={splitWords(text)} current={read?.line === line ? read.word : -1} />
      </p>
    </div>
  );
}

/** Template T4b-Next-Mission: the next lesson's question on top, the mission below. */
export function NextCard({ next, read }: { next: NonNullable<NonNullable<Slide['closing']>['next']>; read: LineRead }) {
  return (
    <div className={styles.nextCard}>
      <div className={styles.hookTeaser}>
        <span aria-hidden="true">؟</span>
        <p>
          <small>{next.label}</small>
          <b>{ltr(next.teaser)}</b>
        </p>
      </div>
      <MissionCard title={next.title} text={next.why} line={next.missionLine} read={read} />
    </div>
  );
}

/** A lesson not rebuilt yet has one closing slide: its star card first, then the T4b pair. */
export function OldClosing({ next, read, children }: { next: NonNullable<NonNullable<Slide['closing']>['next']>; read: LineRead; children: ReactNode }) {
  const switched = useLatch(started(read, next.from));
  return switched ? <NextCard next={next} read={read} /> : <>{children}</>;
}

export function ClosingCard({ summary, number }: { summary: string | null; number: string }) {
  return (
    <div className={styles.closingCard}>
      <span className={styles.bigStar} aria-hidden="true">
        <svg width="64" height="64" viewBox="0 0 24 24">
          <path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="var(--tasawi-gold)" stroke="#E09A00" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </span>
      <h2>أحسنت يا مستكشف!</h2>
      {summary && <p>{ltr(summary)}</p>}
      <span className={styles.starChip}>{`حصلت على نجمة الدرس ${lessonNumber(number)}`}</span>
    </div>
  );
}

export function UnitClosingCard({ unit, summary, layout = 'wide' }: { unit: Unit; summary: string | null; layout?: 'wide' | 'tall' }) {
  // Boards L14-11 and L35-09: badge first (on the right), text beside it. L24-10 and L45-08: one
  // column, centred. «اطبع شارتك» prints the unit's badge sheet (Badge-U1…U4), not the slide.
  return (
    <div className={styles.unitCard} data-layout={layout}>
      <img src={unit.badge.image.src} alt={unit.badge.image.alt} className={styles.badgeImage} />
      <div className={styles.unitText}>
        <span>حصلت على شارة</span>
        <h2>{unit.badge.name}</h2>
        {summary && <p>{ltr(summary)}</p>}
        <PrintBadgeButton unit={unit} text={summary} className={styles.printChip} />
      </div>
    </div>
  );
}

/** The texts of «اطبع بطاقتك» and its sheet (doc «نصوص الشاشة», L24-09 and Print-Card). */
export type PrintTexts = { button: string | null; title: string | null; artist: string | null; footer: string | null };

/**
 * «اطبع بطاقتك» (2.4 take-home slide, beside step 1). Disabled until the child has saved a card.
 * It prints the sheet of board Print-Card (A4 portrait) with the browser's own print dialog:
 * printing is local, nothing is sent. The card comes from this device's storage (guest mode).
 */
function PrintCardButton({ texts, cardText, fromLabel }: { texts: PrintTexts; cardText: string; fromLabel: string }) {
  const [card, setCard] = useState<{ image: string; from?: string } | null>(null);
  useEffect(() => setCard(savedCard()), []);
  const print = () => {
    if (!card) return;
    // Not removed on «afterprint» (iPhone Safari fires it too early or never); it goes with the slide.
    document.body.dataset.print = 'card';
    window.print();
  };
  useEffect(
    () => () => {
      if (document.body.dataset.print === 'card') delete document.body.dataset.print;
    },
    [],
  );
  return (
    <>
      <button type="button" className={styles.printChip} data-step-button="" aria-disabled={!card || undefined} onClick={print} data-missing={texts.button ? undefined : 'TODO(content)'}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" />
        </svg>
        {texts.button}
      </button>
      {card && createPortal(<PrintSheet texts={texts} card={card} cardText={cardText} fromLabel={fromLabel} />, document.body)}
    </>
  );
}

const STAR = 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z';

/** Board Print-Card (905 × 1280 = A4 portrait), shown only in print. */
function PrintSheet({ texts, card, cardText, fromLabel }: { texts: PrintTexts; card: { image: string; from?: string }; cardText: string; fromLabel: string }) {
  const date = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  // Guest mode has no display name: the line stays empty for the child to sign by hand.
  // With accounts this is the child's display name, never the certificate name (CLAUDE.md §3.5).
  const displayName: string | null = null;
  return (
    <div className={styles.printSheet} data-testid="print-card" aria-hidden="true">
      <div className={styles.printTop}>
        <img src="/art/brand/logo_h.webp" alt="" />
        <span>{date}</span>
      </div>
      <h1 className={styles.printTitle}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={STAR} fill="#FFBE21" />
        </svg>
        {texts.title}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={STAR} fill="#FFBE21" />
        </svg>
      </h1>
      <div className={styles.printCardFace}>
        <div className={styles.printDrawing}>
          <img src={card.image} alt="" />
        </div>
        <p className={styles.printCardText}>{cardText}</p>
        <p className={styles.printCardFrom}>
          {fromLabel} {card.from && <b>{card.from}</b>}
        </p>
      </div>
      <div className={styles.printSign}>
        <div>
          <span className={styles.printArtist}>{texts.artist}</span>
          <span className={styles.printName}>{displayName}</span>
        </div>
        <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" className={styles.printMedal}>
          <circle cx="60" cy="52" r="40" fill="#FFF3CF" stroke="#FFBE21" strokeWidth="6" />
          <path d="M60 30l7 15 16 1.4-12 10.6 3.7 15.8L60 64.5 45.3 72.8 49 57 37 46.4l16-1.4z" fill="#FFBE21" />
          <path d="M38 84l-10 30 16-8 10 12 8-28M82 84l10 30-16-8-10 12-8-28" fill="#6D2EC1" />
        </svg>
      </div>
      <p className={styles.printFooter}>{texts.footer}</p>
    </div>
  );
}

/**
 * The child's welcome card hung on the library door (board L24-10): the card saved in lesson 2.4
 * on this device, or its printed line with an empty signature in guest mode without a saved card.
 */
export function DoorCard({ box, text }: { box: { left: number; top: number; width: number; height: number }; text: string | null }) {
  const [card, setCard] = useState<{ image: string; from?: string } | null>(null);
  useEffect(() => setCard(savedCard()), []);
  return (
    <div className={styles.doorCard} data-obstacle="" data-drawn={card ? true : undefined} style={box} aria-label="بطاقة الترحيب على باب المكتبة" role="img">
      {card && <img src={card.image} alt="" />}
      {text && <span className={styles.doorCardText}>{text}</span>}
      <span className={styles.doorCardFrom}>
        من: {card?.from && <b>{card.from}</b>}
      </span>
      <i data-pin="tl" />
      <i data-pin="tr" />
      <i data-pin="bl" />
      <i data-pin="br" />
    </div>
  );
}

/** Props standing in a scene (L41-01: the closed bread bag and cheese box on the park table). */
export function SceneProps({ props }: { props: NonNullable<Slide['sceneProps']> }) {
  return (
    <>
      {props.map((p, i) => (
        <img
          key={i}
          src={p.src}
          alt={p.alt}
          className={styles.sceneProp}
          draggable={false}
          data-obstacle=""
          style={{ left: p.left, top: p.top, height: p.height, transform: p.rotate ? `rotate(${p.rotate}deg)` : undefined }}
        />
      ))}
    </>
  );
}

export function SceneCards({ cards, line = -1, all = false }: { cards: SceneCard[]; line?: number; all?: boolean }) {
  return (
    <>
      {cards.map((c, i) => {
        const pos: CSSProperties = { width: c.width, height: c.height, left: c.left, top: c.top, right: c.right, bottom: c.bottom };
        if (c.kind === 'window')
          return (
            <div key={i} className={styles.sceneWindow} style={pos} data-obstacle="" data-scene-card={c.kind}>
              <div className={styles.windowBar} aria-hidden="true">
                <span />
                <span />
                <span />
                <b>{c.title}</b>
              </div>
              <div className={styles.sceneWindowBody}>
                {c.text && <p className={c.wavy ? styles.wavyText : undefined}>{ltr(c.text)}</p>}
                {c.desktop && (
                  <div className={styles.messyDesktop}>
                    {c.desktop.map((n, k) => (
                      <span key={n}>
                        <MessyFile k={k} />
                        {n}
                      </span>
                    ))}
                  </div>
                )}
                {c.drawing === 'sunScribble' && <SunScribble />}
              </div>
            </div>
          );
        if (c.kind === 'sign')
          return (
            <div key={i} className={styles.placeSign} style={pos} data-obstacle="" data-scene-card={c.kind}>
              {ltr(c.text)}
            </div>
          );
        if (c.kind === 'task')
          // L44-01: the big task on a gold card above the friends
          return (
            <div key={i} className={styles.sceneTask} style={pos} data-obstacle="" data-scene-card={c.kind}>
              <b>{ltr(c.text)}</b>
              {c.status && <span>{c.status}</span>}
            </div>
          );
        if (c.kind === 'board')
          return (
            <div key={i} className={styles.sceneBoard} style={pos} data-obstacle="" data-scene-card={c.kind}>
              {ltr(c.text)}
            </div>
          );
        if (c.kind === 'password') {
          // L33-01: the lock opens once Salma has guessed it (`openAt`): green field, open lock.
          const state = c.openAt === undefined ? undefined : all || line >= c.openAt ? 'open' : 'closed';
          return (
            <div key={i} className={styles.sceneCard} style={pos} data-obstacle="" data-scene-card={c.kind}>
              <span className={styles.sceneCardHead}>
                {state && <LockIcon open={state === 'open'} size={20} color="var(--tasawi-muted)" />}
                {c.title}
              </span>
              <span className={styles.passwordField} data-state={state}>
                {ltr(c.text)}
                {state && (
                  <span className={styles.passwordLock} aria-hidden="true">
                    <LockIcon open={state === 'open'} size={24} color="#fff" />
                  </span>
                )}
              </span>
            </div>
          );
        }
        if (c.kind === 'notice')
          return (
            <div key={i} className={styles.sceneNotice} style={pos} data-obstacle="" data-scene-card={c.kind}>
              <Avatar size={46} icon={26} />
              <span>
                <b>{c.title}</b>
                <span>{ltr(c.text)}</span>
              </span>
            </div>
          );
        return (
          <div key={i} className={styles.sceneMessage} style={pos} data-obstacle="" data-scene-card={c.kind}>
            <div className={styles.sceneMessageHead}>
              <Avatar size={38} icon={22} />
              <b>{c.title}</b>
            </div>
            <div className={styles.sceneMessageBody}>
              <span className={styles.messageBubble}>{ltr(c.text)}</span>
              {c.status && (
                <span className={styles.messageStatus}>
                  <CheckIcon size={14} color="var(--feedback-correct-text)" />
                  {c.status}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}
