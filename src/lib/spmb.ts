import { linkSpmb } from '../content/pengaturanUtama/data.json';

export const spmb = {
  path: '/spmb',
  title: 'SPMB Gelombang 2',
  academicYear: '2027/2028',
  audience: 'SMP dan SMA khusus putra',
  opens: '2026-11-08',
  closes: '2027-01-15',
  results: '2027-01-30',
  registrationUrl: linkSpmb,
  fees: [
    { label: 'Biaya pendaftaran', amount: 'Rp500.000' },
    { label: 'Uang masuk', amount: 'Rp21.500.000' },
    { label: 'SPP per bulan', amount: 'Rp1.650.000' },
  ],
  contact: {
    phone: '0812-1000-1476',
    tel: 'tel:+6281210001476',
    whatsapp: 'https://wa.me/6281210001476',
    address: 'Kampung Lembur Tengah RT 01/RW 05, Desa Selacau, Kec. Batujajar, Kab. Bandung Barat.',
  },
  poster: {
    src: '/images/spmb/gelombang-2-2027-2028.jpeg',
    width: 1125,
    height: 1406,
  },
  leadership: [
    { role: 'Pembina', name: 'Ustadz Abu Haidar As-Sundawy' },
    { role: 'Mudir', name: 'Ustadz Haidar Askarulqohar, Lc.' },
  ],
  requirements: [
    'Lunas biaya pendaftaran.',
    'Lulus SD atau sederajat.',
    'Usia 12–16 tahun (SMP atau SMA).',
    'Seizin orang tua/wali.',
    'Mampu membaca Al-Qur’an.',
    'Memiliki kemauan dan kesungguhan untuk belajar dan menghafal Al-Qur’an.',
    'Siap mengikuti aturan yang berlaku.',
  ],
  documents: [
    'Foto calon santri.',
    'Akta kelahiran.',
    'Kartu keluarga.',
    'KTP orang tua/wali.',
    'Rapor 2 semester terakhir.',
    'Ijazah.',
    'Surat keterangan lulus.',
    'Surat keterangan pindah sekolah (bagi yang pindah sekolah).',
  ],
  programs: [
    {
      level: 'SMP',
      memorization: 20,
      texts: 'Tuhfatul Athfal, Matan Jazariyah, Qawaidul Arba’',
      training: 'Program Kaderisasi Imam',
      href: '/program/smp',
    },
    {
      level: 'SMA',
      memorization: 10,
      texts: 'Matan al-Ajurumiyah, Ushuluts Tsalatsah, Kitab Tauhid, Umdatul Ahkam',
      training: 'Program Kaderisasi Imam & Khatib',
      href: '/program/sma',
    },
  ],
};
