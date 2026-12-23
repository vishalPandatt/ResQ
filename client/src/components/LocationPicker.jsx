
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import {
  MapPin,
  CheckCircle,
  LocateFixed,
} from "lucide-react";
import L from "leaflet";
import "./LocationPicker.css";

const selectedIcon = L.divIcon({
  className: "location-picker-marker",
  html: `
    <div class="location-marker-pin">
      <span></span>
    </div>
  `,
  iconSize: [30, 40],
  iconAnchor: [15, 40],
});

// Handle map clicks
function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(event) {
      onLocationSelect({
        latitude: Number(event.latlng.lat.toFixed(6)),
        longitude: Number(event.latlng.lng.toFixed(6)),
      });
    },
  });

  return null;
}

// Move map when a location is selected
function MapController({ location }) {
  const map = useMap();

  if (location) {
    map.setView(
      [location.latitude, location.longitude],
      13,
      { animate: true }
    );
  }

  return null;
}

// Convert coordinates into a readable address
const getAddressFromCoordinates = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
    );

    if (!response.ok) {
      throw new Error("Unable to fetch address");
    }

    const data = await response.json();

    return data.display_name || "";
  } catch (error) {
    console.error("Reverse geocoding error:", error);
    return "";
  }
};

function LocationPicker({ onSelect, initialLocation }) {
  const [selectedLocation, setSelectedLocation] = useState(
    initialLocation || null
  );

  const [locating, setLocating] = useState(false);
  const [addressLoading, setAddressLoading] = useState(false);

  const [selectedAddress, setSelectedAddress] = useState(
    initialLocation?.address || ""
  );

  const [locationError, setLocationError] = useState("");

  // Select coordinates and fetch their address
  const handleLocationSelect = async (coordinates) => {
    setSelectedLocation(coordinates);
    setSelectedAddress("");
    setLocationError("");
    setAddressLoading(true);

    const address = await getAddressFromCoordinates(
      coordinates.latitude,
      coordinates.longitude
    );

    setSelectedAddress(address);

    if (!address) {
      setLocationError(
        "Address could not be detected. Please enter it manually."
      );
    }

    setAddressLoading(false);
  };

  // Get current device location
  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationError(
        "Your browser does not support location services."
      );
      return;
    }

    setLocating(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coordinates = {
          latitude: Number(position.coords.latitude.toFixed(6)),
          longitude: Number(position.coords.longitude.toFixed(6)),
        };

        setSelectedLocation(coordinates);
        setSelectedAddress("");
        setAddressLoading(true);

        const address = await getAddressFromCoordinates(
          coordinates.latitude,
          coordinates.longitude
        );

        setSelectedAddress(address);

        if (!address) {
          setLocationError(
            "Address could not be detected. Please enter it manually."
          );
        }

        setAddressLoading(false);
        setLocating(false);
      },
      (error) => {
        const messages = {
          1: "Location permission denied. Please allow location access.",
          2: "Your current location could not be determined.",
          3: "Location request timed out. Please try again.",
        };

        setLocationError(
          messages[error.code] || "Unable to get your location."
        );

        setLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  // Send address and coordinates to ReportDisaster
  const handleConfirm = () => {
    if (!selectedLocation) return;

    onSelect({
      latitude: selectedLocation.latitude,
      longitude: selectedLocation.longitude,
      address: selectedAddress,
    });
  };

  return (
    <div className="location-picker">

      <div className="location-picker-heading">
        <div>
          <h3>
            <MapPin size={19} />
            Select Disaster Location
          </h3>

          <p>
            Click on the map or use your current location.
          </p>
        </div>
      </div>

      <button
        type="button"
        className="use-my-location-btn"
        onClick={handleUseMyLocation}
        disabled={locating || addressLoading}
      >
        <LocateFixed size={17} />

        {locating
          ? "Getting your location..."
          : "Use My Location"}
      </button>

      {locationError && (
        <p className="location-picker-error">
          {locationError}
        </p>
      )}

      <div className="location-picker-map">
        <MapContainer
          center={
            selectedLocation
              ? [
                  selectedLocation.latitude,
                  selectedLocation.longitude,
                ]
              : [27.1767, 78.0081]
          }
          zoom={selectedLocation ? 13 : 6}
          scrollWheelZoom={true}
          className="location-picker-leaflet"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapClickHandler
            onLocationSelect={handleLocationSelect}
          />

          <MapController location={selectedLocation} />

          {selectedLocation && (
            <Marker
              position={[
                selectedLocation.latitude,
                selectedLocation.longitude,
              ]}
              icon={selectedIcon}
            >
              <Popup>Selected disaster location</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>

      {selectedLocation ? (
        <div className="location-picker-details">

          <div className="location-picker-coordinates">
            <span>
              Latitude:{" "}
              <strong>{selectedLocation.latitude}</strong>
            </span>

            <span>
              Longitude:{" "}
              <strong>{selectedLocation.longitude}</strong>
            </span>

            <span>
              Address:{" "}
              <strong>
                {addressLoading
                  ? "Detecting address..."
                  : selectedAddress || "Address unavailable"}
              </strong>
            </span>
          </div>

          <button
            type="button"
            className="location-picker-confirm"
            onClick={handleConfirm}
            disabled={addressLoading || !selectedAddress}
          >
            <CheckCircle size={17} />
            Use This Location
          </button>

        </div>
      ) : (
        <p className="location-picker-hint">
          <MapPin size={15} />
          Click on the map or use your current location.
        </p>
      )}

    </div>
  );
}

export default LocationPicker;
