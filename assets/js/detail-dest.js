const destinations = {
    bali: {
        name: "Bali",
        location: "Bali",
        image: "assets/images/bali-monument.jpg",
        duration: "3 Hari 2 Malam",
        originalPrice: 3500000,
        price: 2450000,
        itinerary: [
            {
                title: "Hari 1: KEDATANGAN – PESONA BALI SELATAN – JIMBARAN",
                image: "assets/images/day-1-bali.jfif",
                description: `Setibanya di Bandara Internasional I Gusti Ngurah Rai, Anda akan disambut dengan kalungan bunga dan langsung diantar menjelajahi pesona Bali bagian selatan. Destinasi pertama adalah Pantai Melasti atau Pantai Pandawa yang terkenal dengan tebing kapur menjulang dan air lautnya yang jernih. Menjelang sore, perjalanan berlanjut menuju Pura Luhur Uluwatu yang berdiri kokoh di atas tebing curam menghadap Samudra Hindia, tempat Anda dapat menyaksikan pertunjukan Tari Kecak dan Api dengan latar matahari terbenam yang memukau. Malam harinya, Anda diajak menikmati makan malam hidangan laut (seafood) di tepi Pantai Jimbaran sebelum diantar menuju hotel di kawasan Kuta atau Seminyak untuk check-in dan bermalam.`,
            },
            {
                title: "Hari 2: KINTAMANI – TEGALALANG – PUSAT SENI UBUD",
                image: "assets/images/day-2-bali.jfif",
                description: `Setelah sarapan di hotel, Anda diajak bergerak menuju dataran tinggi Kintamani untuk menikmati udara sejuk sambil makan siang dengan panorama langsung menghadap Gunung Batur dan Danau Batur yang tenang. Perjalanan turun melewati kawasan Tegalalang untuk melihat keindahan terasering sawah hijau yang ikonik. Memasuki kawasan Ubud, Anda diajak berjalan-jalan santai melewati Puri Saren Agung (Istana Ubud) dan menikmati waktu bebas di Pasar Seni Ubud untuk berburu kerajinan tangan, lukisan, maupun kain khas Bali. Menjelang malam, Anda diantar kembali ke hotel untuk beristirahat.`,
            },
            {
                title: "Hari 3: BELANJA OLEH-OLEH – KEPULANGAN",
                image: "assets/images/day-3-bali.jfif",
                description: `Setelah sarapan dan proses check-out dari hotel, Anda diajak singgah ke pusat oleh-oleh terbesar di Bali seperti Krisna atau The Keranjang untuk membeli camilan khas seperti Pie Susu, Kacang Disco, hingga kopi Bali. Jika waktu masih mencukupi, Anda dapat berjalan-jalan sejenak di sekitar kawasan pantai Kuta sebelum akhirnya diantar menuju Bandara Ngurah Rai untuk penerbangan kembali ke kota asal.`,
            },
        ],
        includes: [
            "Transportasi pribadi ber-AC selama 3 hari (termasuk BBM dan biaya parkir).",
            "Penjemputan dan pengantaran dari/ke Bandara Internasional I Gusti Ngurah Rai.",
            "Akomodasi hotel pilihan selama 2 malam di kawasan Kuta/Seminyak/Legian.",
            "Tiket masuk objek wisata sesuai jadwal (Pantai Melasti/Pandawa, Pura Uluwatu, dan Tegalalang).",
            "Tiket menonton pertunjukan Tari Kecak dan Api Uluwatu.",
            "Konsumsi sesuai jadwal (2x sarapan di hotel, 1x makan siang di Kintamani, 1x makan malam seafood di Jimbaran).",
            "Air mineral harian selama perjalanan dan driver ramah yang membantu dokumentasi.",
        ],
    },
    "raja-ampat": {
        name: "Raja Ampat",
        location: "Papua Barat Daya",
        image: "assets/images/raja-ampat-beach.jpg",
        duration: "2 Hari 1 Malam",
        price: 1350000,
        itinerary: [
            {
                title: "Hari 1: SORONG – WAISAI – PIAYNEMO – YENBUBA",
                image: "assets/images/day-1-raja-ampat.jfif",
                description: `Perjalanan dimulai pada pagi hari dengan penjemputan di Bandara Domine Eduard Osok Sorong menuju Pelabuhan Rakyat untuk menyeberang menggunakan kapal cepat menuju Waisai, ibu kota Kabupaten Raja Ampat. Setibanya di Waisai, Anda langsung diajak island hopping menuju Piaynemo, ikon utama Raja Ampat, di mana Anda akan mendaki anak tangga kayu untuk menyaksikan gugusan pulau karst di atas lautan biru toska. Tak jauh dari sana, Anda singgah di Telaga Bintang yang membentuk bintang alami bila dilihat dari puncak bukit. Setelah makan siang di Desa Wisata Sauwandarek sambil berinteraksi dengan warga lokal, Anda diajak snorkeling di Dermaga Yenbuba yang terkenal dengan taman karang dan ribuan ikan warna-warni. Menjelang malam, Anda diantar menuju resor atau homestay tepi pantai untuk makan malam dan bermalam.`,
            },
            {
                title: "Hari 2: PASIR TIMBUL – WAISAI – SORONG",
                image: "assets/images/day-2-raja-ampat.jfif",
                description: `Setelah sarapan dengan pemandangan laut yang tenang, Anda diajak mengunjungi Pasir Timbul Mansuar, hamparan pasir putih halus yang hanya muncul di tengah lautan saat air sedang surut, menjadi lokasi sempurna untuk berfoto dan berenang santai. Perjalanan dilanjutkan kembali menuju Waisai untuk makan siang, berbelanja suvenir khas Papua, dan bersiap-siap. Pada sore hari, Anda akan menaiki kapal cepat kembali menuju Pelabuhan Sorong dan langsung diantar menuju Bandara Sorong atau hotel setempat untuk mengakhiri rangkaian perjalanan.`,
            },
        ],
        includes: [
            "Penjemputan dan pengantaran dari/ke Bandara Domine Eduard Osok, Sorong.",
            "Tiket kapal cepat (fast boat) pulang-pergi rute Sorong – Waisai.",
            "Sewa speedboat pribadi selama kegiatan island hopping.",
            "Akomodasi homestay atau resor tepi pantai selama 1 malam di area Waisai/sekitarnya.",
            "Konsumsi lengkap selama tur (sarapan, makan siang, dan makan malam).",
            "Peralatan snorkeling lengkap dan pelampung (life jacket).",
            "Pemandu wisata lokal, dokumentasi foto/video, serta air mineral selama perjalanan.",
        ],
        includesNote: "Biasanya tidak termasuk PIN/Tarif Layanan Pemeliharaan Lingkungan Raja Ampat bagi wisatawan domestik/mancanegara, yang dapat dibayarkan langsung di lokasi.",
    },
    bromo: {
        name: "Bromo",
        location: "Jawa Timur",
        image: "assets/images/bromo-sunrise.jpg",
        duration: "4 Hari 3 Malam",
        originalPrice: 5750000,
        price: 4800000,
        itinerary: [
            {
                title: "Hari 1: KEDATANGAN – KOTA WISATA BATU",
                image: "assets/images/day-1-bromo.jfif",
                description: `Setibanya Anda di titik penjemputan (Bandara Abdulrachman Saleh atau Stasiun Malang/Surabaya), Anda akan langsung disambut oleh tim kami dan diantar menuju kawasan dataran tinggi Kota Batu yang sejuk. Perjalanan dimulai dengan mengunjungi Coban Rondo, air terjun legendaris yang dikelilingi hutan pinus asri, serta berfoto di Taman Langit Gunung Banyak yang menawarkan panorama Kota Batu dari ketinggian. Menjelang sore, Anda diajak singgah di Alun-Alun Kota Batu untuk mencicipi jajanan hangat khas setempat sebelum diantar menuju hotel di kawasan Batu atau Malang untuk check-in dan bermalam.`,
            },
            {
                title: "Hari 2: PETUALANGAN BROMO – SUNRISE PENANJAKAN",
                image: "assets/images/day-2-bromo.jfif",
                description: `Dini hari sekitar pukul 00.30, Anda akan dijemput menggunakan kendaraan Jeep 4WD menuju kawasan Taman Nasional Bromo Tengger Semeru. Destinasi pertama adalah Penanjakan 1 atau Bukit Kingkong untuk menantikan momen matahari terbit (sunrise) dengan latar jajaran Gunung Bromo, Batok, dan Semeru yang megah. Setelah puas mengabadikan momen, perjalanan turun menuju Lautan Pasir untuk mendaki anak tangga menuju bibir Kawah Bromo. Petualangan dilanjutkan melintasi Pasir Berbisik yang eksotis dan singgah di Bukit Teletubbies (Padang Sabana) yang hijau membentang. Menjelang siang, Anda diantar kembali menuju penginapan untuk bersih-bersih dan beristirahat.`,
            },
            {
                title: "Hari 3: EKSPEDISI AIR TERJUN TUMPAK SEWU – WISATA KULINER MALANG",
                image: "assets/images/day-3-bromo.jfif",
                description: `Setelah sarapan di hotel, Anda diajak bergerak menuju wilayah selatan untuk menyaksikan kemegahan Air Terjun Tumpak Sewu yang dijuluki sebagai \"Niagara-nya Indonesia\" karena tirai airnya yang melebar di tebing melingkar. Anda dapat menikmati keindahan dari titik pandang atas maupun turun ke dasar lembah untuk merasakan kesegaran percikan airnya secara langsung. Pada sore hari, perjalanan kembali ke pusat Kota Malang untuk menikmati kuliner ikonik seperti Bakso President atau Rawon Rampal, dilanjutkan waktu bebas berbelanja oleh-oleh keripik buah dan Pia Cap Mangkok sebelum kembali ke hotel untuk bermalam.`,
            },
            {
                title: "Hari 4: SANTAI PAGI – KEPULANGAN",
                image: "assets/images/day-4-bromo.jfif",
                description: `Setelah sarapan pagi di hotel, Anda memiliki waktu bebas untuk menikmati udara segar pagi hari atau sekadar bersantai di area penginapan. Setelah proses check-out, Anda akan diantar kembali menuju Bandara atau Stasiun Malang/Surabaya sesuai dengan jadwal keberangkatan Anda. Perjalanan bersama kami pun berakhir dengan membawa pulang kenangan indah dari Jawa Timur.`,
            },
        ],
        includes: [
            "Transportasi darat ber-AC selama tur berlangsung (termasuk BBM, parkir, dan tol).",
            "Penjemputan dan pengantaran dari/ke Bandara atau Stasiun (Malang/Surabaya).",
            "Akomodasi hotel/penginapan selama 3 malam (sekamar berdua atau bertiga).",
            "Sewa Jeep 4WD khusus untuk eksplorasi kawasan Taman Nasional Bromo.",
            "Tiket masuk seluruh objek wisata sesuai jadwal (Bromo, Coban Rondo, Taman Langit, Tumpak Sewu).",
            "Konsumsi sesuai program (3x sarapan di hotel).",
            "Air mineral selama perjalanan dan driver sekaligus pemandu lokal yang berpengalaman.",
        ],
    },
    "labuan-bajo": {
        name: "Labuan Bajo",
        location: "Nusa Tenggara Timur",
        image: "assets/images/labuan-bajo-beach.jpg",
        duration: "3 Hari 2 Malam",
        price: 3950000,
        itinerary: [
            {
                title: "Hari 1: PULAU KELOR – MANJARITE – PULAU KALONG",
                image: "assets/images/day-1-labuan-bajo.jfif",
                description: `Setibanya di Bandara Komodo Labuan Bajo pada pagi hari, Anda langsung diantar menuju pelabuhan untuk memulai pengalaman berlayar (sailing trip) menggunakan kapal pinisi. Pelayaran pertama menuju Pulau Kelor, di mana Anda diajak trekking ringan menuju puncak bukit untuk melihat hamparan laut biru yang dikelilingi pulau-pulau kecil. Perjalanan berlanjut ke Pulau Manjarite untuk snorkeling perdana di perairan dangkal yang tenang dengan terumbu karang terjaga. Menjelang senja, kapal akan bersandar di dekat Pulau Kalong agar Anda dapat menyaksikan ribuan kelelawar terbang keluar dari hutan bakau dengan latar langit jingga matahari terbenam, dilanjutkan makan malam dan bermalam di atas kapal.`,
            },
            {
                title: "Hari 2: PULAU PADAR – PINK BEACH – PULAU KOMODO – MANTA POINT",
                image: "assets/images/day-2-labuan-bajo.jfif",
                description: `Pagi-pagi sekali, Anda diajak merapat ke Pulau Padar untuk mendaki menuju puncak tertinggi demi menyaksikan panorama tiga teluk ikonik dengan warna pasir yang berbeda. Setelah turun dari bukit, pelayaran berlanjut ke Pink Beach untuk bersantai di atas pasir merah muda yang langka dan berenang di airnya yang jernih. Siang harinya, Anda tiba di Pulau Komodo untuk melakukan trekking didampingi pemandu lokal (ranger) guna melihat langsung kehidupan komodo di habitat aslinya. Sore hari ditutup dengan berhenti di Taka Makassar, pulau pasir timbul berbentuk bulan sabit, serta snorkeling di Manta Point untuk berkesempatan berenang bersama ikan pari manta sebelum kapal kembali bersandar untuk makan malam dan bermalam.`,
            },
            {
                title: "Hari 3: PULAU KANAWA – LABUAN BAJO – KEPULANGAN",
                image: "assets/images/day-3-labuan-bajo.jfif",
                description: `Setelah sarapan di atas kapal dengan suasana laut pagi yang damai, Anda diajak menuju Pulau Kanawa sebagai destinasi terakhir untuk snorkeling santai di dermaga yang dikelilingi bintang laut dan ikan-ikan kecil. Menjelang siang, kapal berlayar kembali menuju Pelabuhan Labuan Bajo. Setibanya di daratan, Anda memiliki waktu untuk singgah di pusat oleh-oleh khas Nusa Tenggara Timur seperti kain tenun songke dan kopi manggarai sebelum diantar menuju Bandara Komodo untuk penerbangan pulang.`,
            },
        ],
        includes: [
            "Penjemputan dan pengantaran dari/ke Bandara Komodo atau hotel area Labuan Bajo.",
            "Sewa kapal pinisi/kapal wisata selama 3 hari 2 malam (kabin ber-AC sesuai pilihan).",
            "Konsumsi lengkap selama berlayar di atas kapal (sarapan, makan siang, makan malam, serta snack sore, kopi, dan teh).",
            "Peralatan snorkeling, pelampung (life jacket), dan perlengkapan keselamatan kapal.",
            "Pemandu wisata lokal bersertifikat dan kru kapal yang berpengalaman.",
            "Dokumentasi perjalanan (kamera underwater, mirrorless, dan drone).",
        ],
        includesNote: "Umumnya belum termasuk tiket masuk Taman Nasional Komodo dan retribusi ranger yang dibayarkan langsung sesuai kategori wisatawan.",
    },
    yogyakarta: {
        name: "Yogyakarta",
        location: "Daerah Istimewa Yogyakarta",
        image: "assets/images/yogyakarta-prambanan-temple.jpg",
        duration: "3 Hari 2 Malam",
        price: 3200000,
        itinerary: [
            {
                title: "Hari 1: KEDATANGAN – BOROBUDUR – KAMPUNG WISATA",
                image: "assets/images/day-1-yogyakarta.jpg",
                description: "Setibanya Anda di Stasiun Tugu atau Bandara Internasional Yogyakarta, Anda akan disambut langsung oleh tim kami dan diajak menempuh perjalanan menuju kawasan Magelang untuk mengunjungi kemegahan Candi Borobudur yang telah diakui sebagai situs warisan budaya dunia. Di sini, Anda diajak menyusuri lorong-lorong relief batu bersejarah yang menceritakan ajaran kehidupan sambil menikmati panorama perbukitan Menoreh yang hijau dari pelataran stupa tertinggi. Perjalanan dilanjutkan dengan singgah di Candi Mendut yang menyimpan arca Buddha kuno dalam suasana taman yang teduh dan tenang. Menjelang sore hari, Anda diajak merasakan keramahan lokal di kawasan desa wisata dengan suasana pedesaan yang asri sebelum akhirnya diantar menuju hotel di pusat Kota Yogyakarta untuk proses check-in dan bermalam.",
            },
            {
                title: "Hari 2: PRAMBANAN – RATU BOKO – MALIOBORO",
                image: "assets/images/day-2-yogyakarta.jpg",
                description: "Setelah menikmati sarapan pagi di hotel, perjalanan hari kedua dimulai dengan mengunjungi kompleks Candi Prambanan, mahakarya arsitektur Hindu terbesar di Indonesia yang menjulang anggun dan menyimpan kisah legenda Roro Jonggrang serta epos Ramayana. Dari Prambanan, Anda diajak bergeser ke Keraton Ratu Boko yang berdiri megah di atas dataran tinggi berbukit, di mana Anda dapat melewati gerbang batu ikonik sekaligus menyaksikan pemandangan lanskap Yogyakarta dari ketinggian. Pada sore hingga malam hari, Anda diantar menuju jantung keramaian kota di kawasan Jalan Malioboro, tempat Anda memiliki waktu bebas untuk berjalan santai di bawah lampu jalan klasik, berbelanja kerajinan tangan, serta mencicipi kuliner legendaris seperti gudeg atau kopi joss di angkringan sebelum kembali ke hotel untuk beristirahat.",
            },
            {
                title: "Hari 3: KERATON – TAMANSARI – KEPULANGAN",
                image: "assets/images/day-3-yogyakarta.jfif",
                description: "Setelah sarapan dan proses check-out dari hotel, Anda diajak menyelami akar budaya Jawa dengan mengunjungi Keraton Ngayogyakarta Hadiningrat yang masih berfungsi sebagai pusat kebudayaan dan tempat tinggal resmi keluarga Kesultanan Yogyakarta. Tak jauh dari area keraton, perjalanan berlanjut menuju Istana Air Tamansari yang memukau dengan arsitektur kolam pemandian kerajaan kuno, lorong bawah tanah, serta sudut-sudut bangunan bersejarah yang fotogenik. Sebelum rangkaian liburan berakhir, Anda diberi kesempatan singgah di pusat oleh-oleh khas untuk berburu bakpia pathok hangat dan kain batik pilihan, lalu diantar menuju stasiun atau bandara sesuai jadwal keberangkatan pulang Anda.",
            },
        ],
        includes: [
            "Transportasi wisata pribadi ber-AC selama perjalanan sesuai jadwal (termasuk BBM dan parkir).",
            "Penjemputan dan pengantaran dari/ke stasiun atau bandara di Yogyakarta.",
            "Akomodasi hotel pilihan selama 2 malam (sekamar berdua) termasuk sarapan pagi.",
            "Pemandu lokal berpengalaman serta tiket masuk Candi Borobudur, Candi Mendut, Prambanan, Ratu Boko, Keraton, dan Tamansari sesuai jadwal.",
            "Air mineral harian selama tur dan bantuan dokumentasi perjalanan.",
        ],
    },
    lombok: {
        name: "Lombok",
        location: "Nusa Tenggara Barat",
        image: "assets/images/mount-lombok.jpg",
        duration: "4 Hari 3 Malam",
        originalPrice: 3500000,
        price: 2800000,
        itinerary: [
            {
                title: "Hari 1: KEDATANGAN – PANTAI KUTA – MANDALIKA",
                image: "assets/images/day-1-lombok.jfif",
                description: "Setibanya Anda di Bandara Internasional Zainuddin Abdul Madjid Lombok, Anda akan disambut oleh pemandu kami dan langsung diantar menyusuri pesisir selatan pulau menuju kawasan Pantai Kuta Mandalika. Pantai ini terkenal dengan garis pantainya yang luas, air laut biru jernih, serta butiran pasir putihnya yang bulat menyerupai biji merica. Menjelang sore hari, Anda diajak mendaki ringan menyusuri jalur hijau Bukit Merese untuk menyaksikan panorama teluk-teluk indah yang membentang di sepanjang pesisir selatan dengan latar matahari terbenam yang dramatis. Setelah puas mengabadikan momen senja, Anda diantar menuju hotel di kawasan Kuta Lombok untuk proses check-in dan bermalam.",
            },
            {
                title: "Hari 2: DESA SADE – TANJUNG AAN – PANTAI SELONG BELANAK",
                image: "assets/images/day-2-lombok.jfif",
                description: "Setelah sarapan di hotel, Anda diajak mengenal lebih dekat kekayaan budaya lokal dengan mengunjungi Desa Adat Sade, perkampungan tradisional Suku Sasak yang masih mempertahankan rumah beratap alang-alang dan lantai tanah liat hingga kini. Perjalanan kemudian berlanjut menuju Pantai Tanjung Aan yang memanjakan mata dengan hamparan pasir lembut dan perairan biru kehijauan yang tenang di antara dua bukit. Pada sore hari, Anda diajak bergeser ke Pantai Selong Belanak yang berpasir halus untuk bersantai di tepi pantai sambil menikmati suasana senja yang damai sebelum kembali ke penginapan untuk beristirahat.",
            },
            {
                title: "Hari 3: GILI TRAWANGAN – GILI MENO",
                image: "assets/images/day-3-lombok.jfif",
                description: "Setelah sarapan pagi, Anda diajak menempuh perjalanan darat menuju pelabuhan di kawasan Lombok Utara untuk menyeberang menggunakan perahu wisata menuju gugusan pulau eksotis Gili. Anda akan menikmati kegiatan island hopping dan snorkeling di perairan sejernih kristal di sekitar Gili Meno yang tersohor dengan taman terumbu karang warna-warni serta instalasi patung bawah lautnya yang ikonik. Siang hingga sore hari, kapal merapat di Gili Trawangan, di mana Anda memiliki waktu bebas untuk berkeliling pulau menggunakan sepeda atau cidomo maupun sekadar bersantai di tepi pantai sebelum kembali menyeberang menuju penginapan di daratan utama.",
            },
            {
                title: "Hari 4: SENGGIGI – OLEH-OLEH – KEPULANGAN",
                image: "assets/images/day-4-lombok.jfif",
                description: "Setelah sarapan dan proses check-out dari hotel, Anda diajak menyusuri jalur pesisir barat yang berkelok indah menuju kawasan Pantai Senggigi untuk menikmati pemandangan laut lepas dan perbukitan dari titik pandang tepi jalan. Sebelum menuju bandara, Anda diajak singgah di pusat oleh-oleh khas Lombok untuk berburu kain tenun songket tradisional, perhiasan mutiara air laut asli, serta camilan lokal seperti dodol rumput laut dan susu kuda liar, lalu diantar menuju bandara untuk penerbangan kembali ke kota asal.",
            },
        ],
        includes: [
            "Transportasi wisata ber-AC selama 4 hari serta penjemputan dan pengantaran bandara.",
            "Akomodasi hotel selama 3 malam termasuk sarapan harian.",
            "Sewa perahu wisata untuk kegiatan island hopping Gili Trawangan dan Gili Meno.",
            "Pemandu lokal, air mineral selama tur, serta perlengkapan snorkeling dasar dan pelampung.",
            "Tiket masuk seluruh objek wisata dan donasi desa adat sesuai program.",
        ],
    },
    wakatobi: {
        name: "Wakatobi",
        location: "Sulawesi Tenggara",
        image: "assets/images/wakatobi-island.jfif",
        duration: "4 Hari 3 Malam",
        price: 6800000,
        itinerary: [
            {
                title: "Hari 1: KEDATANGAN – WANGI-WANGI",
                image: "assets/images/day-1-wakatobi.jpg",
                description: "Setibanya Anda di Bandara Matahora Pulau Wangi-Wangi, Anda akan disambut oleh tim lokal kami dan langsung diantar menuju penginapan untuk proses check-in serta beristirahat sejenak melepas lelah. Pada sore hari, Anda diajak melakukan orientasi pulau dengan menyusuri kawasan pesisir dan mengunjungi pantai-pantai indah di sekitar Wangi-Wangi untuk menikmati semilir angin laut Sulawesi. Hari pertama ditutup dengan menyaksikan panorama matahari terbenam yang memerah di cakrawala laut sebelum makan malam dan bermalam di Wangi-Wangi.",
            },
            {
                title: "Hari 2: WANGI-WANGI – TOMIA",
                image: "assets/images/day-2-wakatobi.jfif",
                description: "Setelah sarapan pagi, Anda diajak menuju pelabuhan untuk menyeberang menggunakan kapal cepat melintasi perairan biru menuju Pulau Tomia yang tersohor di kalangan penyelam dunia sebagai salah satu surga bawah laut terbaik. Setibanya di Tomia, Anda diajak berjalan menyusuri perkampungan pesisir yang ramah dan dilanjutkan dengan aktivitas snorkeling di titik terumbu karang pilihan yang memiliki visibilitas air luar biasa jernih serta ribuan ikan karang. Menjelang sore, Anda dapat bersantai menikmati pemandangan perbukitan hijau Tomia sebelum beristirahat di penginapan setempat.",
            },
            {
                title: "Hari 3: PULAU HOGA – DESA BAJO MOLA",
                image: "assets/images/day-3-wakatobi.jfif",
                description: "Setelah sarapan, petualangan bahari berlanjut menuju Pulau Hoga yang dikelilingi hamparan pasir putih halus dan taman laut yang sangat terjaga kealamiannya, tempat Anda dapat kembali berenang atau snorkeling didampingi pemandu lokal. Pada sore hari setelah kapal kembali merapat di kawasan Wangi-Wangi, Anda diajak berkunjung ke Desa Bajo Mola untuk menyaksikan secara langsung keunikan budaya dan kehidupan sehari-hari masyarakat Suku Bajo yang tinggal di rumah-rumah panggung di atas perairan laut sebelum kembali ke hotel untuk bermalam.",
            },
            {
                title: "Hari 4: WANGI-WANGI – KEPULANGAN",
                image: "assets/images/day-4-wakatobi.jpg",
                description: "Setelah menikmati sarapan pagi di penginapan, Anda memiliki waktu bebas untuk berjalan santai di sekitar pantai, mengabadikan suasana pagi pulau, atau membeli cendera mata dan kerajinan khas Wakatobi. Setelah proses check-out selesai, Anda akan diantar kembali menuju Bandara Matahora untuk penerbangan pulang dengan membawa pulang kenangan indah dari jantung segitiga terumbu karang dunia.",
            },
        ],
        includes: [
            "Akomodasi penginapan selama 3 malam termasuk sarapan pagi.",
            "Transportasi darat lokal serta penjemputan dan pengantaran Bandara Matahora Wangi-Wangi.",
            "Transportasi laut antarpulau (Wangi-Wangi, Tomia, dan Hoga) sesuai jadwal program.",
            "Pemandu wisata lokal, perlengkapan snorkeling dasar, dan jaket pelampung.",
            "Air mineral selama kegiatan tur berlangsung.",
        ],
        includesNote: "Tiket masuk/izin konservasi Taman Nasional Wakatobi dan biaya aktivitas menyelam (diving) dibayarkan langsung sesuai ketentuan setempat.",
    },
    "danau-toba": {
        name: "Danau Toba",
        location: "Sumatera Utara",
        image: "assets/images/mount-danau-toba.jpg",
        duration: "3 Hari 2 Malam",
        originalPrice: 4200000,
        price: 3650000,
        itinerary: [
            {
                title: "Hari 1: MEDAN – PARAPAT – PULAU SAMOSIR",
                image: "assets/images/day-1-danau-toba.jpg",
                description: "Perjalanan dimulai pada pagi hari dari Kota Medan menuju Kota Parapat melalui jalur darat yang menyuguhkan pemandangan hamparan perkebunan kelapa sawit dan karet serta udara sejuk dataran tinggi Pematangsiantar. Setibanya di Pelabuhan Parapat, Anda langsung menyeberang menggunakan kapal feri atau perahu wisata melintasi perairan Danau Toba menuju Pulau Samosir yang berada tepat di tengah danau vulkanik terbesar di dunia tersebut. Setelah proses check-in di penginapan tepi danau, Anda memiliki waktu bebas untuk bersantai menikmati udara pegunungan yang segar dan panorama senja di tepi Danau Toba.",
            },
            {
                title: "Hari 2: TOMOK – AMBARITA – SIMANINDO",
                image: "assets/images/day-2-danau-toba.jfif",
                description: "Setelah sarapan dengan latar pemandangan danau yang tenang, Anda diajak menjelajahi kekayaan sejarah dan budaya Batak di Desa Tomok untuk melihat langsung kompleks Makam Kuno Raja Sidabutar serta berbelanja kain tenun ulos di deretan pasar wisata setempat. Perjalanan berlanjut menuju Desa Ambarita untuk menyaksikan deretan rumah adat Bolon beratap melengkung dan situs kursi batu persidangan bersejarah. Siang hingga sore hari, Anda diajak menyusuri kawasan Simanindo untuk menikmati keindahan tepian danau serta perbukitan hijau Samosir sebelum kembali ke penginapan untuk bermalam.",
            },
            {
                title: "Hari 3: SAMOSIR – PARAPAT – MEDAN",
                image: "assets/images/day-3-danatu-toba.jfif",
                description: "Setelah sarapan pagi dan menikmati suasana tenang terakhir di tepi Danau Toba, Anda bersiap untuk proses check-out dan menyeberang kembali menggunakan kapal menuju Pelabuhan Parapat. Perjalanan darat dilanjutkan kembali menuju Kota Medan dengan singgah sejenak di toko oleh-oleh legendaris di Pematangsiantar seperti Toko Paten serta pusat kuliner khas Medan untuk membeli Bika Ambon dan Bolu Meranti, sebelum akhirnya diantar menuju Bandara Internasional Kualanamu atau titik pengantaran di Kota Medan.",
            },
        ],
        includes: [
            "Transportasi darat ber-AC rute Medan – Parapat pulang-pergi sesuai jadwal.",
            "Akomodasi hotel/penginapan selama 2 malam di Pulau Samosir termasuk sarapan pagi.",
            "Tiket kapal penyeberangan Parapat – Pulau Samosir pulang-pergi.",
            "Transportasi lokal dan pemandu wisata selama eksplorasi budaya di Pulau Samosir.",
            "Tiket masuk objek wisata budaya dan air mineral selama perjalanan.",
        ],
    },
    bunaken: {
        name: "Bunaken",
        location: "Sulawesi Utara",
        image: "assets/images/bunaken-island.jfif",
                duration: "3 Hari 2 Malam",
        price: 4600000,
        itinerary: [
            {
                title: "Hari 1: MANADO – BUNAKEN – PANTAI LIANG",
                image: "assets/images/day-1-bunaken.jpg",
                description: "Setibanya Anda di Bandara Internasional Sam Ratulangi atau titik kumpul di Kota Manado, tim kami akan menjemput dan mengantar Anda menuju pelabuhan untuk menyeberang menggunakan perahu motor menuju Pulau Bunaken. Setelah tiba dan melakukan proses check-in di resor atau penginapan tepi pulau, Anda diajak bersantai di Pantai Liang yang terkenal dengan hamparan pasir putihnya yang bersih dan air laut jernih bergradasi biru toska. Menjelang sore hari, nikmati suasana pulau yang damai dengan latar pemandangan siluet Gunung Manado Tua di kejauhan sebelum makan malam dan bermalam di Bunaken.",
            },
            {
                title: "Hari 2: TAMAN LAUT BUNAKEN – PULAU SILADEN",
                image: "assets/images/day-2-bunaken.jfif",
                description: "Setelah sarapan pagi di penginapan, Anda diajak menaiki perahu wisata untuk menjelajahi keindahan bawah laut Taman Nasional Bunaken yang mendunia dengan formasi dinding karang vertikal (underwater great walls) dan ribuan spesies ikan tropis berwarna-warni. Anda dapat menikmati aktivitas snorkeling di beberapa titik taman laut terbaik yang aman bersama pemandu lokal berpengalaman. Pada siang hari, perjalanan dilanjutkan singgah ke Pulau Siladen yang mungil dan tenang untuk makan siang serta bersantai di tepi pantai sebelum kembali ke penginapan pada sore hari.",
            },
            {
                title: "Hari 3: BUNAKEN – MANADO – KEPULANGAN",
                image: "assets/images/day-3-bunaken.jfif",
                description: "Setelah sarapan dan menikmati udara segar pagi hari di tepi pantai Pulau Bunaken, Anda bersiap untuk proses check-out dan menyeberang kembali menuju pelabuhan di Kota Manado. Setibanya di daratan utama, Anda memiliki waktu luang untuk singgah di pusat oleh-oleh khas Sulawesi Utara seperti klappertaart lembut, manisan pala, dan sambal roa sebelum akhirnya diantar menuju Bandara Sam Ratulangi untuk penerbangan kembali ke kota asal.",
            },
        ],
        includes: [
            "Transportasi darat di Manado serta penjemputan dan pengantaran bandara sesuai jadwal.",
            "Perahu penyeberangan rute Manado – Pulau Bunaken pulang-pergi.",
            "Akomodasi penginapan selama 2 malam di Pulau Bunaken termasuk sarapan pagi.",
            "Sewa perahu wisata untuk tur snorkeling Taman Laut Bunaken dan kunjungan Pulau Siladen.",
            "Pemandu lokal, air mineral selama tur, serta perlengkapan snorkeling dasar dan pelampung.",
        ],
        includesNote: "Tiket masuk kawasan konservasi Taman Nasional Bunaken dan aktivitas menyelam (diving) dikenakan biaya tambahan sesuai ketentuan setempat.",
    },
};

const destinationKey = new URLSearchParams(window.location.search).get("destinasi");
const destination = destinations[destinationKey];
const detailCard = document.querySelector(".detail-kartu");
const otherDestinations = document.querySelector(".detail-lainnya");

if (!destination) {
    detailCard.hidden = true;
    otherDestinations.hidden = true;
    document.querySelector(".detail-error").hidden = false;
} else {
    document.title = `${destination.name} | Jelajah Nusa`;
    const image = document.querySelector(".detail-gambar");
    image.src = destination.image;
    image.alt = destination.name;
    document.querySelector(".detail-lokasi").textContent = destination.location;
    document.querySelector(".detail-judul").textContent = destination.name;
    document.querySelector(".detail-durasi").textContent = destination.duration;
    const originalPrice = document.querySelector(".detail-harga-asli");
    originalPrice.hidden = !destination.originalPrice;
    if (destination.originalPrice) {
        originalPrice.textContent = new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(destination.originalPrice);
    }
    document.querySelector(".detail-harga-sekarang").textContent = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(destination.price);
    const choosePackageLink = document.querySelector(".detail-pilih-paket");
    choosePackageLink.href = `index.html?paket=${encodeURIComponent(destinationKey)}#destinasi`;
    choosePackageLink.hidden = false;
    const itineraryList = document.querySelector(".detail-itinerary");
    itineraryList.hidden = false;
    destination.itinerary.forEach((day) => {
        const item = document.createElement("li");
        item.className = "detail-itinerary-item";

        const image = document.createElement("img");
        image.className = "detail-itinerary-image";
        image.src = day.image || destination.image;
        image.alt = day.image ? day.title : "";
        image.loading = "lazy";
        image.decoding = "async";

        const copy = document.createElement("div");
        copy.className = "detail-itinerary-copy";

        const heading = document.createElement("h2");
        heading.className = "detail-itinerary-day";
        day.title.split(" – ").forEach((part, index) => {
            if (index > 0) {
                const separator = document.createElement("i");
                separator.className = "fa-solid fa-angle-right detail-itinerary-separator";
                separator.setAttribute("aria-hidden", "true");
                heading.append(separator, document.createTextNode(" "));
            }

            const text = document.createElement("span");
            text.textContent = part;
            heading.append(text);
        });

        const text = document.createElement("p");
        text.className = "detail-itinerary-description";
        text.textContent = day.description;

        copy.append(heading, text);
        item.append(image, copy);
        itineraryList.append(item);
    });

    const includedSection = document.querySelector(".detail-fasilitas");
    const includedList = document.querySelector(".detail-fasilitas-list");
    destination.includes.forEach((facility) => {
        const item = document.createElement("li");
        item.className = "detail-fasilitas-item";
        item.textContent = facility;
        includedList.append(item);
    });

    if (destination.includesNote) {
        const note = document.querySelector(".detail-fasilitas-note");
        note.textContent = `Catatan: ${destination.includesNote}`;
        note.hidden = false;
    }

    includedSection.hidden = false;

    const destinationGrid = document.querySelector(".detail-lainnya-grid");
    for (const [key, other] of Object.entries(destinations)) {
        if (key === destinationKey) continue;

        const link = document.createElement("a");
        link.className = "detail-lainnya-link";
        link.href = `?destinasi=${key}`;

        const otherImage = document.createElement("img");
        otherImage.className = "detail-lainnya-gambar";
        otherImage.src = other.image;
        otherImage.alt = "";

        const name = document.createElement("span");
        name.className = "detail-lainnya-nama";
        name.textContent = other.name;

        link.append(otherImage, name);
        destinationGrid.append(link);
    }

    otherDestinations.hidden = false;
}
