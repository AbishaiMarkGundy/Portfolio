import { useState } from 'react'

let count = 0

// React 17 has no useId; SVG pattern ids must be unique per instance.
export const useId = (prefix) => {
  const [id] = useState(() => {
    count += 1
    return `${prefix}-${count}`
  })
  return id
}
