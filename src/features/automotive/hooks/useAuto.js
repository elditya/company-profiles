import { useCallback } from 'react'
import { useAsync, useScrollActive } from '../../../hooks/index.js'
import { autoService } from '../services/autoService.js'
import { AUTO_BRAND } from '../services/autoConstants.js'

export function useAutoServices()   { return useAsync(() => autoService.getServices(), []) }
export function useBeforeAfter()    { return useAsync(() => autoService.getBeforeAfter(), []) }
export function usePromos()         { return useAsync(() => autoService.getPromos(), []) }

export function useBookingWA() {
  return useCallback((serviceName) => {
    const msg = encodeURIComponent(`Halo ${AUTO_BRAND.name}! Saya ingin booking *${serviceName}*. Mohon konfirmasi jadwal.`)
    window.open(`${AUTO_BRAND.whatsapp}?text=${msg}`, '_blank')
  }, [])
}

export { useScrollActive }
