import React from 'react';

export type IconName =
  | 'sun'
  | 'moon'
  | 'whatsapp'
  | 'email'
  | 'phone'
  | 'linkedin'
  | 'behance'
  | 'instagram'
  | 'x'
  | 'github'
  | 'copy'
  | 'check'
  | 'arrowRight'
  | 'arrowLeft'
  | 'download'
  | 'external'
  | 'close'
  | 'zoomIn'
  | 'arrowUp';

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const props: React.SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'sun':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...props}>
          <path d="M21 12.8A8.5 8.5 0 1111.2 3a6.6 6.6 0 009.8 9.8z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg {...props}>
          <path d="M20.3 11.9a8.3 8.3 0 01-12.3 7.3L3.7 20.3l1.1-4.1A8.3 8.3 0 1120.3 11.9z" />
          <path d="M9.3 8.7c.3-.6.9-.5 1.1 0l.6 1.2c.1.3 0 .6-.2.8l-.5.4c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2 .2.1.5.1.6-.1l.4-.5c.2-.2.5-.3.8-.2l1.2.6c.5.2.6.8.1 1.1-1.6 1-4.4.2-5.9-1.3s-1.7-3.8-.2-4.6z" />
        </svg>
      );
    case 'email':
      return (
        <svg {...props}>
          <rect x="3.2" y="5.7" width="17.6" height="12.6" rx="3" />
          <path d="M4.7 8.3l6.5 4.6c.5.3 1.1.3 1.6 0l6.5-4.6" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...props}>
          <path d="M8.3 4.7c.4-.9 1.6-.8 2 .1l1.2 2.7c.2.5.1 1.1-.3 1.5l-1 1c-.3.3-.3.7-.1 1 1 1.7 2.4 3.1 4.1 4.1.3.2.7.2 1-.1l1-1c.4-.4 1-.5 1.5-.3l2.7 1.2c.9.4 1 1.6.1 2-2.6 1.4-7.5-.3-10.2-3S6.9 7.3 8.3 4.7z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...props}>
          <circle cx="5.6" cy="5.3" r="1.4" fill="currentColor" stroke="none" />
          <path d="M5.6 9.3v9.4M10.5 18.7V9.3M10.5 13.2a3.4 3.4 0 016.8 0v5.5" />
        </svg>
      );
    case 'behance':
      return (
        <svg {...props}>
          <path d="M3.6 7.4h4.1a2.2 2.2 0 010 4.4H3.6zM3.6 11.8h4.5a2.3 2.3 0 010 4.6H3.6z" />
          <path d="M15.1 16a3 3 0 005.2-1.4M15.1 14.4h5.5a2.8 2.8 0 10-5.5 0z" />
          <path d="M15.8 6.7h4" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...props}>
          <rect x="3.7" y="3.7" width="16.6" height="16.6" rx="5.2" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="16.9" cy="7.1" r="1.05" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'x':
      return (
        <svg {...props}>
          <path d="M4.8 4.8l14.4 14.4M19.2 4.8L4.8 19.2" />
        </svg>
      );
    case 'github':
      return (
        <svg {...props}>
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...props}>
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <path d="M5 12.5l4.5 4.5L19 7" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg {...props}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case 'arrowLeft':
      return (
        <svg {...props}>
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      );
    case 'download':
      return (
        <svg {...props}>
          <path d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16" />
        </svg>
      );
    case 'external':
      return (
        <svg {...props}>
          <path d="M14 5h5v5M10 14L19 5M19 14v4a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h4" />
        </svg>
      );
    case 'close':
      return (
        <svg {...props}>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      );
    case 'zoomIn':
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4M11 8v6M8 11h6" />
        </svg>
      );
    case 'arrowUp':
      return (
        <svg {...props}>
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      );
  }
}
