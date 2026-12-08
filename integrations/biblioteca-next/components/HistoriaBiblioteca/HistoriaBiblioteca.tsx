'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import styles from './HistoriaBiblioteca.module.css';
import { acontecimientos } from './data';
import type { Acontecimiento, HistoriaBibliotecaProps } from './types';

const decades = [
  { year: 1960, label: 'Los inicios', path: 'M4 5h6l2 2 2-2h6v14h-6l-2 2-2-2H4z M12 7v14' },
  { year: 1970, label: 'Crecimiento', path: 'm3 6 9-4 9 4-9 4z M3 11l9 4 9-4 M3 16l9 4 9-4' },
  { year: 1980, label: 'Expansión', path: 'M3 20v-4h18v4 M7 16V9h10v7 M5 9l7-6 7 6' },
  { year: 1990, label: 'Automatización', path: 'M3 4h18v13H3z M8 21h8 M12 17v4' },
  { year: 2000, label: 'Recursos digitales', path: 'M5 3h14v18H5z M8 7h8 M8 11h8 M8 15h5' },
  { year: 2010, label: 'Conectividad', path: 'M2 8a16 16 0 0 1 20 0 M5 12a11 11 0 0 1 14 0 M8 16a6 6 0 0 1 8 0 M12 20h.01' },
  { year: 2020, label: 'Nuevos horizontes', path: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z' },
] as const;
const cx = (...names: string[]) => names.map(name => styles[name]).filter(Boolean).join(' ');
const pageSize = 3;

function EventImage({ event, base }: { event: Acontecimiento; base: string }) {
  return event.image ? (
    // Native images allow copying this component without next/image configuration.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${base}/${event.image.image}`} alt={event.image.source.replace(/\.[^.]+$/, '')} loading="lazy" />
  ) : (
    <div className={cx('bib-card__placeholder')} aria-hidden="true">
      <strong>{event.year}</strong><span>Memoria de la biblioteca</span>
    </div>
  );
}

export default function HistoriaBiblioteca({
  events = acontecimientos,
  assetBasePath = '/biblioteca',
  initialDecade = 1960,
  className = '',
}: HistoriaBibliotecaProps) {
  const uid = useId();
  const [selected, setSelected] = useState(() => Math.max(0, decades.findIndex(d => d.year === initialDecade)));
  const [page, setPage] = useState(0);
  const [detail, setDetail] = useState<Acontecimiento | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const base = assetBasePath.replace(/\/$/, '');
  const decade = decades[selected];
  const list = events.filter(e => Math.floor(e.year / 10) * 10 === decade.year);
  const totalPages = Math.ceil(list.length / pageSize);
  // Clamp when updated CMS data changes the number of pages.
  const currentPage = Math.min(page, Math.max(0, totalPages - 1));
  const visible = list.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (detail && !dialog.open) dialog.showModal();
    else if (!detail && dialog.open) dialog.close();
  }, [detail]);

  function choose(index: number, focus = false) {
    setSelected(index);
    setPage(0);
    if (focus) tabRefs.current[index]?.focus();
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    let next = selected;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (selected + 1) % decades.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (selected + decades.length - 1) % decades.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = decades.length - 1;
    else return;
    event.preventDefault();
    choose(next, true);
  }

  return (
    <section className={`${cx('bib-page', 'bib-page--a', 'bib-history')} ${className}`} aria-labelledby={`${uid}-title`}>
      <div className={cx('bib-wrap')}>
        <div className={cx('bib-history__intro')}>
          <div>
            <p className={cx('bib-eyebrow')}>Memoria e identidad</p>
            <h2 id={`${uid}-title`}>Historia de la<br /><span>Biblioteca UNPHU</span></h2>
            <p>Un recorrido por los hitos que han marcado nuestra biblioteca.<br />Selecciona una década y descubre sus acontecimientos.</p>
          </div>
        </div>
        <div className={cx('bib-explorer')}>
          <div className={cx('bib-decades')} role="tablist" aria-label="Décadas de la biblioteca">
            {decades.map((d, index) => (
              <button key={d.year} ref={node => { tabRefs.current[index] = node; }} className={cx('bib-decade')} type="button" role="tab"
                id={`${uid}-decade-${d.year}`} aria-controls={`${uid}-panel`} aria-selected={index === selected}
                tabIndex={index === selected ? 0 : -1} onClick={() => choose(index)} onKeyDown={onTabKey}>
                <div className={cx('bib-decade__surface')}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d.path} /></svg>
                  <strong>{d.year}</strong><span>{d.label}</span>
                </div>
              </button>
            ))}
          </div>
          <div className={cx('bib-panel')} id={`${uid}-panel`} role="tabpanel" tabIndex={0} aria-labelledby={`${uid}-decade-${decade.year}`}>
            <div className={cx('bib-panel__head')}>
              <div><p className={cx('bib-eyebrow')}>Década de {decade.year}</p><h3>{decade.label}</h3></div>
              <div className={cx('bib-dots')} role="group" aria-label="Páginas de acontecimientos">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button key={i} type="button" aria-label={`Página ${i + 1}`} aria-current={i === currentPage ? 'page' : undefined}
                    onClick={() => setPage(i)} />
                ))}
              </div>
            </div>
            <div className={cx('bib-pagination')}>
              <button className={cx('bib-arrow')} type="button" data-direction="-1" aria-label="Acontecimientos anteriores"
                disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m10 3-5 5 5 5" /></svg>
              </button>
              <div className={cx('bib-cards')}>
                {visible.map(event => (
                  <article className={cx('bib-card')} key={event.id}>
                    <div className={cx('bib-card__media')}><EventImage event={event} base={base} /></div>
                    <div className={cx('bib-card__body')}>
                      <span className={cx('bib-year')}>{event.year}</span><h4>{event.title}</h4>
                      <p className={cx('bib-card__summary')}>{event.text}</p>
                      <button className={cx('bib-read')} type="button" aria-label={`Leer más: ${event.title}`}
                        onClick={e => { openerRef.current = e.currentTarget; setDetail(event); }}>
                        Leer acontecimiento <span aria-hidden="true">↗</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              {list.length === 0 && <p>No hay acontecimientos disponibles para esta década.</p>}
              <button className={cx('bib-arrow')} type="button" data-direction="1" aria-label="Acontecimientos siguientes"
                disabled={currentPage >= totalPages - 1} onClick={() => setPage(currentPage + 1)}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
              </button>
              <span className={cx('bib-status')} role="status" aria-live="polite">
                {decade.year} · {list.length ? `Acontecimientos ${currentPage * pageSize + 1}–${Math.min((currentPage + 1) * pageSize, list.length)} de ${list.length}` : 'Sin acontecimientos'}
              </span>
            </div>
          </div>
        </div>
        <p className={cx('bib-source')}>Cronología histórica de la Biblioteca Central UNPHU · Edición conmemorativa del 60.º aniversario</p>
      </div>
      <dialog ref={dialogRef} className={cx('bib-dialog')} aria-labelledby={`${uid}-detail-title`}
        onClose={() => { setDetail(null); openerRef.current?.focus(); }}
        onClick={e => {
          if (e.target !== e.currentTarget) return;
          const r = e.currentTarget.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close();
        }}>
        <button className={cx('bib-dialog__close', 'bib-arrow')} type="button" aria-label="Cerrar detalle" onClick={() => dialogRef.current?.close()}>×</button>
        {detail && <div>
          <p className={cx('bib-eyebrow')}>Memoria histórica · {detail.year}</p>
          <h2 id={`${uid}-detail-title`}>{detail.title}</h2>
          {detail.image && <figure><EventImage event={detail} base={base} /><figcaption>Archivo fotográfico de la Biblioteca UNPHU</figcaption></figure>}
          <p>{detail.text}</p>
        </div>}
      </dialog>
    </section>
  );
}
