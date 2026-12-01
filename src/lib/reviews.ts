export function initials(name: string) {
  return (
    name
      .replace(/[^A-Za-z]/g, "")
      .slice(0, 2)
      .toUpperCase() || "CU"
  );
}
