
const imageUpload = document.getElementById('imageUpload');
const originalImage = document.getElementById('originalImage');
const canvas = document.getElementById('stencilCanvas');
const ctx = canvas.getContext('2d');

imageUpload.addEventListener('change', function(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    originalImage.src = e.target.result;
    const img = new Image();
    img.onload = function() {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      simulateStencilEffect();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
});

function simulateStencilEffect() {
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    const avg = (data[i] + data[i+1] + data[i+2]) / 3;
    let value;
    if (avg > 180) value = 255;
    else if (avg > 100) value = 150;
    else value = 60;

    data[i] = data[i+1] = data[i+2] = value;
  }

  ctx.putImageData(imageData, 0, 0);
}

document.getElementById('modeLine').addEventListener('click', simulateStencilEffect);
document.getElementById('modeTone').addEventListener('click', simulateStencilEffect);
document.getElementById('modeCombined').addEventListener('click', simulateStencilEffect);
