// Mock ürün + otomat verisi (paylaşılan)
export const mockProducts = [
  {
    id: '1',
    title: 'Soğuk Su',
    price: '5₺',
    machines: [
      { name: 'Otomat A', location: 'Kampus Giriş', distance: 120 },
      { name: 'Otomat B', location: 'Kafeterya', distance: 300 }
    ]
  },
  {
    id: '2',
    title: 'Taze Sandviç',
    price: '18₺',
    machines: [{ name: 'Otomat C', location: 'Kütüphane Önü', distance: 220 }]
  },
  {
    id: '3',
    title: 'Enerji İçeceği',
    price: '12₺',
    machines: [
      { name: 'Otomat A', location: 'Kampus Giriş', distance: 120 },
      { name: 'Otomat D', location: 'Spor Merkezi', distance: 480 }
    ]
  },
  {
    id: '4',
    title: 'Çikolatalı Bar',
    price: '7₺',
    machines: [{ name: 'Otomat B', location: 'Kafeterya', distance: 300 }]
  },
  // Yeni mock ürünler (aynı otomatları kullanıyor)
  {
    id: '5',
    title: 'Meyve Suyu (Portakal)',
    price: '9₺',
    machines: [
      { name: 'Otomat A', location: 'Kampus Giriş', distance: 130 },
      { name: 'Otomat C', location: 'Kütüphane Önü', distance: 210 }
    ]
  },
  {
    id: '6',
    title: 'Bisküvi Paketi',
    price: '6₺',
    machines: [{ name: 'Otomat B', location: 'Kafeterya', distance: 290 }]
  },
  {
    id: '7',
    title: 'Soda (Limonlu)',
    price: '8₺',
    machines: [
      { name: 'Otomat D', location: 'Spor Merkezi', distance: 470 },
      { name: 'Otomat A', location: 'Kampus Giriş', distance: 125 }
    ]
  },
  {
    id: '8',
    title: 'Vegan Sandviç',
    price: '20₺',
    machines: [{ name: 'Otomat C', location: 'Kütüphane Önü', distance: 200 }]
  }
];
