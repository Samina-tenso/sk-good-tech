
const formatBreadcrumbs = (s: string) =>
    s
      .replace(/-/g, " ")
      .replace(/\b\w/g, l => l.toUpperCase());

export default formatBreadcrumbs ;