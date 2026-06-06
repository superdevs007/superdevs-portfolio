import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement>

function IconBase({ children, className, ...props }: IconProps & { children?: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export function ArrowUpRight(props: IconProps) { return <IconBase {...props}><path d="M7 17 17 7"/><path d="M7 7h10v10"/></IconBase> }
export function ArrowRight(props: IconProps) { return <IconBase {...props}><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></IconBase> }
export function Code2(props: IconProps) { return <IconBase {...props}><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></IconBase> }
export function Layers(props: IconProps) { return <IconBase {...props}><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></IconBase> }
export function Sparkles(props: IconProps) { return <IconBase {...props}><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/></IconBase> }
export function UsersRound(props: IconProps) { return <IconBase {...props}><path d="M18 21a6 6 0 0 0-12 0"/><circle cx="12" cy="8" r="4"/><path d="M22 21a4 4 0 0 0-3-3.87"/><path d="M16 4.13a4 4 0 0 1 0 7.75"/><path d="M2 21a4 4 0 0 1 3-3.87"/><path d="M8 4.13a4 4 0 0 0 0 7.75"/></IconBase> }
export function Handshake(props: IconProps) { return <IconBase {...props}><path d="m11 17 2 2a2.8 2.8 0 1 0 4-4"/><path d="m14 14 2.5 2.5a2.8 2.8 0 1 0 4-4L16 8"/><path d="M8 8 4.5 11.5a2.8 2.8 0 1 0 4 4L12 12"/><path d="M2 7h6"/><path d="M16 7h6"/></IconBase> }
export function Menu(props: IconProps) { return <IconBase {...props}><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></IconBase> }
export function X(props: IconProps) { return <IconBase {...props}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></IconBase> }
export function Bot(props: IconProps) { return <IconBase {...props}><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 4v4"/><path d="M9 13h.01"/><path d="M15 13h.01"/><path d="M10 17h4"/></IconBase> }
export function Boxes(props: IconProps) { return <IconBase {...props}><path d="M7 8 3 6l4-2 4 2-4 2Z"/><path d="M17 8 13 6l4-2 4 2-4 2Z"/><path d="M12 18 8 16l4-2 4 2-4 2Z"/><path d="M3 6v5l4 2 4-2V6"/><path d="M13 6v5l4 2 4-2V6"/><path d="M8 16v4l4 2 4-2v-4"/></IconBase> }
export function Cpu(props: IconProps) { return <IconBase {...props}><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 1v4"/><path d="M15 1v4"/><path d="M9 19v4"/><path d="M15 19v4"/><path d="M1 9h4"/><path d="M1 15h4"/><path d="M19 9h4"/><path d="M19 15h4"/></IconBase> }
export function Globe2(props: IconProps) { return <IconBase {...props}><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 0 20"/><path d="M12 2a15.3 15.3 0 0 0 0 20"/></IconBase> }
export function Rocket(props: IconProps) { return <IconBase {...props}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2"/><path d="M9 15 4 10l2-5 5 5"/><path d="M14 10 19 5l-5-2-5 5"/><path d="M15 9c3 3 3 7 3 7s-4 0-7-3"/></IconBase> }
export function Workflow(props: IconProps) { return <IconBase {...props}><rect x="3" y="4" width="6" height="6" rx="1"/><rect x="15" y="14" width="6" height="6" rx="1"/><path d="M9 7h3a3 3 0 0 1 3 3v4"/><path d="M12 10l3 4 3-4"/></IconBase> }
export function CheckCircle2(props: IconProps) { return <IconBase {...props}><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></IconBase> }
export function BadgeCheck(props: IconProps) { return <IconBase {...props}><path d="M7 7h10v10H7z"/><path d="m9 12 2 2 4-4"/></IconBase> }
export function Blocks(props: IconProps) { return <IconBase {...props}><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="9" y="14" width="6" height="6" rx="1"/></IconBase> }
export function MessagesSquare(props: IconProps) { return <IconBase {...props}><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8"/><path d="M8 13h5"/></IconBase> }
export function MessageCircle(props: IconProps) { return <IconBase {...props}><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-4-.96L3 20l1.1-4A8.5 8.5 0 1 1 21 11.5Z"/></IconBase> }
export function Send(props: IconProps) { return <IconBase {...props}><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></IconBase> }
export function Loader(props: IconProps) { return <IconBase {...props}><path d="M21 12a9 9 0 1 1-6.2-8.56"/></IconBase> }
export const Loader2Icon = Loader
export function Mail(props: IconProps) { return <IconBase {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></IconBase> }
export function Github(props: IconProps) { return <IconBase {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5a10.4 10.4 0 0 0-6 0C8 2 7 2 7 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 6 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.3-.75 2.5V22"/><path d="M9 18c-4.5 2-5-2-7-2"/></IconBase> }
export function Linkedin(props: IconProps) { return <IconBase {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></IconBase> }

export function Brain(props: IconProps) { return <IconBase {...props}><path d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.2A3.5 3.5 0 0 0 5 8v1a3 3 0 0 0 0 6v1a3.5 3.5 0 0 0 3.5 3.5H10V2H9.5Z"/><path d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.2A3.5 3.5 0 0 1 19 8v1a3 3 0 0 1 0 6v1a3.5 3.5 0 0 1-3.5 3.5H14V2h.5Z"/><path d="M10 7H7.5"/><path d="M14 7h2.5"/><path d="M10 14H7"/><path d="M14 14h3"/></IconBase> }
export function Palette(props: IconProps) { return <IconBase {...props}><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6 2 11.2 2 15.6 5.6 19 10 19h1.6c1 0 1.7.8 1.7 1.7 0 .7.6 1.3 1.3 1.3C18.6 22 22 18 22 13c0-6-4.5-11-10-11Z"/></IconBase> }
export function ShieldCheck(props: IconProps) { return <IconBase {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></IconBase> }
export function MapPin(props: IconProps) { return <IconBase {...props}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></IconBase> }
export function Phone(props: IconProps) { return <IconBase {...props}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/></IconBase> }

export function CircleCheckIcon(props: IconProps) { return <CheckCircle2 {...props} /> }
export function InfoIcon(props: IconProps) { return <IconBase {...props}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></IconBase> }
export function TriangleAlertIcon(props: IconProps) { return <IconBase {...props}><path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></IconBase> }
export function OctagonXIcon(props: IconProps) { return <IconBase {...props}><path d="M7.9 2h8.2L22 7.9v8.2L16.1 22H7.9L2 16.1V7.9L7.9 2Z"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></IconBase> }
