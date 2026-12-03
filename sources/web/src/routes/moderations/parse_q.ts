//

export const IS_VALUES = [
  "accepted",
  "pending",
  "processed",
  "rejected",
  "reopened",
] as const;

export const SORT_VALUES = [
  "created-asc",
  "created-desc",
  "email-asc",
  "email-desc",
  "family-name-asc",
  "family-name-desc",
  "given-name-asc",
  "given-name-desc",
  "id-asc",
  "id-desc",
  "organization-asc",
  "organization-desc",
  "service-asc",
  "service-desc",
  "status-asc",
  "status-desc",
  "updated-asc",
  "updated-desc",
] as const;

export type Sort = (typeof SORT_VALUES)[number];

export const KEYS = [
  "by",
  "date",
  "domain",
  "email",
  "is",
  "org",
  "service",
  "siret",
  "sort",
  "type",
] as const;

export type Key = (typeof KEYS)[number];

export interface Qualifier {
  key: Key;
  kind: "qualifier";
  negated: boolean;
  value: string;
}

export type Term = Qualifier | { kind: "text"; raw: string };

export interface Values {
  exclude: string[];
  include: string[];
}

interface Selector {
  key: Key;
  negated?: boolean;
  value?: string;
}

const is_values = new Set<string>(IS_VALUES);
const keys = new Set<string>(KEYS);
const sort_values = new Set<string>(SORT_VALUES);

const accepts = {
  by: () => true,
  date: (value: string) => is_iso_day(value),
  domain: (value: string) => value === "free",
  email: () => true,
  is: (value: string) => is_values.has(value),
  org: (value: string) => value === "public",
  service: () => true,
  siret: () => true,
  sort: (value: string, negated: boolean) => !negated && is_sort(value),
  type: () => true,
} satisfies Record<Key, (value: string, negated: boolean) => boolean>;

//

export function parse_q(q: string): Term[] {
  return tokenize(q).map(({ text }) => parse_term(text));
}

export function serialize_q(terms: Term[]): string {
  return terms.map(print_term).join(" ");
}

export function tokenize(q: string) {
  const tokens: { end: number; start: number; text: string }[] = [];
  let quote_char = "";
  let start = 0;

  for (let i = 0; i < q.length; i++) {
    const ch = q[i];
    if (quote_char) {
      if (ch === quote_char) quote_char = "";
    } else if (ch === " ") {
      if (i > start) tokens.push({ end: i, start, text: q.slice(start, i) });
      start = i + 1;
    } else if (
      (ch === '"' || ch === "'") &&
      (i === start || q[i - 1] === ":")
    ) {
      quote_char = ch;
    }
  }

  if (q.length > start)
    tokens.push({ end: q.length, start, text: q.slice(start) });
  return tokens;
}

export function values_of(terms: Term[], key: Key): Values {
  const exclude: string[] = [];
  const include: string[] = [];
  for (const term of terms) {
    if (term.kind !== "qualifier" || term.key !== key) continue;
    (term.negated ? exclude : include).push(term.value);
  }
  return { exclude, include };
}

export function text_of(terms: Term[]): string {
  return terms
    .flatMap((term) => (term.kind === "text" ? [unquote(term.raw)] : []))
    .join(" ");
}

export function without(terms: Term[], ...selectors: Selector[]): Term[] {
  return terms.filter(
    (term) =>
      !selectors.some(
        ({ key, negated, value }) =>
          term.kind === "qualifier" &&
          term.key === key &&
          (negated === undefined || term.negated === negated) &&
          (value === undefined || term.value === value),
      ),
  );
}

export function is_sort(value: string): value is Sort {
  return sort_values.has(value);
}

export function quote(value: string): string {
  if (value !== "" && !value.includes(" ") && !/^["']/.test(value))
    return value;
  return value.includes('"') ? `'${value}'` : `"${value}"`;
}

//

function parse_term(raw: string): Term {
  const [, minus, key = "", quoted = ""] = /^(-?)(\w+):(.+)$/.exec(raw) ?? [];
  const negated = minus === "-";
  const value = unquote(quoted);
  if (!is_key(key) || !accepts[key](value, negated))
    return { kind: "text", raw };
  return { kind: "qualifier", key, negated, value };
}

function print_term(term: Term): string {
  if (term.kind === "text") return term.raw;
  return `${term.negated ? "-" : ""}${term.key}:${quote(term.value)}`;
}

function is_key(key: string): key is Key {
  return keys.has(key);
}

function is_iso_day(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return !isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function unquote(value: string): string {
  const [first] = value;
  if (
    value.length >= 2 &&
    (first === '"' || first === "'") &&
    value.endsWith(first)
  )
    return value.slice(1, -1);
  return value;
}
