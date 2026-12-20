/* ==========================================================================
   KLHS KABUPATEN KARANGANYAR — INTERAKTIVITAS VANILLA JAVASCRIPT
   Seluruh angka, nama kecamatan, & regulasi bersumber langsung dari dokumen
   "Analisis Muatan KLHS dalam RPJMD Kabupaten Karanganyar 2025–2029".
   ========================================================================== */

(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. DATA TERVERIFIKASI (6 Muatan, 17 Kecamatan, 7 SDGs, 7 Rekomendasi)
     ------------------------------------------------------------------------ */
  const ICONS = {
    dddtlh: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><path d="M5 25L14 11L21 20L25 14L31 25H5Z" fill="#fff" fill-opacity="0.92"/><path d="M12 14L14 11L17 15" stroke="#0288d1" stroke-width="1.8" stroke-linecap="round"/><circle cx="27" cy="9" r="3.5" fill="#fff59d"/></svg>`,
    resiko: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><path d="M18 5L32 29H4L18 5Z" fill="#fff" fill-opacity="0.92"/><rect x="16.5" y="13" width="3" height="9" rx="1.5" fill="#d84315"/><circle cx="18" cy="25" r="1.8" fill="#d84315"/></svg>`,
    je: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><path d="M8 26C10 12 20 7 29 8C28 19 22 27 8 26Z" fill="#fff" fill-opacity="0.92"/><path d="M9 25L24 12" stroke="#2e7d32" stroke-width="2" stroke-linecap="round"/><path d="M15 20L15 15M20 16L24 17" stroke="#2e7d32" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    sda: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><circle cx="18" cy="18" r="11" stroke="#fff" stroke-width="2.6" stroke-dasharray="14 6"/><path d="M18 11C14 16 13 18.5 13 20.8A5 5 0 0 0 23 20.8C23 18.5 22 16 18 11Z" fill="#fff"/></svg>`,
    pi: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><circle cx="21" cy="13" r="5.5" fill="#fff59d"/><path d="M9 24A5 5 0 0 1 13 14.5A6.5 6.5 0 0 1 25 16A4.5 4.5 0 0 1 26 24H9Z" fill="#fff" fill-opacity="0.95"/><path d="M14 27L12 31M20 27L18 31M26 27L24 31" stroke="#e0f7fa" stroke-width="2" stroke-linecap="round"/></svg>`,
    kehati: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none"><path d="M18 6C13 10 11 16 11 20A7 7 0 0 0 25 20C25 16 23 10 18 6Z" fill="#fff" fill-opacity="0.9"/><rect x="17" y="19" width="2" height="11" fill="#2e7d32"/><path d="M13 29H23" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`
  };

  const MUATAN_DATA = [
    {
      id: 'dddtlh',
      code: 'DDDTLH',
      shortTitle: '1. DDDTLH',
      fullTitle: 'Kapasitas Daya Dukung & Daya Tampung Lingkungan Hidup',
      summary: 'Evaluasi 4 sub-komponen (lahan, permukiman, pangan, air) berbasis D3TLH Karanganyar 2022.',
      badgeClass: '',
      metrics: [
        { val: '8 / 17', lbl: 'Kecamatan permukiman terlampaui' },
        { val: '5.281,01 Ha', lbl: 'Permukiman di lahan tidak layak' },
        { val: '52.116 Ha', lbl: 'Luas panen padi (2024)' },
        { val: '18,57 M m³', lbl: 'Total ketersediaan air' }
      ],
      html: `
        <div class="panel-subgrid">
          <div class="sub-card">
            <h4>A. Kemampuan &amp; Daya Tampung Lahan</h4>
            <ul>
              <li>Diklasifikasikan menjadi <strong>7 kelas kemampuan lahan (Kelas I–VII)</strong> berdasarkan Permen LH No. 17 Tahun 2009.</li>
              <li><strong>Kelas I: 3.068,05 Ha</strong> — lahan datar tanpa hambatan pemanfaatan.</li>
              <li><strong>Kelas VII L: 5.380,67 Ha</strong> — lereng curam, hanya layak untuk padang rumput/hutan produksi dengan konservasi berat.</li>
            </ul>
          </div>
          <div class="sub-card">
            <h4>B. Daya Dukung Lahan Permukiman</h4>
            <ul>
              <li>Standar kebutuhan <strong>26,67 m²/jiwa</strong>; naik dari <strong>3.462 Ha (2022)</strong> menjadi proyeksi <strong>3.885 Ha (2029)</strong>.</li>
              <li>Status agregat kabupaten <em>“tidak terlampaui”</em>, tetapi <strong>5.281,01 Ha</strong> permukiman eksisting berada di lahan tidak layak — terkonsentrasi di <strong>Ngargoyoso (1.116,04 Ha)</strong> &amp; <strong>Jatiyoso (1.091,49 Ha)</strong> akibat tekanan investasi perumahan wisata.</li>
            </ul>
            <div class="status-chips">
              <span class="chip-warn">8 Terlampaui: Colomadu, Jaten, Jatiyoso, Jenawi, Matesih, Ngargoyoso, Tasikmadu, Tawangmangu</span>
              <span class="chip-ok">9 Tidak Terlampaui: Jatipuro, Jumapolo, Jumantono, Karangpandan, Karanganyar, Gondangrejo, Kebakkramat, Mojogedang, Kerjo</span>
            </div>
          </div>
          <div class="sub-card">
            <h4>C. Daya Dukung Pangan</h4>
            <ul>
              <li>Luas panen padi <strong>52.116 Ha (2024)</strong>; status agregat kabupaten baik/surplus.</li>
              <li><strong>3 kecamatan defisit konsisten</strong> (2021 &amp; proyeksi 2029): <strong>Tawangmangu, Ngargoyoso, Colomadu</strong>.</li>
              <li>Sejalan dengan kelas Jasa Ekosistem Penyedia Pangan rendah–sangat rendah di wilayah yang sama.</li>
            </ul>
          </div>
          <div class="sub-card">
            <h4>D. Daya Dukung &amp; Daya Tampung Air</h4>
            <ul>
              <li>Kebutuhan naik <strong>9,44%</strong>: dari <strong>2.014.475.533 m³/th (2022)</strong> → <strong>2.204.623.860 m³/th (2029)</strong> (kenaikan tertinggi: <strong>Jumapolo &amp; Jumantono</strong>).</li>
              <li>Ketersediaan total <strong>18,57 miliar m³</strong> terdistribusi timpang: <strong>Ngargoyoso + Jatiyoso &gt;23%</strong> (Ngargoyoso <strong>12,13%</strong>), sedangkan <strong>Colomadu hanya 1,08%</strong>.</li>
              <li>Status agregat “belum terlampaui”, namun memunculkan kerentanan struktural kecamatan padat yang bergantung pasokan hulu.</li>
            </ul>
          </div>
        </div>
        <div class="rek-box">
          <strong class="rek-title">Arah Tindak Lanjut Utama DDDTLH:</strong>
          Menetapkan target DDDTLH berbasis kecamatan, mengendalikan ketat alih fungsi lahan perbukitan, melindungi LP2B/KP2B, dan memeratakan jaringan distribusi air baku lintas kecamatan (lihat 7 rekomendasi lengkap di Bagian G).
        </div>`
    },
    {
      id: 'resiko',
      code: 'RESIKO',
      shortTitle: '2. RESIKO',
      fullTitle: 'Prakiraan Dampak & Risiko terhadap Lingkungan Hidup',
      summary: 'Pemetaan 3 bahaya bencana dan tren Indeks Risiko Bencana BNPB 2020–2024.',
      badgeClass: 'ov-code-warn',
      metrics: [
        { val: '108,03', lbl: 'Indeks Risiko 2020–2021' },
        { val: '102,77', lbl: 'Indeks Risiko 2023' },
        { val: '87,71', lbl: 'Indeks Risiko 2024' }
      ],
      html: `
        <div class="panel-subgrid">
          <div class="sub-card">
            <h4>3 Kategori Kawasan Rawan Bencana</h4>
            <ul>
              <li><strong>Gerakan tanah (tertinggi):</strong> Ngargoyoso, Tawangmangu, Jatiyoso.</li>
              <li><strong>Banjir:</strong> Jaten, Kebakkramat, Gondangrejo.</li>
              <li><strong>Puting beliung:</strong> Mojogedang, Ngargoyoso, Jumapolo, Gondangrejo, Kebakkramat, Tasikmadu.</li>
            </ul>
          </div>
          <div class="sub-card">
            <h4>Kondisi Ekosistem &amp; Kesenjangan Mitigasi</h4>
            <p>Indeks Risiko Bencana (BNPB) membaik dari <strong>108,03 (2020–2021)</strong> → <strong>102,77 (2023)</strong> → <strong>87,71 (2024)</strong>, namun masih kategori tinggi.</p>
            <p>Ekosistem rentan banjir/longsor saat musim hujan dan kekeringan saat kemarau, disertai rendahnya purifikasi air alami dan menurunnya kualitas air sungai — prakiraan risiko belum sepenuhnya masuk ke penataan ruang berbasis mitigasi.</p>
          </div>
        </div>
        <div class="rek-box">
          <strong class="rek-title">Rekomendasi Spesifik RESIKO:</strong>
          <ul>
            <li>Integrasikan peta zonasi rawan bencana ke pengendalian pemanfaatan ruang (<strong>KKPR</strong>).</li>
            <li>Perkuat sistem peringatan dini di kecamatan berisiko tinggi (<strong>Ngargoyoso, Tawangmangu, Jatiyoso</strong>).</li>
            <li>Jadikan Indeks Risiko Bencana sebagai <strong>indikator kinerja tahunan</strong>, bukan sekadar laporan akhir periode.</li>
          </ul>
        </div>`
    },
    {
      id: 'je',
      code: 'JE',
      shortTitle: '3. JE',
      fullTitle: 'Kinerja Layanan / Jasa Ekosistem',
      summary: 'Dominasi kelas jasa budaya/ruang hidup tinggi serta rendahnya jasa penyedia pangan di 3 kecamatan.',
      badgeClass: 'ov-code-green',
      metrics: [
        { val: '39.328,87 Ha', lbl: 'Kelas Tinggi (49,37%)' },
        { val: '18.519,04 Ha', lbl: 'Kelas Sedang (23,25%)' }
      ],
      html: `
        <div class="panel-subgrid">
          <div class="sub-card">
            <h4>Fungsi Budaya Tempat Tinggal &amp; Ruang Hidup</h4>
            <ul>
              <li><strong>Kelas jasa tinggi:</strong> mendominasi <strong>39.328,87 Ha (49,37% luas wilayah)</strong>.</li>
              <li><strong>Kelas jasa sedang:</strong> mencakup <strong>18.519,04 Ha (23,25% luas wilayah)</strong>.</li>
            </ul>
          </div>
          <div class="sub-card">
            <h4>Jasa Ekosistem Penyedia Pangan</h4>
            <p>Kelas <strong>rendah–sangat rendah</strong> terkonsentrasi di <strong>Tawangmangu, Ngargoyoso, dan Colomadu</strong> — persis sama dengan kecamatan defisit daya dukung pangan.</p>
            <p>Kondisi ini menegaskan keselarasan kuat antara faktor biofisik wilayah dan kinerja layanan ekosistem.</p>
          </div>
        </div>
        <div class="rek-box">
          <strong class="rek-title">Rekomendasi Spesifik Jasa Ekosistem:</strong>
          <ul>
            <li>Pertahankan fungsi jasa ekosistem tinggi melalui pembatasan alih fungsi lahan di kawasan berjasa budaya/tinggal tinggi.</li>
            <li>Laksanakan rehabilitasi lahan untuk memulihkan jasa ekosistem penyedia pangan di tiga kecamatan berkinerja rendah (Tawangmangu, Ngargoyoso, Colomadu).</li>
          </ul>
        </div>`
    },
    {
      id: 'sda',
      code: 'SDA',
      shortTitle: '4. SDA',
      fullTitle: 'Efisiensi Pemanfaatan Sumber Daya Alam',
      summary: 'Isu efisiensi energi, penurunan intensitas emisi GRK per output ekonomi, & ekonomi sirkular.',
      badgeClass: 'ov-code-teal',
      metrics: [
        { val: 'Urusan', lbl: 'Kehutanan & Konservasi SDA Hayati' },
        { val: 'Menurun', lbl: 'Tren intensitas emisi GRK per output' }
      ],
      html: `
        <div class="panel-subgrid">
          <div class="sub-card">
            <h4>Tantangan Nasional &amp; Turunan Daerah</h4>
            <p>Isu nasional menyoroti <em>“tingginya laju kehilangan dan rendahnya pemanfaatan keanekaragaman hayati yang berkelanjutan”</em> serta rendahnya efisiensi energi.</p>
            <p>Di Karanganyar diturunkan melalui <strong>Program Konservasi Sumber Daya Alam Hayati dan Ekosistemnya</strong> (urusan Kehutanan) dengan sasaran <em>“Meningkatnya kualitas pengelolaan sumberdaya alam dan lingkungan hidup”</em>.</p>
          </div>
          <div class="sub-card">
            <h4>Sinyal Efisiensi Energi &amp; Risiko Rebound</h4>
            <p>Efisiensi pemanfaatan SDA tercermin dari <strong>penurunan intensitas emisi GRK</strong> per unit output ekonomi (penggunaan energi relatif lebih efisien).</p>
            <p>Namun, <strong>total emisi berpotensi tetap naik</strong> seiring pertumbuhan aktivitas ekonomi daerah jika tidak dikendalikan per sektor.</p>
          </div>
        </div>
        <div class="rek-box">
          <strong class="rek-title">Rekomendasi Spesifik Efisiensi SDA:</strong>
          <ul>
            <li>Dorong efisiensi energi dan <strong>ekonomi sirkular</strong> pada sektor industri serta pertanian.</li>
            <li>Pastikan pemanfaatan SDA (lahan, air, hutan) tunduk pada daya dukung yang dipetakan pada muatan DDDTLH.</li>
            <li>Perkuat basis data pemanfaatan SDA agar efisiensi dapat diukur <strong>per sektor</strong>, bukan hanya agregat.</li>
          </ul>
        </div>`
    },
    {
      id: 'pi',
      code: 'PI',
      shortTitle: '5. PI',
      fullTitle: 'Tingkat Kerentanan & Kapasitas Adaptasi Perubahan Iklim',
      summary: 'Kenaikan emisi GRK kumulatif (1.575,90 → 1.911,83 ton CO₂e) dan meningkatnya cuaca ekstrem.',
      badgeClass: 'ov-code-amber',
      metrics: [
        { val: '1.575,90', lbl: 'Ton CO₂e (2020)' },
        { val: '1.911,83', lbl: 'Ton CO₂e (2023–2024)' }
      ],
      html: `
        <div class="panel-subgrid">
          <div class="sub-card">
            <h4>Tren Emisi GRK &amp; Isu Strategis</h4>
            <p>Emisi Gas Rumah Kaca (GRK) kumulatif meningkat dari <strong>1.575,90 ton CO₂e (2020)</strong> menjadi <strong>1.911,83 ton CO₂e (2023–2024)</strong>.</p>
            <p>RPJMD secara eksplisit mengangkat <strong>“Kualitas Lingkungan Hidup, Perubahan Iklim dan Kebencanaan”</strong> sebagai isu strategis utama.</p>
          </div>
          <div class="sub-card">
            <h4>Dampak Cuaca Ekstrem</h4>
            <p>Frekuensi cuaca ekstrem (hujan lebat, longsor, banjir, kekeringan) meningkat dan berdampak langsung pada <strong>pertanian, infrastruktur, dan keselamatan warga</strong>.</p>
            <p>Penataan ruang belum sepenuhnya memperhatikan mitigasi serta sistem peringatan dini masih terbatas.</p>
          </div>
        </div>
        <div class="rek-box">
          <strong class="rek-title">Rekomendasi Spesifik Perubahan Iklim:</strong>
          <ul>
            <li>Terapkan prinsip pembangunan rendah karbon (<em>low carbon development</em>) dan perluas <em>green infrastructure</em>.</li>
            <li>Lakukan rehabilitasi lahan kritis dan bangun sistem manajemen bencana berbasis masyarakat.</li>
            <li>Tetapkan <strong>penargetan tahunan yang lebih terukur</strong> dalam pelaksanaan RPJMD.</li>
          </ul>
        </div>`
    },
    {
      id: 'kehati',
      code: 'KEHATI',
      shortTitle: '6. KEHATI',
      fullTitle: 'Tingkat Ketahanan & Potensi Keanekaragaman Hayati',
      summary: 'Perlindungan hutan lindung/cagar alam kelas kemampuan lahan VI–VII dari tekanan alih fungsi.',
      badgeClass: 'ov-code-emerald',
      metrics: [
        { val: 'Kelas VI–VII', lbl: 'Area rawan berimpit konservasi' },
        { val: '3 Kec.', lbl: 'Ngargoyoso, Tawangmangu, Jatiyoso' }
      ],
      html: `
        <div class="panel-subgrid">
          <div class="sub-card">
            <h4>Sasaran &amp; Program RPJMD</h4>
            <p>Sasaran daerah: <strong>“Terlindunginya keanekaragaman hayati dan meningkatnya konservasi ekosistem lokal”</strong>.</p>
            <p>Diampu oleh <strong>Program Pengelolaan Keanekaragaman Hayati (KEHATI)</strong> dan <strong>Program Konservasi Sumber Daya Alam Hayati dan Ekosistemnya</strong>.</p>
          </div>
          <div class="sub-card">
            <h4>Tekanan Kawasan Lindung</h4>
            <p>Tantangan laju kehilangan kehati dan rendahnya pemanfaatan berkelanjutan berimpit langsung dengan tekanan alih fungsi lahan tertinggi di kawasan hutan lindung &amp; cagar alam pada <strong>kelas kemampuan lahan VI–VII</strong> (perbukitan Ngargoyoso, Tawangmangu, Jatiyoso).</p>
          </div>
        </div>
        <div class="rek-box">
          <strong class="rek-title">Rekomendasi Spesifik KEHATI:</strong>
          <ul>
            <li>Perkuat perlindungan kawasan konservasi &amp; hutan lindung yang beririsan dengan kelas kemampuan lahan VI–VII.</li>
            <li>Kembangkan insentif ekonomi hijau (<strong>ekowisata berbasis kehati</strong>) sebagai alternatif tekanan alih fungsi lahan.</li>
            <li>Susun basis data kehati daerah yang terintegrasi dengan pemantauan DDDTLH dan jasa ekosistem.</li>
          </ul>
        </div>`
    }
  ];

  const KECAMATAN_DATA = [
    { nama: 'Ngargoyoso', status: 'terlampaui', ket: 'Terlampaui · 1.116,04 Ha permukiman di lahan tidak layak · defisit pangan (2021 & 2029) · ketersediaan air 12,13% · rawan gerakan tanah & puting beliung · kelas kemampuan lahan VI–VII · JE penyedia pangan rendah–sangat rendah.' },
    { nama: 'Jatiyoso', status: 'terlampaui', ket: 'Terlampaui · 1.091,49 Ha permukiman di lahan tidak layak · bersama Ngargoyoso menyumbang >23% ketersediaan air · rawan gerakan tanah · kelas kemampuan lahan VI–VII (tekanan alih fungsi lahan).' },
    { nama: 'Tawangmangu', status: 'terlampaui', ket: 'Terlampaui · defisit pangan konsisten (2021 & 2029) · JE penyedia pangan rendah–sangat rendah · rawan gerakan tanah · kawasan konservasi/hutan lindung kelas VI–VII.' },
    { nama: 'Colomadu', status: 'terlampaui', ket: 'Terlampaui · defisit pangan konsisten (2021 & 2029) · JE penyedia pangan rendah–sangat rendah · ketersediaan air hanya 1,08% · tekanan urbanisasi dekat Kota Surakarta.' },
    { nama: 'Jaten', status: 'terlampaui', ket: 'Terlampaui (defisit lahan layak huni) · kawasan rawan banjir · masuk prioritas pemerataan distribusi air baku lintas kecamatan.' },
    { nama: 'Tasikmadu', status: 'terlampaui', ket: 'Terlampaui (defisit lahan layak huni) · kawasan rawan puting beliung · masuk prioritas pemerataan distribusi air baku lintas kecamatan.' },
    { nama: 'Jenawi', status: 'terlampaui', ket: 'Terlampaui (defisit lahan layak huni berdasarkan analisis D3TLH Kabupaten Karanganyar 2022).' },
    { nama: 'Matesih', status: 'terlampaui', ket: 'Terlampaui (defisit lahan layak huni berdasarkan analisis D3TLH Kabupaten Karanganyar 2022).' },
    { nama: 'Gondangrejo', status: 'aman', ket: 'Tidak terlampaui (daya dukung permukiman) · teridentifikasi rawan banjir dan puting beliung.' },
    { nama: 'Kebakkramat', status: 'aman', ket: 'Tidak terlampaui (daya dukung permukiman) · teridentifikasi rawan banjir dan puting beliung.' },
    { nama: 'Mojogedang', status: 'aman', ket: 'Tidak terlampaui (daya dukung permukiman) · teridentifikasi rawan puting beliung.' },
    { nama: 'Jumapolo', status: 'aman', ket: 'Tidak terlampaui (daya dukung permukiman) · kenaikan proyeksi kebutuhan air tertinggi (bersama Jumantono) · rawan puting beliung.' },
    { nama: 'Jumantono', status: 'aman', ket: 'Tidak terlampaui (daya dukung permukiman) · kenaikan proyeksi kebutuhan air tertinggi (bersama Jumapolo).' },
    { nama: 'Jatipuro', status: 'aman', ket: 'Tidak terlampaui (daya dukung permukiman berdasarkan D3TLH 2022).' },
    { nama: 'Karangpandan', status: 'aman', ket: 'Tidak terlampaui (daya dukung permukiman berdasarkan D3TLH 2022).' },
    { nama: 'Karanganyar', status: 'aman', ket: 'Tidak terlampaui (daya dukung permukiman berdasarkan D3TLH 2022).' },
    { nama: 'Kerjo', status: 'aman', ket: 'Tidak terlampaui (daya dukung permukiman berdasarkan D3TLH 2022).' }
  ];

  const NEXUS_INFO = {
    hub: '<strong>DDDTLH sebagai Simpul (Nexus):</strong> Menghubungkan persoalan air bersih, infrastruktur, pencemaran, persampahan, dan risiko bencana sekaligus — penanganannya menuntut pendekatan terintegrasi lintas sektor.',
    air: '<strong>Air Bersih &amp; Sanitasi:</strong> Berkorelasi langsung dengan ketimpangan distribusi ketersediaan air antarkecamatan (Colomadu 1,08% vs Ngargoyoso 12,13%).',
    infra: '<strong>Penyediaan Infrastruktur:</strong> Kebutuhan lahan permukiman terus meningkat (3.462 → 3.885 Ha), sementara lahan layak huni terbatas di 8 kecamatan terlampaui.',
    limbah: '<strong>Pencemaran Limbah:</strong> Limbah industri dan domestik menekan kapasitas tampung lahan &amp; air serta memperburuk status “terlampaui” di kecamatan padat.',
    sampah: '<strong>Persampahan:</strong> Pengelolaan sampah yang belum optimal mempercepat penurunan daya tampung lingkungan di daratan maupun badan air.',
    iklim: '<strong>Perubahan Iklim &amp; Risiko Bencana:</strong> Kawasan perbukitan “tidak layak huni” (Ngargoyoso, Jatiyoso) sangat rentan terhadap longsor dan erosi saat cuaca ekstrem.'
  };

  const SDG_BADGES = [
    { num: 2, name: 'Tanpa Kelaparan', color: 'var(--sdg2)', tier: 'Prioritas 2', muatan: 'DDDTLH, JE', note: 'Defisit daya dukung pangan konsisten di Tawangmangu, Ngargoyoso, dan Colomadu serta penurunan kelas jasa ekosistem penyedia pangan.' },
    { num: 6, name: 'Air Bersih & Sanitasi', color: 'var(--sdg6)', tier: 'Prioritas 2', muatan: 'DDDTLH', note: 'Distribusi ketersediaan air sangat timpang antarkecamatan (Ngargoyoso 12,13% vs Colomadu 1,08%) dengan kenaikan kebutuhan +9,44%.' },
    { num: 7, name: 'Energi Bersih', color: 'var(--sdg7)', tier: 'Pendukung', muatan: 'Efisiensi SDA', note: 'Rendahnya efisiensi energi nasional yang diturunkan ke daerah serta pemantauan intensitas emisi GRK.' },
    { num: 11, name: 'Kota Berkelanjutan', color: 'var(--sdg11)', tier: 'Dominan', muatan: 'DDDTLH, RESIKO', note: '8 kecamatan berstatus permukiman terlampaui serta target 11.5 mengurangi korban & kerugian akibat gerakan tanah, banjir, dan puting beliung.' },
    { num: 12, name: 'Produksi Bertanggung Jawab', color: 'var(--sdg12)', tier: 'Pendukung', muatan: 'Efisiensi SDA', note: 'Mendorong efisiensi produksi/konsumsi energi, ekonomi sirkular di industri & pertanian, serta data SDA per sektor.' },
    { num: 13, name: 'Penanganan Iklim', color: 'var(--sdg13)', tier: 'Dominan', muatan: 'PI, RESIKO', note: 'Kenaikan emisi GRK kumulatif (1.575,90 → 1.911,83 ton CO₂e), cuaca ekstrem, dan Indeks Risiko Bencana BNPB 2020–2024.' },
    { num: 15, name: 'Ekosistem Daratan', color: 'var(--sdg15)', tier: 'Dominan', muatan: 'JE, KEHATI', note: 'Kesehatan ekosistem penyedia pangan, Program Konservasi SDA Hayati, dan perlindungan hutan lindung/cagar alam kelas VI–VII.' }
  ];

  const SDG_MATRIX = [
    {
      muatan: '1. DDDTLH',
      sdgs: [{ n: 'SDG 2', c: 'var(--sdg2)' }, { n: 'SDG 6', c: 'var(--sdg6)' }, { n: 'SDG 11', c: 'var(--sdg11)' }],
      ket: 'Status daya dukung pangan defisit di Tawangmangu/Ngargoyoso/Colomadu menyentuh SDG 2; distribusi air timpang antarkecamatan menyentuh SDG 6; 8 kecamatan dengan permukiman “terlampaui” menyentuh target permukiman layak SDG 11.'
    },
    {
      muatan: '2. RESIKO',
      sdgs: [{ n: 'SDG 11 (11.5)', c: 'var(--sdg11)' }, { n: 'SDG 13', c: 'var(--sdg13)' }],
      ket: 'Indeks Risiko Bencana BNPB 2020–2024 dan kawasan rawan gerakan tanah/banjir/puting beliung relevan langsung dengan ketangguhan kota dan permukiman.'
    },
    {
      muatan: '3. JE (Jasa Ekosistem)',
      sdgs: [{ n: 'SDG 15', c: 'var(--sdg15)' }, { n: 'SDG 2', c: 'var(--sdg2)' }],
      ket: 'Penurunan kelas jasa ekosistem penyedia pangan menghubungkan kesehatan ekosistem darat dengan ketahanan pangan lokal.'
    },
    {
      muatan: '4. Efisiensi SDA',
      sdgs: [{ n: 'SDG 7', c: 'var(--sdg7)' }, { n: 'SDG 12', c: 'var(--sdg12)' }],
      ket: 'Rendahnya efisiensi energi nasional yang diturunkan ke daerah, serta tren intensitas emisi GRK, berkaitan dengan efisiensi produksi dan konsumsi energi.'
    },
    {
      muatan: '5. PI (Perubahan Iklim)',
      sdgs: [{ n: 'SDG 13', c: 'var(--sdg13)' }],
      ket: 'Kenaikan emisi GRK kumulatif (1.575,90 → 1.911,83 ton CO₂e) dan meningkatnya frekuensi cuaca ekstrem menjadi indikator langsung capaian SDG 13.'
    },
    {
      muatan: '6. KEHATI',
      sdgs: [{ n: 'SDG 15', c: 'var(--sdg15)' }],
      ket: 'Program Konservasi SDA Hayati dan Ekosistemnya serta tekanan alih fungsi lahan di kawasan hutan lindung/cagar alam berkaitan langsung dengan target perlindungan keanekaragaman hayati daratan.'
    }
  ];

  const REKOMENDASI_DATA = [
    { num: 1, title: 'Target DDDTLH Berbasis Kecamatan', desc: 'Menyusun target berbasis kecamatan (bukan agregat kabupaten) agar 8 kecamatan terlampaui — Colomadu, Jaten, Jatiyoso, Jenawi, Matesih, Ngargoyoso, Tasikmadu, Tawangmangu — memperoleh prioritas anggaran proporsional.', tag: 'Prioritas Spasial' },
    { num: 2, title: 'Pengendalian Ketat Alih Fungsi Lahan Perbukitan', desc: 'Memperketat pengendalian di Ngargoyoso dan Jatiyoso melalui insentif-disinsentif tata ruang dan pengawasan izin pemanfaatan ruang karena kawasan tersebut berfungsi sebagai resapan air.', tag: 'Tata Ruang & Resapan' },
    { num: 3, title: 'Proteksi LP2B/KP2B & Diversifikasi Pangan', desc: 'Melindungi lahan pertanian pangan berkelanjutan secara konsisten di Tawangmangu, Ngargoyoso, dan Colomadu disertai diversifikasi sumber pangan lokal.', tag: 'Ketahanan Pangan' },
    { num: 4, title: 'Pemerataan Infrastruktur Air Lintas Kecamatan', desc: 'Membangun jaringan distribusi air baku dari wilayah surplus (Ngargoyoso, Jatiyoso) menuju kecamatan berketersediaan rendah (Colomadu, Jaten, Tasikmadu).', tag: 'Air Bersih' },
    { num: 5, title: 'Pengelolaan Sampah & Limbah Berbasis Sumber', desc: 'Mempercepat bank sampah desa, teknologi RDF, dan IPAL komunal guna langsung menekan beban pencemaran terhadap daya tampung lahan serta air.', tag: 'Sanitasi & Limbah' },
    { num: 6, title: 'Penguatan Kapasitas Kelembagaan Lingkungan Hidup', desc: 'Menambah sarana, prasarana, dan personel pengelola lingkungan di tingkat kabupaten dan kecamatan agar implementasi KLHS tidak berhenti di atas kertas.', tag: 'Tata Kelola' },
    { num: 7, title: 'Integrasi Indikator DDDTLH ke Monev RPJMD', desc: 'Memasukkan indikator DDDTLH ke sistem monitoring-evaluasi RPJMD sehingga capaiannya dipantau tahunan dan dievaluasi pada setiap siklus RKPD, bukan hanya akhir periode.', tag: 'Akuntabilitas Tahunan' }
  ];

  /* ------------------------------------------------------------------------
     2. RENDER SECTION A (OVERVIEW), SECTION B (TABS/ACCORDION), & SWITCHER
     ------------------------------------------------------------------------ */
  const overviewGrid = document.getElementById('overview-grid');
  const tablist = document.getElementById('muatan-tablist');
  const panelsWrap = document.getElementById('muatan-panels');

  function activateMuatan(id, shouldScroll = false) {
    // Update tab desktop
    tablist.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.dataset.id === id;
      btn.setAttribute('aria-selected', String(active));
      btn.tabIndex = active ? 0 : -1;
    });
    // Update accordion & panels
    panelsWrap.querySelectorAll('.accordion-trigger').forEach((trig) => {
      trig.setAttribute('aria-expanded', String(trig.dataset.id === id));
    });
    panelsWrap.querySelectorAll('.muatan-panel').forEach((panel) => {
      panel.hidden = panel.dataset.id !== id;
    });
    if (shouldScroll) {
      const target = document.getElementById('detail-muatan');
      if (target) target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  }

  MUATAN_DATA.forEach((item, idx) => {
    // Card Overview
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'glass-card overview-card reveal';
    card.style.setProperty('--reveal-delay', `${idx * 65}ms`);
    card.innerHTML = `
      <div class="ov-top">
        <div class="ov-icon" aria-hidden="true">${ICONS[item.id]}</div>
        <span class="ov-code ${item.badgeClass}">${item.code}</span>
      </div>
      <h3>${item.fullTitle}</h3>
      <p>${item.summary}</p>
      <span class="ov-cta">Lihat detail ↓</span>
    `;
    card.addEventListener('click', () => activateMuatan(item.id, true));
    overviewGrid.appendChild(card);

    // Tab Button Desktop
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.role = 'tab';
    tab.className = 'tab-btn';
    tab.id = `tab-${item.id}`;
    tab.dataset.id = item.id;
    tab.setAttribute('aria-controls', `panel-${item.id}`);
    tab.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    tab.tabIndex = idx === 0 ? 0 : -1;
    tab.textContent = item.shortTitle;
    tab.addEventListener('click', () => activateMuatan(item.id, false));
    tablist.appendChild(tab);

    // Accordion trigger (mobile)
    const acc = document.createElement('button');
    acc.type = 'button';
    acc.className = 'accordion-trigger';
    acc.dataset.id = item.id;
    acc.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
    acc.setAttribute('aria-controls', `panel-${item.id}`);
    acc.innerHTML = `<span>${item.shortTitle} — ${item.code}</span><span aria-hidden="true">▾</span>`;
    acc.addEventListener('click', () => activateMuatan(item.id, false));
    panelsWrap.appendChild(acc);

    // Panel Konten
    const panel = document.createElement('div');
    panel.className = 'muatan-panel';
    panel.id = `panel-${item.id}`;
    panel.dataset.id = item.id;
    panel.role = 'tabpanel';
    panel.setAttribute('aria-labelledby', `tab-${item.id}`);
    panel.hidden = idx !== 0;

    const metricsHtml = item.metrics
      .map((m) => `<div class="metric-pill"><span class="m-val">${m.val}</span><span class="m-lbl">${m.lbl}</span></div>`)
      .join('');

    panel.innerHTML = `
      <div class="panel-hero">
        <h3>${item.fullTitle}</h3>
        <span class="ov-code ${item.badgeClass}">${item.code}</span>
      </div>
      <div class="metric-strip">${metricsHtml}</div>
      ${item.html}
    `;
    panelsWrap.appendChild(panel);
  });

  // Navigasi keyboard pada Tab Bar
  tablist.addEventListener('keydown', (e) => {
    const tabs = [...tablist.querySelectorAll('.tab-btn')];
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    let next = current;
    if (e.key === 'ArrowRight') next = (current + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    else return;
    e.preventDefault();
    tabs[next].focus();
    activateMuatan(tabs[next].dataset.id, false);
  });

  // Anchor dari Navbar ke Tab Tertentu
  document.querySelectorAll('[data-tab-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      activateMuatan(link.dataset.tabJump, false);
    });
  });

  /* ------------------------------------------------------------------------
     3. TOOLTIP MENGAMBANG (SHARED)
     ------------------------------------------------------------------------ */
  const tooltip = document.getElementById('floating-tooltip');

  function showTooltip(text, x, y) {
    tooltip.textContent = text;
    tooltip.hidden = false;
    const rect = tooltip.getBoundingClientRect();
    let left = x + 14;
    let top = y + 14;
    if (left + rect.width > window.innerWidth - 12) left = window.innerWidth - rect.width - 12;
    if (top + rect.height > window.innerHeight - 12) top = y - rect.height - 12;
    tooltip.style.left = `${Math.max(10, left)}px`;
    tooltip.style.top = `${Math.max(10, top)}px`;
  }
  function hideTooltip() {
    tooltip.hidden = true;
  }

  /* ------------------------------------------------------------------------
     4. SECTION C — PETA & 17 KECAMATAN INTERAKTIF + MODAL ZOOM
     ------------------------------------------------------------------------ */
  const kecGrid = document.getElementById('kecamatan-grid');
  const kecDetail = document.getElementById('kec-detail-box');
  const mapImg = document.getElementById('map-img');
  const mapFallback = document.getElementById('map-fallback');

  if (mapImg) {
    mapImg.addEventListener('error', () => {
      mapImg.hidden = true;
      mapFallback.hidden = false;
    });
  }

  function renderKecamatanDetail(k) {
    const statusLabel = k.status === 'terlampaui' ? 'Terlampaui' : 'Tidak Terlampaui';
    const chipCls = k.status === 'terlampaui' ? 'chip-warn' : 'chip-ok';
    kecDetail.innerHTML = `
      <div class="kec-detail-title">
        <strong>Kecamatan ${k.nama}</strong>
        <span class="${chipCls}">${statusLabel}</span>
      </div>
      <p>${k.ket}</p>
    `;
  }

  KECAMATAN_DATA.forEach((k) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `kec-btn ${k.status}`;
    btn.dataset.status = k.status;
    btn.textContent = k.nama;
    btn.setAttribute('aria-label', `${k.nama}: ${k.ket}`);

    btn.addEventListener('mouseenter', (e) => showTooltip(`${k.nama} — ${k.ket}`, e.clientX, e.clientY));
    btn.addEventListener('mousemove', (e) => showTooltip(`${k.nama} — ${k.ket}`, e.clientX, e.clientY));
    btn.addEventListener('mouseleave', hideTooltip);
    btn.addEventListener('blur', hideTooltip);
    btn.addEventListener('click', () => {
      kecGrid.querySelectorAll('.kec-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      renderKecamatanDetail(k);
    });
    kecGrid.appendChild(btn);
  });

  // Filter toggle semua / terlampaui / tidak terlampaui
  document.querySelectorAll('.filter-btn').forEach((fBtn) => {
    fBtn.addEventListener('click', () => {
      const mode = fBtn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) => {
        const active = b === fBtn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      let visibleCount = 0;
      kecGrid.querySelectorAll('.kec-btn').forEach((kb) => {
        const match = mode === 'semua' || kb.dataset.status === mode;
        kb.classList.toggle('hidden-item', !match);
        if (match) visibleCount += 1;
      });
      document.getElementById('count-all').textContent = visibleCount;
    });
  });

  // Modal Zoom Peta
  const modal = document.getElementById('map-modal');
  const openModalBtn = document.getElementById('btn-zoom-map');
  const closeModalBtn = document.getElementById('btn-close-modal');
  const modalBackdrop = document.getElementById('map-modal-backdrop');

  function toggleModal(open) {
    modal.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeModalBtn.focus();
  }
  openModalBtn?.addEventListener('click', () => toggleModal(true));
  closeModalBtn?.addEventListener('click', () => toggleModal(false));
  modalBackdrop?.addEventListener('click', () => toggleModal(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) toggleModal(false);
  });

  /* ------------------------------------------------------------------------
     5. SECTION E — NEXUS LINTAS MUATAN
     ------------------------------------------------------------------------ */
  const nexusInfo = document.getElementById('nexus-info');
  document.querySelectorAll('.nexus-node, #nexus-hub').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nexus-node').forEach((n) => n.classList.remove('active'));
      if (btn.classList.contains('nexus-node')) btn.classList.add('active');
      nexusInfo.innerHTML = NEXUS_INFO[btn.dataset.node] || NEXUS_INFO.hub;
    });
  });

  /* ------------------------------------------------------------------------
     6. SECTION F — SDGs BADGES & MATRIKS
     ------------------------------------------------------------------------ */
  const sdgGrid = document.getElementById('sdg-badges-grid');
  const sdgInspector = document.getElementById('sdg-inspector');
  const sdgTableBody = document.getElementById('sdg-table-body');

  function renderSdgDetail(s) {
    sdgInspector.innerHTML = `
      <strong style="font-family:var(--font-display);font-size:1.05rem;">SDG ${s.num}: ${s.name}</strong>
      <span class="sdg-pill-mini" style="background:${s.color};margin-left:8px;">${s.tier}</span>
      <span class="chip-info" style="margin-left:4px;">Muatan: ${s.muatan}</span>
      <p style="margin-top:6px;">${s.note}</p>
    `;
  }

  SDG_BADGES.forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sdg-orb-btn';
    b.style.setProperty('--sdg-color', s.color);
    b.setAttribute('aria-label', `SDG ${s.num} ${s.name}: ${s.note}`);
    b.innerHTML = `
      <span class="sdg-num">${s.num}</span>
      <span class="sdg-name">${s.name}</span>
      <span class="sdg-tier-dot">${s.tier}</span>
    `;
    b.addEventListener('mouseenter', (e) => showTooltip(`SDG ${s.num} (${s.name}) — ${s.note}`, e.clientX, e.clientY));
    b.addEventListener('mousemove', (e) => showTooltip(`SDG ${s.num} (${s.name}) — ${s.note}`, e.clientX, e.clientY));
    b.addEventListener('mouseleave', hideTooltip);
    b.addEventListener('click', () => {
      sdgGrid.querySelectorAll('.sdg-orb-btn').forEach((el) => el.classList.remove('active'));
      b.classList.add('active');
      renderSdgDetail(s);
    });
    sdgGrid.appendChild(b);
  });

  SDG_MATRIX.forEach((row) => {
    const tr = document.createElement('tr');
    const pills = row.sdgs
      .map((p) => `<span class="sdg-pill-mini" style="background:${p.c};">${p.n}</span>`)
      .join('');
    tr.innerHTML = `<td><strong>${row.muatan}</strong></td><td>${pills}</td><td>${row.ket}</td>`;
    sdgTableBody.appendChild(tr);
  });

  /* ------------------------------------------------------------------------
     7. SECTION G — 7 REKOMENDASI PRIORITAS
     ------------------------------------------------------------------------ */
  const recsGrid = document.getElementById('recs-grid');
  REKOMENDASI_DATA.forEach((r, idx) => {
    const card = document.createElement('article');
    card.className = 'glass-card rec-card reveal';
    card.style.setProperty('--reveal-delay', `${idx * 55}ms`);
    card.innerHTML = `
      <div class="rec-num-orb" aria-hidden="true">${r.num}</div>
      <div class="rec-content">
        <h3>${r.title}</h3>
        <p>${r.desc}</p>
        <span class="rec-tag">${r.tag}</span>
      </div>
    `;
    recsGrid.appendChild(card);
  });

  /* ------------------------------------------------------------------------
     8. INTERSECTION OBSERVER (REVEAL & ANIMASI GRAFIK)
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Animate bars inside visible card
          entry.target.querySelectorAll('.bar-fill').forEach((bar) => {
            bar.style.width = `${bar.dataset.width}%`;
          });
          // Animate SVG line/bars
          entry.target.querySelectorAll('.svg-chart-wrap').forEach((wrap) => {
            wrap.classList.add('animated');
          });
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll('.reveal').forEach((el) => {
    if (prefersReduced) {
      el.classList.add('visible');
      el.querySelectorAll('.bar-fill').forEach((bar) => { bar.style.width = `${bar.dataset.width}%`; });
      el.querySelectorAll('.svg-chart-wrap').forEach((w) => w.classList.add('animated'));
    } else {
      revealObserver.observe(el);
    }
  });

  /* ------------------------------------------------------------------------
     9. NAVBAR MOBILE, PROGRESS BAR, ACTIVE LINK, PARALLAX, & BACK-TO-TOP
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const progressFill = document.getElementById('scroll-progress-fill');
  const backToTop = document.getElementById('back-to-top');
  const cloudsLayer = document.getElementById('clouds-layer');
  const grassHorizon = document.getElementById('grass-horizon');

  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const sections = [...document.querySelectorAll('section[id]')];
  const anchorLinks = [...navLinks.querySelectorAll('a')];

  function onScroll() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    progressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    backToTop.classList.toggle('show', window.scrollY > 460);

    // Parallax ringan awan & rumput
    if (!prefersReduced) {
      cloudsLayer.style.transform = `translateY(${window.scrollY * -0.05}px)`;
      grassHorizon.style.transform = `translateY(${Math.min(40, window.scrollY * 0.015)}px)`;
    }

    // Active nav highlight
    let currentId = '';
    sections.forEach((sec) => {
      if (window.scrollY + 140 >= sec.offsetTop) currentId = sec.id;
    });
    anchorLinks.forEach((a) => {
      const href = a.getAttribute('href');
      a.classList.toggle('active', href === `#${currentId}` && !a.dataset.tabJump);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });

  /* ------------------------------------------------------------------------
     10. BUBBLE SPAWNER (RINGAN, 60FPS)
     ------------------------------------------------------------------------ */
  const bubblesLayer = document.getElementById('bubbles-layer');
  if (!prefersReduced && bubblesLayer) {
    const totalBubbles = window.innerWidth < 600 ? 10 : 18;
    for (let i = 0; i < totalBubbles; i++) {
      const b = document.createElement('span');
      const size = Math.round(14 + Math.random() * 44);
      b.className = 'bubble';
      b.style.width = `${size}px`;
      b.style.height = `${size}px`;
      b.style.left = `${Math.random() * 98}%`;
      b.style.setProperty('--dur', `${12 + Math.random() * 14}s`);
      b.style.setProperty('--delay', `${-Math.random() * 20}s`);
      b.style.setProperty('--sway', `${(Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 24)}px`);
      bubblesLayer.appendChild(b);
    }
  }
})();
