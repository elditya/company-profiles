import { useState, useMemo } from 'react'
import { useAsync, useScrollActive } from '../../../hooks/index.js'
import { propertyService } from '../services/propertyService.js'

export function useAgents()   { return useAsync(() => propertyService.getAgents(), []) }

export function useListingFilter() {
  const { data: listings, loading } = useAsync(() => propertyService.getListings(), [])
  const [type, setType] = useState('Semua')
  const types = propertyService.getTypes()
  const filtered = useMemo(() => {
    if (!listings) return []
    return type === 'Semua' ? listings : listings.filter(l => l.type === type)
  }, [listings, type])
  return { filtered, loading, type, setType, types }
}

export { useScrollActive }
