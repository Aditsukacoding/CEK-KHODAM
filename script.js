        // Enhanced khodam database with descriptions
        const khodams = [
            { name: "Joko Kopling", desc: "Khodam mekanik yang selalu siap memperbaiki masalah hidupmu" },
            { name: "Dzaki Indomie", desc: "Khodam kuliner yang memberikan energi instan di saat lapar" },
            { name: "Alok Hamil", desc: "Khodam misterius dengan aura yang tak terduga" },
            { name: "Es Lilin", desc: "Khodam penyegar yang mendinginkan situasi panas" },
            { name: "Alien", desc: "Khodam dari dunia lain dengan pengetahuan luar biasa" },
            { name: "Manusia Purba", desc: "Khodam bijak dengan kearifan zaman kuno" },
            { name: "Sepatu", desc: "Khodam petualang yang membantumu melangkah maju" },
            { name: "Jepit Rambut", desc: "Khodam penata yang menjaga segala sesuatu tetap rapi" },
            { name: "Tupperware", desc: "Khodam pengawet yang menjaga kenangan indah" },
            { name: "Gelas", desc: "Khodam penerima yang selalu siap menampung ceritamu" },
            { name: "Piring", desc: "Khodam penyaji yang menghidangkan keberuntungan" },
            { name: "Kotak Pensil", desc: "Khodam organisator yang menjaga ide-ide brilianmu" },
            { name: "Minyak Telon", desc: "Khodam penenang yang menghangatkan hati" },
            { name: "Gunung Kembar", desc: "Khodam stabilisator yang memberikan pondasi kuat" },
            { name: "Guling", desc: "Khodam nyaman yang mendampingi istirahatmu" },
            { name: "Magicom", desc: "Khodam penghangat yang selalu siap kapan saja" },
            { name: "Lemari", desc: "Khodam penyimpan yang menjaga rahasiamu" },
            { name: "Kipas Angin", desc: "Khodam penyegar yang menghalau kebosanan" },
            { name: "Iwak Wader", desc: "Khodam perenang yang mahir menghadapi arus kehidupan" },
            { name: "Gurami Bakar", desc: "Khodam gastronomi dengan cita rasa kebahagiaan" },
            { name: "Ayam Bumbu Rujak", desc: "Khodam pedas-manis penyeimbang kehidupan" },
            { name: "Kosong", desc: "Khodam minimalis yang mengajarkan makna keheningan" },
            { name: "Jokowi", desc: "Khodam pemimpin dengan visi jauh ke depan" },
            { name: "Kardus", desc: "Khodam fleksibel yang bisa menjadi apa saja" },
            { name: "Rambutan", desc: "Khodam manis dengan perlindungan berduri" },
            { name: "Sandal Jepit", desc: "Khodam santai yang mengajarkan hidup sederhana" },
            { name: "Beruang Nolep", desc: "Khodam penyendiri dengan kekuatan tersembunyi" },
            { name: "Kelinci Rabies", desc: "Khodam cepat dengan energi tak terduga" },
            { name: "Manuk", desc: "Khodam kebebasan yang memberikan perspektif tinggi" },
            { name: "Ambatron", desc: "Khodam teknologi dengan kekuatan transformasi" },
            { name: "Gofood", desc: "Khodam efisiensi yang memenuhi kebutuhan dengan cepat" },
            { name: "Sepatu Terbang", desc: "Khodam petualang yang membawamu ke tempat impian" },
            { name: "Kelly Bencong", desc: "Khodam colorful dengan keberanian menjadi diri sendiri" }
        ];

        function cekKhodam() {
            const nameInput = document.getElementById('nameInput').value.trim();
            const magicEffect = document.getElementById('magicEffect');
            
            if (!nameInput) {
                Swal.fire({
                    title: 'Nama Tidak Boleh Kosong!',
                    text: 'Masukkan nama kamu dulu ya! 😊',
                    icon: 'warning',
                    confirmButtonText: 'OK',
                    confirmButtonColor: '#6bcf7f',
                    background: '#1e1e23',
                    color: '#fff',
                    position: 'center',
                    showClass: {
                        popup: 'animate__animated animate__headShake'
                    }
                });
                return;
            }
            
            // Show magic effect
            magicEffect.classList.add('show-magic');
            setTimeout(() => {
                magicEffect.classList.remove('show-magic');
            }, 1500);
            
            // Show loading
            document.getElementById('loading').style.display = 'block';
            document.getElementById('result').style.display = 'none';
            
            // Simulate loading with progress
            let progress = 0;
            const loadingInterval = setInterval(() => {
                progress += 10;
                if (progress >= 100) {
                    clearInterval(loadingInterval);
                    
                    // Get random khodam
                    const khodam = khodams[Math.floor(Math.random() * khodams.length)];
                    
                    // Display result with animation
                    document.getElementById('loading').style.display = 'none';
                    document.getElementById('khodamName').innerHTML = 
                        `<i class="fas fa-ghost"></i> Khodam: <span style="color:#ffd93d">${khodam.name}</span>`;
                    document.getElementById('khodamDesc').innerText = khodam.desc;
                    document.getElementById('result').style.display = 'block';
                    
                    // Scroll ke result jika di mobile
                    if (window.innerWidth < 768) {
                        document.getElementById('result').scrollIntoView({ behavior: 'smooth' });
                    }
                    
                    // Show celebration for special khodams
                    if(khodam.name === "Jokowi" || khodam.name === "Sepatu Terbang") {
                        showCelebration(khodam.name);
                    }
                }
            }, 200);
        }

        function resetForm() {
            document.getElementById('nameInput').value = '';
            document.getElementById('result').style.display = 'none';
            document.getElementById('loading').style.display = 'none';
            
            // Add reset animation
            const card = document.querySelector('.card');
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = 'scale(1)';
            }, 300);
            
            // Focus on input
            document.getElementById('nameInput').focus();
        }

        // Celebration for special khodams
        function showCelebration(khodamName) {
            Swal.fire({
                title: 'WOW! KAMU BERUNTUNG! 🎉',
                html: `Kamu mendapatkan khodam <b>${khodamName}</b>!<br>Ini adalah khodam langka dengan kekuatan khusus!`,
                icon: 'success',
                confirmButtonText: 'KEREN!',
                confirmButtonColor: '#ffd93d',
                background: '#1e1e23',
                color: '#fff',
                position: 'center',
                showClass: {
                    popup: 'animate__animated animate__tada'
                }
            });
        }

        // Add keyboard support
        document.getElementById('nameInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                cekKhodam();
            }
        });

        // Add some interactive effects
        document.querySelectorAll('button').forEach(button => {
            button.addEventListener('mousedown', function() {
                this.style.transform = 'translateY(0)';
            });
            
            button.addEventListener('mouseup', function() {
                this.style.transform = 'translateY(-5px)';
            });
        });

        // Auto focus input saat halaman dimuat
        window.onload = function() {
            document.getElementById('nameInput').focus();
        };