import { useState } from 'react'

// Like useState, but keeps the value when you switch features. Resets on page reload.
const store = {}
export default function useKept(key, initial) {
  const [value, setValue] = useState(store[key] ?? initial)
  const set = (next) => setValue((old) => (store[key] = typeof next === 'function' ? next(old) : next))
  return [value, set]
}
