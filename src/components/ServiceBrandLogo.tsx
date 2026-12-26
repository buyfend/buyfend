import type { ServiceItem } from '../data/buyfendData';

interface ServiceBrandLogoProps {
  serviceId: ServiceItem['id'];
}

export function ServiceBrandLogo({ serviceId }: ServiceBrandLogoProps) {
  switch (serviceId) {
    case 'order-processing':
      /* AliExpress-inspired crisp wordmark */
      return (
        <div
          className="h-12 px-3 rounded-xl bg-white border border-[#F3DEC9] flex items-center justify-center shrink-0 shadow-xs"
          aria-label="AliExpress Order Processing"
        >
          <span className="font-display text-[15px] font-extrabold tracking-tight leading-none">
            <span className="text-[#FF4747]">Ali</span>
            <span className="text-[#E62E04]">Express</span>
          </span>
        </div>
      );

    case 'ebay-account-management':
      /* Classic 4-color eBay wordmark */
      return (
        <div
          className="h-12 px-3.5 rounded-xl bg-white border border-[#F3DEC9] flex items-center justify-center shrink-0 shadow-xs"
          aria-label="eBay Account Management"
        >
          <span className="font-display text-[22px] font-extrabold tracking-[-0.08em] leading-none">
            <span className="text-[#E53238]">e</span>
            <span className="text-[#0064D2]">b</span>
            <span className="text-[#F5AF02]">a</span>
            <span className="text-[#86B817]">y</span>
          </span>
        </div>
      );

    case 'etsy-account-management':
      /* Classic Etsy serif orange wordmark */
      return (
        <div
          className="h-12 px-3.5 rounded-xl bg-white border border-[#F3DEC9] flex items-center justify-center shrink-0 shadow-xs"
          aria-label="Etsy Account Management"
        >
          <span
            className="text-[22px] font-bold tracking-tight leading-none text-[#F1641E]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            Etsy
          </span>
        </div>
      );

    case 'ugc-ads':
      /* Crisp UGC Video Creator mark */
      return (
        <div
          className="h-12 px-3 rounded-xl bg-white border border-[#F3DEC9] flex items-center gap-2 shrink-0 shadow-xs"
          aria-label="UGC Video Ads"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
            <rect width="24" height="24" rx="6" fill="#EA580C" />
            <path d="M9.5 7.5v9l7-4.5-7-4.5Z" fill="#FFFFFF" />
          </svg>
          <span className="font-display text-[15px] font-extrabold tracking-tight text-[#14110F]">
            UGC
          </span>
        </div>
      );

    case 'meta-ads':
      /* Classic Meta blue infinity loop + wordmark */
      return (
        <div
          className="h-12 px-3 rounded-xl bg-white border border-[#F3DEC9] flex items-center gap-1.5 shrink-0 shadow-xs"
          aria-label="Meta Ads"
        >
          <svg viewBox="0 0 36 22" className="w-7 h-5 shrink-0" fill="none" aria-hidden="true">
            <path
              d="M10.5 3.5C6.5 3.5 3.5 8 3.5 12.5C3.5 16.5 5.8 18.8 8.4 18.8C11.4 18.8 13.8 15.8 16.4 11.4L18.4 8.1C20.5 4.8 22.8 3.5 25.5 3.5C29.7 3.5 32.5 7.6 32.5 12.5C32.5 16.5 30.2 18.8 27.6 18.8C24.9 18.8 22.9 16.6 20.6 12.8"
              stroke="#0668E1"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-[15px] font-bold tracking-tight text-[#1C2B33]">
            Meta
          </span>
        </div>
      );

    case 'tiktok-ads':
      /* Authentic dual-offset TikTok note emblem + wordmark */
      return (
        <div
          className="h-12 px-3 rounded-xl bg-[#111111] flex items-center gap-1.5 shrink-0 shadow-xs"
          aria-label="TikTok Ads"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <path
              d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
              fill="#25F4EE"
              transform="translate(-0.7, -0.5)"
            />
            <path
              d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
              fill="#FE2C55"
              transform="translate(0.7, 0.5)"
            />
            <path
              d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
              fill="#FFFFFF"
            />
          </svg>
          <span className="font-display text-[14px] font-bold tracking-tight text-white">
            TikTok
          </span>
        </div>
      );

    case 'shopify-store-design':
      /* Shopify green shopping bag + wordmark */
      return (
        <div
          className="h-12 px-3 rounded-xl bg-white border border-[#F3DEC9] flex items-center gap-1.5 shrink-0 shadow-xs"
          aria-label="Shopify Store Design"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
            <path d="M5 7.5 6.8 20h10.4L19 7.5H5Z" fill="#95BF47" />
            <path
              d="M9 7.5a3 3 0 0 1 6 0"
              stroke="#5E8E3E"
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
            />
            <text
              x="12"
              y="16.2"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              S
            </text>
          </svg>
          <span className="font-display text-[15px] font-bold italic tracking-tight text-[#1A1A1A]">
            shopify
          </span>
        </div>
      );

    case 'cheap-proxy':
      /* Clean Cloudflare-inspired cloud/shield IP Proxy mark */
      return (
        <div
          className="h-12 px-3 rounded-xl bg-white border border-[#F3DEC9] flex items-center gap-1.5 shrink-0 shadow-xs"
          aria-label="Cheap Proxy Network"
        >
          <svg viewBox="0 0 28 24" className="w-6 h-5 shrink-0" aria-hidden="true">
            <path
              d="M8.5 18h12.2a4.3 4.3 0 0 0 .8-8.5A6 6 0 0 0 10.2 8a4.5 4.5 0 0 0-1.7 10Z"
              fill="#F38020"
            />
            <circle cx="14" cy="13.5" r="2.2" fill="#FFFFFF" />
          </svg>
          <span className="font-display text-[14px] font-extrabold tracking-tight text-[#14110F]">
            Proxy
          </span>
        </div>
      );

    case 'rdp-services':
      /* Classic 4-pane Windows blue mark + RDP */
      return (
        <div
          className="h-12 px-3 rounded-xl bg-white border border-[#F3DEC9] flex items-center gap-2 shrink-0 shadow-xs"
          aria-label="Windows RDP Services"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <rect x="2" y="2" width="9" height="9" fill="#0078D4" rx="1" />
            <rect x="13" y="2" width="9" height="9" fill="#0078D4" rx="1" />
            <rect x="2" y="13" width="9" height="9" fill="#0078D4" rx="1" />
            <rect x="13" y="13" width="9" height="9" fill="#0078D4" rx="1" />
          </svg>
          <span className="font-display text-[14px] font-extrabold tracking-tight text-[#005A9E]">
            RDP
          </span>
        </div>
      );

    case 'digital-marketing':
      /* Classic Google 4-color G mark + Growth */
      return (
        <div
          className="h-12 px-3 rounded-xl bg-white border border-[#F3DEC9] flex items-center gap-1.5 shrink-0 shadow-xs"
          aria-label="Google & Digital Marketing"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
            <path
              d="M22.5 12.23c0-.72-.06-1.42-.19-2.09H12v3.96h5.89a5.04 5.04 0 0 1-2.18 3.31v2.75h3.53c2.07-1.91 3.26-4.72 3.26-7.93Z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.53-2.75c-.98.66-2.24 1.05-3.75 1.05-2.88 0-5.32-1.95-6.19-4.57H2.17v2.84A11 11 0 0 0 12 23Z"
              fill="#34A853"
            />
            <path
              d="M5.81 14.07a6.6 6.6 0 0 1 0-4.14V7.09H2.17a11 11 0 0 0 0 9.82l3.64-2.84Z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.36c1.62 0 3.07.56 4.21 1.65l3.15-3.15C17.45 2.09 14.96 1 12 1A11 11 0 0 0 2.17 7.09l3.64 2.84C6.68 7.31 9.12 5.36 12 5.36Z"
              fill="#EA4335"
            />
          </svg>
          <span className="font-display text-[14px] font-bold tracking-tight text-[#3C4043]">
            Google
          </span>
        </div>
      );

    case 'branding':
      /* Authentic Figma 5-shape design emblem */
      return (
        <div
          className="h-12 px-3 rounded-xl bg-white border border-[#F3DEC9] flex items-center gap-1.5 shrink-0 shadow-xs"
          aria-label="Branding & Design"
        >
          <svg viewBox="0 0 20 30" className="w-4 h-6 shrink-0" aria-hidden="true">
            <path d="M5 30a5 5 0 0 0 5-5v-5H5a5 5 0 0 0 0 10Z" fill="#0ACF83" />
            <path d="M0 15a5 5 0 0 1 5-5h5v10H5a5 5 0 0 1-5-5Z" fill="#A259FF" />
            <path d="M0 5a5 5 0 0 1 5-5h5v10H5a5 5 0 0 1-5-5Z" fill="#F24E1E" />
            <path d="M10 0h5a5 5 0 0 1 0 10h-5V0Z" fill="#FF7262" />
            <circle cx="15" cy="15" r="5" fill="#1ABCFE" />
          </svg>
          <span className="font-display text-[14px] font-bold tracking-tight text-[#14110F]">
            Figma
          </span>
        </div>
      );

    case 'web-development':
      /* Crisp React atom emblem + Web */
      return (
        <div
          className="h-12 px-3 rounded-xl bg-white border border-[#F3DEC9] flex items-center gap-1.5 shrink-0 shadow-xs"
          aria-label="Web Development"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6 shrink-0 text-[#087EA4] transition-transform duration-500 group-hover:rotate-90"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <ellipse cx="12" cy="12" rx="10" ry="4" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          </svg>
          <span className="font-display text-[14px] font-bold tracking-tight text-[#087EA4]">
            React
          </span>
        </div>
      );
  }
}
