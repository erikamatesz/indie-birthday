"use client";

import { useMemo, useRef, useState } from "react";
import type { Dict, Locale } from "@/lib/i18n";
import {
  relationshipLabel,
  resolveRelationship,
  searchRelationships,
} from "@/lib/relationships";

type Props = {
  id: string;
  t: Dict;
  locale: Locale;
  value: string | null;
  onChange: (v: string | null) => void;
};

/**
 * Campo misto: dá para digitar e receber sugestões, abrir a lista inteira pela setinha,
 * ou deixar um texto livre (até 40 caracteres) quando nenhuma opção serve.
 */
export function RelationshipField({ id, t, locale, value, onChange }: Props) {
  const listId = `${id}-list`;
  const [text, setText] = useState(
    () => relationshipLabel(value, locale) ?? "",
  );
  const [open, setOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);

  const groups = useMemo(
    () => searchRelationships(showAll ? "" : text, locale),
    [text, showAll, locale],
  );
  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  // Posição de cada opção na lista inteira, para a navegação pelo teclado.
  const starts = useMemo(
    () =>
      groups.map((_, gi) =>
        groups.slice(0, gi).reduce((n, g) => n + g.items.length, 0),
      ),
    [groups],
  );

  function type(v: string) {
    setText(v);
    setShowAll(false);
    setOpen(true);
    setActive(-1);
    onChange(resolveRelationship(v, locale));
  }

  function choose(key: string, label: string) {
    setText(label);
    onChange(key);
    setOpen(false);
    setActive(-1);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return setOpen(true);
      const n = flat.length;
      if (!n) return;
      setActive((a) => (e.key === "ArrowDown" ? (a + 1) % n : (a - 1 + n) % n));
    } else if (e.key === "Enter" && open && active >= 0 && flat[active]) {
      e.preventDefault();
      choose(flat[active].key, flat[active].label);
    } else if (e.key === "Escape" && open) {
      // Fecha só a lista, sem fechar a janela inteira.
      e.nativeEvent.stopPropagation();
      setOpen(false);
    }
  }

  return (
    <div className="relative">
      <div className="px-box flex items-stretch bg-surface">
        <input
          ref={input}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            open && active >= 0 ? `${id}-opt-${active}` : undefined
          }
          autoComplete="off"
          maxLength={40}
          value={text}
          placeholder={t.relationshipNone}
          onChange={(e) => type(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-lg text-ink outline-none placeholder:text-base placeholder:text-ink-soft"
        />
        {text && (
          <button
            type="button"
            tabIndex={-1}
            aria-label={t.close}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              type("");
              input.current?.focus();
            }}
            className="px-2 text-xl font-bold text-ink-soft hover:text-pink-ink"
          >
            ×
          </button>
        )}
        <button
          type="button"
          tabIndex={-1}
          aria-label={t.relationship}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setShowAll(true);
            setOpen((o) => !o || !showAll);
            input.current?.focus();
          }}
          className="flex w-10 items-center justify-center border-l-[3px] border-line hover:bg-sun hover:text-sticker-ink"
        >
          <svg
            viewBox="0 0 5 3"
            width={14}
            height={9}
            className="pixelated"
            aria-hidden="true"
          >
            <path d="M0 0h5v1H4v1H3v1H2V2H1V1H0z" fill="currentColor" />
          </svg>
        </button>
      </div>

      {open && flat.length > 0 && (
        <ul
          id={listId}
          role="listbox"
          aria-label={t.relationship}
          onMouseDown={(e) => e.preventDefault()}
          className="px-box absolute inset-x-0 top-[calc(100%+6px)] z-20 max-h-64 overflow-y-auto bg-surface py-1"
        >
          {groups.map((g, gi) => (
            <li key={g.key} role="presentation">
              <p className="px-3 pt-2 pb-1 text-xs font-bold tracking-wide text-ink-soft uppercase">
                {g.label}
              </p>
              <ul role="group" aria-label={g.label}>
                {g.items.map((it, ii) => {
                  const i = starts[gi] + ii;
                  const selected = it.key === value;
                  return (
                    <li
                      key={it.key}
                      id={`${id}-opt-${i}`}
                      role="option"
                      aria-selected={selected}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => choose(it.key, it.label)}
                      className={`cursor-pointer px-3 py-1.5 ${i === active ? "bg-sun text-sticker-ink" : ""} ${selected ? "font-bold" : ""}`}
                    >
                      {it.label}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
