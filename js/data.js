/* ===== DATA KONTEN — edit di sini =====
   Gambar: taruh file di assets/img/karya/ lalu tulis "karya/namafile.jpg" di img. Kosong = "Gambar menyusul".
   Harga: isi price per negara, mis. price:{id:"Rp 50.000",my:"RM 15"}. Kosong = "Harga menyusul" (PRICE di config.js).
   Layanan/karya baru: tambahkan satu baris. Daftar di halaman Order otomatis jadi 2 baris yang bisa digeser. */
const CATS=["Art Digital","Render","Render Art","Poster","Custom Watermark","Logo Design"];
const COMMISSIONS=[
{n:"Digital Art",cat:"Art Digital",d:"Ilustrasi digital sesuai ide kamu.",img:"karya/karya-01.jpg",price:{id:"Rp5.000",my:"Rm15"}},
{n:"Chibi Art",cat:"Art Digital",d:"Karakter versi chibi yang imut.",img:"karya/karya-05.jpg",price:{id:"",my:""}},
{n:"Character Design",cat:"Art Digital",d:"Desain karakter original atau OC kamu.",img:"karya/karya-09.jpg",price:{id:"",my:""}},
{n:"Anime-style Drawing",cat:"Art Digital",d:"Gambar bergaya anime.",img:"karya/karya-02.jpg",price:{id:"",my:""}},
{n:"Render",cat:"Render",d:"Render Minecraft untuk karakter dan scene.",img:"karya/karya-10.jpg",price:{id:"",my:""}},
{n:"Render Art",cat:"Render Art",d:"Render Minecraft dengan sentuhan art dan editing.",img:"karya/karya-19.jpg",price:{id:"",my:""}},
{n:"Poster & Graphic Design",cat:"Poster",d:"Desain poster dan grafis sesuai kebutuhanmu.",img:"",price:{id:"",my:""}},
{n:"Custom Watermark",cat:"Custom Watermark",d:"Watermark custom untuk karya atau kontenmu.",img:"karya/karya-17.jpg",price:{id:"",my:""}},
{n:"Custom Logo Design",cat:"Logo Design",d:"Desain logo custom untuk brand atau komunitasmu.",img:"karya/karya-18.jpg",price:{id:"",my:""}}];
const GAL=[
["Digital Art","karya/karya-01.jpg"],["Anime-style Drawing","karya/karya-02.jpg"],["Chibi Art","karya/karya-03.jpg"],["Anime-style Drawing","karya/karya-04.jpg"],
["Chibi Art","karya/karya-05.jpg"],["Chibi Art","karya/karya-06.jpg"],["Chibi Art","karya/karya-07.jpg"],["Chibi Art","karya/karya-08.jpg"],
["Character Design","karya/karya-09.jpg"],["Render","karya/karya-10.jpg"],["Render","karya/karya-11.jpg"],["Render Art","karya/karya-12.jpg"],
["Render Art","karya/karya-19.jpg"],
["Logo Design","karya/karya-18.jpg"],["Logo Design","karya/karya-14.jpg"],["Logo Design","karya/karya-15.jpg"],
["Custom Watermark","karya/karya-17.jpg"],["Custom Watermark","karya/karya-13.jpg"],["Custom Watermark","karya/karya-16.jpg"]
].map((g,i)=>({id:i+1,cat:g[0],img:g[1],title:"Karya "+(i+1)}));
const STEPS=[["Pilih layanan","Pilih commission dan negaramu di halaman ini."],["Tekan Order","Pesan otomatis berisi layanan dan harga."],["Kirim detail ide","Jelaskan idemu lewat chat."]];
const FAQ=[
["Bagaimana cara memesan commission?","Pilih negara dan layanan di halaman Order, tekan tombol Order, lalu kirim pesan WhatsApp yang sudah terisi otomatis. Detail pesanan dibahas lewat chat."],
["Commission dibuka untuk negara mana?","Commission dibuka untuk Indonesia dan Malaysia, dengan harga berbeda untuk masing-masing negara."],
["Berapa lama proses pengerjaan?","Estimasi pengerjaan 1–7 hari, tergantung tingkat kesulitan."],
["Apakah menerima custom request?","Bisa. Ceritakan idemu lewat WhatsApp."],
["Bagaimana sistem revisi?","Setiap pesanan mendapat 2x revisi."],
["Bagaimana cara pembayaran?","Pembayaran dibahas langsung lewat WhatsApp setelah detail pesanan disepakati. Metode pembayaran akan diinformasikan saat kamu memesan."],
["Apakah menerima commercial use?","Boleh. Karya commission dapat digunakan untuk keperluan komersial. Sebutkan rencana penggunaannya saat memesan."]];
