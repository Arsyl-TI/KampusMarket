// src/utils/format.ts

/**
 * Mengubah mata uang USD (dari DummyJSON) ke format Rupiah (IDR).
 * Asumsi kurs 1 USD = Rp 15.000 (sebagai contoh simulasi)
 */
export const formatToRupiah = (usdPrice: number): string => {
  const idrPrice = usdPrice * 15000;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(idrPrice);
};