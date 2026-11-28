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
