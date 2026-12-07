const QUESTION_BANK = [
  // ================= MATERI 1: DINAMIKA GERAK (XI01 - XI09) =================
  {
    id: "XI01",
    topic: "dinamika",
    type: "pg",
    stimulus: "Sebuah bus kota Surabaya melaju kencang di jalan raya yang lurus. Tiba-tiba sopir menginjak rem mendadak karena ada kendaraan menyeberang sehingga seluruh penumpang yang berdiri terdorong ke depan.",
    question: "Peristiwa terdorongnya penumpang ke depan saat bus direm mendadak merupakan penerapan langsung dari...",
    options: [
      { id: "A", text: "Hukum II Newton tentang percepatan benda" },
      { id: "B", text: "Hukum III Newton tentang gaya aksi-reaksi" },
      { id: "C", text: "Hukum I Newton tentang sifat kelembaman (inersia) benda" },
      { id: "D", text: "Hukum Kekekalan Energi Mekanik" },
      { id: "E", text: "Hukum Gravitasi Universal Newton" }
    ]
  },
  {
    id: "XI02",
    topic: "dinamika",
    type: "pg",
    stimulus: "Dua buah balok bermassa <strong>m₁ = 2 kg</strong> dan <strong>m₂ = 3 kg</strong> diletakkan bersentuhan di atas lantai licin seperti gambar berikut. Balok m₁ didorong mendatar ke kanan dengan gaya <strong>F = 20 N</strong>.<br><svg width='260' height='85' viewBox='0 0 260 85' style='background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;'><line x1='15' y1='70' x2='245' y2='70' stroke='#0f172a' stroke-width='1.5'/><line x1='20' y1='45' x2='75' y2='45' stroke='#dc2626' stroke-width='2.5'/><polygon points='80,45 70,41 70,49' fill='#dc2626'/><text x='22' y='38' font-size='11' fill='#dc2626' font-weight='bold'>F = 20 N</text><rect x='80' y='35' width='45' height='35' fill='#dbeafe' stroke='#1e3a8a'/><text x='93' y='56' font-size='11' font-weight='bold'>2 kg</text><rect x='125' y='25' width='55' height='45' fill='#fef3c7' stroke='#b45309'/><text x='142' y='52' font-size='11' font-weight='bold'>3 kg</text></svg>",
    question: "Besar gaya kontak (gaya aksi-reaksi) yang bekerja antara balok 2 kg dan balok 3 kg adalah...",
    options: [
      { id: "A", text: "8 N" },
      { id: "B", text: "12 N" },
      { id: "C", text: "20 N" },
      { id: "D", text: "4 N" },
      { id: "E", text: "10 N" }
    ]
  },
  {
    id: "XI03",
    topic: "dinamika",
    type: "pgk",
    stimulus: "Sebuah peti kayu bermassa <strong>10 kg</strong> diam di atas lantai kasar dengan koefisien gesek statis <strong>μₛ = 0,4</strong> dan koefisien gesek kinetis <strong>μₖ = 0,3</strong> (percepatan gravitasi g = 10 m/s²).",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar jika peti tersebut ditarik gaya mendatar sebesar <strong>F = 35 N</strong>!",
    options: [
      { id: "A", text: "Gaya normal lantai terhadap peti sebesar 100 N." },
      { id: "B", text: "Peti sudah bergerak dengan percepatan 0,5 m/s²." },
      { id: "C", text: "Gaya gesek statis maksimum antara peti dan lantai adalah 40 N." },
      { id: "D", text: "Peti tetap dalam keadaan diam karena gaya tarik lebih kecil dari gaya gesek statis maksimum." },
      { id: "E", text: "Besar gaya gesek yang bekerja pada peti saat ditarik 35 N adalah 40 N." }
    ]
  },
  {
    id: "XI04",
    topic: "dinamika",
    type: "bs",
    stimulus: "Seseorang bermassa 60 kg berdiri di atas timbangan badan di dalam sebuah lift gedung bertingkat (g = 10 m/s²).",
    question: "Tentukan kebenaran pembacaan skala timbangan pada kondisi gerak lift berikut!",
    statements: [
      "Ketika lift bergerak ke atas dengan percepatan 2 m/s², skala timbangan menunjukkan angka lebih besar dari berat aslinya (sekitar 720 N).",
      "Ketika lift bergerak ke bawah dengan kecepatan tetap (konstan), pembacaan timbangan berkurang drastis menjadi nol.",
      "Ketika lift bergerak ke bawah dengan percepatan 2 m/s², gaya normal lantai lift pada kaki orang tersebut adalah 480 N."
    ]
  },
  {
    id: "XI05",
    topic: "dinamika",
    type: "jodoh",
    stimulus: "Gaya gesek memiliki peran yang menguntungkan maupun merugikan dalam rekayasa teknologi dan aktivitas sehari-hari.",
    question: "Pasangkan fenomena di lajur kiri dengan prinsip dinamika gaya gesek yang tepat di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Pemberian minyak pelumas pada rantai sepeda motor" },
      { id: "L2", text: "Pembuatan alur-alur kasar pada permukaan ban mobil" },
      { id: "L3", text: "Pemasangan bantalan peluru (bearing) pada poros roda" }
    ],
    rightOptions: [
      { id: "R1", text: "Mengubah gesekan luncur menjadi gesekan gelinding agar hambatan kecil" },
      { id: "R2", text: "Memperkecil koefisien gesek kinetis antarpermukaan logam" },
      { id: "R3", text: "Memperbesar gaya gesek statis agar roda tidak selip di jalan basah" }
    ]
  },
  {
    id: "XI06",
    topic: "dinamika",
    type: "pg",
    stimulus: "Dua buah benda bermassa <strong>m₁ = 2 kg</strong> dan <strong>m₂ = 3 kg</strong> dihubungkan dengan tali ringan melalui katrol licin tanpa gesekan (sistem pesawat Atwood) dengan percepatan gravitasi g = 10 m/s².",
    question: "Besar percepatan sistem kedua benda tersebut saat dilepaskan adalah...",
    options: [
      { id: "A", text: "10 m/s²" },
      { id: "B", text: "5 m/s²" },
      { id: "C", text: "4 m/s²" },
      { id: "D", text: "2 m/s²" },
      { id: "E", text: "1 m/s²" }
    ]
  },
  {
    id: "XI07",
    topic: "dinamika",
    type: "pg",
    stimulus: "Sebuah mobil balap bermassa <strong>1.000 kg</strong> menikung pada tikungan jalan datar kasar yang memiliki jari-jari kelengkungan <strong>R = 40 m</strong>. Koefisien gesek statis antara ban mobil dan aspal adalah <strong>μₛ = 0,4</strong> (g = 10 m/s²).",
    question: "Kelajuan maksimum aman agar mobil tidak tergelincir keluar tikungan adalah...",
    options: [
      { id: "A", text: "4√10 m/s" },
      { id: "B", text: "16 m/s" },
      { id: "C", text: "20 m/s" },
      { id: "D", text: "40 m/s" },
      { id: "E", text: "10 m/s" }
    ]
  },
  {
    id: "XI08",
    topic: "dinamika",
    type: "pgk",
    stimulus: "Sebuah buku diletakkan diam di atas meja datar. Bumi menarik buku ke bawah dengan gaya gravitasi (<em>w</em>), sedangkan meja menekan buku ke atas dengan gaya normal (<em>N</em>).",
    question: "Pilihlah <strong>dua</strong> pernyataan yang benar berdasarkan analisis Hukum Newton pada sistem buku dan meja tersebut!",
    options: [
      { id: "A", text: "Gaya berat w dan gaya normal N merupakan pasangan gaya aksi-reaksi." },
      { id: "B", text: "Gaya berat w dan gaya normal N bekerja pada satu benda yang sama (buku) sehingga bukan pasangan aksi-reaksi." },
      { id: "C", text: "Pasangan reaksi dari gaya berat buku adalah gaya normal meja ke buku." },
      { id: "D", text: "Resultan gaya pada buku tidak sama dengan nol karena ada gravitasi." },
      { id: "E", text: "Pasangan reaksi dari gaya normal meja ke buku adalah gaya tekan buku ke permukaan meja." }
    ]
  },
  {
    id: "XI09",
    topic: "dinamika",
    type: "bs",
    stimulus: "Sebuah balok bermassa 5 kg meluncur turun pada bidang miring licin dengan sudut kemiringan 30° terhadap bidang horizontal (g = 10 m/s², sin 30° = 0,5; cos 30° = 0,5√3).",
    question: "Evaluasilah kebenaran pernyataan analisis gaya pada balok di bidang miring tersebut!",
    statements: [
      "Besar gaya normal bidang miring terhadap balok sama dengan berat balok yaitu 50 N.",
      "Komponen gaya berat yang sejajar bidang miring sebesar 25 N.",
      "Percepatan luncur balok menuruni bidang miring licin adalah 5 m/s²."
    ]
  },

  // ================= MATERI 2: MOMENTUM & IMPULS (XI10 - XI17) =================
  {
    id: "XI10",
    topic: "momentum",
    type: "pg",
    stimulus: "Dalam pertandingan sepak bola, sebuah bola bermassa <strong>0,5 kg</strong> yang mula-mula diam ditendang oleh pemain sehingga melesat dengan kecepatan <strong>20 m/s</strong>. Jika kaki pemain menyentuh bola selama <strong>0,02 sekon</strong>...",
    question: "Besar gaya rata-rata yang diberikan kaki pemain pada bola tersebut adalah...",
    options: [
      { id: "A", text: "10 N" },
      { id: "B", text: "250 N" },
      { id: "C", text: "500 N" },
      { id: "D", text: "1.000 N" },
      { id: "E", text: "200 N" }
    ]
  },
  {
    id: "XI11",
    topic: "momentum",
    type: "pg",
    stimulus: "Pada desain mobil modern, bagian depan dan belakang mobil dirancang mudah penyok (<em>crumple zone</em>) serta dilengkapi kantung udara (<em>airbag</em>) di bagian kabin pengemudi.",
    question: "Tujuan utama penerapan teknologi keselamatan tersebut ditinjau dari konsep Impuls dan Momentum adalah...",
    options: [
      { id: "A", text: "Memperkecil perubahan momentum yang dialami pengemudi saat tabrakan" },
      { id: "B", text: "Memperlama selang waktu kontak sentuhan (Δt) sehingga gaya benturan (F) menjadi jauh lebih kecil" },
      { id: "C", text: "Memperbesar nilai impuls benturan agar mobil cepat berhenti" },
      { id: "D", text: "Menghilangkan seluruh energi kinetik mobil sebelum terjadi tabrakan" },
      { id: "E", text: "Mempersingkat waktu kontak (Δt) agar gaya reaksi memantulkan mobil" }
    ]
  },
  {
    id: "XI12",
    topic: "momentum",
    type: "pgk",
    stimulus: "Sebuah benda bermassa <strong>2 kg</strong> bergerak lurus sepanjang sumbu-X dengan kecepatan awal <strong>4 m/s</strong>. Benda tersebut mendapat gaya dorong searah gerak seperti pada grafik gaya (F) terhadap waktu (t) berikut:<br><svg width='240' height='120' viewBox='0 0 240 120' style='background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;'><line x1='35' y1='95' x2='215' y2='95' stroke='#0f172a' stroke-width='1.5'/><line x1='35' y1='15' x2='35' y2='95' stroke='#0f172a' stroke-width='1.5'/><text x='15' y='35' font-size='11' font-weight='bold'>10</text><text x='10' y='20' font-size='10'>F(N)</text><text x='175' y='110' font-size='11' font-weight='bold'>4</text><text x='205' y='110' font-size='10'>t(s)</text><polygon points='35,95 35,30 180,30 180,95' fill='#bfdbfe' stroke='#1d4ed8' stroke-width='2'/></svg>",
    question: "Pilihlah <strong>tiga</strong> kesimpulan yang tepat berdasarkan grafik F–t di atas!",
    options: [
      { id: "A", text: "Besar impuls yang bekerja pada benda selama 4 sekon adalah 40 N·s." },
      { id: "B", text: "Momentum awal benda sebelum gaya bekerja adalah 8 kg·m/s." },
      { id: "C", text: "Kecepatan akhir benda pada detik ke-4 menjadi 20 m/s." },
      { id: "D", text: "Kecepatan akhir benda pada detik ke-4 menjadi 24 m/s." },
      { id: "E", text: "Impuls dihitung dari kemiringan (gradien) garis grafik F–t." }
    ]
  },
  {
    id: "XI13",
    topic: "momentum",
    type: "bs",
    stimulus: "Seorang petinju profesional selalu menggerakkan kepalanya mundur mengikuti arah pukulan lawan saat terkena serangan, sedangkan pembalap motor menggunakan helm dengan lapisan busa tebal di bagian dalam.",
    question: "Evaluasilah kebenaran pernyataan fisika mengenai kedua kasus di atas!",
    statements: [
      "Gerakan kepala petinju ke belakang memperbesar selang waktu kontak sehingga gaya pukul yang dirasakan berkurang.",
      "Lapisan busa pada helm berfungsi memperlama waktu perlambatan kepala saat terjadi benturan keras.",
      "Impuls pada kedua peristiwa tersebut bernilai nol karena tidak ada benda yang memantul."
    ]
  },
  {
    id: "XI14",
    topic: "momentum",
    type: "jodoh",
    stimulus: "Perhatikan tiga buah benda bergerak berikut:<br>• Benda X: massa 2 kg, kelajuan 10 m/s<br>• Benda Y: massa 5 kg, kelajuan 4 m/s<br>• Benda Z: massa 4 kg, kelajuan 6 m/s",
    question: "Pasangkan nama benda di lajur kiri dengan besar momentum linearnya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Benda Z (4 kg; 6 m/s)" },
      { id: "L2", text: "Benda X (2 kg; 10 m/s)" },
      { id: "L3", text: "Benda Y (5 kg; 4 m/s)" }
    ],
    rightOptions: [
      { id: "R1", text: "20 kg·m/s (arah sesuai gerak benda X)" },
      { id: "R2", text: "20 kg·m/s (arah sesuai gerak benda Y)" },
      { id: "R3", text: "24 kg·m/s (arah sesuai gerak benda Z)" }
    ]
  },
  {
    id: "XI15",
    topic: "momentum",
    type: "pg",
    stimulus: "Sebuah bola kasti bermassa <strong>0,2 kg</strong> dilempar mendatar ke kanan dengan kelajuan <strong>15 m/s</strong> menuju pemukul. Setelah dipukul, bola berbalik arah ke kiri dengan kelajuan <strong>25 m/s</strong>.",
    question: "Besar impuls yang diberikan tongkat pemukul pada bola kasti adalah...",
    options: [
      { id: "A", text: "2 N·s" },
      { id: "B", text: "3 N·s" },
      { id: "C", text: "5 N·s" },
      { id: "D", text: "40 N·s" },
      { id: "E", text: "8 N·s" }
    ]
  },
  {
    id: "XI16",
    topic: "momentum",
    type: "pg",
    stimulus: "Seorang prajurit menembakkan senapan bermassa <strong>4 kg</strong> yang berisi peluru bermassa <strong>0,02 kg</strong>. Sesaat setelah pelatuk ditarik, peluru melesat keluar laras dengan kecepatan <strong>400 m/s</strong> ke depan.",
    question: "Kecepatan hentakan senapan ke belakang (<em>recoil</em>) saat peluru ditembakkan adalah...",
    options: [
      { id: "A", text: "2 m/s" },
      { id: "B", text: "4 m/s" },
      { id: "C", text: "8 m/s" },
      { id: "D", text: "0,5 m/s" },
      { id: "E", text: "20 m/s" }
    ]
  },
  {
    id: "XI17",
    topic: "momentum",
    type: "pgk",
    stimulus: "Sebuah roket luar angkasa bekerja dengan menyemburkan gas panas hasil pembakaran bahan bakar ke arah belakang dengan kelajuan tinggi.",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang tepat untuk menjelaskan prinsip dorongan roket!",
    options: [
      { id: "A", text: "Roket hanya dapat melaju di atmosfer karena membutuhkan udara untuk mendorong." },
      { id: "B", text: "Prinsip kerja roket memenuhi Hukum Kekekalan Momentum Linear." },
      { id: "C", text: "Momentum gas panas ke belakang sama besar dan berlawanan arah dengan pertambahan momentum roket ke depan." },
      { id: "D", text: "Roket tetap dapat mempercepat geraknya di ruang hampa udara." },
      { id: "E", text: "Massa total roket selalu konstan selama bahan bakar dibakar." }
    ]
  },

  // ================= MATERI 3: TUMBUKAN (XI18 - XI25) =================
  {
    id: "XI18",
    topic: "tumbukan",
    type: "pg",
    stimulus: "Sebuah gerbong kereta api bermassa <strong>4.000 kg</strong> bergerak dengan kecepatan <strong>5 m/s</strong> menabrak gerbong kedua bermassa <strong>6.000 kg</strong> yang sedang diam di atas rel. Setelah bertumbukan, kedua gerbong tersambung dan bergerak bersama-sama.",
    question: "Kecepatan kedua gerbong setelah bertumbukan adalah...",
    options: [
      { id: "A", text: "5 m/s" },
      { id: "B", text: "3 m/s" },
      { id: "C", text: "2,5 m/s" },
      { id: "D", text: "2 m/s" },
      { id: "E", text: "1 m/s" }
    ]
  },
  {
    id: "XI19",
    topic: "tumbukan",
    type: "pg",
    stimulus: "Dua buah bola biliar identik (massa sama) bertumbukan lenting sempurna (<em>e = 1</em>) secara sentral di atas meja licin. Bola A bergerak ke kanan dengan kecepatan <strong>6 m/s</strong>, sedangkan bola B bergerak ke kiri dengan kecepatan <strong>4 m/s</strong>.",
    question: "Kecepatan bola A dan bola B sesaat setelah tumbukan lenting sempurna berturut-turut adalah...",
    options: [
      { id: "A", text: "6 m/s ke kiri dan 4 m/s ke kanan" },
      { id: "B", text: "4 m/s ke kiri dan 6 m/s ke kanan" },
      { id: "C", text: "1 m/s ke kanan dan 1 m/s ke kanan" },
      { id: "D", text: "0 m/s dan 2 m/s ke kanan" },
      { id: "E", text: "4 m/s ke kanan dan 6 m/s ke kiri" }
    ]
  },
  {
    id: "XI20",
    topic: "tumbukan",
    type: "pgk",
    stimulus: "Dalam pengujian kualitas bola basket standar FIBA, sebuah bola dijatuhkan bebas dari ketinggian awal <strong>h₀ = 100 cm</strong> ke lantai keramik dan memantul kembali hingga ketinggian maksimum <strong>h₁ = 64 cm</strong>.",
    question: "Pilihlah <strong>dua</strong> analisis yang benar berdasarkan percobaan pemantulan bola basket tersebut!",
    options: [
      { id: "A", text: "Koefisien restitusi (e) antara bola basket dan lantai adalah 0,8." },
      { id: "B", text: "Tumbukan antara bola dan lantai termasuk tumbukan lenting sempurna." },
      { id: "C", text: "Tumbukan tersebut termasuk lenting sebagian karena sebagian energi mekanik berubah menjadi bunyi dan panas." },
      { id: "D", text: "Koefisien restitusi (e) antara bola dan lantai adalah 0,64." },
      { id: "E", text: "Pada pantulan kedua, bola akan memantul setinggi 64 cm lagi." }
    ]
  },
  {
    id: "XI21",
    topic: "tumbukan",
    type: "bs",
    stimulus: "Tumbukan antar dua benda diklasifikasikan berdasarkan nilai koefisien restitusi (<em>e</em>) dan kekekalan energi kinetik sistem.",
    question: "Tentukan Benar atau Salah untuk karakteristik jenis-jenis tumbukan berikut!",
    statements: [
      "Pada tumbukan tidak lenting sama sekali, nilai koefisien restitusinya e = 1.",
      "Hukum Kekekalan Momentum berlaku pada semua jenis tumbukan asalkan tidak ada gaya luar yang bekerja.",
      "Pada tumbukan lenting sebagian, energi kinetik total sistem sebelum dan sesudah tumbukan selalu tetap sama."
    ]
  },
  {
    id: "XI22",
    topic: "tumbukan",
    type: "jodoh",
    stimulus: "Setiap peristiwa tumbukan memiliki ciri khas pada nilai koefisien restitusi (<em>e</em>) dan gerak benda setelah tumbukan.",
    question: "Pasangkan jenis tumbukan di lajur kiri dengan karakteristiknya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Tumbukan lenting sempurna" },
      { id: "L2", text: "Tumbukan tidak lenting sama sekali" },
      { id: "L3", text: "Tumbukan lenting sebagian" }
    ],
    rightOptions: [
      { id: "R1", text: "e = 0, kedua benda menyatu dan bergerak dengan kecepatan sama" },
      { id: "R2", text: "e = 1, energi kinetik total sistem kekal" },
      { id: "R3", text: "0 < e < 1, terjadi pada sebagian besar benturan benda sehari-hari" }
    ]
  },
  {
    id: "XI23",
    topic: "tumbukan",
    type: "pg",
    stimulus: "Sebutir peluru bermassa <strong>10 gram (0,01 kg)</strong> ditembakkan mendatar menuju sebuah balok kayu bermassa <strong>1,99 kg</strong> yang digantung pada seutas tali panjang (ayunan balistik). Peluru bersarang di dalam balok dan keduanya berayun naik hingga ketinggian maksimum <strong>20 cm (0,2 m)</strong> dari posisi setimbang (g = 10 m/s²).",
    question: "Kelajuan peluru sesaat sebelum menumbuk balok kayu adalah...",
    options: [
      { id: "A", text: "2 m/s" },
      { id: "B", text: "200 m/s" },
      { id: "C", text: "400 m/s" },
      { id: "D", text: "100 m/s" },
      { id: "E", text: "50 m/s" }
    ]
  },
  {
    id: "XI24",
    topic: "tumbukan",
    type: "pg",
    stimulus: "Dua buah benda bermassa sama bergerak saling mendekati pada satu garis lurus. Benda pertama bergerak ke kanan dengan kelajuan <strong>8 m/s</strong> dan benda kedua bergerak ke kiri dengan kelajuan <strong>2 m/s</strong>. Setelah bertumbukan, keduanya menempel menjadi satu.",
    question: "Kecepatan dan arah gerak kedua benda setelah bertumbukan adalah...",
    options: [
      { id: "A", text: "3 m/s ke kanan" },
      { id: "B", text: "3 m/s ke kiri" },
      { id: "C", text: "5 m/s ke kanan" },
      { id: "D", text: "6 m/s ke kanan" },
      { id: "E", text: "5 m/s ke kiri" }
    ]
  },
  {
    id: "XI25",
    topic: "tumbukan",
    type: "pgk",
    stimulus: "Seorang siswa menjatuhkan bola bekel dari ketinggian <strong>80 cm</strong> di atas lantai datar. Diketahui koefisien restitusi antara bola bekel dan lantai adalah <strong>e = 0,5</strong>.",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar dari peristiwa pemantulan bola bekel tersebut!",
    options: [
      { id: "A", text: "Tinggi pantulan pertama bola bekel adalah 20 cm." },
      { id: "B", text: "Tinggi pantulan pertama bola bekel adalah 40 cm." },
      { id: "C", text: "Kecepatan bola sesaat sebelum menyentuh lantai pertama kali adalah 2 m/s." },
      { id: "D", text: "Tinggi pantulan kedua bola bekel adalah 5 cm." },
      { id: "E", text: "Bola akhirnya akan berhenti memantul karena kehilangan energi mekanik di setiap pantulan." }
    ]
  },
// ================= MATERI 4: MOMEN GAYA & TORSI (XI26 - XI33) =================
  {
    id: "XI26",
    topic: "torsi",
    type: "pg",
    stimulus: "Saat membuka daun pintu ruang kelas SMAN 9 Surabaya, gagang pintu selalu dipasang di bagian tepi yang paling jauh dari engsel, bukan di tengah atau dekat engsel.",
    question: "Alasan fisis penempatan gagang pintu jauh dari engsel berdasarkan konsep momen gaya (torsi) adalah...",
    options: [
      { id: "A", text: "Memperkecil momen inersia daun pintu agar beratnya berkurang" },
      { id: "B", text: "Memperkecil lengan gaya sehingga energi yang diperlukan lebih sedikit" },
      { id: "C", text: "Memperbesar lengan gaya (r) sehingga dibutuhkan gaya dorong (F) yang lebih kecil untuk menghasilkan torsi yang sama" },
      { id: "D", text: "Menghilangkan gaya gesek pada poros engsel pintu" },
      { id: "E", text: "Membuat arah gaya dorong selalu sejajar dengan daun pintu" }
    ]
  },
  {
    id: "XI27",
    topic: "torsi",
    type: "pg",
    stimulus: `Seorang mekanik bengkel mengencangkan baut roda mobil menggunakan kunci pas sepanjang <strong>40 cm (0,4 m)</strong> dengan gaya tarik <strong>F = 50 N</strong> membentuk sudut <strong>30°</strong> terhadap tangkai kunci seperti gambar berikut (sin 30° = 0,5; cos 30° = 0,5√3):<br>
    <svg width="260" height="110" viewBox="0 0 260 110" style="background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;">
      <circle cx="45" cy="70" r="14" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
      <circle cx="45" cy="70" r="5" fill="#0f172a"/>
      <rect x="58" y="65" width="130" height="10" fill="#94a3b8" stroke="#334155"/>
      <line x1="188" y1="70" x2="235" y2="25" stroke="#dc2626" stroke-width="2.5"/>
      <polygon points="240,20 229,25 235,31" fill="#dc2626"/>
      <line x1="188" y1="70" x2="245" y2="70" stroke="#64748b" stroke-dasharray="3,3"/>
      <text x="208" y="64" font-size="11" fill="#0f172a">30°</text>
      <text x="195" y="20" font-size="11" fill="#dc2626" font-weight="bold">F = 50 N</text>
      <text x="95" y="92" font-size="11" fill="#1e3a8a" font-weight="bold">r = 0,4 m</text>
    </svg>`,
    question: "Besar momen gaya (torsi) yang bekerja terhadap poros baut adalah...",
    options: [
      { id: "A", text: "20 N·m" },
      { id: "B", text: "10 N·m" },
      { id: "C", text: "10√3 N·m" },
      { id: "D", text: "5 N·m" },
      { id: "E", text: "200 N·m" }
    ]
  },
  {
    id: "XI28",
    topic: "torsi",
    type: "pgk",
    stimulus: `Sebuah batang homogen ringan sepanjang <strong>2 meter</strong> diputar terhadap poros di titik <strong>O</strong> (ujung kiri batang) dengan tiga buah gaya tegak lurus batang seperti gambar:<br>
    • <strong>F₁ = 10 N</strong> ke bawah tepat di poros O (r₁ = 0 m)<br>
    • <strong>F₂ = 15 N</strong> ke bawah pada jarak r₂ = 1 m dari O<br>
    • <strong>F₃ = 20 N</strong> ke atas pada ujung kanan batang (r₃ = 2 m dari O)<br>
    <em>(Perjanjian tanda: searah jarum jam = positif (+), berlawanan jarum jam = negatif (−))</em>`,
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar dari analisis torsi batang tersebut!",
    options: [
      { id: "A", text: "Gaya F₁ menghasilkan momen gaya sebesar nol karena garis kerjanya tepat melewati poros putar." },
      { id: "B", text: "Gaya F₂ menghasilkan torsi sebesar −15 N·m." },
      { id: "C", text: "Gaya F₃ menghasilkan torsi berlawanan arah jarum jam sebesar −40 N·m." },
      { id: "D", text: "Resultan momen gaya total terhadap poros O adalah −25 N·m (berputar berlawanan arah jarum jam)." },
      { id: "E", text: "Batang berada dalam keadaan setimbang rotasi karena Στ = 0." }
    ]
  },
  {
    id: "XI29",
    topic: "torsi",
    type: "bs",
    stimulus: "Dua anak bermain jungkat-jungkit di taman kota. Andi bermassa 40 kg duduk di sebelah kiri pada jarak 1,5 meter dari titik tumpu, sedangkan Budi bermassa 30 kg duduk di sebelah kanan.",
    question: "Tentukan Benar atau Salah untuk syarat kesetimbangan jungkat-jungkit tersebut!",
    statements: [
      "Agar jungkat-jungkit setimbang horizontal, Budi harus duduk pada jarak 2,0 meter di sebelah kanan titik tumpu.",
      "Jika Budi duduk pada jarak 1,5 meter di sebelah kanan, jungkat-jungkit akan miring ke arah Budi.",
      "Kesetimbangan rotasi tercapai ketika jumlah momen gaya searah jarum jam sama dengan jumlah momen gaya berlawanan arah jarum jam."
    ]
  },
  {
    id: "XI30",
    topic: "torsi",
    type: "jodoh",
    stimulus: "Dalam dinamika rotasi, besaran-besaran gerak rotasi memiliki analogi langsung dengan besaran pada gerak lurus (translasi).",
    question: "Pasangkan besaran gerak rotasi di lajur kiri dengan analogi besaran gerak lurusnya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Momen gaya / Torsi (τ)" },
      { id: "L2", text: "Momen inersia (I)" },
      { id: "L3", text: "Percepatan sudut (α)" }
    ],
    rightOptions: [
      { id: "R1", text: "Percepatan linear (a)" },
      { id: "R2", text: "Gaya (F)" },
      { id: "R3", text: "Massa kelembaman (m)" }
    ]
  },
  {
    id: "XI31",
    topic: "torsi",
    type: "pg",
    stimulus: "Seorang penari balet berputar di atas lantai es licin dengan kedua tangan terentang lebar. Tiba-tiba ia melipat kedua tangannya merapat ke dada sehingga putarannya menjadi jauh lebih cepat.",
    question: "Fenomena bertambah cepatnya kelajuan sudut penari balet tersebut terjadi karena...",
    options: [
      { id: "A", text: "Momen inersianya membesar sehingga energi kinetiknya meningkat" },
      { id: "B", text: "Torsi eksternal dari lantai es mendorong tubuh penari" },
      { id: "C", text: "Momentum sudut penari bertambah besar saat tangan dilipat" },
      { id: "D", text: "Momen inersianya mengecil sehingga kelajuan sudut (ω) membesar sesuai Hukum Kekekalan Momentum Sudut" },
      { id: "E", text: "Massa tubuh penari berkurang saat tangan merapat ke badan" }
    ]
  },
  {
    id: "XI32",
    topic: "torsi",
    type: "pg",
    stimulus: "Sebuah roda katrol pejal memiliki momen inersia <strong>I = 0,5 kg·m²</strong> mula-mula diam, kemudian ditarik dengan tali sehingga mengalami momen gaya tetap sebesar <strong>τ = 4 N·m</strong>.",
    question: "Besar percepatan sudut (<em>α</em>) yang dialami roda katrol tersebut adalah...",
    options: [
      { id: "A", text: "8 rad/s²" },
      { id: "B", text: "2 rad/s²" },
      { id: "C", text: "4,5 rad/s²" },
      { id: "D", text: "0,125 rad/s²" },
      { id: "E", text: "20 rad/s²" }
    ]
  },
  {
    id: "XI33",
    topic: "torsi",
    type: "pgk",
    stimulus: "Sebuah batang kayu panjang diletakkan mendatar di atas dua penumpu A dan B sehingga berada dalam kondisi <strong>setimbang statis</strong>.",
    question: "Pilihlah <strong>dua</strong> syarat mutlak agar suatu benda tegar berada dalam kesetimbangan statis!",
    options: [
      { id: "A", text: "Benda harus bergerak dengan percepatan linear konstan." },
      { id: "B", text: "Resultan gaya luar yang bekerja pada benda sama dengan nol (ΣF = 0)." },
      { id: "C", text: "Besar gaya ke atas harus lebih besar daripada gaya berat benda." },
      { id: "D", text: "Momen inersia benda harus bernilai nol." },
      { id: "E", text: "Resultan momen gaya (torsi) terhadap titik poros mana pun sama dengan nol (Στ = 0)." }
    ]
  },

  // ================= MATERI 5: FLUIDA STATIS (XI34 - XI42) =================
  {
    id: "XI34",
    topic: "fluida_statis",
    type: "pg",
    stimulus: "Sebuah tangki penampungan air bersih di sekolah memiliki kedalaman air <strong>2 meter</strong>. Jika massa jenis air <strong>ρ = 1.000 kg/m³</strong> dan percepatan gravitasi <strong>g = 10 m/s²</strong>...",
    question: "Besar tekanan hidrostatis yang dialami titik pada dasar tangki air tersebut adalah...",
    options: [
      { id: "A", text: "200 Pa" },
      { id: "B", text: "2.000 Pa" },
      { id: "C", text: "20.000 Pa" },
      { id: "D", text: "5.000 Pa" },
      { id: "E", text: "200.000 Pa" }
    ]
  },
  {
    id: "XI35",
    topic: "fluida_statis",
    type: "pg",
    stimulus: `Sebuah dongkrak hidrolik di tempat cuci mobil memiliki luas penampang penghisap kecil <strong>A₁ = 20 cm²</strong> dan luas penampang penghisap besar <strong>A₂ = 800 cm²</strong> seperti pada ilustrasi:<br>
    <svg width="240" height="105" viewBox="0 0 240 105" style="background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;">
      <path d="M 35 25 L 35 90 L 205 90 L 205 25 L 145 25 L 145 65 L 65 65 L 65 25 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
      <rect x="35" y="20" width="30" height="8" fill="#475569"/>
      <rect x="145" y="20" width="60" height="8" fill="#475569"/>
      <line x1="50" y1="4" x2="50" y2="18" stroke="#dc2626" stroke-width="2"/>
      <polygon points="50,20 46,13 54,13" fill="#dc2626"/>
      <text x="72" y="16" font-size="10" fill="#dc2626" font-weight="bold">F₁ = ?</text>
      <text x="148" y="15" font-size="10" fill="#1e3a8a" font-weight="bold">W₂ = 16.000 N</text>
      <text x="28" y="102" font-size="10">A₁ = 20 cm²</text>
      <text x="142" y="102" font-size="10">A₂ = 800 cm²</text>
    </svg>`,
    question: "Gaya minimal (<em>F₁</em>) yang harus diberikan pada penghisap kecil untuk mengangkat mobil seberat <strong>16.000 N</strong> adalah...",
    options: [
      { id: "A", text: "200 N" },
      { id: "B", text: "400 N" },
      { id: "C", text: "800 N" },
      { id: "D", text: "320 N" },
      { id: "E", text: "40 N" }
    ]
  },
  {
    id: "XI36",
    topic: "fluida_statis",
    type: "pgk",
    stimulus: "Sebuah balok kayu bervolume <strong>0,02 m³</strong> dicelupkan ke dalam air (<strong>ρ_air = 1.000 kg/m³</strong>, g = 10 m/s²). Ternyata hanya <strong>¾ bagian</strong> dari volume balok yang tercelup di bawah permukaan air (balok terapung).",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar mengenai kondisi balok kayu tersebut!",
    options: [
      { id: "A", text: "Volume balok yang tercelup di dalam air adalah 0,015 m³." },
      { id: "B", text: "Besar gaya angkat ke atas (gaya Archimedes) yang dialami balok adalah 150 N." },
      { id: "C", text: "Massa jenis balok kayu lebih besar daripada massa jenis air." },
      { id: "D", text: "Berat balok kayu di udara sama dengan besar gaya Archimedes saat terapung, yaitu 150 N." },
      { id: "E", text: "Massa jenis balok kayu adalah 1.250 kg/m³." }
    ]
  },
  {
    id: "XI37",
    topic: "fluida_statis",
    type: "bs",
    stimulus: "Sebuah pipa U diisi dengan air (ρ_air = 1 g/cm³), kemudian pada kaki sebelah kiri dituangkan minyak goreng (ρ_minyak = 0,8 g/cm³) setinggi 10 cm hingga setimbang.",
    question: "Evaluasilah kebenaran pernyataan kesetimbangan tekanan pada pipa U tersebut!",
    statements: [
      "Tekanan hidrostatis pada bidang batas terendah antara minyak dan air di kedua kaki pipa U adalah sama besar.",
      "Ketinggian kolom air di kaki kanan yang setara dengan 10 cm kolom minyak di kaki kiri adalah 8 cm.",
      "Permukaan minyak di kaki kiri berada lebih rendah daripada permukaan air di kaki kanan."
    ]
  },
  {
    id: "XI38",
    topic: "fluida_statis",
    type: "jodoh",
    stimulus: "Fenomena fluida diam sering dijumpai pada peristiwa alam maupun peralatan teknik sehari-hari.",
    question: "Pasangkan peristiwa di lajur kiri dengan konsep Fluida Statis yang mendasarinya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Serangga anggang-anggang dapat berjalan di atas permukaan air" },
      { id: "L2", text: "Kapal selam mengatur volume air di dalam tangki pemberat (ballast)" },
      { id: "L3", text: "Minyak tanah naik melalui sumbu kompor" }
    ],
    rightOptions: [
      { id: "R1", text: "Hukum Archimedes (mengatur massa jenis rata-rata agar terapung/melayang/tenggelam)" },
      { id: "R2", text: "Gejala kapilaritas pada pipa-pipa kapiler serat sumbu" },
      { id: "R3", text: "Tegangan permukaan zat cair akibat gaya kohesi antarmolekul air" }
    ]
  },
  {
    id: "XI39",
    topic: "fluida_statis",
    type: "pg",
    stimulus: "Sebuah logam ditimbang di udara menunjukkan berat <strong>50 N</strong>. Ketika logam tersebut dicelupkan seluruhnya ke dalam air (ρ_air = 1.000 kg/m³, g = 10 m/s²), timbangan pegas menunjukkan berat semu sebesar <strong>30 N</strong>.",
    question: "Volume logam tersebut adalah...",
    options: [
      { id: "A", text: "0,05 m³" },
      { id: "B", text: "0,03 m³" },
      { id: "C", text: "0,005 m³" },
      { id: "D", text: "0,02 m³" },
      { id: "E", text: "0,002 m³" }
    ]
  },
  {
    id: "XI40",
    topic: "fluida_statis",
    type: "pg",
    stimulus: "Dinding bendungan Pembangkit Listrik Tenaga Air (PLTA) selalu dibangun dengan ketebalan dinding yang semakin ke bawah semakin tebal dan lebar.",
    question: "Alasan konstruksi dinding bendungan dibuat makin tebal di bagian dasar adalah...",
    options: [
      { id: "A", text: "Tekanan hidrostatis air berbanding lurus dengan kedalaman sehingga gaya tekan terbesar berada di dasar bendungan" },
      { id: "B", text: "Massa jenis air di dasar bendungan jauh lebih besar daripada di permukaan" },
      { id: "C", text: "Kecepatan aliran air di dasar bendungan paling tinggi" },
      { id: "D", text: "Untuk mengurangi penguapan air pada siang hari" },
      { id: "E", text: "Tekanan atmosfer hanya bekerja pada bagian dasar bendungan" }
    ]
  },
  {
    id: "XI41",
    topic: "fluida_statis",
    type: "pgk",
    stimulus: "Sebuah kelereng baja kecil dijatuhkan ke dalam tabung tinggi berisi cairan gliserin kental sehingga mengalami gaya gesek fluida (Hukum Stokes) dan akhirnya bergerak dengan <strong>kecepatan terminal</strong> konstan.",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar saat kelereng mencapai kecepatan terminal di dalam gliserin!",
    options: [
      { id: "A", text: "Percepatan gerak kelereng semakin lama semakin bertambah besar." },
      { id: "B", text: "Resultan gaya yang bekerja pada kelereng sama dengan nol (ΣF = 0)." },
      { id: "C", text: "Gaya berat kelereng ke bawah diimbangi oleh jumlah gaya Archimedes dan gaya gesek Stokes ke atas." },
      { id: "D", text: "Viskositas fluida tidak memengaruhi besar kecepatan terminal." },
      { id: "E", text: "Kelereng bergerak lurus beraturan (GLB) menuju dasar tabung." }
    ]
  },
  {
    id: "XI42",
    topic: "fluida_statis",
    type: "bs",
    stimulus: "Sebuah telur ayam mentah tenggelam saat dimasukkan ke dalam gelas berisi air tawar, tetapi mengapung ketika ke dalam air tersebut dilarutkan beberapa sendok garam dapur.",
    question: "Tentukan kebenaran penjelasan fisika dari percobaan telur dan larutan garam tersebut!",
    statements: [
      "Penambahan garam memperbesar massa jenis telur sehingga telur terdorong ke atas.",
      "Larutan air garam memiliki massa jenis yang lebih besar daripada air tawar sehingga gaya Archimedes yang bekerja pada telur meningkat.",
      "Telur mengapung karena massa jenis larutan garam telah melampaui massa jenis rata-rata telur."
    ]
  },

  // ================= MATERI 6: FLUIDA DINAMIS (XI43 - XI50) =================
  {
    id: "XI43",
    topic: "fluida_dinamis",
    type: "pg",
    stimulus: "Air mengalir di dalam sebuah pipa mendatar yang memiliki dua bagian penampang berbeda. Pada penampang besar yang luasnya <strong>A₁ = 12 cm²</strong>, air mengalir dengan kelajuan <strong>v₁ = 2 m/s</strong>.",
    question: "Jika pipa menyempit hingga luas penampangnya menjadi <strong>A₂ = 4 cm²</strong>, maka kelajuan aliran air pada bagian yang sempit tersebut adalah...",
    options: [
      { id: "A", text: "0,67 m/s" },
      { id: "B", text: "2 m/s" },
      { id: "C", text: "4 m/s" },
      { id: "D", text: "6 m/s" },
      { id: "E", text: "8 m/s" }
    ]
  },
  {
    id: "XI44",
    topic: "fluida_dinamis",
    type: "pg",
    stimulus: "Saat menyiram tanaman di halaman rumah menggunakan selang plastik, seseorang menekan ujung mulut selang dengan ibu jarinya sehingga luas lubang keluarnya air menjadi lebih kecil.",
    question: "Akibat penyempitan ujung selang tersebut, pancaran air memancar lebih jauh karena...",
    options: [
      { id: "A", text: "Debit air yang keluar dari keran tiba-tiba bertambah berlipat ganda" },
      { id: "B", text: "Sesuai asas kontinuitas (Q = A·v), memperkecil luas penampang (A) akan memperbesar kelajuan pancaran air (v)" },
      { id: "C", text: "Massa jenis air berkurang ketika melewati celah sempit" },
      { id: "D", text: "Tekanan udara luar menyedot air keluar lebih cepat" },
      { id: "E", text: "Viskositas air meningkat saat ditekan ibu jari" }
    ]
  },
  {
    id: "XI45",
    topic: "fluida_dinamis",
    type: "pgk",
    stimulus: `Sebuah tandon air terbuka berisi air setinggi <strong>H = 5 m</strong> dari tanah. Pada ketinggian <strong>h₂ = 3,2 m</strong> dari tanah (atau kedalaman <strong>h = 1,8 m</strong> dari permukaan atas air), terdapat lubang kebocoran kecil seperti gambar (g = 10 m/s²):<br>
    <svg width="230" height="125" viewBox="0 0 230 125" style="background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;">
      <line x1="15" y1="110" x2="215" y2="110" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="35" y="20" width="55" height="90" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
      <line x1="35" y1="28" x2="90" y2="28" stroke="#0369a1" stroke-dasharray="3,2"/>
      <!-- Lubang di y=55 -->
      <path d="M 90 55 Q 145 60 175 110" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>
      <text x="15" y="45" font-size="10" font-weight="bold">h=1,8m</text>
      <text x="12" y="88" font-size="10" font-weight="bold">h₂=3,2m</text>
      <text x="125" y="105" font-size="10" fill="#dc2626" font-weight="bold">x = ?</text>
    </svg>`,
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar berdasarkan Teorema Torricelli pada tangki bocor di atas!",
    options: [
      { id: "A", text: "Kecepatan semburan air pertama kali keluar dari lubang adalah 6 m/s." },
      { id: "B", text: "Waktu yang diperlukan pancaran air untuk menyentuh tanah adalah 1,0 sekon." },
      { id: "C", text: "Waktu yang diperlukan pancaran air untuk menyentuh tanah adalah 0,8 sekon." },
      { id: "D", text: "Jarak mendatar maksimum jatuhnya air (x) di tanah adalah 4,8 meter." },
      { id: "E", text: "Jarak mendatar jatuhnya air (x) di tanah adalah 6,0 meter." }
    ]
  },
  {
    id: "XI46",
    topic: "fluida_dinamis",
    type: "bs",
    stimulus: "Penampang sayap pesawat terbang (<em>airfoil</em>) dirancang melengkung pada bagian atas dan lebih datar pada bagian bawahnya agar pesawat dapat terangkat saat melaju di landasan pacu.",
    question: "Evaluasilah kebenaran penerapan Asas Bernoulli pada gaya angkat sayap pesawat terbang berikut!",
    statements: [
      "Kelajuan aliran udara di sisi atas sayap lebih besar daripada kelajuan aliran udara di sisi bawah sayap.",
      "Tekanan udara di sisi atas sayap lebih besar daripada tekanan udara di sisi bawah sayap sehingga mendorong sayap ke atas.",
      "Perbedaan tekanan antara sisi bawah dan sisi atas sayap menghasilkan gaya angkat neto ke atas saat pesawat bergerak maju."
    ]
  },
  {
    id: "XI47",
    topic: "fluida_dinamis",
    type: "jodoh",
    stimulus: "Asas Bernoulli menyatakan bahwa pada aliran fluida ideal horizontal, peningkatan kelajuan fluida diikuti oleh penurunan tekanan fluida tersebut.",
    question: "Pasangkan peralatan/peristiwa di lajur kiri dengan prinsip kerja Fluida Dinamisnya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Alat penyemprot parfum / obat nyamuk manual" },
      { id: "L2", text: "Venturimeter tanpa manometer" },
      { id: "L3", text: "Atap seng rumah terangkat saat angin puting beliung bertiup kencang di atasnya" }
    ],
    rightOptions: [
      { id: "R1", text: "Mengukur kelajuan aliran zat cair di dalam pipa berdasarkan selisih tinggi kolom air" },
      { id: "R2", text: "Udara cepat di ujung nosel menurunkan tekanan sehingga cairan di botol terisap naik" },
      { id: "R3", text: "Tekanan udara di dalam rumah lebih besar daripada tekanan udara cepat di atas atap" }
    ]
  },
  {
    id: "XI48",
    topic: "fluida_dinamis",
    type: "pg",
    stimulus: "Sebuah keran air dibuka penuh untuk mengisi bak mandi berkapasitas <strong>300 liter (0,3 m³)</strong>. Ternyata bak mandi tersebut terisi penuh dalam waktu tepat <strong>5 menit (300 sekon)</strong>.",
    question: "Besar debit aliran air yang keluar dari keran tersebut dalam satuan SI adalah...",
    options: [
      { id: "A", text: "1 m³/s" },
      { id: "B", text: "0,06 m³/s" },
      { id: "C", text: "0,001 m³/s" },
      { id: "D", text: "60 m³/s" },
      { id: "E", text: "0,01 m³/s" }
    ]
  },
  {
    id: "XI49",
    topic: "fluida_dinamis",
    type: "pg",
    stimulus: "Air mengalir di dalam pipa horizontal dari bagian berpenampang besar (kelajuan <strong>v₁ = 2 m/s</strong>, tekanan <strong>P₁ = 120.000 Pa</strong>) menuju bagian berpenampang sempit dengan kelajuan <strong>v₂ = 6 m/s</strong> (massa jenis air ρ = 1.000 kg/m³).",
    question: "Berdasarkan persamaan Bernoulli untuk pipa mendatar, besar tekanan air (<em>P₂</em>) pada penampang sempit adalah...",
    options: [
      { id: "A", text: "104.000 Pa" },
      { id: "B", text: "136.000 Pa" },
      { id: "C", text: "116.000 Pa" },
      { id: "D", text: "120.000 Pa" },
      { id: "E", text: "88.000 Pa" }
    ]
  },
  {
    id: "XI50",
    topic: "fluida_dinamis",
    type: "pgk",
    stimulus: "Dalam analisis Fluida Dinamis di tingkat SMA, digunakan pendekatan model <strong>fluida ideal</strong> untuk menyederhanakan perhitungan persamaan kontinuitas dan Bernoulli.",
    question: "Pilihlah <strong>dua</strong> ciri utama yang dimiliki oleh fluida ideal!",
    options: [
      { id: "A", text: "Bersifat kompresibel (massa jenisnya mudah berubah akibat tekanan)." },
      { id: "B", text: "Non-kompresibel (tidak termampatkan sehingga massa jenisnya selalu tetap)." },
      { id: "C", text: "Memiliki kekentalan (viskositas) yang sangat besar sehingga timbul gesekan internal." },
      { id: "D", text: "Non-viskos (tidak kental sehingga gesekan antarlapisan fluida diabaikan) dan alirannya tunak (steady)." },
      { id: "E", text: "Alirannya selalu turbulen dan membentuk pusaran acak." }
    ]
  }
  ];
