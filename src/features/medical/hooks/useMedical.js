import { useCallback } from 'react'
import { useAsync, useForm, useScrollActive } from '../../../hooks/index.js'
import { medicalService } from '../services/medicalService.js'

export function useDoctors() {
  return useAsync(() => medicalService.getDoctors(), [])
}

export function useMedicalServices() {
  return useAsync(() => medicalService.getServices(), [])
}

export function useTestimonials() {
  return useAsync(() => medicalService.getTestimonials(), [])
}

export function useBookingForm() {
  const { form, handleChange, handleSubmit, submitted, loading } = useForm({
    name: '', phone: '', date: '', doctor: '', note: '',
  })

  const onSubmit = useCallback(async (data) => {
    // Ganti dengan API call: await fetch('/api/booking', { method: 'POST', body: JSON.stringify(data) })
    console.log('Booking submitted:', data)
    await new Promise(r => setTimeout(r, 800))
  }, [])

  return { form, handleChange, handleSubmit: handleSubmit(onSubmit), submitted, loading }
}

export { useScrollActive }
