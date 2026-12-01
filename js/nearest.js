const locations = [
  {
    name: "Beckley VA Medical Center",
    type: "Medical center",
    address: "200 Veterans Avenue, Beckley, WV 25801",
    lat: 37.7657,
    lng: -81.1924,
  },
  {
    name: "Louis A. Johnson VA Medical Center",
    type: "Medical center",
    address: "1 Medical Center Drive, Clarksburg, WV 26301",
    lat: 39.2695,
    lng: -80.3626,
  },
  {
    name: 'Hershel "Woody" Williams VA Medical Center',
    type: "Medical center",
    address: "1540 Spring Valley Drive, Huntington, WV 25704",
    lat: 38.384,
    lng: -82.5181,
  },
  {
    name: "Martinsburg VA Medical Center",
    type: "Medical center",
    address: "510 Butler Avenue, Martinsburg, WV 25405",
    lat: 39.4138,
    lng: -77.9134,
  },
  {
    name: "Greenbrier County VA Clinic",
    type: "Clinic",
    address: "228 Shamrock Lane, Ronceverte, WV 24970",
    lat: 37.7694,
    lng: -80.4622,
  },
  {
    name: "Princeton VA Clinic",
    type: "Clinic",
    address: "150 Courthouse Road, Princeton, WV 24740",
    lat: 37.3662,
    lng: -81.1026,
  },
  {
    name: "Braxton County VA Clinic",
    type: "Clinic",
    address: "40 Reston Place, Gassaway, WV 26624",
    lat: 38.6726,
    lng: -80.7695,
  },
  {
    name: "Monongalia County VA Clinic",
    type: "Clinic",
    address: "40 Commerce Drive, Suite 101, Westover, WV 26501",
    lat: 39.6297,
    lng: -79.985,
  },
  {
    name: "Tucker County VA Clinic",
    type: "Clinic",
    address: "260 Spruce Street, Parsons, WV 26287",
    lat: 39.097,
    lng: -79.6837,
  },
  {
    name: "Wood County VA Clinic",
    type: "Clinic",
    address: "2311 Ohio Avenue, Suite A, Parkersburg, WV 26101",
    lat: 39.2815,
    lng: -81.5503,
  },
  {
    name: "Charleston VA Clinic",
    type: "Clinic",
    address: "700 Technology Drive, South Charleston, WV 25309",
    lat: 38.3684,
    lng: -81.6996,
  },
  {
    name: "Lenore VA Clinic",
    type: "Clinic",
    address: "2867 Route 65, Williamson, WV 25661",
    lat: 37.7998,
    lng: -82.2779,
  },
  {
    name: "Franklin VA Clinic",
    type: "Clinic",
    address: "91 Pine Street, Franklin, WV 26807",
    lat: 38.6436,
    lng: -79.3318,
  },
  {
    name: "Petersburg VA Clinic",
    type: "Clinic",
    address: "15 Grant Street, Petersburg, WV 26847",
    lat: 38.9945,
    lng: -79.1179,
  },
];

const nearestButton = document.getElementById("findNearest");
const nearestResult = document.getElementById("nearestResult");

function getDistance(lat1, lng1, lat2, lng2) {
  //haversine formula JS
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 3959 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function showNearest(position) {
  const { latitude, longitude } = position.coords;

  locations.forEach(function (location) {
    location.miles = getDistance(
      latitude,
      longitude,
      location.lat,
      location.lng,
    );
  });
  locations.sort((a, b) => a.miles - b.miles);

  nearestResult.innerHTML = "";
  const heading = document.createElement("p");
  heading.className = "fw-bold mb-2";
  heading.textContent = "The 3 closest VA locations to you:";
  nearestResult.appendChild(heading);

  const list = document.createElement("ol");
  list.className = "mb-0";
  locations.slice(0, 3).forEach(function (location) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(location.address)}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Get directions";
    link.setAttribute("aria-label", `Get directions to ${location.name}`);
    const miles = Math.max(1, Math.round(location.miles));
    const distance = miles === 1 ? "1 mile" : `${miles} miles`;
    item.append(
      `${location.name} (${location.type}), about ${distance} away (straight line).  `,
    );
    item.appendChild(link);
    list.appendChild(item);
  });
  nearestResult.appendChild(list);
}

function showError(error) {
  if (error && error.code === 1) {
    nearestResult.innerHTML =
      'Location is blocked for this site. To turn it back on, click the (<i class="fa-solid fa-sliders" aria-hidden="true"></i> or <i class="fa-solid fa-circle-info" aria-hidden="true"></i>) icon to the left of the web address, set Location to Allow, then reload the page and try again.';
  } else {
    nearestResult.textContent =
      "We could not get your location. You can still see the medical centers above.";
  }
}

nearestButton.addEventListener("click", function () {
  if (!navigator.geolocation) {
    showError();
    return;
  }
  nearestResult.innerHTML =
    '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Finding your location';
  navigator.geolocation.getCurrentPosition(showNearest, showError, {
    enableHighAccuracy: true,
    timeout: 10000,
  });
});
