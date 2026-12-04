import { IconBase } from '@/design-system/icons/iconBase'
import type { IconProps } from '@/design-system/icons/types'

export type { IconProps }

/** location_on — map pin */
export function IconPin(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </IconBase>
  )
}

/** storefront */
export function IconStorefront(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 10h16v10H4z" />
      <path d="M4 10 5.5 4h13L20 10" />
      <path d="M9 20v-6h6v6" />
      <circle cx="8" cy="10" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="12" cy="10" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="16" cy="10" r="0.8" fill="currentColor" stroke="none" />
    </IconBase>
  )
}

/** map */
export function IconMap(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" />
      <path d="M9 4v14M15 6v14" />
    </IconBase>
  )
}

/** reviews — star */
export function IconStar(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3.5 14.4 9l6 .5-4.6 4 1.4 5.8L12 16.5 6.8 19.3 8.2 13.5 3.6 9.5 9.6 9z" />
    </IconBase>
  )
}

/** tune */
export function IconTune(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 7h10M18 7h2M14 5v4M4 17h2M10 17h10M8 15v4M4 12h6M14 12h6M12 10v4" />
    </IconBase>
  )
}

/** explore */
export function IconExplore(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m14.5 9.5-2 5-5 2 2-5 5-2z" />
    </IconBase>
  )
}

/** forum */
export function IconForum(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 15H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" />
      <path d="M9 9h10a2 2 0 0 1 2 2v7l-3-2H9a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z" />
    </IconBase>
  )
}

/** check_circle */
export function IconCheckCircle(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.5 2.5 4.5-5" />
    </IconBase>
  )
}

/** error */
export function IconError(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16h.01" />
    </IconBase>
  )
}

/** info */
export function IconInfo(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </IconBase>
  )
}

/** warning */
export function IconWarning(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M10.3 4.2 2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" />
      <path d="M12 10v4M12 17h.01" />
    </IconBase>
  )
}

/** schedule */
export function IconSchedule(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </IconBase>
  )
}

/**
 * progress_activity — spinner glyph.
 * Pair with `motion-safe:animate-spin`; keep the static icon visible when motion is reduced.
 */
export function IconSpinner(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3a9 9 0 1 1-9 9" />
    </IconBase>
  )
}

/** expand_more */
export function IconExpandMore(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  )
}

/** mail */
export function IconMail(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </IconBase>
  )
}

/** call */
export function IconCall(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 3h3l1.5 4-2 1.5a12 12 0 0 0 5 5L16 11.5l4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 5 5a2 2 0 0 1 2-2z" />
    </IconBase>
  )
}

/** arrow_forward */
export function IconArrowForward(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </IconBase>
  )
}

/** verified */
export function IconVerified(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3 14.2 5.1 17.1 4.6 17.8 7.5 20.5 9 19.5 11.8 21 14.5 18.2 15.6 17.8 18.5 14.9 18.2 12 20.5 9.1 18.2 6.2 18.5 5.8 15.6 3 14.5 4.5 11.8 3.5 9 6.2 7.5 6.9 4.6 9.8 5.1 12 3z" />
      <path d="m9 12 2 2 4-4" />
    </IconBase>
  )
}

/** directions */
export function IconDirections(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m12 3 9 9-9 9-9-9 9-9z" />
      <path d="M12 8v5h3" />
    </IconBase>
  )
}

/** public / globe */
export function IconGlobe(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </IconBase>
  )
}

/** campaign */
export function IconCampaign(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 10v4h3l5 4V6L7 10H4z" />
      <path d="M16 8.5a4 4 0 0 1 0 7M18.5 6a7 7 0 0 1 0 12" />
    </IconBase>
  )
}

/** notifications_active */
export function IconNotifications(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 4a5 5 0 0 0-5 5v2.5L5 14v1h14v-1l-2-2.5V9a5 5 0 0 0-5-5z" />
      <path d="M10 17a2 2 0 0 0 4 0M18 4l2 2M20 4l-2 2" />
    </IconBase>
  )
}

/** trending_up */
export function IconTrendingUp(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 17 10 10l4 4 7-7" />
      <path d="M14 7h7v7" />
    </IconBase>
  )
}
