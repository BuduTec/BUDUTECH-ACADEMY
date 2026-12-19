import { BRAND } from '@/lib/constants';

/**
 * The BuduTech Academy logo lockup, served from public/brand/.
 *
 * Light surfaces (default) use the navy lockup. Dark surfaces (footer,
 * admin sidebar) use the white lockup via the `onDark` prop.
 *
 * A plain <img> is used because the asset is a fixed local brand file
 * and the header and footer already size it with utility classes.
 */
export function BrandLogo({
  className = 'h-10',
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  const src = onDark ? BRAND.logoDark : BRAND.logo;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="BuduTech Academy" className={`${className} w-auto`} />
  );
}
