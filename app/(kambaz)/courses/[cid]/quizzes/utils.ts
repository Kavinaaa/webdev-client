export const startOf = (d: string) => new Date(`${d}T00:00`);
export const endOf = (d: string) => new Date(`${d}T23:59`);
export const formatDate = (d?: string) =>
  d
    ? startOf(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "No date";
