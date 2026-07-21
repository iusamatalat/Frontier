// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRONTIER TELEMED — Custom Duotone Icon System
// Two-layer filled icons, no outlines, 24×24 grid
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import type { CSSProperties } from 'react';

interface IconProps {
  size?: number;
  primaryColor?: string;
  secondaryColor?: string;
  style?: CSSProperties;
  className?: string;
}

const defaults = {
  size: 24,
  primaryColor: '#0D717B',
  secondaryColor: 'rgba(13, 113, 123, 0.2)',
};

export function HeartIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <path d="M12 21C12 21 3 14 3 8.5C3 5.42 5.42 3 8.5 3C10.24 3 11.91 3.81 12 5C12.09 3.81 13.76 3 15.5 3C18.58 3 21 5.42 21 8.5C21 14 12 21 12 21Z" fill={secondaryColor} />
      <path d="M12 18C12 18 5 13 5 8.5C5 6.57 6.57 5 8.5 5C9.83 5 11.08 5.62 12 6.5C12.92 5.62 14.17 5 15.5 5C17.43 5 19 6.57 19 8.5C19 13 12 18 12 18Z" fill={primaryColor} />
    </svg>
  );
}

export function BloodPressureIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="5" fill={secondaryColor} />
      <path d="M8 16V12L10 9L12 14L14 8L16 12V16" stroke={primaryColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

export function OxygenIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <circle cx="12" cy="12" r="10" fill={secondaryColor} />
      <circle cx="12" cy="12" r="6" fill={primaryColor} />
      <circle cx="12" cy="12" r="2.5" fill="white" opacity="0.9" />
    </svg>
  );
}

export function TemperatureIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="9" y="2" width="6" height="16" rx="3" fill={secondaryColor} />
      <circle cx="12" cy="18" r="4" fill={primaryColor} />
      <rect x="10.5" y="6" width="3" height="10" rx="1.5" fill={primaryColor} />
    </svg>
  );
}

export function SleepIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <path d="M20 12C20 16.42 16.42 20 12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4" fill={secondaryColor} />
      <path d="M18 6C16 8 14 8 12 6C14 4 14 2 12 0C14 2 16 2 18 0C16 2 16 4 18 6Z" fill={primaryColor} transform="translate(2, 4) scale(0.8)" />
      <circle cx="15" cy="6" r="2" fill={primaryColor} />
    </svg>
  );
}

export function StepsIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="3" y="14" width="5" height="7" rx="2" fill={secondaryColor} />
      <rect x="10" y="9" width="5" height="12" rx="2" fill={secondaryColor} />
      <rect x="17" y="4" width="5" height="17" rx="2" fill={primaryColor} />
      <rect x="10" y="9" width="5" height="8" rx="2" fill={primaryColor} opacity="0.7" />
    </svg>
  );
}

export function RespiratoryIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <ellipse cx="12" cy="12" rx="9" ry="8" fill={secondaryColor} />
      <path d="M8 12C8 12 9.5 8 12 8C14.5 8 16 12 16 12C16 12 14.5 16 12 16C9.5 16 8 12 8 12Z" fill={primaryColor} />
    </svg>
  );
}

export function StressIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <circle cx="12" cy="12" r="10" fill={secondaryColor} />
      <path d="M7 12L10 9L12 13L14 7L17 12" stroke={primaryColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DocumentIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="4" y="2" width="16" height="20" rx="3" fill={secondaryColor} />
      <rect x="6" y="4" width="12" height="16" rx="2" fill={primaryColor} />
      <rect x="8" y="7" width="8" height="1.5" rx="0.75" fill="white" opacity="0.7" />
      <rect x="8" y="10" width="6" height="1.5" rx="0.75" fill="white" opacity="0.5" />
      <rect x="8" y="13" width="7" height="1.5" rx="0.75" fill="white" opacity="0.5" />
    </svg>
  );
}

export function ProfileIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <circle cx="12" cy="12" r="10" fill={secondaryColor} />
      <circle cx="12" cy="9" r="3.5" fill={primaryColor} />
      <path d="M5.5 19.5C6.5 16 9 14.5 12 14.5C15 14.5 17.5 16 18.5 19.5" fill={primaryColor} />
    </svg>
  );
}

export function PrescriptionIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="4" y="2" width="16" height="20" rx="3" fill={secondaryColor} />
      <path d="M8 7h8M8 10h5" stroke={primaryColor} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13 14L11 18M11 14L13 18M10 16H14" stroke={primaryColor} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function MedicineIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="5" y="5" width="14" height="14" rx="4" fill={secondaryColor} />
      <rect x="10" y="7" width="4" height="10" rx="2" fill={primaryColor} />
      <rect x="7" y="10" width="10" height="4" rx="2" fill={primaryColor} />
    </svg>
  );
}

export function CalendarIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="3" y="4" width="18" height="17" rx="3" fill={secondaryColor} />
      <rect x="3" y="4" width="18" height="6" rx="3" fill={primaryColor} />
      <circle cx="8" cy="15" r="1.5" fill={primaryColor} />
      <circle cx="12" cy="15" r="1.5" fill={primaryColor} opacity="0.5" />
      <rect x="7" y="1" width="2" height="4" rx="1" fill={primaryColor} />
      <rect x="15" y="1" width="2" height="4" rx="1" fill={primaryColor} />
    </svg>
  );
}

export function NotificationIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <path d="M5 9C5 5.13 8.13 2 12 2C15.87 2 19 5.13 19 9V14L21 17H3L5 14V9Z" fill={secondaryColor} />
      <path d="M7 9C7 6.24 9.24 4 12 4C14.76 4 17 6.24 17 9V14L18 16H6L7 14V9Z" fill={primaryColor} />
      <circle cx="12" cy="20" r="2" fill={primaryColor} />
    </svg>
  );
}

export function AIIcon({ size = defaults.size, primaryColor = '#7C6DAF', secondaryColor = 'rgba(124, 109, 175, 0.2)', ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="5" fill={secondaryColor} />
      <circle cx="9" cy="10" r="2" fill={primaryColor} />
      <circle cx="15" cy="10" r="2" fill={primaryColor} />
      <path d="M8 15C8 15 10 17 12 17C14 17 16 15 16 15" stroke={primaryColor} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <rect x="10" y="3" width="4" height="3" rx="1.5" fill={primaryColor} />
    </svg>
  );
}

export function SecurityIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <path d="M12 2L4 6V11C4 16.52 7.84 21.74 12 23C16.16 21.74 20 16.52 20 11V6L12 2Z" fill={secondaryColor} />
      <path d="M12 4L6 7.5V11C6 15.52 9.02 19.69 12 21C14.98 19.69 18 15.52 18 11V7.5L12 4Z" fill={primaryColor} />
      <path d="M10 12L11.5 13.5L14.5 10.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function UploadIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="3" y="8" width="18" height="14" rx="3" fill={secondaryColor} />
      <path d="M12 6V16M12 6L8.5 9.5M12 6L15.5 9.5" stroke={primaryColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SearchIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <circle cx="10.5" cy="10.5" r="7.5" fill={secondaryColor} />
      <circle cx="10.5" cy="10.5" r="5" fill={primaryColor} />
      <path d="M15 15L20 20" stroke={primaryColor} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function FilterIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="4" fill={secondaryColor} />
      <rect x="6" y="7" width="12" height="2" rx="1" fill={primaryColor} />
      <rect x="8" y="11" width="8" height="2" rx="1" fill={primaryColor} opacity="0.7" />
      <rect x="10" y="15" width="4" height="2" rx="1" fill={primaryColor} opacity="0.5" />
    </svg>
  );
}

export function HealthBandIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="6" y="2" width="12" height="20" rx="4" fill={secondaryColor} />
      <rect x="8" y="6" width="8" height="12" rx="2" fill={primaryColor} />
      <rect x="10" y="8" width="4" height="3" rx="1" fill="white" opacity="0.7" />
      <circle cx="12" cy="15" r="1.5" fill="white" opacity="0.5" />
    </svg>
  );
}

export function FollowUpIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <circle cx="12" cy="12" r="10" fill={secondaryColor} />
      <path d="M12 6V12L16 14" stroke={primaryColor} strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="12" cy="12" r="2" fill={primaryColor} />
    </svg>
  );
}

export function VerifiedIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <circle cx="12" cy="12" r="10" fill={secondaryColor} />
      <circle cx="12" cy="12" r="7" fill={primaryColor} />
      <path d="M8.5 12L11 14.5L15.5 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DashboardIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="3" y="3" width="8" height="8" rx="2" fill={primaryColor} />
      <rect x="13" y="3" width="8" height="8" rx="2" fill={secondaryColor} />
      <rect x="3" y="13" width="8" height="8" rx="2" fill={secondaryColor} />
      <rect x="13" y="13" width="8" height="8" rx="2" fill={primaryColor} opacity="0.6" />
    </svg>
  );
}

export function MessageIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="2" y="4" width="20" height="14" rx="4" fill={secondaryColor} />
      <rect x="4" y="6" width="16" height="10" rx="3" fill={primaryColor} />
      <rect x="7" y="9" width="6" height="1.5" rx="0.75" fill="white" opacity="0.7" />
      <rect x="7" y="12" width="4" height="1.5" rx="0.75" fill="white" opacity="0.5" />
    </svg>
  );
}

export function SettingsIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <circle cx="12" cy="12" r="10" fill={secondaryColor} />
      <circle cx="12" cy="12" r="4" fill={primaryColor} />
      <circle cx="12" cy="12" r="2" fill="white" opacity="0.5" />
      <rect x="11" y="1" width="2" height="4" rx="1" fill={primaryColor} />
      <rect x="11" y="19" width="2" height="4" rx="1" fill={primaryColor} />
      <rect x="1" y="11" width="4" height="2" rx="1" fill={primaryColor} />
      <rect x="19" y="11" width="4" height="2" rx="1" fill={primaryColor} />
    </svg>
  );
}

export function ReportsIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="3" fill={secondaryColor} />
      <rect x="6" y="12" width="3" height="6" rx="1" fill={primaryColor} />
      <rect x="10.5" y="8" width="3" height="10" rx="1" fill={primaryColor} opacity="0.7" />
      <rect x="15" y="5" width="3" height="13" rx="1" fill={primaryColor} />
    </svg>
  );
}

export function HelpIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <circle cx="12" cy="12" r="10" fill={secondaryColor} />
      <circle cx="12" cy="12" r="7" fill={primaryColor} />
      <text x="12" y="16" textAnchor="middle" fill="white" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">?</text>
    </svg>
  );
}

export function CheckIcon({ size = defaults.size, primaryColor = defaults.primaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <path d="M5 12L10 17L19 7" stroke={primaryColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseIcon({ size = defaults.size, primaryColor = '#546873', ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <path d="M7 7L17 17M17 7L7 17" stroke={primaryColor} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronDownIcon({ size = defaults.size, primaryColor = '#546873', ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <path d="M7 10L12 15L17 10" stroke={primaryColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DownloadIcon({ size = defaults.size, primaryColor = defaults.primaryColor, secondaryColor = defaults.secondaryColor, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <rect x="3" y="12" width="18" height="10" rx="3" fill={secondaryColor} />
      <path d="M12 3V15M12 15L8 11M12 15L16 11" stroke={primaryColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Icon map for dynamic rendering
export const ICON_MAP: Record<string, typeof HeartIcon> = {
  heart: HeartIcon,
  bloodPressure: BloodPressureIcon,
  oxygen: OxygenIcon,
  temperature: TemperatureIcon,
  sleep: SleepIcon,
  steps: StepsIcon,
  respiratory: RespiratoryIcon,
  stress: StressIcon,
  document: DocumentIcon,
  profile: ProfileIcon,
  prescription: PrescriptionIcon,
  medicine: MedicineIcon,
  calendar: CalendarIcon,
  notification: NotificationIcon,
  ai: AIIcon,
  security: SecurityIcon,
  upload: UploadIcon,
  search: SearchIcon,
  filter: FilterIcon,
  healthBand: HealthBandIcon,
  followUp: FollowUpIcon,
  verified: VerifiedIcon,
  dashboard: DashboardIcon,
  message: MessageIcon,
  settings: SettingsIcon,
  reports: ReportsIcon,
  help: HelpIcon,
  check: CheckIcon,
  close: CloseIcon,
  download: DownloadIcon,
  hydration: OxygenIcon,
  sodium: MedicineIcon,
  activity: StepsIcon,
  monitor: BloodPressureIcon,
  followInstructions: SecurityIcon,
};

export function DuoIcon({ name, ...props }: IconProps & { name: string }) {
  const Comp = ICON_MAP[name];
  if (!Comp) return <span style={{ width: props.size || 24, height: props.size || 24 }} />;
  return <Comp {...props} />;
}
