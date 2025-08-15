// public/script.js
document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('fileInput');
    const selectFileBtn = document.getElementById('selectFileBtn');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileNameSpan = document.getElementById('fileName');
    const resultDiv = document.getElementById('result');
    const downloadLinkInput = document.getElementById('downloadLinkInput');
    const qrCodeDiv = document.getElementById('qrcode');
    const copyBtn = document.getElementById('copyBtn');

    let selectedFile = null;

    // Trigger the hidden file input when the select button is clicked
    selectFileBtn.addEventListener('click', () => {
        fileInput.click();
    });

    // Update UI when a file is selected
    fileInput.addEventListener('change', () => {
        selectedFile = fileInput.files[0];
        if (selectedFile) {
            fileNameSpan.textContent = selectedFile.name;
            uploadBtn.disabled = false;
        } else {
            fileNameSpan.textContent = 'No file chosen';
            uploadBtn.disabled = true;
        }
    });

    // Handle the file upload
    uploadBtn.addEventListener('click', () => {
        if (!selectedFile) return;

        const formData = new FormData();
        formData.append('myFile', selectedFile);

        // Disable button and show progress (simplified)
        uploadBtn.disabled = true;
        uploadBtn.textContent = 'Uploading...';

        fetch('/upload', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.downloadLink) {
                // Show the results section
                resultDiv.classList.remove('hidden');
                
                // Display the download link
                downloadLinkInput.value = data.downloadLink;

                // Display the QR code
                qrCodeDiv.innerHTML = `<img src="${data.qrCode}" alt="QR Code">`;

                // Hide the upload button
                uploadBtn.style.display = 'none';

            } else {
                alert(data.message || 'An error occurred.');
                uploadBtn.disabled = false;
                uploadBtn.textContent = 'Upload';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Upload failed. See console for details.');
            uploadBtn.disabled = false;
            uploadBtn.textContent = 'Upload';
        });
    });

    // Handle copy link button
    copyBtn.addEventListener('click', () => {
        downloadLinkInput.select();
        document.execCommand('copy');
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = 'Copy Link';
        }, 2000);
    });
});