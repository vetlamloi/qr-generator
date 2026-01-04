document.getElementById('qr-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const inputText = document.getElementById('input-text').value.trim();
    if (!inputText) return;

    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(inputText)}`;
    
    const qrImage = document.getElementById('qr-image');
    qrImage.src = qrUrl;
    
    const downloadBtn = document.getElementById('download-btn');
    downloadBtn.href = qrUrl;
    
    document.getElementById('qr-container').style.display = 'block';
});

// Xử lý chia sẻ (sử dụng Web Share API, hoạt động tốt trên mobile browser)
document.getElementById('share-btn').addEventListener('click', async function() {
    const qrImageSrc = document.getElementById('qr-image').src;
    try {
        const response = await fetch(qrImageSrc);
        const blob = await response.blob();
        const file = new File([blob], 'qr-code.png', { type: 'image/png' });
        
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
                files: [file],
                title: 'QR Code',
                text: 'Chia sẻ QR Code này!'
            });
        } else {
            alert('Trình duyệt không hỗ trợ chia sẻ file. Hãy tải xuống và chia sẻ thủ công.');
        }
    } catch (error) {
        console.error('Lỗi khi chia sẻ:', error);
        alert('Có lỗi xảy ra khi chia sẻ.');
    }
});