import React from 'react';
import { Regulation } from './types';
import { DocumentTextIcon, SparklesIcon, CloudIcon, WaterDropIcon, BeakerIcon, TrashIcon, CollectionIcon } from './components/icons';

export const CATEGORIES = [
  { name: 'Umum', icon: DocumentTextIcon },
  { name: 'Perizinan', icon: SparklesIcon },
  { name: 'Udara/Emisi', icon: CloudIcon },
  { name: 'Air Limbah', icon: WaterDropIcon },
  { name: 'Limbah B3', icon: BeakerIcon },
  { name: 'Sampah', icon: TrashIcon },
  { name: 'Lainnya', icon: CollectionIcon },
];

export const REGULATIONS: Regulation[] = [
  {
    nama: 'UU No. 32 Tahun 2009',
    kategori: 'Umum',
    deskripsi: 'Tentang Perlindungan dan Pengelolaan Lingkungan Hidup.',
    status: 'Berlaku',
    link: 'https://peraturan.bpk.go.id/Details/38752/uu-no-32-tahun-2009',
  },
  {
    nama: 'PP No. 22 Tahun 2021',
    kategori: 'Umum',
    deskripsi: 'Tentang Penyelenggaraan Perlindungan dan Pengelolaan Lingkungan Hidup.',
    status: 'Berlaku',
    link: 'https://drive.google.com/file/d/1vB9QJwAEvghDLZ3PwQce0HsLNBHaGm7o/view?usp=share_link',
  },
  {
    nama: 'Permen LHK No. 6 Tahun 2021',
    kategori: 'Limbah B3',
    deskripsi: 'Tentang Tata Cara dan Persyaratan Pengelolaan Limbah Bahan Berbahaya dan Beracun.',
    status: 'Berlaku',
    link: 'https://jdih.menlhk.go.id/new/uploads/files/2021pmlhk006_menlhk_07192021102914.pdf',
  },
  {
    nama: 'Permen LHK No. 5 Tahun 2021',
    kategori: 'Udara/Emisi',
    deskripsi: 'Tentang Tata Cara Penerbitan Persetujuan Teknis dan Surat Kelayakan Operasional Bidang Pengendalian Pencemaran Udara.',
    status: 'Berlaku',
    link: 'https://jdih.menlhk.go.id/new/uploads/files/2021pmlhk005_menlhk_07192021101905.pdf',
  },
  {
    nama: 'PP No. 101 Tahun 2014',
    kategori: 'Limbah B3',
    deskripsi: 'Tentang Pengelolaan Limbah Bahan Berbahaya dan Beracun.',
    status: 'Dicabut',
    link: 'https://peraturan.bpk.go.id/Details/5728/pp-no-101-tahun-2014',
  },
  {
    nama: 'Kepmen LH No. 51 Tahun 1995',
    kategori: 'Air Limbah',
    deskripsi: 'Tentang Baku Mutu Limbah Cair Bagi Kegiatan Industri.',
    status: 'Dicabut',
    link: 'https://www.hukumonline.com/pusatdata/detail/17929/node/697/kepmenlh-no-kep-51-menlh-10-1995-tahun-1995',
  },
  {
    nama: 'PP No. 5 Tahun 2021',
    kategori: 'Perizinan',
    deskripsi: 'Tentang Penyelenggaraan Perizinan Berusaha Berbasis Risiko.',
    status: 'Berlaku',
    link: 'https://peraturan.bpk.go.id/Details/161916/pp-no-5-tahun-2021',
  },
  {
    nama: 'UU No. 18 Tahun 2008',
    kategori: 'Sampah',
    deskripsi: 'Tentang Pengelolaan Sampah.',
    status: 'Berlaku',
    link: 'https://peraturan.bpk.go.id/Details/38708/uu-no-18-tahun-2008',
  },
  {
    nama: 'Permen LHK No. P.20/MENLHK/SETJEN/KUM.1/6/2018',
    kategori: 'Lainnya',
    deskripsi: 'Tentang Jenis Tumbuhan dan Satwa yang Dilindungi.',
    status: 'Berlaku',
    link: 'https://ksdae.menlhk.go.id/assets/news/peraturan/P.20_Tumbuhan_dan_Satwa_Dilindungi.pdf',
  },
];