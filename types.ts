export interface Regulation {
  nama: string;
  kategori: string;
  deskripsi: string;
  status: 'Berlaku' | 'Dicabut';
  link: string;
}
