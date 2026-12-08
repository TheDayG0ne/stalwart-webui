/*
 * SPDX-FileCopyrightText: 2020 Stalwart Labs LLC <hello@stalw.art>
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-SEL
 */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useBrand } from '@/data/branding';

// Fork brand: a cosmic orbital glyph plus a "TDG Mail" wordmark, matching the
// neon-purple identity of thed07g0ne. Falls back to a plain accent wordmark
// when branding provides a display name but no raster logo.
export function DefaultLogo() {
  const { t } = useTranslation();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 260 40"
      aria-label={t('logo.stalwartAlt', 'TDG Mail')}
      className="h-7 w-auto max-w-[320px]"
    >
      <defs>
        <linearGradient id="tdg-orb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6ccff" />
          <stop offset="0.5" stopColor="#c99bff" />
          <stop offset="1" stopColor="#8a5cf0" />
        </linearGradient>
      </defs>
      <g transform="translate(4 4)">
        <circle cx="16" cy="16" r="13" fill="none" stroke="url(#tdg-orb)" strokeWidth="2" opacity="0.9" />
        <ellipse
          cx="16"
          cy="16"
          rx="16"
          ry="6"
          fill="none"
          stroke="#bf83ff"
          strokeWidth="1.6"
          opacity="0.85"
          transform="rotate(-28 16 16)"
        />
        <circle cx="16" cy="16" r="4.5" fill="url(#tdg-orb)" />
        <circle cx="30" cy="8" r="2" fill="#e6ccff" />
      </g>
      <text
        x="46"
        y="27"
        fill="currentColor"
        fontFamily="'Manrope Variable', Manrope, sans-serif"
        fontSize="19"
        fontWeight="800"
        letterSpacing="-0.4"
      >
        TDG Mail
      </text>
    </svg>
  );
}

export default function Logo() {
  const { t } = useTranslation();
  const { brand, loading } = useBrand();
  const [failed, setFailed] = useState<string | null>(null);
  const logo = brand?.logo;

  if (logo && failed !== logo) {
    const alt = brand.displayName ?? t('logo.alt', 'Logo');
    const imgClass = 'h-7 w-auto max-w-[220px] object-contain';
    const onError = () => setFailed(logo);
    return brand.logoDark ? (
      <>
        <img src={logo} alt={alt} className={`${imgClass} dark:hidden`} onError={onError} />
        <img src={brand.logoDark} alt={alt} className={`${imgClass} hidden dark:block`} onError={onError} />
      </>
    ) : (
      <img src={logo} alt={alt} className={imgClass} onError={onError} />
    );
  }

  if (loading) {
    return <span className="block h-7 w-[140px]" aria-hidden="true" />;
  }

  if (brand?.displayName) {
    return (
      <span className="block max-w-[220px] truncate font-display text-xl font-bold leading-7 tracking-tight">
        {brand.displayName}
      </span>
    );
  }

  return <DefaultLogo />;
}
