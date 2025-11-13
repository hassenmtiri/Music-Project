// Sample product data with audio file sources (replace with actual audio file paths)
const products = [
    { name: 'Melody 1', category: 'melodies', src: 'music/2.mp3' },
    { name: 'Melody 2', category: 'melodies', src: 'path/to/melody2.mp3' },
    { name: 'Drum Beat 1', category: 'drums', src: 'path/to/drum1.mp3' },
    { name: 'Drum Beat 2', category: 'drums', src: 'path/to/drum2.mp3' },
    { name: '808 Bass 1', category: '808', src: 'path/to/808bass1.mp3' },
    { name: '808 Bass 2', category: '808', src: 'path/to/808bass2.mp3' },
    { name: 'Effect 1', category: 'effects', src: 'path/to/effect1.mp3' },
    { name: 'Effect 2', category: 'effects', src: 'path/to/effect2.mp3' },
    { name: 'One Shot 1', category: 'one-shots', src: 'path/to/oneshot1.mp3' },
    { name: 'One Shot 2', category: 'one-shots', src: 'path/to/oneshot2.mp3' },
    { name: 'Guitar Loop 1', category: 'guitars', src: 'path/to/guitar1.mp3' },
    { name: 'Guitar Loop 2', category: 'guitars', src: 'path/to/guitar2.mp3' }
];

// Function to display products based on category
function displayProducts(filteredProducts) {
    const productList = document.getElementById('product-list');
    productList.innerHTML = ''; // Clear the existing products

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        // Create the audio element with the src attribute
        const audioElement = document.createElement('audio');
        audioElement.src = product.src;
        audioElement.controls = true; // Add play/pause controls
        
        // Add the name and audio player to the product card
        productCard.innerHTML = `<h3>${product.name}</h3>`;
        productCard.appendChild(audioElement);

        productList.appendChild(productCard);
    });
}

// Filter products by category
function filterCategory(category) {
    const productList = document.getElementById('product-list');
    const allButtons = document.querySelectorAll('button');

    // Hide all categories initially
    productList.style.display = 'none';

    // Set up category buttons to toggle visibility
    allButtons.forEach(button => button.classList.remove('active'));

    if (category === 'all') {
        displayProducts(products);
    } else {
        const filteredProducts = products.filter(product => product.category === category);
        displayProducts(filteredProducts);
    }

    // Show filtered content and add active button style
    productList.style.display = 'block';
    const activeButton = document.getElementById(category);
    activeButton.classList.add('active');
}

// Initial display of all products
filterCategory('all');
