// Parsed as local time so 2026-12-01 doesn't render as Nov 30 in US time zones.
const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

export default formatDate
