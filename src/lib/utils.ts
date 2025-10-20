import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function sanitizeUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'javascript:' || parsed.protocol === 'data:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function isAllowedDomain(url: string, allowlist: string): boolean {
  if (!allowlist || allowlist.trim() === '') return true;
  
  try {
    const parsed = new URL(url);
    const domains = allowlist.split(',').map((d) => d.trim().toLowerCase());
    const hostname = parsed.hostname.toLowerCase();
    
    return domains.some((domain) => {
      if (domain.startsWith('*.')) {
        const baseDomain = domain.slice(2);
        return hostname === baseDomain || hostname.endsWith('.' + baseDomain);
      }
      return hostname === domain;
    });
  } catch {
    return false;
  }
}
