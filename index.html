<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Ujian Remidi Fisika Kelas XI - SMAN 9 Surabaya</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <!-- HEADER BAR -->
  <header class="topbar">
    <div class="brand">
      <span class="badge-school">SMA NEGERI 9 SURABAYA</span>
      <h1>Ujian Remidi Fisika — Kelas XI</h1>
    </div>
    <div id="exam-hud" class="hud hidden">
      <div class="hud-item">
        <span class="hud-label">Percobaan</span>
        <span id="attempt-display" class="hud-value">1 / 3</span>
      </div>
      <div class="hud-item">
        <span class="hud-label">Sisa Waktu</span>
        <span id="timer-display" class="hud-value timer">45:00</span>
      </div>
      <div class="hud-item">
        <span class="hud-label">Pelanggaran</span>
        <span id="violation-badge" class="hud-value violation">0 / 3</span>
      </div>
    </div>
  </header>

  <!-- SCREEN 1: LOGIN IDENTITAS -->
  <main id="screen-login" class="container">
    <div class="card login-card">
      <h2>Identitas Peserta Ujian Remidi</h2>
      <p class="subtitle">Materi: Dinamika Gerak, Momentum-Impuls, Tumbukan, Torsi, Fluida Statis &amp; Dinamis</p>

      <div class="rules-box">
        <strong>Tata Tertib &amp; Sistem Keamanan Ujian:</strong>
        <ul>
          <li>Jumlah soal: <strong>25 butir acak</strong> dari 50 bank soal (Waktu: <strong>45 menit</strong>).</li>
          <li>Kesempatan mengerjakan maksimal <strong>3 kali percobaan</strong>.</li>
          <li>Ujian berjalan dalam mode <strong>Layar Penuh (Fullscreen)</strong>. Dilarang berpindah tab atau keluar layar penuh.</li>
          <li><strong>3 kali pelanggaran</strong> dalam satu sesi menyebabkan sesi ujian tersebut otomatis dikumpulkan.</li>
        </ul>
      </div>

      <form id="login-form">
        <div class="form-group">
          <label for="student-name">Nama Lengkap Siswa</label>
          <input type="text" id="student-name" required placeholder="Contoh: Ahmad Dani Pratama" />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="student-class">Kelas</label>
            <select id="student-class" required>
              <option value="">-- Pilih Kelas --</option>
              <option value="XI-1">XI-1</option>
              <option value="XI-2">XI-2</option>
              <option value="XI-3">XI-3</option>
              <option value="XI-4">XI-4</option>
              <option value="XI-5">XI-5</option>
              <option value="XI-6">XI-6</option>
              <option value="XI-7">XI-7</option>
              <option value="XI-8">XI-8</option>
              <option value="XI-9">XI-9</option>
            </select>
          </div>
          <div class="form-group">
            <label for="student-absen">Nomor Absen</label>
            <input type="number" id="student-absen" min="1" max="45" required placeholder="1 - 40" />
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-block">Mulai Ujian Remidi (Percobaan 1 dari 3)</button>
      </form>
    </div>
  </main>

  <!-- SCREEN 2: AREA UJIAN -->
  <main id="screen-exam" class="container exam-layout hidden">
    <section class="question-panel card">
      <div class="q-header">
        <span id="q-number-label" class="q-badge">Soal 1 dari 25</span>
        <span id="q-type-label" class="q-type-badge">Pilihan Ganda</span>
      </div>

      <div id="q-stimulus" class="stimulus-box"></div>
      <div id="q-text" class="question-text"></div>
      <div id="q-options" class="options-container"></div>

      <div class="q-footer">
        <button type="button" id="btn-prev" class="btn btn-secondary">&larr; Sebelumnya</button>
        <label class="doubt-toggle">
          <input type="checkbox" id="chk-doubt" />
          <span>Ragu-ragu</span>
        </label>
        <button type="button" id="btn-next" class="btn btn-secondary">Selanjutnya &rarr;</button>
      </div>
    </section>

    <aside class="sidebar-panel card">
      <div id="student-mini-info" class="mini-info"></div>
      <h3>Navigasi Nomor Soal</h3>
      <div id="nav-grid" class="nav-grid"></div>
      <div class="legend">
        <span><i class="dot answered"></i> Dijawab</span>
        <span><i class="dot doubt"></i> Ragu</span>
        <span><i class="dot empty"></i> Kosong</span>
      </div>
      <button type="button" id="btn-submit-exam" class="btn btn-danger btn-block">Kumpulkan Jawaban</button>
    </aside>
  </main>

  <!-- SCREEN 3: HASIL & KONTROL PERCOBAAN -->
  <main id="screen-result" class="container hidden">
    <div class="card result-card">
      <h2>Hasil Ujian Remidi</h2>
      <p id="result-student-info" class="subtitle"></p>

      <div class="score-box">
        <span id="result-attempt-label" class="score-label">Nilai Percobaan Ke-1</span>
        <div id="final-score-display" class="score-number">-</div>
        <div id="final-status-display" class="status-badge">Menghitung...</div>
      </div>

      <p id="lock-notice-text" class="lock-notice">
        Kunci jawaban dan pembahasan tidak ditampilkan demi keamanan soal.
      </p>

      <div style="display:flex; flex-direction:column; gap:10px; align-items:center;">
        <button type="button" id="btn-retry-exam" class="btn btn-primary btn-block hidden">
          Coba Lagi (Sisa Kesempatan)
        </button>
        <button type="button" id="btn-teacher-unlock" class="btn btn-outline">
          Reset Perangkat (Khusus Guru)
        </button>
      </div>
    </div>
  </main>

  <!-- MODAL PERINGATAN ANTI-CHEAT -->
  <div id="modal-warning" class="modal-backdrop hidden">
    <div class="modal-box warning-border">
      <h3>Peringatan Keamanan Ujian!</h3>
      <p id="warning-message">Anda terdeteksi meninggalkan layar ujian.</p>
      <p id="warning-counter-text" class="warning-count">Pelanggaran: 1 / 3</p>
      <button type="button" id="btn-resume-fullscreen" class="btn btn-primary">Kembali ke Layar Penuh</button>
    </div>
  </div>

  <!-- MODAL PIN GURU -->
  <div id="modal-pin" class="modal-backdrop hidden">
    <div class="modal-box">
      <h3>Otorisasi Guru</h3>
      <p>Masukkan PIN Guru untuk mereset seluruh riwayat percobaan di perangkat ini:</p>
      <input type="password" id="teacher-pin-input" placeholder="Masukkan PIN Guru" />
      <div class="modal-actions">
        <button type="button" id="btn-cancel-pin" class="btn btn-secondary">Batal</button>
        <button type="button" id="btn-confirm-pin" class="btn btn-primary">Buka Kunci</button>
      </div>
    </div>
  </div>

  <script src="questions.js"></script>
  <script src="script.js"></script>
</body>
</html>
