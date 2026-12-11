// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [
  {
    "id": 1,
    "question": "Bagaimana teknik pemilihan kartu dan evaluasi heuristik dapat saling melengkapi dalam uji kebergunaan?",
    "opsi_a": "Keduanya tidak saling melengkapi",
    "opsi_b": "Keduanya berfokus pada hal yang sama",
    "opsi_c": "Pemilihan kartu mengidentifikasi masalah, sedangkan evaluasi heuristik yaitu memberikan solusi",
    "opsi_d": "Pemilihan kartu mengurangi kompleksitas, sedangkan evaluasi heuristik yaitu mengidentifikasi masalah",
    "jawaban": "D",
    "pembahasan": "Pemilihan kartu membantu menyusun dan mengelompokkan informasi agar lebih mudah dipahami serta mengurangi kompleksitas navigasi. Evaluasi heuristik digunakan untuk menemukan masalah pada aspek kebergunaan antarmuka."
  },
  {
    "id": 2,
    "question": "Karakteristik dari manipulasi langsung yang paling mencolok adalah kemampuan untuk mengoperasikan ....",
    "opsi_a": "obyek secara bersamaan",
    "opsi_b": "semua obyek pada layar tampilan",
    "opsi_c": "hanya satu obyek pada satu waktu",
    "opsi_d": "banyak obyek sekaligus",
    "jawaban": "C",
    "pembahasan": "Manipulasi langsung memungkinkan pengguna berinteraksi secara langsung dengan objek yang terlihat pada layar. Pengguna dapat memilih dan mengoperasikan objek secara langsung."
  },
  {
    "id": 3,
    "question": "Mengapa tindakan fisik merupakan bagian esensial dari manipulasi langsung, yaitu karena tindakan fisik ....",
    "opsi_a": "hanya memerlukan pemahaman objek fisik",
    "opsi_b": "merupakan langkah pertama dalam manipulasi",
    "opsi_c": "pengguna harus melakukan interaksi fisik dengan objek untuk memanipulasinya",
    "opsi_d": "hanya digunakan dalam tindakan fisik",
    "jawaban": "C",
    "pembahasan": "Manipulasi langsung mengharuskan pengguna melakukan tindakan secara langsung, seperti menunjuk, mengklik, menarik, atau memindahkan objek melalui perangkat input."
  },
  {
    "id": 4,
    "question": "Mengklik tombol Print di dalam program pengolah kata untuk mencetak dokumen merupakan contoh penerapan manipulasi ....",
    "opsi_a": "Isi",
    "opsi_b": "Data",
    "opsi_c": "Program",
    "opsi_d": "Media",
    "jawaban": "D",
    "pembahasan": "Tombol Print digunakan untuk menghasilkan keluaran dokumen melalui media cetak. Oleh karena itu, tindakan tersebut berkaitan dengan manipulasi media."
  },
  {
    "id": 5,
    "question": "Terdapat tiga paradigma yang digunakan dalam perancangan suatu antarmuka, salah satunya adalah paradigma idiomatik. Paradigma tersebut adalah ....",
    "opsi_a": "Paradigma yang didasarkan pada pemahaman tentang cara bekerjanya suatu benda",
    "opsi_b": "Paradigma yang didasarkan pada intuisi tentang cara bekerjanya suatu benda",
    "opsi_c": "Paradigma yang didasarkan pada pembelajaran tentang cara bekerjanya suatu benda",
    "opsi_d": "Paradigma yang bergantung kepada hubungan intuitif yang dibuat pengguna pada saat mereka melihat simbol visual dari suatu komponen antarmuka",
    "jawaban": "C",
    "pembahasan": "Paradigma idiomatik berkaitan dengan penggunaan kebiasaan atau pola interaksi yang dipelajari pengguna sehingga mereka dapat memahami cara menggunakan suatu antarmuka."
  },
  {
    "id": 6,
    "question": "Ketangguhan antarmuka manipulasi langsung dapat diilustrasikan dalam contoh metafora meja kerja (desktop), yaitu dengan ....",
    "opsi_a": "menerapkan antarmuka tanpa ikon",
    "opsi_b": "menghindari sepenuhnya penggunaan berkas dan direktori",
    "opsi_c": "penggunaan komputer yang rumit",
    "opsi_d": "penggunaan berkas dan direktori secara eksklusif",
    "jawaban": "D",
    "pembahasan": "Metafora desktop menggambarkan lingkungan komputer seperti meja kerja nyata, dengan berkas dan direktori sebagai objek yang dapat dikelola oleh pengguna."
  },
  {
    "id": 7,
    "question": "Kesalahan perancangan sistem didasarkan pada anggapan bahwa perilaku seseorang mewakili suatu kelompok di mana dia berada merupakan contoh dari kesalahan ....",
    "opsi_a": "Perancangan awal",
    "opsi_b": "Penundaan evaluasi",
    "opsi_c": "Berdasarkan keinginan atasan",
    "opsi_d": "Eksperimen yang tidak dapat dianalisis",
    "jawaban": "C",
    "pembahasan": "Menganggap perilaku satu orang sebagai gambaran seluruh kelompok merupakan kesalahan dalam menentukan dasar perancangan. Pilihan C merupakan dugaan yang perlu dicocokkan kembali dengan materi sumber."
  },
  {
    "id": 8,
    "question": "Apa yang dapat dilakukan dengan peranti tetikus selain menggerakkan kursor?",
    "opsi_a": "Menggulir halaman web",
    "opsi_b": "Mengetik teks",
    "opsi_c": "Menyalakan komputer",
    "opsi_d": "Menyimpan dokumen",
    "jawaban": "A",
    "pembahasan": "Tetikus memiliki roda gulir (scroll wheel) yang dapat digunakan untuk menggulir halaman web atau dokumen ke atas dan ke bawah."
  },
  {
    "id": 9,
    "question": "Selain fasilitas kunci-cepat, salah satu aturan kepuasan berinteraksi adalah ....",
    "opsi_a": "Pencegahan kesalahan dan penanganan kesalahan",
    "opsi_b": "Pengetahuan tindakan yang mudah",
    "opsi_c": "Instruksi",
    "opsi_d": "Status sistem",
    "jawaban": "A",
    "pembahasan": "Pencegahan dan penanganan kesalahan membantu pengguna menghindari kesalahan serta memperbaikinya ketika terjadi sehingga interaksi menjadi lebih nyaman."
  },
  {
    "id": 10,
    "question": "Apakah yang dimaksud dengan organisasi menu yang baik dan efektif dalam konteks antarmuka pengguna?",
    "opsi_a": "Cara menu disusun dan disajikan kepada pengguna dengan hierarki yang jelas, pengelompokan yang logis, dan pengurutan yang konsisten",
    "opsi_b": "Warna latar belakang yang mencolok pada item menu",
    "opsi_c": "Tampilan grafis yang rumit dan menarik dalam UI",
    "opsi_d": "Penggunaan berbagai jenis font dan ukuran huruf dalam menu",
    "jawaban": "A",
    "pembahasan": "Organisasi menu yang baik memiliki susunan yang jelas, pengelompokan yang logis, serta urutan yang konsisten sehingga pengguna mudah menemukan pilihan yang dibutuhkan."
  },
  {
    "id": 11,
    "question": "Apa yang termasuk dalam kriteria kesalahan dan keamanan dalam menilai kebergunaan suatu sistem?",
    "opsi_a": "Kesalahan dalam perancangan grafis",
    "opsi_b": "Kesalahan komputer dan keamanan data",
    "opsi_c": "Kesalahan dalam tata letak antarmuka pengguna",
    "opsi_d": "Kesalahan pengguna dalam menggunakan sistem",
    "jawaban": "D",
    "pembahasan": "Kriteria kesalahan dan keamanan memperhatikan kesalahan yang dilakukan pengguna ketika menggunakan sistem serta bagaimana sistem mencegah dan menangani kesalahan tersebut."
  },
  {
    "id": 12,
    "question": "Ketika pengguna berselancar di dunia maya dengan cara mengunjungi situs web, tidak tertutup kemungkinan dia merasa tersesat dan tidak tahu apa yang harus dia lakukan. Salah satu peneliti, yaitu Otter and Johnson (2000), menyebut fenomena ini dengan istilah disorientasi atau tersesat di dunia maya. Untuk membantu pengguna mengetahui posisinya saat itu, menu apa yang sering digunakan?",
    "opsi_a": "Breadcrumb",
    "opsi_b": "Berbasis ikon dan toolbar",
    "opsi_c": "Dengan pilihan yang panjang",
    "opsi_d": "Tarik",
    "jawaban": "A",
    "pembahasan": "Breadcrumb menunjukkan posisi pengguna dalam struktur atau hierarki situs web. Dengan demikian, pengguna dapat mengetahui halaman yang sedang dibuka dan jalur menuju halaman tersebut."
  },
  {
    "id": 13,
    "question": "Salah satu cara suatu tutorial online membantu pengguna dalam memahami sistem yang lebih kompleks, yaitu dengan memberikan ....",
    "opsi_a": "Bantuan langsung saat diperlukan",
    "opsi_b": "Perangkat keras tambahan secara grafis",
    "opsi_c": "Koneksi internet yang lebih cepat",
    "opsi_d": "Diskon besar-besaran",
    "jawaban": "A",
    "pembahasan": "Tutorial online dapat memberikan bantuan langsung ketika pengguna mengalami kesulitan sehingga pengguna lebih mudah memahami sistem yang kompleks."
  },
  {
    "id": 14,
    "question": "Seorang mahasiswa sedang membuka ponsel, di mana mahasiswa tersebut dihadapkan pada antarmuka ponsel yang memuat pilihan contohnya ada menu WiFi, lampu senter, bluetooth, dan lain-lain. Mahasiswa memilih sembarang menu yang ada secara bebas. Menu tersebut disusun secara ....",
    "opsi_a": "Serempak",
    "opsi_b": "Hierarki",
    "opsi_c": "Paralel",
    "opsi_d": "Linear",
    "jawaban": "A",
    "pembahasan": "Menu serempak menyajikan beberapa pilihan secara bersamaan sehingga pengguna bebas memilih menu yang diinginkan tanpa harus mengikuti urutan tertentu."
  },
  {
    "id": 15,
    "question": "Siapa yang dapat melakukan uji kebergunaan?",
    "opsi_a": "Hanya perancang/pengembang sistem",
    "opsi_b": "Hanya ahli AMK (Analisis Multi Kriteria)",
    "opsi_c": "Hanya wakil pengguna akhir",
    "opsi_d": "Semua jawaban benar",
    "jawaban": "D",
    "pembahasan": "Uji kebergunaan dapat melibatkan perancang atau pengembang sistem, ahli yang relevan, dan wakil pengguna akhir untuk memperoleh penilaian dari berbagai sudut pandang."
  },
  {
    "id": 16,
    "question": "Apa yang disarankan dalam penulisan judul untuk menu tunggal, yaitu judul harus ....",
    "opsi_a": "mencerminkan topik umum tanpa rincian",
    "opsi_b": "mencakup semua pilihan secara terinci",
    "opsi_c": "singkat dan menjelaskan suatu situasi",
    "opsi_d": "menggunakan tata Bahasa yang bervariasi",
    "jawaban": "C",
    "pembahasan": "Judul menu tunggal sebaiknya singkat, jelas, dan menggambarkan situasi atau konteks menu agar pengguna mudah memahami isi pilihan yang tersedia."
  },
  {
    "id": 17,
    "question": "Mengapa perancang menu harus memiliki pedoman pada komponen penulisan petunjuk?",
    "opsi_a": "Agar petunjuknya terlihat lebih kompleks",
    "opsi_b": "Agar petunjuk dapat diikuti dengan mudah dan konsisten oleh pengguna",
    "opsi_c": "Untuk membuat petunjuk lebih acak",
    "opsi_d": "Hanya menambah kerumitan pada menu",
    "jawaban": "B",
    "pembahasan": "Pedoman penulisan petunjuk diperlukan agar pengguna dapat memahami dan mengikuti petunjuk dengan mudah serta konsisten."
  },
  {
    "id": 18,
    "question": "C:\\>DIR merupakan contoh perintah DOS yang digunakan untuk ....",
    "opsi_a": "Menampilkan nama-nama berkas yang tersimpan di dalam harddisk yang diberi identitas sebagai harddisk C",
    "opsi_b": "Menampilkan semua berkas yang berpengenaI .BAT pada semua direktori yang ada pada harddisk C",
    "opsi_c": "Membuat salinan semua berkas berpengenaI .DOC dari harddisk C ke disket pada pemutar A dan ditempatkan dalam direktori NASKAH",
    "opsi_d": "Menghapus direktori SOAL yang berada di dalam direktori NASKAH di dalam harddisk",
    "jawaban": "A",
    "pembahasan": "Perintah DIR digunakan untuk menampilkan daftar berkas dan direktori."
  },
  {
    "id": 19,
    "question": "Perbedaan mendasar dari perintah tunggal pada DOS dan UNIX adalah ....",
    "opsi_a": "DOS lebih lengkap",
    "opsi_b": "DOS lebih alamiah",
    "opsi_c": "UNIX tidak alamiah",
    "opsi_d": "UNIX lebih mudah diingat",
    "jawaban": "B",
    "pembahasan": "Pilihan B merupakan jawaban berdasarkan pilihan yang tersedia pada soal."
  },
  {
    "id": 20,
    "question": "Apakah hal dasar yang membedakan menu dan borang dalam antarmuka pengguna ....",
    "opsi_a": "Menu hanya digunakan dalam perangkat mobile, sementara borang khusus untuk komputer desktop",
    "opsi_b": "Menu biasanya menggunakan teks, sedangkan borang menggunakan gambar",
    "opsi_c": "Menu adalah bentuk navigasi, sedangkan borang digunakan untuk mengumpulkan input",
    "opsi_d": "Menu adalah elemen tampilan yang statis, sedangkan borang bersifat dinamis",
    "jawaban": "C",
    "pembahasan": "Menu digunakan untuk navigasi, sedangkan borang digunakan untuk memasukkan dan mengumpulkan data."
  },
  {
    "id": 21,
    "question": "Penggunaan tombol Backspace biasanya digunakan dalam aspek ....",
    "opsi_a": "navigasi",
    "opsi_b": "pembetulan kesalahan",
    "opsi_c": "bantuan",
    "opsi_d": "penyelesaian",
    "jawaban": "B",
    "pembahasan": "Backspace digunakan untuk menghapus karakter sebelumnya sehingga termasuk pembetulan kesalahan."
  },
  {
    "id": 22,
    "question": "Sebuah perusahaan ingin meningkatkan efisiensi dalam pengumpulan data pelanggan. Mereka memutuskan untuk menggunakan dialog berbasis pengisian borang. Salah satu keuntungan utama dari penggunaan metode ini adalah ....",
    "opsi_a": "membutuhkan struktur yang ambigu",
    "opsi_b": "menambah beban memori yang tinggi",
    "opsi_c": "memungkinkan pengisian data yang lebih sederhana",
    "opsi_d": "meningkatkan pelatihan yang rumit bagi pengguna",
    "jawaban": "C",
    "pembahasan": "Borang menyediakan kolom pengisian yang terstruktur sehingga proses pengumpulan data lebih sederhana."
  },
  {
    "id": 23,
    "question": "Program aplikasi pada dasarnya dapat dikelompokkan ke dalam dua kategori besar, yaitu program aplikasi untuk keperluan khusus dan ....",
    "opsi_a": "perangkat lunak tujuan umum (public purpose software)",
    "opsi_b": "perangkat lunak tujuan khusus (special purpose software)",
    "opsi_c": "perangkat lunak yang direkomendasikan (recommended software)",
    "opsi_d": "perangkat lunak publik (public software)",
    "jawaban": "A",
    "pembahasan": "Program aplikasi dikelompokkan menjadi perangkat lunak tujuan khusus dan perangkat lunak tujuan umum."
  },
  {
    "id": 24,
    "question": "Apakah hal yang harus dilakukan setelah semua aspek antarmuka pengguna telah dipertimbangkan dalam perancangan sistem?",
    "opsi_a": "Memeriksa konsistensi antarmuka",
    "opsi_b": "Menentukan tampilan grafis yang menarik",
    "opsi_c": "Menentukan struktur data yang sesuai",
    "opsi_d": "Mengimplementasikan fitur-fitur tambahan",
    "jawaban": "A",
    "pembahasan": "Konsistensi antarmuka perlu diperiksa agar tampilan dan cara kerja sistem tetap seragam."
  },
  {
    "id": 25,
    "question": "Salah satu faktor yang harus dipertimbangkan saat perancangan tampilan untuk antarmuka berbasis teks adalah ....",
    "opsi_a": "Dokumentasi",
    "opsi_b": "Komputerisasi",
    "opsi_c": "Konsekuensi",
    "opsi_d": "Konsistensi",
    "jawaban": "D",
    "pembahasan": "Konsistensi membantu pengguna memahami tampilan dan menggunakan perintah secara seragam."
  },
  {
    "id": 26,
    "question": "Salah satu faktor yang harus dipertimbangkan saat perancangan tampilan untuk antarmuka berbasis grafis adalah ....",
    "opsi_a": "kesesuaian dengan media",
    "opsi_b": "urutan visual dan fokus pengguna",
    "opsi_c": "struktur internal",
    "opsi_d": "kosakata grafis yang konsisten dan sesuai",
    "jawaban": "D",
    "pembahasan": "Antarmuka grafis perlu menggunakan simbol, ikon, dan elemen visual yang konsisten serta sesuai."
  },
  {
    "id": 27,
    "question": "Bagian Lembar Kerja Tampilan (LKT) yang menjelaskan kapan tampilan yang dimaksud akan muncul, dan kapan tampilan itu berubah menjadi tampilan lain, merupakan bagian LKT ....",
    "opsi_a": "Tampilan",
    "opsi_b": "Keterangan",
    "opsi_c": "Navigator",
    "opsi_d": "Nomor lembar kerja",
    "jawaban": "B",
    "pembahasan": "Bagian keterangan menjelaskan kapan suatu tampilan muncul dan kapan berubah menjadi tampilan lain."
  },
  {
    "id": 28,
    "question": "Dalam jaring semantik transisi diberi notasi ....",
    "opsi_a": "Titik",
    "opsi_b": "Anak panah",
    "opsi_c": "Tulisan",
    "opsi_d": "Kotak",
    "jawaban": "B",
    "pembahasan": "Anak panah digunakan untuk menunjukkan arah atau hubungan transisi."
  },
  {
    "id": 29,
    "question": "Peranti yang digunakan sebagai peranti gambar atau point-shoot device adalah ....",
    "opsi_a": "Touch-sensitive panel",
    "opsi_b": "Digitizing tablet",
    "opsi_c": "Trackball",
    "opsi_d": "Light pen",
    "jawaban": "B",
    "pembahasan": "Digitizing tablet digunakan untuk menggambar dan memasukkan gambar ke komputer."
  },
  {
    "id": 30,
    "question": "Seorang penulis naskah ingin meningkatkan produktivitas mengetiknya dan mempertimbangkan untuk mengganti tata letak papan ketiknya. Penulis menginginkan tata letak yang dapat mengurangi kelelahan jari dan meningkatkan kecepatan mengetik. Manakah tata letak papan ketik berikut ini yang paling mungkin memenuhi kebutuhan penulis?",
    "opsi_a": "QWERTY",
    "opsi_b": "Klockenberg",
    "opsi_c": "Dvorak",
    "opsi_d": "Palantype",
    "jawaban": "C",
    "pembahasan": "Dvorak dirancang untuk meningkatkan efisiensi mengetik dan mengurangi gerakan jari."
  },
  {
    "id": 31,
    "question": "Mengapa penggunaan mouse nirkabel sering dianggap lebih nyaman daripada mouse dengan kabel, hal tersebut karena mouse nirkabel?",
    "opsi_a": "Memiliki DPI yang lebih tinggi",
    "opsi_b": "Memberikan kebebasan gerakan tanpa terbatas oleh kabel",
    "opsi_c": "Tidak pernah kehabisan daya",
    "opsi_d": "Memiliki lebih banyak tombol tambahan",
    "jawaban": "B",
    "pembahasan": "Mouse nirkabel memberikan kebebasan bergerak tanpa terhalang kabel."
  },
  {
    "id": 32,
    "question": "Faktor apakah yang dapat mempengaruhi kinerja manusia di lingkungan fisik?",
    "opsi_a": "Faktor sosial",
    "opsi_b": "Faktor ekonomi",
    "opsi_c": "Faktor lingkungan",
    "opsi_d": "Faktor psikologis",
    "jawaban": "C",
    "pembahasan": "Faktor lingkungan seperti suhu, pencahayaan, dan kebisingan dapat mempengaruhi kinerja manusia."
  },
  {
    "id": 33,
    "question": "Tingkat kenyamanan pengguna ketika menggunakan suatu harus diperhatikan. Dalam hal ini, misalnya harus cukup ruang untuk berdiri, duduk, atau bergerak secara nyaman. Hal tersebut merupakan solusi dari isu ....",
    "opsi_a": "Kegaduhan",
    "opsi_b": "Ruang pengguna",
    "opsi_c": "Efisiensi",
    "opsi_d": "Ruang kerja",
    "jawaban": "B",
    "pembahasan": "Ruang pengguna berkaitan dengan ketersediaan ruang yang cukup untuk bergerak dengan nyaman."
  },
  {
    "id": 34,
    "question": "Hal yang tidak dapat dipisahkan dengan user dan berhubungan erat dengan tekanan pada lengan dan tangan adalah ....",
    "opsi_a": "Tumpuan punggung dan pinggang",
    "opsi_b": "Meja kerja yang stabil",
    "opsi_c": "Sudut melihat",
    "opsi_d": "Papan ketik",
    "jawaban": "D",
    "pembahasan": "Papan ketik berhubungan langsung dengan posisi dan tekanan pada lengan serta tangan ketika mengetik."
  },
];

let currentQuestionIndex = 0;
let correctCount = 0;
let userAnswers = {};
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById("quiz-container");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsArea = document.getElementById("options-area");
const nextBtn = document.getElementById("next-btn");
const feedbackArea = document.getElementById("feedback-area");
const scoreDisplay = document.getElementById("correct-count");

document.getElementById("jumlah-soal").textContent = totalQuestions;

function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = "none";
    feedbackArea.innerHTML = "";

    const question = dataSoal[index];

    questionNumber.textContent = `Soal ${index + 1} dari ${totalQuestions}`;
    
questionText.innerHTML = question.question;


    if (question.gambar) {
        questionImage.src = question.gambar;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    const options = [
        { label: "A", data: question.opsi_a },
        { label: "B", data: question.opsi_b },
        { label: "C", data: question.opsi_c },
        { label: "D", data: question.opsi_d }
    ];

    let optionsHtml = "";

    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? "checked" : "";
        const isDisabled = answeredQuestions[question.id] ? "disabled" : "";

        let optionContent = "";

        if (typeof opt.data === "object") {
            optionContent = `
                <strong>${opt.label}.</strong> ${opt.data.teks}<br>
                <img src="${opt.data.gambar}" class="option-image">
            `;
        } else {
            optionContent = `<strong>${opt.label}.</strong> ${opt.data}`;
        }

        optionsHtml += `
            <input type="radio" 
                id="q${question.id}_${opt.label}" 
                name="q${question.id}" 
                value="${opt.label}" 
                ${isChecked} 
                ${isDisabled}
                onclick="handleAnswer(${question.id}, '${opt.label}')">

            <label for="q${question.id}_${opt.label}" 
                class="option-label" 
                id="label_q${question.id}_${opt.label}">
                ${optionContent}
            </label>
        `;
    });

    optionsArea.innerHTML = optionsHtml;
    nextBtn.disabled = !answeredQuestions[question.id];

    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
}

function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return;

    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;

    const question = dataSoal.find(q => q.id === questionId);

    if (selectedOption === question.jawaban) {
        correctCount++;
    }

    scoreDisplay.textContent = correctCount;

    showFeedbackAndHighlight(question, selectedOption);

    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    nextBtn.disabled = false;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;

    feedbackArea.style.display = "block";
    feedbackArea.className = isCorrect 
        ? "feedback-correct" 
        : "feedback-incorrect";

    feedbackArea.innerHTML = `
        <h3>${isCorrect ? "Selamat, Jawaban Anda Benar!" : "Maaf, Jawaban Anda Salah."}</h3>
        <p>Jawaban yang benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.pembahasan}</p>

    `;

    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add("option-answered");
    });

    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    correctLabel.classList.add("correct-option");

    if (!isCorrect) {
        const wrongLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        wrongLabel.classList.add("incorrect-option");
    }
}

function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

function showFinalResult() {
    quizContainer.style.display = "none";

    const resultArea = document.getElementById("final-result-area");
    resultArea.style.display = "block";

    document.getElementById("total-questions").textContent = totalQuestions;
    document.getElementById("final-correct-answers").textContent = correctCount;
    document.getElementById("final-score").textContent = correctCount;
}

window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};
