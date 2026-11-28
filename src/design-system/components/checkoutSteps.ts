import type { StepperStep } from '@/design-system/components/Stepper'

/** Default checkout steps (French). Pass via Stepper `steps` prop. */
export const checkoutSteps: StepperStep[] = [
  { id: 'recap', label: 'Récapitulatif' },
  { id: 'info', label: 'Informations' },
  { id: 'payment', label: 'Paiement' },
]
