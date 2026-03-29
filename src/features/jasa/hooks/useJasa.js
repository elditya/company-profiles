import { useAsync, useForm, useScrollActive } from '../../../hooks/index.js'
import { jasaService } from '../services/jasaService.js'

export function useJasaServices()     { return useAsync(() => jasaService.getServices(), []) }
export function useCaseStudies()      { return useAsync(() => jasaService.getCaseStudies(), []) }
export function useJasaTestimonials() { return useAsync(() => jasaService.getTestimonials(), []) }
export function useProcess()          { return jasaService.getProcess() }

export function useConsultForm() {
  const { form, handleChange, handleSubmit, submitted, loading } = useForm({
    name: '', email: '', phone: '', company: '', service: '', message: '',
  })
  return { form, handleChange, handleSubmit: handleSubmit(null), submitted, loading }
}

export { useScrollActive }
