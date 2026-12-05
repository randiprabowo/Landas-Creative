export const categoryLabels = {
  'pembangunan-rumah': 'Pembangunan Rumah', 'desain-3d': 'Desain 3D Rumah',
  'sumur-bor': 'Sumur Bor', 'atap-spandek-baja-ringan': 'Atap Spandek & Baja Ringan',
  'pemasaran-properti': 'Pemasaran Properti', 'website-aplikasi': 'Website & Aplikasi',
} as const;
export type ServiceCategory = keyof typeof categoryLabels;
export const serviceCategories = Object.keys(categoryLabels) as ServiceCategory[];
export const propertyTypeLabels = { 'rumah-komersial': 'Rumah komersial', 'rumah-subsidi': 'Rumah subsidi', ruko: 'Ruko' } as const;
export const availabilityLabels = { tersedia: 'Tersedia', dipesan: 'Dipesan', terjual: 'Terjual' } as const;
export const projectStatusLabels = { berjalan: 'Berjalan', selesai: 'Selesai' } as const;
