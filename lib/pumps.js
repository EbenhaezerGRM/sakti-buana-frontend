export const pumpCatalog = "/katalog-pompa-kebakaran-hutan.pdf";
export const pumps = [
  {
    slug: "honda-gx-690",
    name: "Honda GX 690",
    description:
      "Pompa tekanan tinggi dengan sistem triplex plunger dan mesin bensin V-Twin 688 cc.",
    specs: {
      "Tekanan kerja": "3.500–5.000 PSI",
      Debit: "21–32 L/menit",
      "Putaran pompa": "1.450–1.750 rpm",
      "Daya maksimum": "22,1 HP pada 3.600 rpm",
      Starter: "Elektrik",
      "Berat kering mesin": "44,4 kg",
      Perlengkapan:
        "Selang dan pistol tekanan tinggi, lance stainless steel, set nosel, injektor, filter, dan perkakas",
    },
  },
  {
    slug: "honda-gx-430",
    name: "Honda GX 430",
    description:
      "Pompa sentrifugal satu tingkat dengan penggerak langsung dan sistem priming elektrik.",
    specs: {
      "Debit maksimum": "75 GPM",
      "Tekanan maksimum": "140 PSI",
      "Debit pada 100 PSI": "45 GPM",
      "Diameter hisap / keluar": "65 mm / 38 mm",
      "Tinggi hisap": "Hingga 6 m",
      Dimensi: "620 × 470 × 410 mm",
      Berat: "52 kg",
    },
  },
  {
    slug: "robin-rtg-200",
    name: "Robin RTG 200",
    description:
      "Pompa bensin 2 inci untuk air bersih atau sedikit keruh, dengan debit hingga 500 L/menit.",
    specs: {
      Model: "RTG 200 LH",
      Mesin: "Robin EY15DJ, 4-tak, 1 silinder",
      "Daya maksimum": "3,5 HP",
      "Debit maksimum": "500 L/menit",
      "Diameter hisap / keluar": "50 mm / 50 mm",
      "Tinggi hisap maksimum": "8 m",
      "Tinggi dorong maksimum": "26 m",
      "Tangki bahan bakar": "2,8 L",
      "Berat bersih": "±23 kg",
    },
  },
  {
    slug: "robin-rtg-300",
    name: "Robin RTG 300",
    description:
      "Pompa bensin 3 inci untuk operasi kontinu dengan air bersih atau sedikit keruh.",
    specs: {
      Mesin: "Robin EY20DJ, 4-tak, 1 silinder",
      "Daya maksimum": "5 HP",
      "Debit maksimum": "1.000 L/menit",
      "Diameter hisap / keluar": "80 mm / 80 mm",
      "Tinggi hisap maksimum": "8 m",
      "Tinggi dorong maksimum": "26 m",
      "Tangki bahan bakar": "3,8 L",
      "Berat bersih": "±27 kg",
    },
  },
  {
    slug: "robin-rtg-400",
    name: "Robin RTG 400",
    description:
      "Pompa sentrifugal 4 inci dengan sistem self-priming dan impeler besi cor semi-terbuka.",
    specs: {
      Mesin: "Robin EY28DJ, 4-tak, 1 silinder",
      "Daya maksimum": "7,5 HP",
      "Debit maksimum": "2.000 L/menit",
      "Diameter hisap / keluar": "100 mm / 100 mm",
      "Tinggi hisap maksimum": "8 m",
      "Tinggi dorong maksimum": "26 m",
      "Tangki bahan bakar": "5,5 L",
      "Berat bersih": "39–43 kg",
    },
  },
  {
    slug: "honda-gxh-50",
    name: "Honda GXH 50",
    description:
      "Pompa jinjing bermesin bensin dengan starter tarik dan pompa priming manual.",
    specs: {
      Daya: "1,6 kW (2,1 HP)",
      "Debit maksimum": "85 GPM",
      "Tekanan maksimum": "80 PSI",
      "Debit pada 50 PSI": "25 GPM",
      "Diameter hisap / keluar": "38 mm / 38 mm",
      "Tangki bahan bakar": "0,77 L",
      "Berat bersih": "14 kg",
    },
  },
  {
    slug: "proquip-qrp-200",
    name: "Proquip QRP 200",
    description:
      "Pompa pemadam sentrifugal dengan impeler ganda dan tinggi dorong hingga 90 meter.",
    specs: {
      Mesin: "QX240",
      "Daya rata-rata": "4,2 kW pada 3.600 rpm",
      "Diameter pipa": "50 mm (2 inci)",
      "Tinggi dorong maksimum": "90 m",
      "Tinggi hisap maksimum": "9 m",
      "Waktu hisap mandiri": "±30 detik",
      "Debit maksimum": "50 m³/jam.",
    },
  },
  {
    slug: "proquip-qrp-300",
    name: "Proquip QRP 300",
    description:
      "Pompa pemadam bermesin 12 HP dengan tinggi dorong 75 meter dan saluran keluar tambahan 2 inci.",
    specs: {
      Mesin: "QDX400, 488 cc",
      "Daya mesin": "12 HP",
      Putaran: "3.600 rpm",
      Debit: "40 m³/jam",
      "Diameter hisap / keluar": "80 mm / 80 mm",
      "Total head": "75 m",
      Dimensi: "675 × 500 × 635 mm",
      "Berat bersih": "65 kg",
    },
  },
].map((pump, index) => ({ ...pump, page: index + 2 }));
