mapboxgl.accessToken = 'pk.eyJ1IjoiYXdyaWhoaCIsImEiOiJjbXhtMGQ3ankwOGpyMnlwZWRjZW1rcGg5In0._TNJxyFHve8e5x4EjmDu_A';

const placesData = [
  {
    id: 1,
    name: "Intramuros",
    category: "Ratings",
    rating: "4.7",
    reviews: "18,420",
    price: "₱75",
    shortPrice: "₱75",
    subType: "Historical Landmark",
    status: "Open • Closes 6 PM",
    services: ["Guided Tours", "Museums", "Walking Trails"],
    reviewQuote: "Historic walled city with cobblestone streets and well-preserved Spanish architecture.",
    coords: [120.9747, 14.5896],
    address: "Bonifacio Dr & Padre Burgos Ave, Intramuros, Manila, 1002 Metro Manila",
    description: "The historic Walled City of Manila featuring Fort Santiago, cobblestone streets, and centuries-old plazas.",
    image: "Intramuros/Intramuros 1.avif",
    photos: [
      { url: "Intramuros/Intramuros 1.avif", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "Intramuros/Intramuros 2.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "Intramuros/Intramuros 3.jpg", tag: "latest", author: "Marco Reyes • Dec 2026" },
      { url: "Intramuros/Intramuros 4.jpg", tag: "interior", author: "Carlo Cruz • Oct 2026" },
      { url: "Intramuros/Intramuros 5.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "Intramuros/Intramuros 6.jpg", tag: "latest", author: "Contributor • Nov 2026" },
      { url: "Intramuros/Intramuros 7.jpg", tag: "interior", author: "Ana Santos • Nov 2026" },
      { url: "Intramuros/Intramuros 8.jpg", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "Intramuros/Intramuros 9.jpg", tag: "interior", author: "Contributor • Sep 2026" }
    ]
  },
  {
    id: 2,
    name: "Manila Ocean Park",
    category: "Ratings",
    rating: "4.5",
    reviews: "24,110",
    price: "₱680–990",
    shortPrice: "₱680",
    subType: "Oceanarium & Park",
    status: "Open • Closes 6 PM",
    services: ["Aquarium Tunnel", "Live Shows", "Family Friendly"],
    reviewQuote: "Great marine exhibits and sea lion shows right beside Manila Bay.",
    coords: [120.9726, 14.5792],
    address: "Quirino Grandstand, 666 Behind, Ermita, Manila, 1000 Metro Manila",
    description: "Marine theme park and oceanarium along Manila Bay with aquatic tunnels and interactive attractions.",
    image: "Ocean Park/MOP 10.jpg",
    photos: [
      { url: "Ocean Park/MOP 2.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "Ocean Park/MOP 3.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "Ocean Park/MOP 4.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "Ocean Park/MOP 5.jpg", tag: "interior", author: "Luis Garcia • Nov 2026" },
      { url: "Ocean Park/MOP 7.jpg", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "Ocean Park/MOP 8.jpg", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "Ocean Park/MOP 9.jpg", tag: "interior", author: "Contributor • Sep 2026" },
      { url: "Ocean Park/MOP 10.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "Ocean Park/MOP 12.jpg", tag: "latest", author: "Bea Mendoza • Dec 2026" },
      { url: "Ocean Park/MOP 13.jpg", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "Ocean Park/MOP 14.jpg", tag: "latest", author: "Contributor • Sep 2026" }
    ]
  },
  {
    id: 3,
    name: "San Agustin Church",
    category: "Ratings",
    rating: "4.8",
    reviews: "9,850",
    price: "Free / ₱200",
    shortPrice: "Free",
    subType: "UNESCO Heritage Site",
    status: "Open • Closes 5 PM",
    services: ["Church Services", "Heritage Museum", "Courtyard"],
    reviewQuote: "Oldest stone church in the Philippines with breathtaking ceiling murals.",
    coords: [120.9754, 14.5892],
    address: "General Luna St, Intramuros, Manila, 1002 Metro Manila",
    description: "Oldest stone church in the Philippines and a UNESCO World Heritage Site renowned for its Baroque architecture.",
    image: "San Agustin/San Agustin 1.jpg",
    photos: [
      { url: "San Agustin/San Agustin 1.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "San Agustin/San Agustin 3.jpg", tag: "interior", author: "Paolo Tan • Oct 2026" },
      { url: "San Agustin/San Agustin 4.webp", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "San Agustin/San Agustin 5.jpg", tag: "latest", author: "Sofia Lim • Dec 2026" }
    ]
  },
  {
    id: 4,
    name: "Casa Manila",
    category: "Ratings",
    rating: "4.6",
    reviews: "4,320",
    price: "₱75",
    shortPrice: "₱75",
    subType: "Heritage Museum",
    status: "Open • Closes 6 PM",
    services: ["Museum Exhibits", "Courtyard", "Guided Visits"],
    reviewQuote: "Beautifully preserved 19th-century Filipino-Spanish colonial home.",
    coords: [120.9756, 14.5898],
    address: "Plaza San Luis Complex, General Luna St, Intramuros, Manila",
    description: "19th-century Spanish colonial lifestyle museum located inside the Plaza San Luis complex.",
    image: "Casa Manila/Casa Manila 1.jpg",
    photos: [
      { url: "Casa Manila/Casa Manila 1.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "Casa Manila/Casa Manila 2.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "Casa Manila/Casa Manila 3.jpg", tag: "latest", author: "Contributor • Nov 2026" },
      { url: "Casa Manila/Casa Manila 4.jpg", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "Casa Manila/Casa Manila 5.jpg", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "Casa Manila/Casa Manila 6.jpg", tag: "interior", author: "Contributor • Sep 2026" },
      { url: "Casa Manila/Casa Manila 7.jpg", tag: "latest", author: "Contributor • Sep 2026" },
      { url: "Casa Manila/Casa Manila 8.jpg", tag: "interior", author: "Contributor • Dec 2026" },
      { url: "Casa Manila/Casa Manila 9.jpg", tag: "latest", author: "Contributor • Nov 2026" },
      { url: "Casa Manila/Casa Manila 10.jpg", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "Casa Manila/Casa Manila 11.jpg", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "Casa Manila/Casa Manila 12.jpg", tag: "latest", author: "Miguel Sy • Dec 2026" },
      { url: "Casa Manila/Casa Manila 13.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "Casa Manila/Casa Manila 14.jpg", tag: "interior", author: "Nina Ramos • Sep 2026" }
    ]
  },
  {
    id: 5,
    name: "Venice Grand Canal Mall",
    category: "Ratings",
    rating: "4.6",
    reviews: "31,500",
    price: "Free Entry",
    shortPrice: "Free",
    subType: "Lifestyle Mall",
    status: "Open • Closes 10 PM",
    services: ["Gondola Rides", "Waterfront Dining", "Shopping"],
    reviewQuote: "Romantic Venetian-style canal with plenty of restaurants and cafes around.",
    coords: [121.0513, 14.5338],
    address: "McKinley Hill Garden Villas, Taguig, 1630 Metro Manila",
    description: "Italian-inspired canal mall in McKinley Hill featuring gondola rides, waterfront dining, and cafes.",
    image: "Venice Grand Canal/VGC 1.jpg",
    photos: [
      { url: "Venice Grand Canal/VGC 1.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "Venice Grand Canal/VGC 3.jpg", tag: "interior", author: "Jude Villanueva • Nov 2026" },
      { url: "Venice Grand Canal/VGC 4.jpg", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "Venice Grand Canal/VGC 5.jpg", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "Venice Grand Canal/VGC 6.jpg", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "Venice Grand Canal/VGC 7.jpg", tag: "interior", author: "Contributor • Sep 2026" },
      { url: "Venice Grand Canal/VGC 8.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "Venice Grand Canal/VGC 9.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "Venice Grand Canal/VGC 10.jpg", tag: "latest", author: "Kaye Ong • Dec 2026" },
      { url: "Venice Grand Canal/VGC 11.jpg", tag: "interior", author: "Contributor • Oct 2026" }
    ]
  },

  {
    id: 6,
    name: "Wildflour Cafe",
    category: "Coffee Shops",
    rating: "4.6",
    reviews: "3,120",
    price: "₱400–800",
    shortPrice: "₱400",
    subType: "Cafe & Bakery",
    status: "Open • Closes 10 PM",
    services: ["Dine-in", "Takeout", "Pastries & Brunch"],
    reviewQuote: "Famous cronuts, rich specialty coffee, and great brunch atmosphere.",
    coords: [121.0493, 14.5503],
    address: "4th Ave cor 26th St, Bonifacio Global City, Taguig, Metro Manila",
    description: "Popular café and bakery serving artisanal pastries, specialty espresso, and all-day brunch.",
    image: "WC/WC 3.jpg",
    photos: [
      { url: "WC/WC 2.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "WC/WC 3.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "WC/WC 4.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "WC/WC 5.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "WC/WC 6.jpg", tag: "latest", author: "Contributor • Nov 2026" },
      { url: "WC/WC 7.jpg", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "WC/WC 1.jpg", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "WC/WC 8.jpg", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "WC/WC 9.jpg", tag: "latest", author: "Contributor • Sep 2026" }
    ]
  },
  {
    id: 7,
    name: "La Cathedral Cafe",
    category: "Coffee Shops",
    rating: "4.7",
    reviews: "2,890",
    price: "₱200–450",
    shortPrice: "₱200",
    subType: "Rooftop Coffee Shop",
    status: "Open • Closes 11 PM",
    services: ["Dine-in", "Takeout", "Al Fresco"],
    reviewQuote: "Cozy rooftop coffee spot with direct views of Manila Cathedral at night.",
    coords: [120.9734, 14.5919],
    address: "636 Cabildo St, Intramuros, Manila, 1002 Metro Manila",
    description: "Cozy rooftop coffee shop with direct views of Manila Cathedral.",
    image: "LCC/LCC 6.jpg",
    photos: [
      { url: "LCC/LCC 1.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "LCC/LCC 2.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "LCC/LCC 3.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "LCC/LCC 4.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "LCC/LCC 5.jpg", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "LCC/LCC 6.jpg", tag: "interior", author: "Contributor • Oct 2026" }
    ]
  },

  {
    id: 8,
    name: "Ristorante delle Mitre",
    category: "Restaurants",
    rating: "4.5",
    reviews: "1,850",
    price: "₱400–900",
    shortPrice: "₱400",
    subType: "Filipino-Italian restaurant",
    status: "Open • Closes 9 PM",
    services: ["Dine-in", "Takeout", "Group Dining"],
    reviewQuote: "Unique ecclesiastical-themed restaurant right across San Agustin Church.",
    coords: [120.9759, 14.5887],
    address: "CBCP Bldg, 470 General Luna St, Intramuros, Manila, 1002 Metro Manila",
    description: "Charming Intramuros restaurant located across San Agustin Church serving Filipino and Italian favorites.",
    image: "RDM/RDM 3.webp",
    photos: [
      { url: "RDM/RDM 1.webp", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "RDM/RDM 2.webp", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "RDM/RDM 3.webp", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "RDM/RDM 4.webp", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "RDM/RDM 5.webp", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "RDM/RDM 6.webp", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "RDM/RDM 7.webp", tag: "latest", author: "Contributor • Sep 2026" }
    ]
  },
  {
    id: 9,
    name: "Ilustrado Intramuros",
    category: "Restaurants",
    rating: "4.5",
    reviews: "2,113",
    price: "₱500–1,500",
    shortPrice: "₱500",
    subType: "Filipino restaurant",
    status: "Open • Closes 10 PM",
    services: ["Dine-in", "Takeout", "Delivery"],
    reviewQuote: "Servers are attentive, nice courtyard view, and classic Filipino-Spanish dishes.",
    coords: [120.9751, 14.5889],
    address: "744 General Luna St, Intramuros, Manila, 1002 Metro Manila",
    description: "Fine-dining heritage restaurant in Intramuros serving classic Filipino-Spanish cuisine.",
    image: "II/II 1.jpeg",
    photos: [
      { url: "II/II 1.jpeg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "II/II 2.jpg", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "II/II 3.jpeg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "II/II 4.jpeg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "II/II 5.jpeg", tag: "latest", author: "Contributor • Oct 2026" },
      { url: "II/II 6.jpeg", tag: "interior", author: "Contributor • Oct 2026" }
    ]
  },

  {
    id: 10,
    name: "The Manila Hotel",
    category: "Hotels",
    rating: "4.7",
    reviews: "12,480",
    price: "₱8,500/night",
    shortPrice: "₱8,500",
    subType: "5-star historic hotel",
    status: "Open 24 hours",
    services: ["Free Wi-Fi", "Pool & Spa", "Fine Dining"],
    reviewQuote: "Grand historic landmark hotel near Rizal Park with world-class hospitality.",
    coords: [120.9737, 14.5835],
    address: "One Rizal Park, Ermita, Manila, 0913 Metro Manila",
    description: "The Philippines' iconic five-star historic hotel overlooking Manila Bay and Rizal Park.",
    image: "TMH/TMH 2.jpg",
    photos: [
      { url: "TMH/TMH 1.webp", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "TMH/TMH 2.jpg", tag: "latest", author: "Contributor • Nov 2026" },
      { url: "TMH/TMH 3.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "TMH/TMH 4.jpg", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "TMH/TMH 5.jpg", tag: "latest", author: "Contributor • Oct 2026" }
    ]
  },
  {
    id: 11,
    name: "The Bayleaf Intramuros",
    category: "Hotels",
    rating: "4.6",
    reviews: "3,410",
    price: "₱4,200/night",
    shortPrice: "₱4,200",
    subType: "Boutique hotel",
    status: "Open 24 hours",
    services: ["Free Wi-Fi", "Rooftop Bar", "Breakfast Included"],
    reviewQuote: "Clean modern rooms inside the historic walls with an amazing sky deck view.",
    coords: [120.9776, 14.5891],
    address: "Muralla cor Victoria St, Intramuros, Manila, 1002 Metro Manila",
    description: "Boutique hotel inside the Walled City featuring a rooftop sky deck restaurant.",
    image: "TBI/TBI 5.webp",
    photos: [
      { url: "TBI/TBI 5.webp", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "TBI/TBI 2.webp", tag: "latest", author: "Contributor • Nov 2026" },
      { url: "TBI/TBI 3.jpg", tag: "interior", author: "Contributor • Nov 2026" },
      { url: "TBI/TBI 4.webp", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "TBI/TBI 5.webp", tag: "latest", author: "Contributor • Oct 2026" }
    ]
  },
  {
    id: 12,
    name: "Shangri-La The Fort, Manila",
    category: "Hotels",
    rating: "4.8",
    reviews: "8,920",
    price: "₱14,200/night",
    shortPrice: "₱14,200",
    subType: "5-star luxury hotel",
    status: "Open 24 hours",
    services: ["Luxury Pool", "Fitness Club", "Free Wi-Fi"],
    reviewQuote: "Modern luxury stay in the heart of BGC with top-notch restaurants and views.",
    coords: [121.0471, 14.5529],
    address: "30th Street cor 5th Ave, Bonifacio Global City, Taguig, Metro Manila",
    description: "Five-star luxury hotel and lifestyle destination in Bonifacio Global City, Taguig.",
    image: "Shangri-La/Shangri-La 3.webp",
    photos: [
      { url: "Shangri-La/Shangri-La 3.webp", tag: "latest", author: "Contributor • Dec 2026" },
      { url: "Shangri-La/Shangri-La 2.jpg", tag: "latest", author: "Contributor • Nov 2026" },
      { url: "Shangri-La/Shangri-La 4.jpg", tag: "interior", author: "Contributor • Oct 2026" },
      { url: "Shangri-La/Shangri-La 5.jpg", tag: "latest", author: "Contributor • Oct 2026" }
    ]
  }
];

let map;
let mapMarkers = [];
let isSatellite = false;
let userCoords = [120.9796, 14.5826];
let recentSearches = ["Intramuros", "Coffee Shops", "Restaurants", "Hotels"];
let savedPlaces = [];
let currentSelectedPlaceId = null;

let currentGalleryPhotos = [];
let currentGalleryIndex = 0;
let currentGalleryPlace = null;

const FALLBACK_IMG = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80";

window.setActiveRail = function(el) {
  document.querySelectorAll('.mv-rail-btn').forEach(btn => btn.classList.remove('active'));
  if (el) el.classList.add('active');
};

document.querySelectorAll('a[href="#home-hero"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

function openMapScreen() {
  document.getElementById('welcome-screen').classList.add('d-none');
  document.getElementById('map-screen').classList.remove('d-none');
  initMapbox();
}

document.getElementById('btn-explore').addEventListener('click', openMapScreen);
const btnExploreSec = document.getElementById('btn-explore-secondary');
if (btnExploreSec) btnExploreSec.addEventListener('click', openMapScreen);

const btnAccountIcon = document.getElementById('btn-account-icon');
const accountDropdown = document.getElementById('account-dropdown');

function toggleAccountMenu(forceState) {
  if (typeof forceState === 'boolean') {
    accountDropdown.classList.toggle('d-none', !forceState);
  } else {
    accountDropdown.classList.toggle('d-none');
  }
}

btnAccountIcon.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleAccountMenu();
});

document.addEventListener('click', (e) => {
  if (!accountDropdown.contains(e.target) && e.target !== btnAccountIcon) {
    toggleAccountMenu(false);
  }
});

function initMapbox() {
  if (map) {
    map.resize();
    return;
  }

  map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [121.0050, 14.5680],
    zoom: 12.3,
    pitch: 25
  });

  map.addControl(new mapboxgl.NavigationControl(), 'bottom-right');

  const geolocate = new mapboxgl.GeolocateControl({
    positionOptions: { enableHighAccuracy: true },
    trackUserLocation: true,
    showUserHeading: true
  });
  map.addControl(geolocate, 'bottom-right');

  geolocate.on('geolocate', (e) => {
    userCoords = [e.coords.longitude, e.coords.latitude];
  });

  map.on('load', () => {
    renderMarkers(placesData.slice(0, 5));
  });
}

function renderMarkers(spots) {
  mapMarkers.forEach(m => m.remove());
  mapMarkers = [];

  spots.forEach(spot => {
    const el = document.createElement('div');
    el.className = 'mapbox-custom-marker';

    if (spot.category === 'Hotels') {
      el.innerHTML = `
        <div class="hotel-price-pill">
          <i class="bi bi-building-fill"></i>
          <span>${spot.shortPrice}</span>
        </div>
        <span class="marker-label">${spot.name}</span>
      `;
    } else if (spot.category === 'Restaurants') {
      el.innerHTML = `
        <div class="pin-badge pin-restaurant">
          <i class="bi bi-cup-straw"></i>
        </div>
        <span class="marker-label">${spot.name}</span>
      `;
    } else if (spot.category === 'Coffee Shops') {
      el.innerHTML = `
        <div class="pin-badge pin-coffee">
          <i class="bi bi-cup-hot-fill"></i>
        </div>
        <span class="marker-label">${spot.name}</span>
      `;
    } else {
      el.innerHTML = `
        <div class="pin-badge pin-spot">
          <i class="bi bi-geo-alt-fill"></i>
        </div>
        <span class="marker-label">${spot.name}</span>
      `;
    }

    el.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.mapbox-custom-marker').forEach(p => p.classList.remove('active-pin'));
      el.classList.add('active-pin');

      addRecentSearch(spot.name);
      searchInput.value = spot.name;
      openResultsCard([spot], spot.name);

      map.flyTo({ center: spot.coords, zoom: 16, pitch: 45, speed: 1.2, curve: 1.4 });
    });

    const marker = new mapboxgl.Marker(el).setLngLat(spot.coords).addTo(map);
    mapMarkers.push(marker);
  });
}

const searchCard = document.getElementById('search-box-wrapper');
const searchInput = document.getElementById('search-input');
const closeSearchBtn = document.getElementById('btn-close-search-card');
const recentsDropdown = document.getElementById('recents-dropdown');
const resultsDropdown = document.getElementById('results-dropdown');
const placeDetailCard = document.getElementById('place-detail-card');
const categoryPillsContainer = document.getElementById('category-pills-container');

searchInput.addEventListener('focus', () => {
  if (searchInput.value.trim() === '') openRecentsDropdown();
});

function openRecentsDropdown() {
  closePlaceDetailCard();
  searchCard.classList.add('expanded');
  closeSearchBtn.classList.remove('d-none');
  resultsDropdown.classList.add('d-none');
  recentsDropdown.classList.remove('d-none');

  document.getElementById('recents-list').innerHTML = recentSearches.map(term => `
    <div class="recent-item" onclick="selectRecentItem('${term}')">
      <i class="bi bi-clock fs-5 text-dark"></i>
      <span class="text-dark">${term}</span>
    </div>
  `).join('');
}

window.selectRecentItem = function(term) {
  searchInput.value = term;
  const matched = placesData.filter(p => 
    p.name.toLowerCase().includes(term.toLowerCase()) ||
    p.category.toLowerCase().includes(term.toLowerCase())
  );
  const resultsToShow = matched.length > 0 ? matched : placesData.slice(0, 5);
  openResultsCard(resultsToShow, term);
  renderMarkers(resultsToShow);
  if (resultsToShow[0]) {
    map.flyTo({ center: resultsToShow[0].coords, zoom: 15.5, pitch: 40 });
  }
};

function addRecentSearch(term) {
  recentSearches = [term, ...recentSearches.filter(item => item !== term)].slice(0, 4);
}

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim().toLowerCase();
  if (query === '') {
    openRecentsDropdown();
    renderMarkers(placesData.slice(0, 5));
    return;
  }

  const filtered = placesData.filter(p => 
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query) ||
    p.address.toLowerCase().includes(query)
  );
  openResultsCard(filtered, e.target.value);
  renderMarkers(filtered);
});

closeSearchBtn.addEventListener('click', () => {
  searchCard.classList.remove('expanded');
  recentsDropdown.classList.add('d-none');
  resultsDropdown.classList.add('d-none');
  closeSearchBtn.classList.add('d-none');
  closePlaceDetailCard();
  searchInput.value = '';
  document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  clearRoute();
  renderMarkers(placesData.slice(0, 5));
  map.flyTo({ center: [121.0050, 14.5680], zoom: 12.3, pitch: 25 });
});

function openResultsCard(items, titleText) {
  searchCard.classList.add('expanded');
  closeSearchBtn.classList.remove('d-none');
  recentsDropdown.classList.add('d-none');
  resultsDropdown.classList.remove('d-none');

  const resultsList = document.getElementById('results-list');
  if (items.length === 0) {
    resultsList.innerHTML = `<p class="text-muted small py-3">No locations found for "${titleText}".</p>`;
    return;
  }

  resultsList.innerHTML = items.map(item => {
    const isSelected = item.id === currentSelectedPlaceId ? 'selected-card' : '';
    return `
      <div class="result-place-card ${isSelected}" onclick="selectResultPlace(${item.id})">
        <div class="d-flex justify-content-between align-items-start gap-3">
          <div>
            <h6 class="fw-semibold mb-1 text-dark" style="font-size: 0.95rem;">${item.name}</h6>
            <div class="small mb-1 d-flex align-items-center gap-1">
              <span class="text-muted">${item.rating}</span>
              <span class="text-warning" style="font-size: 0.78rem;">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
              </span>
              <span class="text-muted">(${item.reviews}) • ${item.price}</span>
            </div>
            <p class="small text-muted mb-1">${item.subType}</p>
            <p class="small text-success mb-0" style="font-size: 0.78rem;">${item.status}</p>
          </div>
          <img src="${item.image}" onerror="this.onerror=null; this.src='${FALLBACK_IMG}';" alt="${item.name}" class="result-thumb shadow-sm">
        </div>

        <div class="review-snippet">
          <i class="bi bi-person-circle text-secondary mt-1"></i>
          <span>"${item.reviewQuote}"</span>
        </div>

        <div class="d-flex flex-wrap gap-2 mt-2">
          <button class="gmaps-pill-action" onclick="event.stopPropagation(); selectResultPlace(${item.id}, true)">
            <i class="bi bi-sign-turn-right-fill"></i> Directions
          </button>
          <button class="gmaps-pill-action" onclick="event.stopPropagation(); openPhotoGallery(${item.id}, 0)">
            <i class="bi bi-images"></i> Photos (${item.photos.length})
          </button>
        </div>
      </div>
    `;
  }).join('');
}

window.selectResultPlace = function(id, autoRoute = false) {
  const spot = placesData.find(p => p.id === id);
  if (!spot) return;
  currentSelectedPlaceId = id;

  if (window.innerWidth <= 768) {
    recentsDropdown.classList.add('d-none');
    resultsDropdown.classList.add('d-none');
    searchCard.classList.remove('expanded');
  }

  openPlaceDetailCard(spot);

  map.flyTo({ center: spot.coords, zoom: 16.2, pitch: 45, speed: 1.2 });
  if (autoRoute) {
    setTimeout(() => getDirectionsTo(spot.coords[0], spot.coords[1], spot.name), 300);
  }
};

function openPlaceDetailCard(spot) {
  placeDetailCard.classList.remove('d-none');
  categoryPillsContainer.classList.add('hide-on-split');

  const detailContent = document.getElementById('place-detail-content');
  const serviceChecks = spot.services.map(s => `<span class="me-2"><i class="bi bi-check2 text-success"></i> ${s}</span>`).join(' · ');

  detailContent.innerHTML = `
    <div class="detail-hero-wrapper" onclick="openPhotoGallery(${spot.id}, 0)">
      <img src="${spot.image}" onerror="this.onerror=null; this.src='${FALLBACK_IMG}';" alt="${spot.name}" class="detail-hero-img">
      <div class="see-photos-badge">
        <i class="bi bi-images"></i> See photos (${spot.photos.length})
      </div>
    </div>

    <div class="px-4 pt-3">
      <h4 class="fw-semibold mb-1 text-dark">${spot.name}</h4>
      <div class="small mb-1 d-flex align-items-center gap-1">
        <span class="fw-medium text-dark">${spot.rating}</span>
        <span class="text-warning">
          <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
        </span>
        <span class="text-muted">(${spot.reviews}) • ${spot.price}</span>
      </div>
      <p class="small text-muted mb-2">${spot.subType}</p>

      <div class="gmaps-tabs">
        <button class="gmaps-tab active" onclick="switchDetailTab(this, 'overview', ${spot.id})">Overview</button>
        <button class="gmaps-tab" onclick="switchDetailTab(this, 'photos', ${spot.id})">Photos</button>
        <button class="gmaps-tab" onclick="switchDetailTab(this, 'reviews', ${spot.id})">Reviews</button>
        <button class="gmaps-tab" onclick="switchDetailTab(this, 'about', ${spot.id})">About</button>
      </div>
    </div>

    <div id="detail-tab-body" class="px-4 py-3">
      <div class="d-flex justify-content-between py-2 mb-3 border-bottom">
        <button class="gmaps-circle-action primary" onclick="getDirectionsTo(${spot.coords[0]}, ${spot.coords[1]}, '${spot.name}')">
          <div class="gmaps-circle-icon"><i class="bi bi-sign-turn-right-fill"></i></div>
          <span>Directions</span>
        </button>
        <button class="gmaps-circle-action" onclick="toggleSavePlace(${spot.id})">
          <div class="gmaps-circle-icon"><i class="bi bi-bookmark"></i></div>
          <span>Save</span>
        </button>
        <button class="gmaps-circle-action" onclick="openPhotoGallery(${spot.id}, 0)">
          <div class="gmaps-circle-icon"><i class="bi bi-images"></i></div>
          <span>Photos</span>
        </button>
        <button class="gmaps-circle-action" onclick="navigator.clipboard.writeText(window.location.href); alert('Link copied!')">
          <div class="gmaps-circle-icon"><i class="bi bi-share"></i></div>
          <span>Share</span>
        </button>
      </div>

      <div id="route-info-container"></div>

      <div class="small text-dark py-2 border-bottom mb-3">
        ${serviceChecks}
      </div>

      <div class="small text-dark d-flex flex-column gap-3">
        <div class="d-flex align-items-start gap-3">
          <i class="bi bi-geo-alt fs-5" style="color: var(--mv-accent);"></i>
          <span>${spot.address}</span>
        </div>
        <div class="d-flex align-items-center gap-3">
          <i class="bi bi-clock fs-5" style="color: var(--mv-accent);"></i>
          <span class="text-success fw-medium">${spot.status}</span>
        </div>
        <div class="d-flex align-items-start gap-3">
          <i class="bi bi-info-circle fs-5" style="color: var(--mv-accent);"></i>
          <span class="text-secondary">${spot.description}</span>
        </div>
      </div>
    </div>
  `;
}

window.switchDetailTab = function(tabEl, tabName, spotId) {
  document.querySelectorAll('.gmaps-tab').forEach(t => t.classList.remove('active'));
  tabEl.classList.add('active');

  const spot = placesData.find(p => p.id === spotId);
  const body = document.getElementById('detail-tab-body');
  if (!spot || !body) return;

  if (tabName === 'overview') {
    openPlaceDetailCard(spot);
  } else if (tabName === 'photos') {
    body.innerHTML = `
      <div class="detail-photo-grid py-1">
        ${spot.photos.map((p, idx) => `
          <img src="${p.url}" onerror="this.onerror=null; this.src='${FALLBACK_IMG}';" alt="${spot.name}" onclick="openPhotoGallery(${spot.id}, ${idx})">
        `).join('')}
      </div>
      <button class="btn btn-sm btn-outline-secondary rounded-pill w-100 mt-3" onclick="openPhotoGallery(${spot.id}, 0)">
        <i class="bi bi-arrows-fullscreen me-1"></i> Open Full Gallery
      </button>
    `;
  } else if (tabName === 'reviews') {
    body.innerHTML = `
      <div class="py-2">
        <div class="d-flex align-items-center gap-3 mb-3">
          <h2 class="fw-bold mb-0">${spot.rating}</h2>
          <div>
            <div class="text-warning small"><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i></div>
            <div class="small text-muted">${spot.reviews} reviews</div>
          </div>
        </div>
        <div class="p-3 bg-light rounded-3 small">
          <p class="fw-semibold mb-1"><i class="bi bi-person-circle me-1"></i> Visitor Highlight</p>
          <p class="text-secondary mb-0">"${spot.reviewQuote}"</p>
        </div>
      </div>
    `;
  } else if (tabName === 'about') {
    body.innerHTML = `
      <div class="py-2 small">
        <p class="text-secondary">${spot.description}</p>
        <p class="fw-semibold mb-2">Highlights & Amenities</p>
        <ul class="list-unstyled d-flex flex-column gap-2">
          ${spot.services.map(s => `<li><i class="bi bi-check-circle-fill text-success me-2"></i> ${s}</li>`).join('')}
        </ul>
      </div>
    `;
  }
};

function closePlaceDetailCard() {
  placeDetailCard.classList.add('d-none');
  categoryPillsContainer.classList.remove('hide-on-split');
  currentSelectedPlaceId = null;
}

document.getElementById('btn-close-detail-card').addEventListener('click', closePlaceDetailCard);

const galleryModal = document.getElementById('photo-gallery-modal');
const galleryMainImg = document.getElementById('gallery-main-img');
const galleryThumbGrid = document.getElementById('gallery-thumb-grid');
const galleryCounter = document.getElementById('gallery-counter');

window.openPhotoGallery = function(placeId, startIndex = 0) {
  const spot = placesData.find(p => p.id === placeId);
  if (!spot) return;

  currentGalleryPlace = spot;
  currentGalleryPhotos = spot.photos;
  currentGalleryIndex = startIndex;

  document.getElementById('gallery-place-title').textContent = spot.name;
  document.getElementById('gallery-viewer-title').textContent = spot.name;

  document.querySelectorAll('.gallery-chip').forEach(c => c.classList.remove('active'));
  document.querySelector('.gallery-chip[data-album="all"]').classList.add('active');

  renderGalleryThumbs(currentGalleryPhotos);
  updateGalleryViewer();
  galleryModal.classList.remove('d-none');
};

function renderGalleryThumbs(photos) {
  galleryThumbGrid.innerHTML = photos.map((p, idx) => `
    <img 
      src="${p.url}" 
      onerror="this.onerror=null; this.src='${FALLBACK_IMG}';"
      class="gallery-thumb-item ${idx === currentGalleryIndex ? 'active' : ''}" 
      onclick="setGalleryIndex(${idx})" 
      alt="Photo">
  `).join('');
}

window.setGalleryIndex = function(idx) {
  currentGalleryIndex = idx;
  updateGalleryViewer();
};

function updateGalleryViewer() {
  if (currentGalleryPhotos.length === 0) return;
  const active = currentGalleryPhotos[currentGalleryIndex];
  galleryMainImg.onerror = function() {
    this.onerror = null;
    this.src = FALLBACK_IMG;
  };
  galleryMainImg.src = active.url;
  document.getElementById('gallery-viewer-author').innerHTML = `<i class="bi bi-person-circle me-1"></i> ${active.author}`;
  galleryCounter.textContent = `${currentGalleryIndex + 1} / ${currentGalleryPhotos.length}`;

  document.querySelectorAll('.gallery-thumb-item').forEach((img, idx) => {
    img.classList.toggle('active', idx === currentGalleryIndex);
  });
}

document.getElementById('btn-gallery-prev').addEventListener('click', () => {
  if (currentGalleryPhotos.length === 0) return;
  currentGalleryIndex = (currentGalleryIndex - 1 + currentGalleryPhotos.length) % currentGalleryPhotos.length;
  updateGalleryViewer();
});

document.getElementById('btn-gallery-next').addEventListener('click', () => {
  if (currentGalleryPhotos.length === 0) return;
  currentGalleryIndex = (currentGalleryIndex + 1) % currentGalleryPhotos.length;
  updateGalleryViewer();
});

document.querySelectorAll('.gallery-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.gallery-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const album = chip.getAttribute('data-album');
    currentGalleryPhotos = album === 'all'
      ? currentGalleryPlace.photos
      : currentGalleryPlace.photos.filter(p => p.tag === album);
    if (currentGalleryPhotos.length === 0) currentGalleryPhotos = currentGalleryPlace.photos;
    currentGalleryIndex = 0;
    renderGalleryThumbs(currentGalleryPhotos);
    updateGalleryViewer();
  });
});

function closeGallery() {
  galleryModal.classList.add('d-none');
}
document.getElementById('btn-close-gallery').addEventListener('click', closeGallery);
document.getElementById('btn-close-gallery-back').addEventListener('click', closeGallery);
document.getElementById('btn-gallery-share').addEventListener('click', () => {
  navigator.clipboard.writeText(galleryMainImg.src);
  alert('Photo link copied!');
});

document.querySelectorAll('.pill-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const isAlreadyActive = btn.classList.contains('active');
    document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));

    if (isAlreadyActive) {
      closeSearchBtn.click();
      return;
    }

    btn.classList.add('active');
    const category = btn.getAttribute('data-category');
    searchInput.value = btn.textContent.trim();
    addRecentSearch(btn.textContent.trim());

    const filtered = placesData.filter(p => p.category === category);
    openResultsCard(filtered, btn.textContent.trim());
    renderMarkers(filtered);

    if (filtered.length > 0) {
      const bounds = new mapboxgl.LngLatBounds();
      filtered.forEach(item => bounds.extend(item.coords));
      const isMobile = window.innerWidth <= 768;
      map.fitBounds(
        bounds,
        isMobile
          ? { padding: { top: 100, bottom: 80, left: 40, right: 40 }, maxZoom: 15 }
          : { padding: { top: 100, bottom: 80, left: 490, right: 80 }, maxZoom: 15 }
      );
    }
  });
});

const navSidebar = document.getElementById('nav-sidebar');
const dimOverlay = document.getElementById('map-dim-overlay');

document.getElementById('btn-open-menu').addEventListener('click', () => {
  navSidebar.classList.add('open');
  dimOverlay.classList.remove('d-none');
});

function closeLeftMenu() {
  navSidebar.classList.remove('open');
  dimOverlay.classList.add('d-none');
}

document.getElementById('btn-close-menu').addEventListener('click', closeLeftMenu);
dimOverlay.addEventListener('click', closeLeftMenu);

window.toggleSavePlace = function(id) {
  const place = placesData.find(p => p.id === id);
  if (!place) return;
  if (!savedPlaces.some(s => s.id === id)) {
    savedPlaces.push(place);
    alert(`Saved "${place.name}" to your Saved places!`);
  } else {
    alert(`"${place.name}" is already in your Saved list.`);
  }
};

window.showSavedPlaces = function() {
  closeLeftMenu();
  const listToShow = savedPlaces.length > 0 ? savedPlaces : placesData.slice(0, 2);
  searchInput.value = "Saved Places";
  openResultsCard(listToShow, "Saved Places");
  renderMarkers(listToShow);
};

window.openRecentsFromMenu = function() {
  closeLeftMenu();
  searchInput.value = "";
  openRecentsDropdown();
};

window.triggerLocationSharing = function() {
  closeLeftMenu();
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userCoords = [pos.coords.longitude, pos.coords.latitude];
        map.flyTo({ center: userCoords, zoom: 15 });
        alert("Location updated! Directions will now start from your current location.");
      },
      () => alert("Using default Metro Manila starting point (Rizal Park).")
    );
  }
};

window.getDirectionsTo = async function(destLng, destLat, spotName) {
  const routeContainer = document.getElementById('route-info-container');
  if (routeContainer) {
    routeContainer.innerHTML = `<div class="small text-secondary mb-2">Calculating route...</div>`;
  }

  try {
    const query = await fetch(
      `https://api.mapbox.com/directions/v5/mapbox/driving/${userCoords[0]},${userCoords[1]};${destLng},${destLat}?geometries=geojson&access_token=${mapboxgl.accessToken}`
    );
    const json = await query.json();
    const data = json.routes[0];
    const route = data.geometry.coordinates;

    const distanceKm = (data.distance / 1000).toFixed(1);
    const durationMin = Math.round(data.duration / 60);

    const geojson = {
      type: 'Feature',
      properties: {},
      geometry: { type: 'LineString', coordinates: route }
    };

    if (map.getSource('route')) {
      map.getSource('route').setData(geojson);
    } else {
      map.addLayer({
        id: 'route',
        type: 'line',
        source: { type: 'geojson', data: geojson },
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#D98218', 'line-width': 6, 'line-opacity': 0.9 }
      });
    }

    const bounds = new mapboxgl.LngLatBounds(userCoords, [destLng, destLat]);
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      resultsDropdown.classList.add('d-none');
      searchCard.classList.remove('expanded');
    }

    map.fitBounds(
      bounds,
      isMobile
        ? { padding: { top: 90, bottom: 260, left: 40, right: 40 } }
        : { padding: { top: 90, bottom: 80, left: 880, right: 80 } }
    );

    if (routeContainer) {
      routeContainer.innerHTML = `
        <div class="route-box p-3 mb-3">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="fw-bold small" style="color: var(--mv-primary);"><i class="bi bi-car-front me-1"></i> ${durationMin} min (${distanceKm} km)</span>
            <button onclick="clearRoute()" class="btn btn-sm btn-link text-danger p-0 text-decoration-none small">Clear</button>
          </div>
          <p class="small text-muted mb-0" style="font-size:0.78rem;">Fastest route to <strong>${spotName}</strong></p>
        </div>
      `;
    }
  } catch (err) {
    if (routeContainer) {
      routeContainer.innerHTML = `<div class="small text-danger mb-2">Unable to load route.</div>`;
    }
  }
};

window.clearRoute = function() {
  if (!map) return;
  if (map.getLayer('route')) map.removeLayer('route');
  if (map.getSource('route')) map.removeSource('route');
  const routeContainer = document.getElementById('route-info-container');
  if (routeContainer) routeContainer.innerHTML = '';
};

function toggleMapLayer() {
  isSatellite = !isSatellite;
  const newStyle = isSatellite 
    ? 'mapbox://styles/mapbox/satellite-streets-v12' 
    : 'mapbox://styles/mapbox/streets-v12';
  
  document.getElementById('layer-label').textContent = isSatellite ? 'Default Map' : 'Satellite';
  map.setStyle(newStyle);
}

document.getElementById('btn-toggle-style').addEventListener('click', toggleMapLayer);

document.getElementById('btn-share-results').addEventListener('click', () => {
  navigator.clipboard.writeText(window.location.href);
  alert('Map location link copied to clipboard!');
});

window.goBackHome = function() {
  closeLeftMenu();
  document.getElementById('map-screen').classList.add('d-none');
  document.getElementById('welcome-screen').classList.remove('d-none');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};