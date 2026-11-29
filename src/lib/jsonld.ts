import { HOURS, SITE, type Hours, type Site } from '@/data/site';
import { openingHoursSpec } from './hours';

/** "0902317767" → "+84902317767". */
export const intlPhone = (phone: string) => {
  const digits = phone.replace(/[^\d+]/g, '');
  return digits.startsWith('+') ? digits : digits.startsWith('0') ? `+84${digits.slice(1)}` : digits;
};

const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '67 Xuân Thủy',
  addressLocality: 'Thảo Điền, Quận 2',
  addressRegion: 'TP. Hồ Chí Minh',
  postalCode: '700000',
  addressCountry: 'VN',
};

/** Địa chỉ có cấu trúc: giữ bản chi tiết mặc định khi địa chỉ CMS trùng mặc định, còn lại dùng chuỗi CMS. */
const postalAddress = (site: Site) =>
  site.address === SITE.address ? POSTAL_ADDRESS : { '@type': 'PostalAddress', streetAddress: site.address, addressCountry: 'VN' };

/** JSON-LD FurnitureStore cho layout chung. */
export function storeJsonLd(site: Site = SITE, hours: Hours = HOURS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FurnitureStore',
    name: site.name,
    url: site.url,
    logo: `${site.url}/images/logo.png`,
    image: `${site.url}/images/hero.webp`,
    telephone: intlPhone(site.phone),
    email: site.email,
    description: 'Showroom nội thất gỗ tự nhiên phong cách Đông Dương tại Thảo Điền, Quận 2, TP.HCM. Chuyên giường, tủ, bàn ăn, bàn thờ gỗ – có sẵn và đặt làm theo kích thước từ năm 2016.',
    address: postalAddress(site),
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.maps,
    priceRange: '₫₫₫',
    currenciesAccepted: 'VND',
    paymentAccepted: 'Cash, Bank Transfer',
    areaServed: ['Quận 2', 'Thảo Điền', 'An Phú', 'Thủ Đức', 'TP. Hồ Chí Minh'],
    openingHoursSpecification: openingHoursSpec(hours),
    sameAs: [site.facebook, site.instagram].filter(Boolean),
    foundingDate: '2016',
  };
}

/** JSON-LD rút gọn cho trang Liên hệ. */
export function contactJsonLd(site: Site = SITE, hours: Hours = HOURS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FurnitureStore',
    name: site.name,
    url: site.url,
    telephone: intlPhone(site.phone),
    email: site.email,
    address: postalAddress(site),
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.maps,
    openingHoursSpecification: openingHoursSpec(hours),
  };
}
