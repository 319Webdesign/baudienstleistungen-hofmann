export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Aktiv, wenn der Pfad zum Eintrag gehört und kein längerer Navigationspunkt besser passt. */
export function isNavItemActive(
  href: string,
  pathname: string,
  hrefs: readonly string[],
): boolean {
  if (href === "/") return pathname === "/";

  const matches = pathname === href || pathname.startsWith(`${href}/`);
  if (!matches) return false;

  return !hrefs.some((other) => {
    if (other === href || !other.startsWith(`${href}/`)) return false;
    return pathname === other || pathname.startsWith(`${other}/`);
  });
}
