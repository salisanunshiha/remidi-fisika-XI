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
  }
