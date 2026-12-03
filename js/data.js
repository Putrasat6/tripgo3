
// ============================================
// DATA DESTINASI TRIPGO
// ============================================

const DESTINATIONS = [
  {
    id: 1,
    name: "Bali",
    category: "Pantai",
    location: "Bali",
    price: 1500000,
    duration: "3 hari 2 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ulun%20Danu%20Beratan%20Temple.jpg?width=1200",
    description: "Nikmati pantai tropis, panorama sawah, budaya, dan suasana Pulau Dewata.",
    activities: ["Menikmati pantai", "Wisata budaya", "Berburu kuliner"],
    mealPerDay: 120000,
    cafeCost: 65000,
    transportPerDay: 90000,
    stayPerNight: 350000,
    

places: [
  // WISATA ALAM
  {name:"Pantai Kuta",type:"Alam",ticket:0,note:"Bersantai dan menikmati suasana pantai."},
  {name:"Pantai Pandawa",type:"Alam",ticket:15000,note:"Menikmati pantai dengan tebing kapur dan pasir putih."},
  {name:"Pantai Melasti",type:"Alam",ticket:10000,note:"Menikmati panorama pantai dengan tebing yang indah."},
  {name:"Pantai Sanur",type:"Alam",ticket:0,note:"Menikmati pemandangan matahari terbit."},
  {name:"Pantai Jimbaran",type:"Alam",ticket:0,note:"Menikmati suasana pesisir dan kuliner laut."},

  // CANDI DAN SEJARAH
  {name:"Candi Tebing Gunung Kawi",type:"Candi",ticket:30000,note:"Melihat peninggalan kerajaan Bali Kuno yang dipahat pada tebing batu."},
  {name:"Goa Gajah",type:"Candi",ticket:30000,note:"Mengunjungi situs arkeologi dengan ukiran pintu gua yang bersejarah."},
  {name:"Candi Mengening",type:"Candi",ticket:15000,note:"Mengenal situs kuno dan peninggalan sejarah di kawasan Tampaksiring."},

  // BUDAYA
  {name:"Pura Taman Ayun",type:"Budaya",ticket:30000,note:"Mengunjungi kompleks pura kerajaan yang dikelilingi taman."},
  {name:"Pura Tanah Lot",type:"Budaya",ticket:30000,note:"Melihat pura ikonik di tepi laut."},
  {name:"Pura Ulun Danu Beratan",type:"Budaya",ticket:40000,note:"Menikmati pura yang berada di tepi Danau Beratan."},

  // BELANJA
  {name:"Ubud Art Market",type:"Kota/Belanja",ticket:0,note:"Melihat kerajinan dan suasana seni Ubud."},
  {name:"Pasar Seni Sukawati",type:"Kota/Belanja",ticket:0,note:"Mencari kerajinan dan oleh-oleh khas Bali."},

  // CAFE
  {name:"Cafe area Ubud",type:"Cafe",ticket:0,note:"Menikmati minuman dan suasana alam Ubud."},
  {name:"Cafe area Canggu",type:"Cafe",ticket:0,note:"Menjelajahi kawasan cafe populer di Canggu."},
  {name:"Cafe area Seminyak",type:"Cafe",ticket:0,note:"Bersantai di kawasan cafe dan restoran."}
]


  },

  {
    id: 2,
    name: "Labuan Bajo",
    category: "Alam",
    location: "Nusa Tenggara Timur",
    price: 2500000,
    duration: "3 hari 2 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pulau%20padar.jpg?width=1200",
    description: "Jelajahi gugusan pulau, laut jernih, dan pemandangan alam yang memukau.",
    activities: ["Wisata pulau", "Menikmati panorama", "Wisata bahari"],
    mealPerDay: 140000,
    cafeCost: 70000,
    transportPerDay: 120000,
    stayPerNight: 400000,
    places: [
      {name:"Bukit Sylvia",type:"Alam",ticket:0,note:"Menikmati panorama perbukitan dan laut."},
      {name:"Pulau Padar",type:"Alam",ticket:150000,note:"Menikmati panorama gugusan pulau dari ketinggian."},
      {name:"Pulau Kelor",type:"Alam",ticket:0,note:"Menikmati pemandangan pulau dan laut."},
      {name:"Goa Rangko",type:"Alam",ticket:50000,note:"Menjelajahi gua dengan kolam air alami."},
      {name:"Pantai Waecicu",type:"Pantai",ticket:0,note:"Bersantai di tepi pantai."},
      {name:"Pantai Pede",type:"Pantai",ticket:0,note:"Menikmati suasana pantai dekat pusat kota."},
      {name:"Pink Beach",type:"Pantai",ticket:0,note:"Melihat pasir pantai berwarna merah muda."},
      {name:"Kampung Ujung",type:"Kuliner",ticket:0,note:"Mencoba pilihan kuliner lokal."},
      {name:"Cafe tepi laut Labuan Bajo",type:"Cafe",ticket:0,note:"Menikmati minuman dengan pemandangan pelabuhan."},
      {name:"Cafe pusat kota Labuan Bajo",type:"Cafe",ticket:0,note:"Bersantai di kawasan cafe pusat kota."},
      {name:"Desa Wisata Wae Rebo",type:"Budaya",ticket:225000,note:"Mengenal rumah adat dan budaya masyarakat setempat."}
    ]
  },

  {
    id: 3,
    name: "Yogyakarta",
    category: "Budaya",
    location: "DI Yogyakarta",
    price: 1200000,
    duration: "2 hari 1 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Prambanan_Temple_Yogyakarta.jpg?width=1200",
    description: "Kenali warisan budaya, bangunan bersejarah, dan kuliner khas Yogyakarta.",
    activities: ["Wisata sejarah", "Wisata budaya", "Kuliner lokal"],
    mealPerDay: 90000,
    cafeCost: 45000,
    transportPerDay: 65000,
    stayPerNight: 250000,
    places: [
      {name:"Candi Prambanan",type:"Candi",ticket:50000,note:"Menjelajahi kompleks candi Hindu."},
      {name:"Candi Ratu Boko",type:"Candi",ticket:40000,note:"Melihat kompleks peninggalan sejarah."},
      {name:"Keraton Yogyakarta",type:"Budaya",ticket:15000,note:"Mengenal sejarah Kesultanan Yogyakarta."},
      {name:"Taman Sari",type:"Sejarah",ticket:15000,note:"Mengunjungi kompleks bekas taman kerajaan."},
      {name:"Malioboro",type:"Belanja",ticket:0,note:"Jalan santai dan berburu oleh-oleh."},
      {name:"Benteng Vredeburg",type:"Museum",ticket:10000,note:"Mengenal sejarah perjuangan Indonesia."},
      {name:"Pantai Parangtritis",type:"Pantai",ticket:10000,note:"Menikmati pemandangan pantai selatan."},
      {name:"Pantai Indrayanti",type:"Pantai",ticket:15000,note:"Bersantai di pantai dengan pemandangan laut."},
      {name:"Cafe Prawirotaman",type:"Cafe",ticket:0,note:"Beristirahat di kawasan cafe."},
      {name:"Cafe area Kaliurang",type:"Cafe",ticket:0,note:"Menikmati minuman dengan suasana sejuk."},
      {name:"Cafe area Kotabaru",type:"Cafe",ticket:0,note:"Menjelajahi pilihan cafe di kawasan kota."},
      {name:"Alun-Alun Kidul",type:"Kota",ticket:0,note:"Menikmati suasana ruang publik pada sore hari."}
    ]
  },

  {
    id: 4,
    name: "Raja Ampat",
    category: "Pantai",
    location: "Papua Barat Daya",
    price: 4500000,
    duration: "4 hari 3 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wayag%20Island.jpg?width=1200",
    description: "Kagumi gugusan pulau dan keindahan bawah laut di timur Indonesia.",
    activities: ["Wisata bahari", "Menikmati pulau", "Fotografi alam"],
    mealPerDay: 150000,
    cafeCost: 75000,
    transportPerDay: 180000,
    stayPerNight: 500000,
    places: [
      {name:"Pantai Pasir Timbul",type:"Pantai",ticket:0,note:"Menikmati hamparan pasir saat kondisi laut memungkinkan."},
      {name:"Pantai Saleo",type:"Pantai",ticket:0,note:"Bersantai dan menikmati pemandangan laut."},
      {name:"Pantai Waisai Torang Cinta",type:"Pantai",ticket:0,note:"Menikmati pantai dan suasana pesisir Waisai."},
      {name:"Pulau Wayag",type:"Alam",ticket:0,note:"Melihat gugusan pulau karst yang ikonik."},
      {name:"Piaynemo",type:"Alam",ticket:300000,note:"Melihat panorama gugusan pulau dari bukit."},
      {name:"Telaga Bintang",type:"Alam",ticket:0,note:"Menikmati pemandangan telaga alami dari ketinggian."},
      {name:"Desa Wisata Arborek",type:"Budaya",ticket:0,note:"Mengenal kehidupan masyarakat pesisir."},
      {name:"Desa Wisata Sauwandarek",type:"Budaya",ticket:0,note:"Melihat kehidupan dan budaya masyarakat lokal."},
      {name:"Warung lokal Waisai",type:"Kuliner",ticket:0,note:"Mencoba makanan lokal."},
      {name:"Cafe area Waisai",type:"Cafe",ticket:0,note:"Menikmati minuman di kawasan pusat Waisai."},
      {name:"Cafe tepi laut Waisai",type:"Cafe",ticket:0,note:"Bersantai sambil menikmati suasana laut."}
    ]
  },

  {
    id: 5,
    name: "Bromo",
    category: "Alam",
    location: "Jawa Timur",
    price: 1800000,
    duration: "2 hari 1 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mount%20Bromo.jpg?width=1200",
    description: "Saksikan lanskap pegunungan dan panorama matahari terbit.",
    activities: ["Menikmati sunrise", "Wisata alam", "Fotografi"],
    mealPerDay: 85000,
    cafeCost: 40000,
    transportPerDay: 150000,
    stayPerNight: 300000,
    places: [
      {name:"Kawasan Gunung Bromo",type:"Alam",ticket:35000,note:"Menikmati kawasan pegunungan dan lautan pasir."},
      {name:"Pasir Berbisik",type:"Alam",ticket:0,note:"Melihat hamparan pasir khas Bromo."},
      {name:"Bukit Teletubbies",type:"Alam",ticket:0,note:"Menikmati padang savana."},
      {name:"Penanjakan",type:"Alam",ticket:0,note:"Menikmati panorama matahari terbit."},
      {name:"Pura Luhur Poten",type:"Budaya",ticket:0,note:"Melihat pura yang berada di kawasan Bromo."},
      {name:"Air Terjun Madakaripura",type:"Alam",ticket:30000,note:"Menikmati keindahan air terjun di kawasan Probolinggo."},
      {name:"Cafe Cemoro Lawang",type:"Cafe",ticket:0,note:"Menghangatkan diri dengan minuman hangat."},
      {name:"Cafe area Sukapura",type:"Cafe",ticket:0,note:"Beristirahat di kawasan menuju Bromo."},
      {name:"Cafe area Ngadisari",type:"Cafe",ticket:0,note:"Menikmati suasana pegunungan."},
      {name:"Pasar Sukapura",type:"Belanja",ticket:0,note:"Mencari makanan dan kebutuhan perjalanan."}
    ]
  },

  {
    id: 6,
    name: "Bandung",
    category: "Alam",
    location: "Jawa Barat",
    price: 950000,
    duration: "2 hari 1 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kawah%20Putih%20in%20Bandung.jpg?width=1200",
    description: "Nikmati udara sejuk, wisata alam, dan berbagai pilihan kuliner.",
    activities: ["Wisata alam", "Belanja", "Kuliner"],
    mealPerDay: 100000,
    cafeCost: 50000,
    transportPerDay: 70000,
    stayPerNight: 275000,
    places: [
      {name:"Kawah Putih",type:"Alam",ticket:30000,note:"Melihat danau kawah dengan pemandangan unik."},
      {name:"Dusun Bambu",type:"Alam",ticket:20000,note:"Menikmati area rekreasi bernuansa alam."},
      {name:"Tebing Keraton",type:"Alam",ticket:17000,note:"Menikmati pemandangan hutan dari ketinggian."},
      {name:"Orchid Forest Cikole",type:"Alam",ticket:40000,note:"Menjelajahi kawasan hutan pinus dan taman anggrek."},
      {name:"Jalan Braga",type:"Kota",ticket:0,note:"Jalan santai menikmati bangunan dan suasana kota."},
      {name:"Cihampelas",type:"Belanja",ticket:0,note:"Berbelanja dan mencari oleh-oleh."},
      {name:"Farmhouse Lembang",type:"Alam",ticket:35000,note:"Menikmati wisata rekreasi bernuansa Eropa."},
      {name:"Pantai Rancabuaya",type:"Pantai",ticket:10000,note:"Menikmati kawasan pesisir di wilayah Garut."},
      {name:"Cafe Dago",type:"Cafe",ticket:0,note:"Menikmati kopi dan pemandangan kota."},
      {name:"Cafe area Lembang",type:"Cafe",ticket:0,note:"Bersantai di cafe dengan suasana pegunungan."},
      {name:"Cafe area Braga",type:"Cafe",ticket:0,note:"Menjelajahi cafe di kawasan Braga."},
      {name:"Cafe area Dago Atas",type:"Cafe",ticket:0,note:"Menikmati suasana cafe dengan pemandangan kota."}
    ]
  },

  {
    id: 7,
    name: "Jakarta",
    category: "Budaya",
    location: "DKI Jakarta",
    price: 650000,
    duration: "2 hari 1 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Monas%20Jakarta.jpg?width=1200",
    description: "Jelajahi museum, kawasan kota tua, ruang publik, dan cafe di ibu kota.",
    activities: ["Wisata kota", "Museum", "Kuliner"],
    mealPerDay: 110000,
    cafeCost: 60000,
    transportPerDay: 85000,
    stayPerNight: 300000,
    places: [
      {name:"Kota Tua Jakarta",type:"Sejarah",ticket:0,note:"Menjelajahi kawasan bersejarah dan bangunan kolonial."},
      {name:"Museum Fatahillah",type:"Museum",ticket:5000,note:"Mengenal sejarah Jakarta melalui koleksi museum."},
      {name:"Monumen Nasional",type:"Sejarah",ticket:20000,note:"Mengunjungi ikon kota Jakarta."},
      {name:"Museum Nasional",type:"Museum",ticket:25000,note:"Melihat koleksi sejarah dan budaya Indonesia."},
      {name:"Museum Bank Indonesia",type:"Museum",ticket:5000,note:"Mengenal sejarah perkembangan ekonomi Indonesia."},
      {name:"Pantai Ancol",type:"Pantai",ticket:30000,note:"Menikmati kawasan pantai dan rekreasi."},
      {name:"Taman Mini Indonesia Indah",type:"Budaya",ticket:35000,note:"Mengenal keragaman budaya Indonesia."},
      {name:"Hutan Kota GBK",type:"Alam",ticket:0,note:"Bersantai di ruang terbuka hijau."},
      {name:"Cafe sekitar Menteng",type:"Cafe",ticket:0,note:"Beristirahat di cafe pilihan sekitar pusat kota."},
      {name:"Cafe area Senopati",type:"Cafe",ticket:0,note:"Menjelajahi kawasan cafe dan kuliner."},
      {name:"Cafe area Blok M",type:"Cafe",ticket:0,note:"Menikmati berbagai pilihan cafe."},
      {name:"Cafe area Pantai Indah Kapuk",type:"Cafe",ticket:0,note:"Bersantai di kawasan cafe dan restoran."}
    ]
  },

  {
    id: 8,
    name: "Bogor",
    category: "Alam",
    location: "Jawa Barat",
    price: 700000,
    duration: "2 hari 1 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bogor%20Botanical%20Garden.JPG?width=1200",
    description: "Pilihan liburan singkat dengan kebun raya, alam, dan cafe sejuk.",
    activities: ["Wisata alam", "Jalan santai", "Kuliner"],
    mealPerDay: 90000,
    cafeCost: 50000,
    transportPerDay: 70000,
    stayPerNight: 250000,
    places: [
      {name:"Kebun Raya Bogor",type:"Alam",ticket:25000,note:"Jalan santai di area kebun raya."},
      {name:"Curug Nangka",type:"Alam",ticket:25000,note:"Menikmati air terjun dan suasana hutan."},
      {name:"Curug Cilember",type:"Alam",ticket:25000,note:"Menjelajahi kawasan air terjun."},
      {name:"Gunung Pancar",type:"Alam",ticket:15000,note:"Menikmati hutan pinus dan udara sejuk."},
      {name:"Situ Gede",type:"Alam",ticket:5000,note:"Menikmati danau dan suasana alam."},
      {name:"Museum Zoologi",type:"Museum",ticket:15000,note:"Melihat koleksi edukasi satwa."},
      {name:"Devoyage Bogor",type:"Kota",ticket:35000,note:"Menikmati area rekreasi tematik."},
      {name:"Taman Safari Indonesia",type:"Alam",ticket:150000,note:"Mengunjungi kawasan konservasi dan rekreasi satwa."},
      {name:"Cafe sekitar Puncak",type:"Cafe",ticket:0,note:"Menikmati suasana sejuk dan minuman."},
      {name:"Cafe area Sentul",type:"Cafe",ticket:0,note:"Bersantai di kawasan cafe Sentul."},
      {name:"Cafe area Pajajaran",type:"Cafe",ticket:0,note:"Menikmati pilihan cafe di pusat kota Bogor."},
      {name:"Cafe area Baranangsiang",type:"Cafe",ticket:0,note:"Beristirahat sambil menikmati minuman."}
    ]
  },

  {
    id: 9,
    name: "Semarang",
    category: "Budaya",
    location: "Jawa Tengah",
    price: 850000,
    duration: "2 hari 1 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lawang%20sewu%20semarang.jpg?width=1200",
    description: "Temukan bangunan bersejarah, kawasan kota lama, dan kuliner khas Semarang.",
    activities: ["Wisata sejarah", "Wisata kota", "Kuliner"],
    mealPerDay: 95000,
    cafeCost: 45000,
    transportPerDay: 70000,
    stayPerNight: 275000,
    places: [
      {name:"Lawang Sewu",type:"Sejarah",ticket:20000,note:"Mengunjungi bangunan ikonik bersejarah."},
      {name:"Kota Lama Semarang",type:"Sejarah",ticket:0,note:"Menjelajahi kawasan heritage dan bangunan klasik."},
      {name:"Sam Poo Kong",type:"Budaya",ticket:35000,note:"Mengenal kawasan wisata budaya dan religi."},
      {name:"Museum Ranggawarsita",type:"Museum",ticket:10000,note:"Mengenal sejarah dan budaya Jawa Tengah."},
      {name:"Pantai Marina",type:"Pantai",ticket:10000,note:"Menikmati suasana pesisir."},
      {name:"Pantai Maron",type:"Pantai",ticket:10000,note:"Menikmati kawasan pantai di Semarang."},
      {name:"Klenteng Tay Kak Sie",type:"Budaya",ticket:0,note:"Melihat bangunan bersejarah dan budaya Tionghoa."},
      {name:"Taman Indonesia Kaya",type:"Kota",ticket:0,note:"Bersantai di ruang publik kota."},
      {name:"Cafe Kota Lama",type:"Cafe",ticket:0,note:"Beristirahat di cafe dengan suasana heritage."},
      {name:"Cafe area Simpang Lima",type:"Cafe",ticket:0,note:"Menjelajahi pilihan cafe di pusat kota."},
      {name:"Cafe area Gajahmada",type:"Cafe",ticket:0,note:"Menikmati minuman dan suasana perkotaan."},
      {name:"Cafe area Tembalang",type:"Cafe",ticket:0,note:"Bersantai di kawasan cafe sekitar Tembalang."}
    ]
  },

  {
    id: 10,
    name: "Malang",
    category: "Alam",
    location: "Jawa Timur",
    price: 1100000,
    duration: "2 hari 1 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wisata-pantai-balekambang.jpg?width=1200",
    description: "Nikmati udara sejuk, taman rekreasi, wisata alam, dan cafe di Malang.",
    activities: ["Wisata alam", "Rekreasi", "Kuliner"],
    mealPerDay: 95000,
    cafeCost: 50000,
    transportPerDay: 85000,
    stayPerNight: 300000,
    places: [
      {name:"Pantai Balekambang",type:"Pantai",ticket:15000,note:"Menikmati pantai dengan pemandangan pura di atas pulau karang."},
      {name:"Pantai Goa Cina",type:"Pantai",ticket:15000,note:"Menikmati pemandangan pantai dan batu karang."},
      {name:"Pantai Tiga Warna",type:"Pantai",ticket:10000,note:"Menikmati pantai dengan gradasi warna air laut."},
      {name:"Pantai Sendang Biru",type:"Pantai",ticket:10000,note:"Menikmati suasana pesisir dan pemandangan laut."},
      {name:"Coban Rondo",type:"Alam",ticket:35000,note:"Menikmati air terjun dan suasana alam."},
      {name:"Coban Rais",type:"Alam",ticket:25000,note:"Menjelajahi kawasan wisata alam dan perbukitan."},
      {name:"Gunung Bromo",type:"Alam",ticket:35000,note:"Menikmati panorama pegunungan dari kawasan wisata."},
      {name:"Kampung Warna-Warni Jodipan",type:"Kota",ticket:5000,note:"Menjelajahi kampung tematik dan spot foto."},
      {name:"Museum Angkut",type:"Museum",ticket:100000,note:"Melihat koleksi transportasi dari berbagai zaman."},
      {name:"Alun-Alun Kota Malang",type:"Kota",ticket:0,note:"Bersantai di ruang publik pusat kota."},
      {name:"Cafe Ijen",type:"Cafe",ticket:0,note:"Menikmati waktu santai di kawasan Ijen."},
      {name:"Cafe area Kayutangan",type:"Cafe",ticket:0,note:"Menikmati cafe di kawasan heritage."},
      {name:"Cafe area Batu",type:"Cafe",ticket:0,note:"Bersantai di cafe dengan suasana sejuk."},
      {name:"Cafe area Soekarno Hatta",type:"Cafe",ticket:0,note:"Menjelajahi pilihan cafe di kawasan kota."}
    ]
  },

  {
    id: 11,
    name: "Lombok",
    category: "Pantai",
    location: "Nusa Tenggara Barat",
    price: 1700000,
    duration: "3 hari 2 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tanjung%20Aan.jpg?width=1200",
    description: "Jelajahi pantai, bukit, dan desa wisata di Pulau Lombok.",
    activities: ["Wisata pantai", "Wisata alam", "Budaya lokal"],
    mealPerDay: 110000,
    cafeCost: 55000,
    transportPerDay: 110000,
    stayPerNight: 325000,
    places: [
      {name:"Pantai Tanjung Aan",type:"Pantai",ticket:10000,note:"Bersantai di pantai berpasir putih."},
      {name:"Pantai Kuta Mandalika",type:"Pantai",ticket:0,note:"Menikmati kawasan pantai dan promenade."},
      {name:"Pantai Selong Belanak",type:"Pantai",ticket:10000,note:"Menikmati pantai dengan pasir putih."},
      {name:"Pantai Mawun",type:"Pantai",ticket:10000,note:"Menikmati suasana teluk yang indah."},
      {name:"Pantai Senggigi",type:"Pantai",ticket:15000,note:"Menikmati panorama pantai dan matahari terbenam."},
      {name:"Bukit Merese",type:"Alam",ticket:10000,note:"Menikmati panorama laut dari atas bukit."},
      {name:"Air Terjun Sendang Gile",type:"Alam",ticket:20000,note:"Menikmati air terjun di kawasan kaki Gunung Rinjani."},
      {name:"Desa Sade",type:"Budaya",ticket:20000,note:"Mengenal rumah dan tradisi masyarakat Sasak."},
      {name:"Desa Sukarara",type:"Budaya",ticket:10000,note:"Mengenal kerajinan tenun khas Lombok."},
      {name:"Cafe Mandalika",type:"Cafe",ticket:0,note:"Beristirahat dan menikmati minuman."},
      {name:"Cafe area Senggigi",type:"Cafe",ticket:0,note:"Menikmati cafe dengan suasana pesisir."},
      {name:"Cafe area Mataram",type:"Cafe",ticket:0,note:"Menjelajahi pilihan cafe di pusat kota."}
    ]
  },

  {
    id: 12,
    name: "Dieng",
    category: "Alam",
    location: "Jawa Tengah",
    price: 900000,
    duration: "2 hari 1 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Complex%20of%20Candi%20Arjuna.jpg?width=1200",
    description: "Kunjungi dataran tinggi, telaga, dan kompleks candi Dieng.",
    activities: ["Wisata alam", "Candi", "Fotografi"],
    mealPerDay: 85000,
    cafeCost: 40000,
    transportPerDay: 90000,
    stayPerNight: 250000,
    places: [
      {name:"Kompleks Candi Arjuna",type:"Candi",ticket:20000,note:"Mengunjungi kompleks candi di dataran tinggi."},
      {name:"Candi Gatotkaca",type:"Candi",ticket:0,note:"Melihat peninggalan candi di kawasan Dieng."},
      {name:"Telaga Warna",type:"Alam",ticket:22000,note:"Menikmati pemandangan telaga."},
      {name:"Kawah Sikidang",type:"Alam",ticket:15000,note:"Melihat fenomena kawah dari area pengunjung."},
      {name:"Bukit Sikunir",type:"Alam",ticket:15000,note:"Menikmati pemandangan matahari terbit."},
      {name:"Telaga Menjer",type:"Alam",ticket:5000,note:"Menikmati pemandangan danau di dataran tinggi."},
      {name:"Batu Pandang Ratapan Angin",type:"Alam",ticket:15000,note:"Melihat panorama Telaga Warna dari ketinggian."},
      {name:"Dieng Plateau Theater",type:"Budaya",ticket:10000,note:"Mengenal sejarah dan fenomena alam Dieng."},
      {name:"Cafe Dieng",type:"Cafe",ticket:0,note:"Menghangatkan diri dengan minuman hangat."},
      {name:"Cafe area Wonosobo",type:"Cafe",ticket:0,note:"Beristirahat di kawasan cafe Wonosobo."},
      {name:"Cafe area Kejajar",type:"Cafe",ticket:0,note:"Menikmati suasana sejuk dataran tinggi."},
      {name:"Pasar Dieng",type:"Belanja",ticket:0,note:"Mencari makanan dan oleh-oleh khas Dieng."}
    ]
  },

  {
    id: 13,
    name: "Pangandaran",
    category: "Pantai",
    location: "Jawa Barat",
    price: 950000,
    duration: "2 hari 1 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pangandaran%20beach.jpg?width=1200",
    description: "Liburan pantai dengan pilihan wisata alam dan kuliner pesisir.",
    activities: ["Wisata pantai", "Wisata alam", "Kuliner laut"],
    mealPerDay: 100000,
    cafeCost: 45000,
    transportPerDay: 80000,
    stayPerNight: 275000,
    places: [
      {name:"Pantai Barat Pangandaran",type:"Pantai",ticket:20000,note:"Bersantai dan menikmati suasana pantai."},
      {name:"Pantai Timur Pangandaran",type:"Pantai",ticket:0,note:"Menikmati suasana pesisir dan kuliner laut."},
      {name:"Pantai Batu Hiu",type:"Pantai",ticket:10000,note:"Menikmati panorama laut dari tebing."},
      {name:"Pantai Batu Karas",type:"Pantai",ticket:10000,note:"Menikmati suasana pantai dan kawasan pesisir."},
      {name:"Pantai Madasari",type:"Pantai",ticket:10000,note:"Menikmati pemandangan pantai dan batu karang."},
      {name:"Cagar Alam Pananjung",type:"Alam",ticket:20000,note:"Menjelajahi kawasan konservasi melalui jalur pengunjung."},
      {name:"Green Canyon",type:"Alam",ticket:20000,note:"Menikmati panorama sungai dan tebing alami."},
      {name:"Curug Bojong",type:"Alam",ticket:15000,note:"Menikmati wisata air terjun."},
      {name:"Kampung Turis Pangandaran",type:"Kuliner",ticket:0,note:"Mencoba pilihan kuliner di kawasan wisata."},
      {name:"Cafe tepi pantai",type:"Cafe",ticket:0,note:"Menikmati minuman sambil beristirahat."},
      {name:"Cafe area Batu Karas",type:"Cafe",ticket:0,note:"Bersantai di kawasan cafe dekat pantai."},
      {name:"Cafe area Pantai Barat",type:"Cafe",ticket:0,note:"Menikmati suasana cafe di kawasan pantai."}
    ]
  },

  {
    id: 14,
    name: "Solo",
    category: "Budaya",
    location: "Jawa Tengah",
    price: 750000,
    duration: "2 hari 1 malam",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Keraton%20Kasunanan%20Surakarta%20Hadiningrat%2C%20Solo%2001.jpg?width=1200",
    description: "Jelajahi keraton, kampung batik, museum, dan kuliner khas Solo.",
    activities: ["Wisata budaya", "Sejarah", "Kuliner"],
    mealPerDay: 85000,
    cafeCost: 40000,
    transportPerDay: 65000,
    stayPerNight: 250000,
    places: [
      {name:"Keraton Surakarta",type:"Budaya",ticket:15000,note:"Mengenal sejarah dan budaya Kasunanan Surakarta."},
      {name:"Kampung Batik Laweyan",type:"Budaya",ticket:0,note:"Melihat sentra batik dan bangunan bersejarah."},
      {name:"Kampung Batik Kauman",type:"Budaya",ticket:0,note:"Mengenal tradisi batik khas Solo."},
      {name:"Museum Radya Pustaka",type:"Museum",ticket:5000,note:"Mengunjungi museum sejarah dan budaya."},
      {name:"Museum Batik Danar Hadi",type:"Museum",ticket:35000,note:"Mengenal koleksi dan proses pembuatan batik."},
      {name:"Pura Mangkunegaran",type:"Budaya",ticket:30000,note:"Melihat peninggalan sejarah dan arsitektur kerajaan."},
      {name:"Ngarsopuro",type:"Kota",ticket:0,note:"Jalan santai dan melihat area publik kota."},
      {name:"Benteng Vastenburg",type:"Sejarah",ticket:0,note:"Melihat bangunan peninggalan sejarah."},
      {name:"Pasar Gede",type:"Kuliner",ticket:0,note:"Mencoba makanan dan jajanan khas Solo."},
      {name:"Cafe area Manahan",type:"Cafe",ticket:0,note:"Istirahat dan menikmati minuman."},
      {name:"Cafe area Laweyan",type:"Cafe",ticket:0,note:"Menikmati cafe di kawasan bersejarah."},
      {name:"Cafe area Slamet Riyadi",type:"Cafe",ticket:0,note:"Menjelajahi pilihan cafe di pusat kota."}
    ]
  }
];

// ============================================
// DATA PAKET WISATA
// ============================================

const PACKAGES = [
  {
    id: "hemat",
    name: "Paket Hemat",
    description: "Pilihan praktis untuk perjalanan singkat.",
    price: 950000,
    features: [
      "Transportasi lokal",
      "Akomodasi 1 malam",
      "Pemandu wisata"
    ]
  },
  {
    id: "favorit",
    name: "Paket Favorit",
    description: "Pengalaman seimbang dengan fasilitas lebih lengkap.",
    price: 1500000,
    features: [
      "Transportasi lokal",
      "Akomodasi 2 malam",
      "Pemandu wisata",
      "Tiket objek wisata"
    ]
  },
  {
    id: "premium",
    name: "Paket Premium",
    description: "Perjalanan nyaman dengan layanan tambahan.",
    price: 2300000,
    features: [
      "Transportasi pilihan",
      "Akomodasi nyaman",
      "Pemandu wisata",
      "Tiket objek wisata",
      "Dokumentasi perjalanan"
    ]
  }
];

// ============================================
// FORMAT RUPIAH
// ============================================

const formatRupiah = n =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(n);
