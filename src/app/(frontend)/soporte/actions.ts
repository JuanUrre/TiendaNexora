'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

export type ServiceActionState = {
  ok: boolean
  message: string
  requestNumber?: string
}

const clean = (value: FormDataEntryValue | null, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

const attentionModes = ['En tienda', 'A domicilio', 'Soporte remoto'] as const

export async function createServiceRequest(
  _previous: ServiceActionState,
  formData: FormData,
): Promise<ServiceActionState> {
  const attentionMode = attentionModes.find(
    (mode) => mode === clean(formData.get('attentionMode'), 50),
  )
  const data = {
    fullName: clean(formData.get('fullName'), 120),
    phone: clean(formData.get('phone'), 40),
    email: clean(formData.get('email'), 160),
    deviceType: clean(formData.get('deviceType'), 100),
    brandModel: clean(formData.get('brandModel'), 140),
    service: clean(formData.get('service'), 160),
    problemDescription: clean(formData.get('problemDescription'), 2000),
    attentionMode,
    preferredDate: clean(formData.get('preferredDate'), 30) || undefined,
  }

  if (
    !data.fullName ||
    !data.phone ||
    !data.email ||
    !data.deviceType ||
    !data.service ||
    !data.problemDescription ||
    !attentionMode
  ) {
    return { ok: false, message: 'Completa todos los campos obligatorios.' }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { ok: false, message: 'Ingresa un correo electrónico válido.' }
  }

  try {
    const payload = await getPayload({ config })
    const document = await payload.create({
      collection: 'service-requests',
      overrideAccess: false,
      data: { ...data, attentionMode, status: 'received' },
    })
    return {
      ok: true,
      message: 'Solicitud recibida. Nuestro equipo te contactará pronto.',
      requestNumber: document.requestNumber ?? undefined,
    }
  } catch {
    return { ok: false, message: 'No pudimos registrar la solicitud. Inténtalo nuevamente.' }
  }
}
