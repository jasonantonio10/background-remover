const input = document.getElementById('imageInput');
const preview = document.getElementById('imagePreview');

input.addEventListener('change', function () {
    const file = input.files[0];
    if (file) {
        readAndPreview(file);
    }
})