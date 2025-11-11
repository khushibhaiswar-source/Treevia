// Initialize map (centered on India)
const map = L.map('map').setView([20.5937, 78.9629], 5);

// Add OpenStreetMap layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

let treeLocations = [];

// Handle click on map
map.on('click', function (e) {
  const { lat, lng } = e.latlng;

  // Add marker to map
  const marker = L.marker([lat, lng]).addTo(map);
  marker.bindPopup(`<b>🌳 Tree Tagged!</b><br>Latitude: ${lat.toFixed(4)}, Longitude: ${lng.toFixed(4)}`).openPopup();

  // Store coordinates
  treeLocations.push({ lat, lng });

  let distance = "-";
  if (treeLocations.length > 1) {
    const nearest = findNearestTree(lat, lng, treeLocations);
    distance = nearest.distance.toFixed(2);
  }

  // Append to table
  appendTreeRow(treeLocations.length, lat, lng, distance);
});

// Append row in table
function appendTreeRow(index, lat, lng, distance) {
  const tbody = document.querySelector('#treeTable tbody');
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${index}</td>
    <td>${lat.toFixed(4)}</td>
    <td>${lng.toFixed(4)}</td>
    <td>${distance}</td>
  `;
  tbody.appendChild(row);
}

// Find nearest tree
function findNearestTree(lat, lng, trees) {
  let minDist = Infinity;
  for (let t of trees) {
    if (t.lat === lat && t.lng === lng) continue;
    const dist = getDistance(lat, lng, t.lat, t.lng);
    if (dist < minDist) minDist = dist;
  }
  return { distance: minDist };
}

// Haversine formula to find distance
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
