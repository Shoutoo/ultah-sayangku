# PRD: Website Ulang Tahun ke-20 — "Perjalanan Kita Ketemu"

Versi 1.0 · Jenis: web statis interaktif (1 halaman, mobile-first) · Penerima: pacar tercinta 💖

## 1. Ringkasan

Website hadiah ulang tahun ke-20 berbentuk cerita interaktif. Pengunjung (pacar) menekan tombol demi tombol untuk menelusuri perjalanan kita dari awal ketemu saat KKN di Desa Sambirejo, sampai makin dekat setelah KKN, lalu ditutup dengan ucapan yang tulus, permintaan maaf karena tidak bisa datang ke Solo, dan bunga virtual di tombol terakhir. Ada lagu pengiring, animasi lucu, dan nuansa pink cerah.

## 2. Tujuan

- Bikin dia senyum, ketawa, dan terharu dalam sekitar 2–3 menit.
- Menyampaikan ucapan yang dalam tapi hangat, sekaligus minta maaf karena tidak bisa hadir di Solo.
- Mengemas ucapan sebagai kenangan perjalanan kita, bukan sekadar teks ucapan.
- Terasa personal: foto asli, bahasa kita, dan sapaan khas "pacar gondrongmu".

## 3. Non-Tujuan

- Tidak ada login, database, atau backend.
- Tidak ada fitur komentar atau share ke publik.
- Tidak menggantikan kado asli (bunga asli sudah dari ibuk).

## 4. Pengguna & Konteks

- Pengguna utama: pacar, yang membuka link di HP (kemungkinan besar lewat WhatsApp).
- Pembuat: kamu, yang mengisi foto, lagu, dan nama panggilan.
- Konteks emosi: dia ulang tahun ke-20, kamu tidak bisa datang ke Solo. Websitenya harus terasa seperti pelukan jarak jauh, bukan permintaan maaf yang berat.

## 5. Alur Cerita (Scene Flow)

Setiap scene punya 1 tombol besar untuk lanjut. Transisi antar scene pakai animasi halus (fade + slide, atau confetti kecil).

### Scene 0 — Pembuka

- Layar pink cerah dengan balon, confetti, dan kue ulang tahun beranimasi (lilin berkedip).
- Teks utama: **"Selamat ulang tahun dari pacar gondrongmu, sayang 🎂"**
- Tombol: **"Buka kejutannya 💌"** (tombol ini juga memulai lagu, karena browser memblokir autoplay).

### Scene 1 — Awal Ketemu

- Judul: **"Semuanya berawal dari KKN di Desa Sambirejo 🌾"**
- Visual: foto KKN (disediakan kamu) dalam bingkai polaroid yang "jatuh" masuk layar, dengan stiker lucu (bunga, bintang) di sekitarnya.
- Teks pendek: kalimat singkat bernada lucu tentang pertemuan pertama (isi bagian placeholder di Bagian 6).
- Tombol: **"Terus gimana? 👀"**

### Scene 2 — Hari-hari KKN

- Judul: **"Hari demi hari di KKN..."**
- Visual: 1–3 foto KKN lagi, muncul bergantian seperti slideshow polaroid. Ada animasi hati kecil yang naik.
- Tombol: **"Lanjut 🥰"**

### Scene 3 — Setelah KKN, Makin Dekat

- Judul: **"KKN-nya selesai, tapi kita malah makin dekat 💞"**
- Visual: timeline vertikal kecil dengan titik-titik pink (KKN → mulai dekat → jadian), tiap titik muncul saat di-scroll atau di-tap. Foto opsional.
- Tombol: **"Lihat yang lucu-lucu dulu 📸"**

### Scene 3B — Galeri Foto Lucu

- Judul: **"Sedikit koleksi momen lucu kita 📸"**
- Visual: galeri 4–8 foto dalam bingkai polaroid pink, ditempel di papan gabus pink dengan stiker (hati, bintang, pita). Tiap foto bisa di-tap untuk membesar dengan efek memantul, plus caption lucu pendek.
- Seluruh dekorasi (bingkai, stiker, latar) dalam gradasi pink.
- Tombol: **"Ada yang mau aku bilang..."**

### Scene 4 — Ucapan Inti

- Tampilan seperti kartu surat atau chat, teks muncul perlahan (efek mengetik atau paragraf yang fade-in satu per satu).
- Isi: permintaan maaf, doa, pesan kepala dua, candaan ego, dan I love you (draft ada di Bagian 6).
- Tombol: **"Satu lagi buat kamu 🌷"**

### Scene 5 — Penutup: Bunga Virtual

- Tombol terakhir memicu animasi bunga mekar satu per satu (tulip, mawar, daisy dalam nuansa pink) hingga membentuk buket besar.
- Di bawah buket muncul teks: **"Ini bunga virtual dari aku, sayang 🌸 Yang asli udah dari ibuk tadi."**
- Tambahan: confetti kelopak jatuh pelan, dan tombol kecil **"Ulangi dari awal ↺"**.

## 6. Draf Copywriting

Silakan diedit biar sesuai gaya bicaramu. Panggilan dia di seluruh ucapan: **sayangg**.

### Teks Scene 1–3 (placeholder, isi dengan cerita asli kalian)

- Scene 1: "Awalnya cuma teman satu KKN. Aku nggak nyangka, dari desa kecil itu aku ketemu orang yang bakal sepenting ini."
- Scene 2: "Dari kerja bareng, ketawa bareng, sampai capek bareng. Pelan-pelan, aku sadar aku selalu cari kamu."
- Scene 3: "Habis KKN, harusnya kita pisah jalan. Tapi ternyata kita malah makin sering ngobrol, dan makin susah dipisahin."

### Teks Scene 4 — Ucapan Inti

> Selamat ulang tahun yang ke-20, sayangg 🤍
>
> Pertama-tama, aku minta maaf ya, aku nggak bisa datang ke Solo hari ini. Aku tahu itu nggak enak, dan aku juga pengen banget ada di sana, lihat kamu tiup lilin. Tapi aku mau kamu tahu, walaupun badanku nggak di sana, hatiku ada di samping kamu.
>
> Di umur 20 ini, doaku sederhana: semoga kamu sehat selalu. Sehat badannya, sehat hatinya, sehat pikirannya. Karena sebanyak apa pun yang kamu kejar nanti, kamu tetap yang paling penting buat aku.
>
> Sekarang kamu sudah kepala dua. Ke depannya pasti bakal ada banyak cobaan yang datang. Tapi tetap semangat ya. Kamu lebih kuat dari yang kamu kira, dan kamu nggak pernah sendirian ngadepinnya.
>
> Terus, sedikit candaan nih... kalau egonya diturunin dikit ya, ndeng 😆 Aku juga bakal belajar ngelakuin hal yang sama. Biar kita sama-sama dewasa, tumbuh bareng.
>
> Terima kasih sudah jadi bagian dari perjalananku, dari desa kecil itu sampai sekarang.
>
> I love you, sayangkuuu 💖
>
> — Pacar gondrongmu

## 7. Desain Visual

- **Palet warna** (cerah, dominan pink):
  - Pink utama: `#FF6FA8`
  - Pink lembut: `#FFD1E3`
  - Pink latar: `#FFF0F6`
  - Aksen: kuning cerah `#FFD93D`, putih, sedikit lavender `#C9A7FF`
  - Teks: `#5A2A41` (gelap hangat, bukan hitam murni)
- **Tipografi**: judul pakai font playful/rounded (misal Baloo 2, Fredoka, atau Pacifico untuk aksen); teks isi pakai font bulat yang mudah dibaca (misal Nunito, Quicksand).
- **Gaya**: kartu bersudut membulat, bayangan lembut, stiker lucu, bingkai polaroid, ilustrasi flat sederhana.
- **Mood**: ceria, manis, tidak norak, dan tetap terasa tulus di Scene 4.

## 8. Animasi & Interaksi

- Tombol berdenyut halus (pulse) dan memantul (bounce) saat ditekan, dengan efek hati kecil keluar.
- Transisi antar scene: fade + slide, durasi sekitar 500–700 ms.
- Latar: balon dan hati melayang pelan, kelopak jatuh.
- Scene 0: confetti meledak saat halaman terbuka, kue dengan lilin berkedip.
- Scene 1–2: foto polaroid masuk dengan efek jatuh dan sedikit miring.
- Scene 3: titik timeline muncul berurutan.
- Scene 4: teks muncul per paragraf dengan jeda, supaya terasa seperti dibacakan.
- Scene 5: bunga tumbuh dari bawah, mekar satu per satu, lalu kelopak jatuh.
- Hormati `prefers-reduced-motion`: kurangi animasi berat kalau perangkat memintanya.

## 9. Musik

- Satu lagu favorit atau lagu yang punya makna buat kalian (file `.mp3`, disediakan kamu). Vibe lagu: warm, hangat, dan lembut (akustik atau pop romantis tempo pelan–sedang). Judul final menyusul.
- Mulai diputar saat tombol pertama ditekan.
- Tombol mute/unmute melayang di pojok kanan atas.
- Volume awal sedang, dengan fade-in 2 detik.
- Catatan: pakai lagu yang boleh dipakai secara pribadi, karena website hanya untuk dibagikan ke dia lewat link privat.

## 10. Kebutuhan Aset (dari kamu)

- [ ] Nama atau panggilan dia
- [ ] Foto KKN (3–6 foto: awal ketemu, momen KKN, setelah dekat) dan 4–8 foto lucu buat galeri
- [ ] File lagu `.mp3`
- [ ] Cerita singkat atau detail lucu dari KKN buat bumbu teks Scene 1–3
- [ ] Tanggal jadian dan tanggal ulang tahun (kalau mau ditampilkan)

## 11. Spesifikasi Teknis

- Stack: HTML + CSS + JavaScript murni (satu folder), atau Vite + React kalau mau lebih rapi. Animasi pakai CSS animation dan GSAP atau Framer Motion untuk bagian kompleks (bunga mekar).
- Aset foto: dikompres ke WebP, lebar maksimal 1080 px.
- Hosting: Vercel, Netlify, atau GitHub Pages (gratis), dengan link yang tidak mudah ditebak. Opsional: password kecil atau tidak diindeks mesin pencari (`noindex`).
- Mobile-first: dioptimalkan untuk layar HP 360–430 px, orientasi portrait, tetap rapi di desktop.
- Performa: halaman termuat di bawah 3 detik di koneksi 4G, total aset sebisa mungkin di bawah 8 MB.
- Kompatibilitas: Chrome dan Safari (iOS & Android) versi terbaru.

## 12. Kriteria Penerimaan

- [ ] Scene 0 sampai 5 berjalan berurutan dan hanya maju lewat tombol.
- [ ] Teks pembuka persis: "Selamat ulang tahun dari pacar gondrongmu, sayang".
- [ ] Foto KKN tampil dan tidak pecah di HP.
- [ ] Lagu mulai saat tombol pertama ditekan, dan bisa di-mute.
- [ ] Ucapan di Scene 4 memuat: permintaan maaf tidak bisa ke Solo, doa sehat, pesan kepala dua dan tetap semangat, candaan soal ego, dan I love you.
- [ ] Tombol terakhir memunculkan bunga dan teks "Ini bunga virtual dari aku, sayang... yang asli udah dari ibuk tadi".
- [ ] Warna dominan pink dan cerah di semua scene.
- [ ] Tidak ada error di console, dan semua animasi berjalan mulus di HP kelas menengah.

## 13. Rencana Pengerjaan

1. Kumpulkan aset (foto, lagu, nama, cerita).
2. Finalisasi copywriting.
3. Bangun kerangka scene dan navigasi tombol.
4. Tambahkan desain, musik, dan animasi.
5. Uji di HP (iOS dan Android), perbaiki.
6. Deploy dan kirim link ke dia di waktu yang pas, misalnya tepat tengah malam atau saat dia lagi ngumpul sama keluarga.

## 14. Keputusan & Pertanyaan Terbuka

- Lagu: nuansa warm sudah diputuskan, judul final masih perlu dipilih.
- Panggilan: "sayangg" di seluruh ucapan, dan "ndeng" dipakai di bagian candaan ego.
- Galeri foto lucu: sudah masuk sebagai Scene 3B, semua bernuansa pink.
- Link mau dikunci password atau cukup link rahasia?
