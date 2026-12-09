/* ===== KONFIGURASI — edit di sini ===== */
const CFG={
  wa:"60199020507",           /* nomor WhatsApp: kode negara + nomor, tanpa + (+60 19-902 0507) */
  brand:"M.S Commission"
};
const SOCIALS=[ /* url kosong = ikon tampil redup "segera hadir" (tidak bisa diklik) */
  {k:"whatsapp",label:"WhatsApp",handle:"+60 19-902 0507",url:""},       /* otomatis dari CFG.wa */
  {k:"tiktok",label:"TikTok",handle:"@masyahihu",url:"https://www.tiktok.com/@masyahihu"},
  {k:"instagram",label:"Instagram",handle:"@firkaze_smith_05",url:"https://www.instagram.com/firkaze_smith_05"},
  {k:"channel",label:"Saluran WhatsApp",handle:"Ikuti saluran",url:"https://whatsapp.com/channel/0029Vb7QeC623n3mS7QM5g1l"}
];
const PRICE="Harga menyusul";
const INFO={eta:"1–7 hari",etaNote:"tergantung tingkat kesulitan",rev:"2x revisi"};
const REGIONS={id:{label:"Indonesia",cur:"Rp"},my:{label:"Malaysia",cur:"RM"}}; /* harga dibedakan per negara */

/* WhatsApp click-to-chat (wa.me) */
const waUrl=(layanan,harga,negara)=>`https://wa.me/${CFG.wa}?text=`+encodeURIComponent(`Halo! Saya tertarik untuk memesan jasa commission.\n\nLayanan: ${layanan}\nNegara: ${negara}\nHarga: ${harga}\nEstimasi: ${INFO.eta} (${INFO.etaNote})\nRevisi: ${INFO.rev}\n\nSaya ingin melakukan pemesanan.\nMohon informasi lebih lanjut.\n\nTerima kasih!`);
const waGen=()=>`https://wa.me/${CFG.wa}?text=`+encodeURIComponent("Halo! Saya ingin bertanya tentang jasa commission.");
