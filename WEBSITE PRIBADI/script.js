document.addEventListener("DOMContentLoaded", () => {
    // Membuat gelembung air acak di latar belakang
    const createBubble = () => {
        const bubble = document.createElement("div");
        bubble.classList.add("bubble");
        
        // Ukuran acak antara 10px - 40px
        const size = Math.random() * 30 + 10;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        
        // Posisi horizontal acak
        bubble.style.left = `${Math.random() * 100}vw`;
        
        // Durasi animasi acak antara 5s - 12s
        bubble.style.animationDuration = `${Math.random() * 7 + 5}s`;
        
        document.body.appendChild(bubble);
        
        // Hapus gelembung setelah selesai animasi agar web tidak berat
        setTimeout(() => {
            bubble.remove();
        }, 12000);
    };

    // Jalankan pembuatan gelembung setiap 400ms
    setInterval(createBubble, 400);
});