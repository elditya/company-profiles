import { useState, useEffect, useCallback } from 'react'

// ─── useScrollActive ──────────────────────────────────────────
export function useScrollActive(threshold = 60) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [threshold])
  return scrolled
}

// ─── useForm ──────────────────────────────────────────────────
export function useForm(initialState) {
  const [form, setForm] = useState(initialState)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }, [])

  const handleSubmit = useCallback((onSubmit) => async (e) => {
    e.preventDefault()
    setLoading(true)
    await onSubmit?.(form)
    setLoading(false)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }, [form])

  const reset = useCallback(() => setForm(initialState), [initialState])

  return { form, handleChange, handleSubmit, submitted, loading, reset }
}

// ─── useAsync ─────────────────────────────────────────────────
export function useAsync(asyncFn, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    asyncFn()
      .then(result => { if (!cancelled) { setData(result); setLoading(false) } })
      .catch(err  => { if (!cancelled) { setError(err);   setLoading(false) } })
    return () => { cancelled = true }
  }, deps)

  return { data, loading, error }
}

// ─── useFilter ────────────────────────────────────────────────
export function useFilter(items = [], filterFn) {
  const [query, setQuery] = useState('')
  const filtered = items.filter(item => filterFn(item, query))
  return { query, setQuery, filtered }
}
