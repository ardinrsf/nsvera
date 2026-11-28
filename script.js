/* =====================================================
   NASYVERA LABEL — script.js
   Konfigurasi (nomor WA, harga, FAQ, portofolio) ada di blok CONFIG.
   ===================================================== */
'use strict';

/* ============ CONFIG: edit blok ini untuk mengubah isi website ============ */
const WHATSAPP_NUMBER = "6287741717098";
const STUDIO = "NASYVERA LABEL";
/* Lokasi peta: ganti dengan alamat lengkap studio atau nama tempat di Google Maps */
const MAP_QUERY = "Nasyvera.id, -7.8528568, 110.3818977";
const IMG = {
  "batik": "images/p1.jpeg",
  "gamis": "images/p.jpeg",
  "kebaya": "images/kebaya modern.jpeg",
  "n1": "images/p3.jpeg",
  "n10": "images/p4.jpeg",
  "n11": "images/p5.jpeg",
  "n12": "images/p8.jpeg",
  "n2": "images/p10.jpeg",
  "n3": "images/cuople hitam putih.jpeg",
  "n4": "images/kemeja hitam.jpeg",
  "n5": "images/gamis biru.jpeg",
  "n6": "images/gamis biru muda.jpeg",
  "n7": "images/p6.jpeg",
  "n8": "images/kebaya.jpeg",
  "n9": "images/p7.jpeg",
  "outer": "images/p9.jpeg",
  "pinafore": "images/pina1.jpeg",
  "pinafore2": "images/pina2.jpeg"
};
const NAV = [["Beranda", "#atas"], ["Tentang Kami", "#tentang-saya"],["Keunggulan", "#keunggulan"], ["Layanan Custom", "#layanan"], ["Koleksi", "#portfolio"], ["Kontak", "#kontak"]];
const CATEGORIES = ["Gamis", "Kebaya", "Outer brokat", "Dress / busana formal", "Kemeja batik pria", "Busana pria formal", "Baju couple", "Busana acara khusus"];

/* Layanan. "prices" = daftar [nama, range harga]. Harga hanya CONTOH ESTIMASI — silakan edit. */
const SERVICES = [
  {
    icon: "I", title: "Busana Wanita Custom", desc: "Rancangan siluet feminin untuk pesta, kantor, dan harian.", cat: "Gamis",
    prices: [["Dress Custom", "Rp250.000 – Rp750.000"], ["Gamis Custom", "Rp300.000 – Rp850.000"], ["Kebaya Custom", "Rp400.000 – Rp1.200.000"], ["Outer Brokat Custom", "Rp350.000 – Rp950.000"], ["Busana Formal Custom", "Rp350.000 – Rp1.000.000"]]
  },
  {
    icon: "II", title: "Busana Pria Custom", desc: "Kemeja dan setelan pria dengan potongan rapi dan nyaman dipakai.", cat: "Kemeja batik pria",
    prices: [["Kemeja Batik Custom", "Rp150.000 – Rp450.000"], ["Kemeja Formal Custom", "Rp150.000 – Rp400.000"], ["Baju Couple Custom", "Rp350.000 – Rp1.000.000"], ["Busana Acara Khusus", "Rp300.000 – Rp900.000"]]
  },
  { icon: "III", title: "Konsultasi Desain", items: ["Diskusi model", "Pilih bahan dan warna", "Atur detail pakaian", "Desain personal"] },
  { icon: "IV", title: "Pengukuran & Fitting", items: ["Ukur badan", "Penyesuaian ukuran", "Konsultasi fitting", "Ukuran khusus"] },
  { icon: "V", title: "Portofolio Jahitan", items: ["Hasil jahit sebelumnya", "Tampak depan & belakang", "Detail bahan", "Detail jahitan"] },
  { icon: "VI", title: "Revisi Jahitan", badge: "Hingga 3× revisi", desc: "Hasil belum pas? Kami sesuaikan sampai nyaman dipakai.", items: ["Penyesuaian ukuran setelah fitting", "Perbaikan detail jahitan", "Revisi hingga 3 kali", "Ketentuan dikonfirmasi saat konsultasi"] }
];
const ICONS = { "pen": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20l4-1 11-11-3-3L5 16l-1 4z\"/><path d=\"M14 6l3 3\"/></svg>", "award": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"5\"/><path d=\"M9 13.5L8 21l4-2 4 2-1-7.5\"/><path d=\"M10 9l1.5 1.5L14 8\"/></svg>", "fit": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 19L19 5M5 19h5M5 19v-5M19 5h-5M19 5v5\"/></svg>", "chat": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 5h16v11H9l-5 4V5z\"/></svg>", "tape": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 8h18v8H3z\"/><path d=\"M7 8v3M11 8v4M15 8v3M19 8v4\"/></svg>", "hanger": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 7a2 2 0 1 0-2-2\"/><path d=\"M12 7v2L3 16h18l-9-7z\"/></svg>", "ok": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12l3 3 5-6\"/></svg>" };
const STEPS = [
  ["Konsultasi", "Ceritakan acara, selera, dan referensi modelmu.", "chat"],
  ["Pengukuran", "Ukur langsung di studio atau panduan ukur dari jarak jauh.", "tape"],
  ["Fitting", "Dicoba, disesuaikan, lalu dirapikan.", "hanger"],
  ["Selesai", "Pakaian siap dipakai tepat untuk harimu.", "ok"]
];
const PORTFOLIO = [
  ["gamis", "Wanita", "Gamis Hitam, Outer Brokat & Belt Batik", "Kemeja hitam, outer brokat tile, rok A-line, belt dari motif kemeja batik pria."], 
  ["outer", "Outer & Kebaya", "Outer Brokat Mauve", "Outer panjang bordir bunga dengan list renda dan tali pinggang samping."], 
  ["pinafore", "Wanita", "Set Pinafore Cokelat", "Rompi bordir dengan rok asimetris dan kemeja putih lengan balon."], 
  ["pinafore2", "Wanita", "Set Pinafore Cokelat, Versi Celana", "Model yang sama dengan bawahan berbeda, bukti detail bisa diubah."], 
  ["kebaya", "Outer & Kebaya", "Kebaya Modern Satin & Renda", "Blazer satin dengan renda eyelash, tali depan, dan rok pensil renda."], 
  ["batik", "Pria", "Kemeja Batik Pria", "Kemeja batik motif flora biru dengan potongan rapi."], 
  ["n1", "Wanita", "Gamis Wrap Motif Floral", "Potongan wrap dengan tali pinggang samping dan lengan balon."], 
  ["n2", "Wanita", "Tunik Kemeja Hijau Sage", "Tunik panjang kancing depan dengan hem melengkung."], 
  ["n3", "Couple", "Couple Batik Hitam Putih", "Kemeja pria dan set blus rok dengan obi batik senada."], 
  ["n4", "Pria", "Kemeja Batik Hitam", "Batik motif klasik dengan nuansa emas dan cokelat."], 
  ["n5", "Wanita", "Gamis Tiered Navy", "Gamis berlapis dengan lengan balon dan potongan feminin."], 
  ["n6", "Wanita", "Gamis Bordir Biru Abu", "Gamis resleting depan dengan lengan lebar dan bordir halus."], 
  ["n7", "Busana Pesta", "Gaun Pesta Satin & Tulle", "Satin, renda navy, dan tulle dengan detail payet dan lengan berlapis."], 
  ["n8", "Outer & Kebaya", "Kebaya Putih Payet & Rok Batik", "Outer tulle bertabur payet dengan obi dan rok batik hitam putih."], 
  ["n9", "Couple", "Couple Batik Biru Geometris", "Kemeja pria dan outer wanita dengan motif geometris senada."], 
  ["n10", "Wanita", "Blus Hijau Zaitun", "Blus kancing depan dengan lipit pinggang dan lengan balon."], 
  ["n11", "Wanita", "Blus Mauve Kerah Kontras", "Blus dengan kerah dan manset kontras serta kancing kristal."], 
  ["n12", "Busana Pesta", "Gamis Brokat Rose", "Outer renda panjang dengan inner satin."]].map(([img, cat, title, desc]) => ({ img, cat, title, desc }));
const WHY = [
  ["Desain Personal", "Busana dibuat sesuai karakter, kebutuhan, dan preferensi pelanggan.", "pen"],
  ["Kualitas Premium", "Menggunakan material pilihan dengan pengerjaan yang teliti.", "award"],
  ["Pas Sempurna", "Setiap pakaian disesuaikan dengan ukuran dan bentuk tubuh pelanggan.", "fit"]
];
const FAQ = [
  ["Bagaimana cara memesan pakaian custom?", "Isi form di halaman ini atau chat WhatsApp. Kami diskusikan desain, bahan, dan ukuran, lalu mulai menjahit."],
  ["Boleh membawa bahan sendiri?", "Boleh. Kami cek jenis dan jumlah bahannya dulu agar cocok dengan model yang kamu mau."],
  ["Berapa lama proses menjahit?", "Tergantung tingkat kerumitan dan antrean pesanan. Sebutkan tanggal acaramu saat konsultasi supaya kami bisa memastikan jadwalnya."],
  ["Bisakah saya meminta desain tertentu?", "Bisa. Kirim foto referensi atau ceritakan idemu, lalu kami sesuaikan model dan detailnya."],
  ["Berapa biaya jahit custom?", "Biaya mengikuti model, bahan, dan detail. Setelah konsultasi, kami berikan estimasi sebelum pengerjaan dimulai."],
  ["Apakah ada revisi jahitan?", "Ada. Kamu bisa meminta revisi hingga 3 kali bila ada bagian yang perlu disesuaikan, misalnya ukuran atau detail jahitan. Ketentuan lengkapnya kami jelaskan saat konsultasi."]
];

/* Terjemahan Inggris (Indonesia = teks sumber) */
const EN = { "Layanan": "Services", "Cara Kerja": "How It Works", "Portofolio": "Portfolio", "Pesan": "Order", "Kontak": "Contact", "Konsultasi Jahit": "Tailoring Consultation", "Lihat Hasil Jahitan": "View Our Work", "Wujudkan pakaian impianmu bersama NASYVERA LABEL. Kami menghadirkan layanan jahit custom dengan desain personal, detail berkualitas, dan hasil yang dibuat khusus untukmu.": "Bring your dream outfit to life with NASYVERA LABEL. We offer custom tailoring with personal design, quality detailing, and pieces made just for you.", "Layanan Kami": "Our Services", "Semua dibuat sesuai pesanan: dari konsultasi desain sampai pakaian siap dipakai.": "Everything is made to order, from design consultation to a finished outfit.", "Enam langkah dari ide sampai jadi.": "Six steps from idea to finished piece.", "Contoh hasil jahitan custom kami: tampak depan, belakang, dan detail bahan.": "Examples of our custom work, from silhouettes to fabric details.", "Model di portofolio adalah contoh proyek jahit custom, bukan stok siap beli. Setiap pesanan dibuat khusus sesuai ukuran dan desain kamu.": "Portfolio pieces are examples of custom projects, not ready-stock items. Every order is made to your size and design.", "Form Pesanan Custom": "Custom Order Form", "Isi detailnya, lalu kami teruskan ke WhatsApp dalam bentuk pesan yang sudah tersusun rapi.": "Fill in the details and we'll pass them to WhatsApp as a neatly written message.", "Foto referensi desain bisa kamu kirim langsung di chat WhatsApp setelah pesan terkirim.": "You can send reference photos directly in the WhatsApp chat after your message.", "Nama": "Name", "Nomor WhatsApp": "WhatsApp number", "Kategori pakaian": "Clothing category", "Model yang diinginkan": "Desired model", "Bahan": "Fabric", "Warna": "Color", "Ukuran / catatan pengukuran": "Size / measurement notes", "Permintaan tambahan": "Additional requests", "Kirim lewat WhatsApp": "Send via WhatsApp", "mis. gamis dengan outer brokat": "e.g. gamis with brocade outer", "mis. brokat tile, satin, katun": "e.g. tile brocade, satin, cotton", "mis. dusty pink": "e.g. dusty pink", "Lingkar dada, pinggang, panjang baju, atau tulis “ukur langsung di studio”": "Bust, waist, garment length, or write “measure at the studio”", "Tanggal acara, detail desain, jumlah pesanan, dll.": "Event date, design details, quantity, etc.", "Kenapa NASYVERA": "Why NASYVERA", "Desain Personal": "Personal Design", "Modelnya dibuat dari ceritamu, bukan dari rak.": "Your design starts from your story, not from a rack.", "Ukuran Custom": "Custom Measurements", "Dijahit mengikuti badanmu, bukan ukuran S–XL.": "Sewn to your body, not to S–XL sizes.", "Jahitan Berkualitas": "Quality Stitching", "Finishing rapi pada bahan renda, brokat, dan satin.": "Clean finishing on lace, brocade, and satin.", "Detail Teliti": "Attention to Detail", "Dari kancing sampai kelim, semua dicek.": "From buttons to hems, everything is checked.", "Pertanyaan Umum": "Frequently Asked Questions", "Bagaimana cara memesan pakaian custom?": "How do I order custom clothing?", "Isi form di halaman ini atau chat WhatsApp. Kami diskusikan desain, bahan, dan ukuran, lalu mulai menjahit.": "Fill in the form on this page or chat on WhatsApp. We discuss design, fabric, and size, then start sewing.", "Boleh membawa bahan sendiri?": "Can I bring my own fabric?", "Boleh. Kami cek jenis dan jumlah bahannya dulu agar cocok dengan model yang kamu mau.": "Yes. We first check the type and amount of fabric to make sure it suits your chosen model.", "Berapa lama proses menjahit?": "How long does the sewing process take?", "Tergantung tingkat kerumitan dan antrean pesanan. Sebutkan tanggal acaramu saat konsultasi supaya kami bisa memastikan jadwalnya.": "It depends on the complexity and our order queue. Tell us your event date during the consultation so we can confirm the schedule.", "Bisakah saya meminta desain tertentu?": "Can I request a specific design?", "Bisa. Kirim foto referensi atau ceritakan idemu, lalu kami sesuaikan model dan detailnya.": "Yes. Send a reference photo or describe your idea, and we'll adapt the model and details.", "Berapa biaya jahit custom?": "How much does custom sewing cost?", "Biaya mengikuti model, bahan, dan detail. Setelah konsultasi, kami berikan estimasi sebelum pengerjaan dimulai.": "Cost depends on the model, fabric, and details. After the consultation we give an estimate before work begins.", "Kontak & Konsultasi": "Contact & Consultation", "Ceritakan acara dan gaya yang kamu mau. Kami bantu dari pilihan model sampai bahan.": "Tell us about your event and style. We'll help from choosing a model to choosing fabric.", "Konsultasi utama lewat WhatsApp.": "Main consultations via WhatsApp.", "Chat WhatsApp": "Chat on WhatsApp", "Konsultasi WhatsApp": "WhatsApp Consultation", "Konsultasi Cepat": "Quick Consultation", "Pesan akan dibuka di WhatsApp.": "Your message will open in WhatsApp.", "Jenis pakaian": "Clothing type", "Desain yang diinginkan": "Desired design", "Pilihan bahan": "Fabric preference", "Target selesai": "Target completion date", "Catatan": "Notes", "Kirim ke WhatsApp": "Send to WhatsApp", "Tutup": "Close", "Sebelumnya": "Previous", "Berikutnya": "Next", "Konsultasi cepat": "Quick consultation", "Filter portofolio": "Portfolio filter", "Pesan model serupa": "Order a similar model", "Busana Wanita Custom": "Custom Women’s Wear", "Dress dan gamis": "Dresses and gamis", "Outer brokat": "Brocade outer", "Busana formal & acara khusus": "Formal & special-occasion wear", "Busana Pria Custom": "Custom Men’s Wear", "Kemeja batik": "Batik shirts", "Kemeja formal": "Formal shirts", "Baju couple": "Couple outfits", "Busana acara khusus": "Special-event wear", "Konsultasi Desain": "Design Consultation", "Diskusi model": "Model discussion", "Pilih bahan dan warna": "Choose fabric and color", "Atur detail pakaian": "Customize details", "Desain personal": "Personal design", "Pengukuran & Fitting": "Measurement & Fitting", "Ukur badan": "Body measurement", "Penyesuaian ukuran": "Size adjustments", "Konsultasi fitting": "Fitting consultation", "Ukuran khusus": "Custom sizing", "Portofolio Jahitan": "Sewing Portfolio", "Hasil jahit sebelumnya": "Previous work", "Tampak depan & belakang": "Front & back views", "Detail bahan": "Fabric details", "Detail jahitan": "Stitching details", "Konsultasi desain": "Design consultation", "Ceritakan acara, selera, dan referensi modelmu.": "Tell us about your event, taste, and reference models.", "Pilih bahan dan model": "Choose fabric and model", "Kami bantu memilih bahan, warna, dan detail.": "We help you choose fabric, color, and details.", "Pengukuran badan": "Body measurement", "Ukur langsung di studio atau panduan ukur dari jarak jauh.": "Measure at the studio or follow our remote measuring guide.", "Proses penjahitan": "Sewing process", "Pakaian dijahit khusus untukmu.": "Your garment is sewn just for you.", "Fitting dan penyelesaian": "Fitting and finishing", "Dicoba, disesuaikan, lalu dirapikan.": "Tried on, adjusted, then finished.", "Pakaian siap digunakan": "Outfit ready to wear", "Selesai tepat untuk harimu.": "Done in time for your day.", "Dress / busana formal": "Dress / formal wear", "Kemeja batik pria": "Men’s batik shirt", "Busana pria formal": "Men’s formal wear", "Semua": "All", "Wanita": "Women", "Pria": "Men", "Couple": "Couples", "Busana Pesta": "Party Wear", "Gamis Hitam, Outer Brokat & Belt Batik": "Black Gamis, Brocade Outer & Batik Belt", "Kemeja hitam, outer brokat tile, rok A-line, belt dari motif kemeja batik pria.": "Black shirt, tile brocade outer, A-line skirt, and a belt cut from a men’s batik shirt motif.", "Outer Brokat Mauve": "Mauve Brocade Outer", "Outer panjang bordir bunga dengan list renda dan tali pinggang samping.": "Long floral-embroidered outer with lace trim and side waist ties.", "Set Pinafore Cokelat": "Brown Pinafore Set", "Rompi bordir dengan rok asimetris dan kemeja putih lengan balon.": "Embroidered vest with an asymmetric skirt and a white puff-sleeve shirt.", "Set Pinafore Cokelat, Versi Celana": "Brown Pinafore Set, Trouser Version", "Model yang sama dengan bawahan berbeda, bukti detail bisa diubah.": "The same design with different bottoms, proof that details can change.", "Kebaya Modern Satin & Renda": "Modern Satin & Lace Kebaya", "Blazer satin dengan renda eyelash, tali depan, dan rok pensil renda.": "Satin blazer with eyelash lace, front ties, and a lace pencil skirt.", "Kemeja Batik Pria": "Men’s Batik Shirt", "Kemeja batik motif flora biru dengan potongan rapi.": "Blue floral batik shirt with a clean cut.", "Gamis Wrap Motif Floral": "Floral Wrap Gamis", "Potongan wrap dengan tali pinggang samping dan lengan balon.": "Wrap cut with side waist tie and puff sleeves.", "Tunik Kemeja Hijau Sage": "Sage Green Shirt Tunic", "Tunik panjang kancing depan dengan hem melengkung.": "Long button-front tunic with a curved hem.", "Couple Batik Hitam Putih": "Black & White Batik Couple", "Kemeja pria dan set blus rok dengan obi batik senada.": "Men’s shirt and a blouse-skirt set with a matching batik obi.", "Kemeja Batik Hitam": "Black Batik Shirt", "Batik motif klasik dengan nuansa emas dan cokelat.": "Classic batik motif in gold and brown tones.", "Gamis Tiered Navy": "Navy Tiered Gamis", "Gamis berlapis dengan lengan balon dan potongan feminin.": "Tiered gamis with puff sleeves and a feminine cut.", "Gamis Bordir Biru Abu": "Grey-Blue Embroidered Gamis", "Gamis resleting depan dengan lengan lebar dan bordir halus.": "Front-zip gamis with wide sleeves and fine embroidery.", "Gaun Pesta Satin & Tulle": "Satin & Tulle Party Gown", "Satin, renda navy, dan tulle dengan detail payet dan lengan berlapis.": "Satin, navy lace, and tulle with beading and layered sleeves.", "Kebaya Putih Payet & Rok Batik": "White Beaded Kebaya & Batik Skirt", "Outer tulle bertabur payet dengan obi dan rok batik hitam putih.": "Sequined tulle outer with an obi and a black-and-white batik skirt.", "Couple Batik Biru Geometris": "Blue Geometric Batik Couple", "Kemeja pria dan outer wanita dengan motif geometris senada.": "Men’s shirt and women’s outer in a matching geometric motif.", "Blus Hijau Zaitun": "Olive Green Blouse", "Blus kancing depan dengan lipit pinggang dan lengan balon.": "Button-front blouse with a gathered waist and puff sleeves.", "Blus Mauve Kerah Kontras": "Mauve Contrast-Collar Blouse", "Blus dengan kerah dan manset kontras serta kancing kristal.": "Blouse with contrast collar and cuffs and crystal buttons.", "Gamis Brokat Rose": "Rose Brocade Gamis", "Outer renda panjang dengan inner satin.": "Long lace outer over a satin inner.", "Alur Pemesanan": "Order Flow", "Pemesanan": "Ordering", "Keunggulan": "Strengths", "Tanggal Deadline Pengerjaan": "Work Deadline Date", "Tentukan kapan pakaian harus selesai. Tanggal yang sudah lewat tidak dapat dipilih.": "Tell us when the outfit must be finished. Past dates cannot be selected.", "Harga dapat berubah sesuai tingkat kerumitan desain, jenis bahan, detail jahitan, dan ukuran pakaian. Silakan konsultasikan kebutuhan Anda untuk mendapatkan estimasi harga yang lebih akurat.": "Prices may vary depending on design complexity, fabric type, stitching detail, and garment size. Please consult us for a more accurate estimate.", "Konsultasi": "Consult", "Estimasi harga": "Estimated price", "Dress Custom": "Custom Dress", "Gamis Custom": "Custom Gamis", "Kebaya Custom": "Custom Kebaya", "Outer Brokat Custom": "Custom Brocade Outer", "Busana Formal Custom": "Custom Formal Wear", "Kemeja Batik Custom": "Custom Batik Shirt", "Kemeja Formal Custom": "Custom Formal Shirt", "Baju Couple Custom": "Custom Couple Outfit", "Busana Acara Khusus": "Special-Event Wear", "Rancangan siluet feminin untuk pesta, kantor, dan harian.": "Feminine silhouettes for parties, office, and daily wear.", "Detail kebaya, brokat, dan busana formal dengan pola pas badan.": "Kebaya, brocade, and formal pieces cut to your body.", "Kemeja dan setelan pria dengan potongan rapi dan nyaman dipakai.": "Men’s shirts and outfits with a clean, comfortable cut.", "Mulai dari kemeja batik hingga busana couple untuk momen spesial.": "From batik shirts to couple outfits for special moments.", "Tanggal deadline tidak boleh sebelum hari ini.": "The deadline cannot be before today.", "Deadline": "Deadline", "Tanggal Deadline": "Deadline Date", "Revisi Jahitan": "Sewing Revisions", "Hingga 3× revisi": "Up to 3 revisions", "Hasil belum pas? Kami sesuaikan sampai nyaman dipakai.": "Not quite right? We adjust it until it fits comfortably.", "Penyesuaian ukuran setelah fitting": "Size adjustments after fitting", "Perbaikan detail jahitan": "Stitching detail fixes", "Revisi hingga 3 kali": "Up to 3 revisions", "Ketentuan dikonfirmasi saat konsultasi": "Terms confirmed during consultation", "Apakah ada revisi jahitan?": "Do you offer sewing revisions?", "Ada. Kamu bisa meminta revisi hingga 3 kali bila ada bagian yang perlu disesuaikan, misalnya ukuran atau detail jahitan. Ketentuan lengkapnya kami jelaskan saat konsultasi.": "Yes. You can request up to 3 revisions if something needs adjusting, such as the size or stitching details. We explain the full terms during the consultation.", "Lokasi Studio": "Studio Location", "Buka di Google Maps": "Open in Google Maps", "Peta lokasi studio NASYVERA LABEL": "Map of the NASYVERA LABEL studio" };
Object.assign(EN, { "Beranda": "Home", "Tentang Kami": "About Us", "Layanan Custom": "Custom Services", "Koleksi": "Collections", "NASYVERA: Wujudkan Busana Impian Anda.": "NASYVERA: Bring Your Dream Outfit to Life.", "Layanan pembuatan baju custom untuk wanita dewasa. Elegan, personal, dan presisi.": "Custom clothing for grown women. Elegant, personal, and precise.", "Mulai Konsultasi": "Start a Consultation", "Lihat Koleksi": "View Collection", "Keunggulan Kami": "Why Choose Us", "Koleksi Inspirasi": "Collection Inspiration", "Alur Pesanan Custom": "Custom Order Process", "Empat langkah dari ide sampai jadi.": "Four steps from idea to finished piece.", "Desain Personal": "Personal Design", "Busana dibuat sesuai karakter, kebutuhan, dan preferensi pelanggan.": "Every outfit is made around your character, needs, and preferences.", "Kualitas Premium": "Premium Quality", "Menggunakan material pilihan dengan pengerjaan yang teliti.": "Selected materials with careful workmanship.", "Pas Sempurna": "Perfect Fit", "Setiap pakaian disesuaikan dengan ukuran dan bentuk tubuh pelanggan.": "Every garment is fitted to your size and body shape.", "Konsultasi": "Consultation", "Pengukuran": "Measurement", "Fitting": "Fitting", "Selesai": "Done", "Pakaian siap dipakai tepat untuk harimu.": "Your outfit is ready, just in time for your day.", "Navigasi": "Navigation", "Media Sosial": "Social Media", "Alamat": "Address" });

Object.assign(EN, { "Jahit Custom · Yogyakarta": "Custom Tailoring · Yogyakarta", "Ukuran Presisi": "Precise Fit", "Revisi Hingga 3×": "Up to 3 Revisions", "Gulir": "Scroll", "Gulir ke bawah": "Scroll down" });

/* Terjemahan section "Tentang Saya" */
Object.assign(EN, {
  "Tentang Saya": "About Me",
  "GET TO KNOW ME": "GET TO KNOW ME",
  "Di Balik Setiap Karya, Ada Cerita dan Ketelitian.": "Behind Every Piece, There Is a Story and Meticulous Care.",
  "Perkenalkan, saya bagian dari perjalanan NASYVERA LABEL, sebuah brand yang bergerak di bidang fashion dan jahit custom. Saya percaya bahwa setiap orang memiliki karakter dan gaya tersendiri yang layak dituangkan dalam sebuah busana.": "Let me introduce myself: I am part of the NASYVERA LABEL journey, a brand in fashion and custom tailoring. I believe everyone has a character and style of their own that deserves to be expressed in what they wear.",
  "Melalui NASYVERA LABEL, saya ingin menghadirkan pengalaman menciptakan pakaian yang lebih personal. Mulai dari konsultasi desain, pemilihan bahan, pengukuran, hingga proses finishing, setiap detail diperhatikan agar menghasilkan busana yang sesuai dengan keinginan pelanggan.": "Through NASYVERA LABEL, I want to offer a more personal way of creating clothing. From design consultation, fabric selection, and measuring to the finishing process, every detail is looked after so the result matches what our clients have in mind.",
  "Bagiku, menjahit bukan sekadar membuat pakaian, tetapi juga tentang menghadirkan kepercayaan diri melalui karya yang memiliki karakter dan cerita tersendiri.": "To me, sewing is not just about making clothes. It is about bringing confidence through pieces that carry their own character and story.",
  "The Art of Custom Fashion": "The Art of Custom Fashion",
  "With Love, NASYVERA": "With Love, NASYVERA",
  "Kenali Layanan Kami": "Explore Our Services",
  "Suasana studio NASYVERA LABEL dengan koleksi busana custom": "Inside the NASYVERA LABEL studio with a rack of custom outfits"
});

/* ============ RENDER ============ */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const safe = (fn) => { try { return fn() } catch (e) { return null } };

$("#nav").innerHTML = NAV.map(([t, h]) => `<a href="${h}">${t}</a>`).join("");
$("#services").innerHTML = SERVICES.map((s, i) => `
  <div class="svc"><div class="ic">${s.icon}</div><h3>${s.title}</h3>
  ${s.badge ? `<span class="badge">${s.badge}</span>` : ""}
  ${s.desc ? `<p class="desc">${s.desc}</p>` : ""}
  ${s.prices ? `<ul class="prices" aria-label="Estimasi harga">${s.prices.map(([n, p]) => `<li><span>${n}</span><span class="pr">${p}</span></li>`).join("")}</ul>`
    : `<ul>${s.items.map(x => `<li>${x}</li>`).join("")}</ul>`}
  ${s.prices ? `<button class="btn ghost btn-sm" data-consult="${i}">Konsultasi</button>` : ""}</div>`).join("");
$("#steps").innerHTML = STEPS.map(([t, d, i]) => `<div class="step"><span class="ico">${ICONS[i]}</span><h3>${t}</h3><p>${d}</p></div>`).join("");
$("#why").innerHTML = WHY.map(([t, d, i]) => `<div><span class="ico">${ICONS[i]}</span><h3>${t}</h3><p>${d}</p></div>`).join("");
$("#faqList").innerHTML = FAQ.map(([q, a], i) => `
  <div class="faq-item"><button class="faq-q" id="fq${i}" aria-expanded="false" aria-controls="fa${i}"><span>${q}</span><span class="faq-ic" aria-hidden="true"></span></button>
  <div class="faq-a" id="fa${i}" role="region" aria-labelledby="fq${i}"><div><p>${a}</p></div></div></div>`).join("");
$("#faqList").addEventListener("click", e => {
  const b = e.target.closest(".faq-q"); if (!b) return;
  const item = b.parentElement, open = !item.classList.contains("open");
  item.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
});
const opts = CATEGORIES.map(c => `<option>${c}</option>`).join("");
$("#kategoriSel").innerHTML = opts; $("#popKategori").innerHTML = opts;

/* ============ BAHASA (ID / EN) ============ */
const cats = ["Semua", ...new Set(PORTFOLIO.map(p => p.cat))];
let active = "Semua", shown = [], cur = 0, lang = safe(() => localStorage.getItem("nv-lang")) || "id";
const orig = new WeakMap();
const tr = s => lang === "en" && EN[s] ? EN[s] : s;
function applyLang() {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("script,style,#lang") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const ns = []; while (w.nextNode()) ns.push(w.currentNode);
  ns.forEach(n => {
    if (!orig.has(n)) { const k = n.nodeValue.trim(); if (!k) return; orig.set(n, k) }
    const k = orig.get(n); if (!k) return;
    n.nodeValue = n.nodeValue.replace(/\S[\s\S]*\S|\S/, () => tr(k));
  });
  document.querySelectorAll("[placeholder],[alt],[aria-label]").forEach(el => ["placeholder", "alt", "aria-label"].forEach(a => {
    if (!el.hasAttribute(a)) return;
    const d = "o_" + a.replace("-", ""); if (!el.dataset[d]) el.dataset[d] = el.getAttribute(a);
    el.setAttribute(a, tr(el.dataset[d]));
  }));
  document.documentElement.lang = lang; $("#lang").textContent = lang === "en" ? "ID" : "EN";
}
$("#lang").onclick = () => { lang = lang === "id" ? "en" : "id"; safe(() => localStorage.setItem("nv-lang", lang)); applyLang() };

/* ============ FADE-IN SAAT SCROLL ============ */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target) } }), { threshold: .1 }) : null;
function observeReveal() { document.querySelectorAll(".svc,.step,.card,.why>div,.faq-item,.price-note,.ab-rv").forEach(el => { if (el.classList.contains("rv")) return; el.classList.add("rv"); io ? io.observe(el) : el.classList.add("in") }) }
setTimeout(() => document.querySelectorAll(".rv:not(.in)").forEach(e => e.classList.add("in")), 4000);

/* ============ PORTOFOLIO + LIGHTBOX ============ */
function drawPortfolio() {
  $("#filters").innerHTML = cats.map(c => `<button aria-pressed="${c === active}" data-c="${c}">${c}</button>`).join("");
  shown = PORTFOLIO.filter(p => active === "Semua" || p.cat === active);
  $("#port").innerHTML = shown.map((p, i) => `<article class="card"><div class="ph"><img loading="lazy" alt="${esc(p.title)}" src="${IMG[p.img]}" data-i="${i}"></div><div class="cb"><h3>${p.title}</h3><small>${p.desc}</small><a href="#" data-ask="${esc(p.title)}">Pesan model serupa</a></div></article>`).join("");
  observeReveal(); applyLang();
}
$("#filters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { active = b.dataset.c; drawPortfolio() } });
$("#port").addEventListener("click", e => {
  const a = e.target.closest("[data-ask]"); if (a) { e.preventDefault(); ask(a.dataset.ask); return }
  if (e.target.dataset.i !== undefined) openLb(+e.target.dataset.i);
});
function goToForm(fill) {
  $("#lb").classList.remove("on"); togglePop(false);
  const f = $("#orderForm"); fill && fill(f);
  $("#pesan").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => f.elements.nama.focus({ preventScroll: true }), 600);
}
function ask(title) { goToForm(f => { f.elements.model.value = (lang === "en" ? "Similar to: " : "Model serupa: ") + tr(title) }) }
function openLb(i) {
  cur = (i + shown.length) % shown.length; const p = shown[cur];
  $("#lbImg").src = IMG[p.img]; $("#lbImg").alt = tr(p.title);
  $("#lbCap").innerHTML = `<h3>${esc(tr(p.title))}</h3><p>${esc(tr(p.desc))}</p>`;
  $("#lb").classList.add("on");
}
$("#lbPrev").onclick = e => { e.stopPropagation(); openLb(cur - 1) };
$("#lbNext").onclick = e => { e.stopPropagation(); openLb(cur + 1) };
$("#lbClose").onclick = () => $("#lb").classList.remove("on");
$("#lbAsk").onclick = e => { e.stopPropagation(); ask(shown[cur].title) };
$("#lb").addEventListener("click", e => { if (e.target.id === "lb") $("#lb").classList.remove("on") });
document.addEventListener("keydown", e => {
  const on = $("#lb").classList.contains("on");
  if (e.key === "Escape") { $("#lb").classList.remove("on"); togglePop(false) }
  if (on && e.key === "ArrowLeft") openLb(cur - 1);
  if (on && e.key === "ArrowRight") openLb(cur + 1);
});

/* tombol "Konsultasi" pada kartu layanan */
$("#services").addEventListener("click", e => {
  const b = e.target.closest("[data-consult]"); if (!b) return;
  const s = SERVICES[+b.dataset.consult];
  goToForm(f => { f.elements.kategori.value = s.cat });
});

/* ============ HERO SLIDER ============ */
const HERO = [["gamis", "Gamis Hitam, Outer Brokat & Belt Batik"], ["outer", "Outer Brokat Mauve"], ["n12", "Gamis Brokat Rose"], ["n3", "Couple Batik Hitam Putih"]];
const sl = $("#slider"); let si = 0, timer;
sl.innerHTML = HERO.map(h => `<img src="${IMG[h[0]]}" alt="${esc(h[1])}">`).join("") + `<div class="sl-cap"><span id="slT"></span><div class="dots">${HERO.map((_, i) => `<button aria-label="${i + 1}" data-i="${i}"></button>`).join("")}</div></div>`;
function show(i) {
  si = (i + HERO.length) % HERO.length;
  sl.querySelectorAll("img").forEach((im, j) => im.classList.toggle("on", j === si));
  sl.querySelectorAll(".dots button").forEach((b, j) => b.classList.toggle("on", j === si));
  $("#slT").textContent = HERO[si][1]; applyLang();
}
function play() { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion:reduce)").matches) timer = setInterval(() => show(si + 1), 4500) }
sl.addEventListener("click", e => { if (e.target.dataset.i !== undefined) { show(+e.target.dataset.i); play() } });
sl.addEventListener("mouseenter", () => clearInterval(timer)); sl.addEventListener("mouseleave", play);

/* ============ NAVIGASI: progress bar, link aktif, menu mobile ============ */
const bar = $("#bar");
addEventListener("scroll", () => { const h = document.documentElement; bar.style.width = (scrollY / Math.max(1, h.scrollHeight - innerHeight) * 100) + "%" }, { passive: true });
if (io) {
  const nio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("act", a.getAttribute("href") === "#" + e.target.id)) }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => nio.observe(s));
}
$("#burger").onclick = () => { const o = $("#nav").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o) };
$("#nav").onclick = e => { if (e.target.tagName === "A") { $("#nav").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false") } };

/* ============ DEADLINE: tanggal lampau tidak boleh dipilih ============ */
function todayISO() { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10) }
function setupDeadline(input, errEl) {
  input.min = todayISO();
  const check = () => {
    const bad = input.value && input.value < todayISO();
    input.classList.toggle("invalid", !!bad);
    input.setCustomValidity(bad ? tr("Tanggal deadline tidak boleh sebelum hari ini.") : "");
    if (errEl) { errEl.hidden = !bad; errEl.textContent = bad ? tr("Tanggal deadline tidak boleh sebelum hari ini.") : "" }
    return !bad;
  };
  input.addEventListener("input", check); input.addEventListener("change", check);
  return check;
}
const checkMain = setupDeadline($("#deadline"), $("#deadlineErr"));
const checkPop = setupDeadline($("#popDeadline"));

/* ============ WHATSAPP ============ */
function buildMessage(d) {
  const en = lang === "en";
  const rows = [
    [en ? "Name" : "Nama", d.nama], [en ? "WhatsApp number" : "Nomor WhatsApp", d.wa],
    [en ? "Clothing type" : "Jenis pakaian", d.kategori], [en ? "Desired design" : "Desain yang diinginkan", d.model],
    [en ? "Fabric" : "Bahan", d.bahan], [en ? "Color" : "Warna", d.warna],
    [en ? "Size / notes" : "Ukuran / catatan", d.ukuran],
    [en ? "Deadline" : "Tanggal Deadline", d.tanggal],
    [en ? "Additional notes" : "Catatan tambahan", d.catatan]
  ];
  const body = rows.filter(r => r[1] && String(r[1]).trim()).map(r => `*${r[0]}:* ${String(r[1]).trim()}`).join("\n");
  return en ? `Hello ${STUDIO}, I'd like a custom tailoring consultation.\n\n${body}\n\nThank you.`
    : `Halo ${STUDIO}, saya ingin konsultasi jahit custom.\n\n${body}\n\nTerima kasih.`;
}
function sendWA(form) {
  const d = Object.fromEntries(new FormData(form));
  if (d.tanggal) { const [y, m, day] = d.tanggal.split("-"); d.tanggal = `${day}/${m}/${y}` }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(d))}`, "_blank", "noopener");
}
$("#orderForm").addEventListener("submit", e => { e.preventDefault(); if (checkMain()) sendWA(e.target) });
$("#popForm").addEventListener("submit", e => { e.preventDefault(); if (checkPop()) sendWA(e.target) });
function togglePop(on) {
  $("#pop").classList.toggle("on", on);
  $(".fab").setAttribute("aria-expanded", on);
  if (on) $("#popForm").elements.nama.focus();
}
document.querySelectorAll("[data-open-wa]").forEach(b => b.addEventListener("click", () => togglePop(!$("#pop").classList.contains("on") || !b.classList.contains("fab"))));
$("#popX").onclick = () => togglePop(false);
document.querySelectorAll("[data-open-wa-link]").forEach(a => { a.href = `https://wa.me/${WHATSAPP_NUMBER}`; a.target = "_blank"; a.rel = "noopener" });

/* ============ PETA ============ */
$("#mapFrame").src = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&hl=id&z=15&output=embed`;
$("#mapLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

/* ============ START ============ */
drawPortfolio(); show(0); play(); observeReveal(); applyLang();
