
export function nextId(list) {
  const ids = (list ?? []).map((x) => Number(x.id)).filter((n) => !Number.isNaN(n))
  return (Math.max(0, ...ids) + 1).toString().padStart(4, '0')
}
