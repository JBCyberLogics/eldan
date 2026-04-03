// Google Maps Initialization for Eldan Company
function initMap() {
  const mapElement = document.getElementById("contact-map");
  if (!mapElement) return;

  // Center Coordinates: Nakuru Office
  const centerCoord = { lat: -0.3031, lng: 36.0800 };

  // Custom styling rules provided via JSON (NOTE: Client-side styling requires NO mapId to be set)
  const mapStyles = [
    {
      "featureType": "administrative",
      "elementType": "geometry",
      "stylers": [{ "visibility": "simplified" }]
    },
    {
      "featureType": "poi",
      "elementType": "labels",
      "stylers": [{ "visibility": "off" }]
    },
    {
      "featureType": "road",
      "elementType": "geometry",
      "stylers": [{ "color": "#1E3A8A" }]
    },
    {
      "featureType": "water",
      "elementType": "geometry",
      "stylers": [{ "color": "#DBEAFE" }]
    }
  ];

  const mapOptions = {
    zoom: 15,
    center: centerCoord,
    styles: mapStyles, // Cannot be used if mapId is present
    mapTypeId: 'roadmap',
    mapTypeControl: true,
    zoomControl: true,
    streetViewControl: true,
    fullscreenControl: true,
    // Restricting map to standard bounds if heavily panned
    restriction: {
      latLngBounds: {
        north: -0.2800,
        south: -0.3200,
        east: 36.1000,
        west: 36.0500,
      },
      strictBounds: false
    }
  };

  // Natively initialize Map (Note: mapId is purposefully omitted so client-side mapStyles will render!)
  const map = new google.maps.Map(mapElement, mapOptions);

  // Markers
  const locations = [
    {
      id: "head-office",
      name: "Eldan Company Ltd - Head Office",
      coordinates: { lat: -0.3031, lng: 36.0800 },
      type: "primary",
      content: "<strong>Head Office</strong><br>P.O BOX 442-20100<br>Nakuru, Kenya<br><br>📞 0722 377 020 / 0722 860 629<br>✉️ info@eldancompanyltd.com",
      openOnLoad: true
    },
    {
      id: "project-site-1",
      name: "Bahati Water Supply Project",
      coordinates: { lat: -0.2900, lng: 36.0650 },
      type: "project"
    },
    {
      id: "project-site-2",
      name: "Nakuru Road Grading & Infrastructure",
      coordinates: { lat: -0.2850, lng: 36.0450 },
      type: "project"
    }
  ];

  const infoWindow = new google.maps.InfoWindow();

  locations.forEach(loc => {
    // Determine pin color based on type
    const pinColor = loc.type === "primary" ? "#1E3A8A" : "#10B981"; // primary: deep blue, project: emerald green

    // Using legacy Marker instead of AdvancedMarkerElement strictly because AdvancedMarkerElement requires a `mapId`,
    // which fundamentally breaks the client-side JSON styling mechanism used by the site. 
    const marker = new google.maps.Marker({
      position: loc.coordinates,
      map: map,
      title: loc.name,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        fillColor: pinColor,
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: 2,
        scale: 10
      }
    });

    if (loc.content) {
      if (loc.openOnLoad) {
        infoWindow.setContent(loc.content);
        infoWindow.open(map, marker);
      }
      
      marker.addListener("click", () => {
        infoWindow.setContent(loc.content || `<strong>${loc.name}</strong>`);
        infoWindow.open(map, marker);
      });
    } else {
      marker.addListener("click", () => {
        infoWindow.setContent(`<strong>${loc.name}</strong>`);
        infoWindow.open(map, marker);
      });
    }
  });
}
