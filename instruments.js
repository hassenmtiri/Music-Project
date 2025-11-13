// Product data
const products = [
    { name: 'Melody 1', category: 'melodies', src: 'music/melodies/5.wav' },
    { name: 'Melody 2', category: 'melodies', src: 'music/melodies/2.wav' },
    { name: 'Melody 3', category: 'melodies', src: 'music/melodies/3.wav' },
    { name: 'Melody 4', category: 'melodies', src: 'music/melodies/4.wav' },
    { name: 'Drum Beat 1', category: 'drums', src: 'music/drums/1.wav' },
    { name: 'Drum Beat 2', category: 'drums', src: 'music/drums/2.wav' },
    { name: 'Drum Beat 3', category: 'drums', src: 'music/drums/3.wav' },
    { name: '808 Bass 1', category: '808', src: 'music/808/1.wav' },
    { name: '808 Bass 2', category: '808', src: 'music/808/2.wav' },
    { name: '808 Bass 3', category: '808', src: 'music/808/3.wav' },
    { name: '808 Bass 4', category: '808', src: 'music/808/4.wav' },
    { name: 'Effect 1', category: 'effects', src: 'music/effects/1.wav' },
    { name: 'Effect 2', category: 'effects', src: 'music/effects/2.wav' },
    { name: 'One Shot 1', category: 'one-shots', src: 'music/oneshots/1.wav' },
    { name: 'One Shot 2', category: 'one-shots', src: 'music/oneshots/2.wav' },
    { name: 'Guitar Loop 1', category: 'guitars', src: 'music/vocals/1.wav' },
    { name: 'Guitar Loop 2', category: 'guitars', src: 'music/vocals/2.wav' }
];

// Display products
function displayProducts(filteredProducts) {
    var productList = document.getElementById('product-list');
    productList.innerHTML = '';

    for (var i = 0; i < filteredProducts.length; i++) {
        var product = filteredProducts[i];

        var productCard = document.createElement('div');
        productCard.className = 'product-card';

        var audioRow = document.createElement('div');
        audioRow.className = 'audio row';

        var playPauseBtn = document.createElement('button');
        playPauseBtn.classList.add('play-pause-btn');  // Add this class to the button
        playPauseBtn.id = 'playPauseBtn-' + i;
        playPauseBtn.innerHTML = ` 
            <i id="playIcon-${i}" class="fas fa-play col"></i>
            <i id="pauseIcon-${i}" class="fas fa-pause col" style="display: none;"></i>
        `;
        

        var waveformContainer = document.createElement('div');
        waveformContainer.id = 'waveform-' + i;
        waveformContainer.style.width = '80%';

        audioRow.appendChild(playPauseBtn);
        audioRow.appendChild(waveformContainer);

        var downloadButton = document.createElement('a');
        downloadButton.href = product.src;
        downloadButton.download = product.name + '.wav';
        downloadButton.textContent = 'Download ' + product.name + '.wav';
        downloadButton.className = 'download-button';

        productCard.innerHTML = '<h3>' + product.name + '</h3>';
        productCard.appendChild(audioRow);
        productCard.appendChild(downloadButton);
        productList.appendChild(productCard);

        var waveSurfer = WaveSurfer.create({
            container: '#waveform-' + i,
            waveColor: 'gray',
            progressColor: 'red',
            height: 60,
            width: 315,
        });

        waveSurfer.load(product.src);

        (function (waveSurfer, playPauseBtn, i) {
            playPauseBtn.onclick = function () {
                var playIcon = document.getElementById('playIcon-' + i);
                var pauseIcon = document.getElementById('pauseIcon-' + i);

                if (waveSurfer.isPlaying()) {
                    waveSurfer.pause();
                    playIcon.style.display = 'inline-block';
                    pauseIcon.style.display = 'none';
                } else {
                    waveSurfer.play();
                    playIcon.style.display = 'none';
                    pauseIcon.style.display = 'inline-block';
                }
            };
        })(waveSurfer, playPauseBtn, i);
    }
}

// Filter products
function filterCategory(category) {
    var filteredProducts = category === 'all'
        ? products
        : products.filter(function (product) {
            return product.category === category;
        });

    displayProducts(filteredProducts);
}

// Initialize
function init() {
    var buttons = document.querySelectorAll('.buttons button');

    for (var i = 0; i < buttons.length; i++) {
        buttons[i].onclick = function () {
            filterCategory(this.id);
        };
    }

    filterCategory('all'); // Show all products by default
}

document.addEventListener('DOMContentLoaded', init);
