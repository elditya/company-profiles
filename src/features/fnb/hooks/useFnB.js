import { useState, useMemo } from 'react'
import { useAsync, useForm, useScrollActive } from '../../../hooks/index.js'
import { fnbService } from '../services/fnbService.js'

export function useMenus() { return useAsync(() => fnbService.getMenus(), []) }
export function useFnBTestimonials() { return useAsync(() => fnbService.getTestimonials(), []) }
export function useGallery() { return useAsync(() => fnbService.getGallery(), []) }

export function useMenuFilter() {
  const { data: menus, loading } = useMenus()
  const [category, setCategory] = useState('Semua')
  const categories = fnbService.getCategories()
  const filtered = useMemo(() => {
    if (!menus) return []
    return category === 'Semua' ? menus : menus.filter(m => m.category === category)
  }, [menus, category])
  return { filtered, loading, category, setCategory, categories }
}

export function useOrderForm() {
  const { form, handleChange, handleSubmit, submitted, loading } = useForm({
    name: '', phone: '', date: '', pax: '', menu: '', notes: '',
  })
  return { form, handleChange, handleSubmit: handleSubmit(null), submitted, loading }
}

export { useScrollActive }
