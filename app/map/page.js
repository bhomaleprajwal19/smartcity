'use client';  // This ensures the component runs only on the client-side

import React, { useEffect, useRef, useState } from 'react';
import Footer from '@/components/Footer';

const MapPage = () => {
  const mapRef = useRef(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [map, setMap] = useState(null);  // Keep track of the map instance
  const [date, setDate] = useState("");
  const [image, setImage] = useState(null);
  const [complaint, setComplaint] = useState(false);  // Set to `false` instead of `False`

  // Dynamically load the Here Maps SDK
  useEffect(() => {
    const loadMapSDK = () => {
      if (window.H) return; // Avoid reloading the script if it's already loaded

      const script = document.createElement('script');
      script.src = 'https://js.api.here.com/v3/3.1/mapsjs-core.js';
      script.async = true;
      script.onload = () => {
        const serviceScript = document.createElement('script');
        serviceScript.src = 'https://js.api.here.com/v3/3.1/mapsjs-service.js';
        serviceScript.async = true;
        serviceScript.onload = () => {
          const eventsScript = document.createElement('script');
          eventsScript.src = 'https://js.api.here.com/v3/3.1/mapsjs-mapevents.js';
          eventsScript.async = true;
          eventsScript.onload = () => {
            setLoading(false);  // Once all scripts are loaded, set loading to false
          };
          document.body.appendChild(eventsScript);
        };
        document.body.appendChild(serviceScript);
      };
      document.body.appendChild(script);
    };

    loadMapSDK();
  }, []);

  // Get the user's location using the Geolocation API
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ lat: latitude, lng: longitude });
        },
        (error) => {
          setError('Unable to retrieve location. Please check your device settings.');
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
    }
  }, []);

  // Once location is available and the SDK is loaded, initialize the map
  useEffect(() => {
    if (location && !loading && window.H) {
      try {
        const platform = new window.H.service.Platform({
          apikey: process.env.NEXT_PUBLIC_HERE_API_KEY, // Use your HERE API key
        });

        const defaultLayers = platform.createDefaultLayers();
        const initializedMap = new window.H.Map(mapRef.current, defaultLayers.vector.normal.map, {
          zoom: 14,
          center: { lat: location.lat, lng: location.lng },
        });

        // Enable map behavior (pan, zoom, etc.)
        new window.H.mapevents.Behavior(new window.H.mapevents.MapEvents(initializedMap));

        // Create a default UI for the map
        if (window.H.ui) {
          new window.H.ui.UI.createDefault(initializedMap, defaultLayers);
        }

        // Add a marker for the current location
        const marker = new window.H.map.Marker({ lat: location.lat, lng: location.lng });
        initializedMap.addObject(marker);

        setMap(initializedMap);  // Store the map instance
      } catch (error) {
        console.error("Error initializing the map", error);
      }
    }
  }, [location, loading]);

  // Function to recenter the map to the user's live location
  const recenterMap = () => {
    if (map && location) {
      map.setCenter({ lat: location.lat, lng: location.lng });  // Recenter the map
      map.setZoom(19);  // Optionally reset zoom level
    }
  };

  // Function to report a complaint (just like recentering the map, it can have custom logic)
  const reportComplaint = () => {
    setComplaint(!complaint);  // Set the complaint state to true
  };

  // Resize the map canvas (useful when resizing the window)
  const resizeMap = () => {
    if (map) {
      map.getViewPort().resize();  // This will resize the map canvas based on the new container size
    }
  };

  // Handle window resize events
  useEffect(() => {
    window.addEventListener('resize', resizeMap);
    return () => {
      window.removeEventListener('resize', resizeMap);
    };
  }, [map]);

  const handleDateChange = (e) => {
    setDate(e.target.value);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  return (
    <>
      <div className="w-full h-screen m-0 p-0 md:w-[50%] md:mx-auto relative">
        <div className="h-[90vh] w-[100%] relative overflow-y-auto overflow-scroll overflow-x-hidden">
          {loading && <p className="absolute text-center top-1/2 left-1/2">Loading your location...</p>}
          {error && <p className="text-red-500">{error}</p>}
          {/* Map container */}
          <div
            ref={mapRef}
            className="w-full h-full absolute p-0 overflow-hidden"
          />
          {/* Recenter Button */}
          <button
            onClick={recenterMap}
            className="absolute cursor-pointer bottom-10 -right-16 px-20"
          >
            <img src="target.png" alt="recenter" className="h-8 w-8" />
          </button>
          {/* Report Complaint Button */}
          <button
            onClick={reportComplaint}
            className="absolute cursor-pointer bottom-24 -right-16 px-20"
          >
            <img src="icons8-plus-50.png" alt="report" className="h-8 w-8" />
          </button>
           {/* Display the complaint form if the complaint state is true */}
        {complaint && (
          <div className="complaint bg-gray-500 w-fit h-fit absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] pb-4 px-5 rounded-2xl">
            <h2 className="heading font-bold text-xl text-white">Raise Your Complaint</h2>
            {/* Image Upload */}
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageChange}
              className="bg-white h-6 w-full rounded-2xl px-2 pb-9 pt-2 my-2"
            />
            {/* Image Preview */}
            {image && (
              <div className="image-preview mt-2">
                <img src={image} alt="Preview" className="w-20 h-20" />
              </div>
            )}
            {/* Complaint Details */}
            <input
              type="text"
              placeholder="Problem"
              className="bg-white h-10 w-full rounded-2xl px-2 my-2"
            />
            <input
              type="text"
              placeholder="Area"
              className="bg-white h-10 w-full rounded-2xl px-2 my-2"
            />
            <input
              type="text"
              placeholder="Sector"
              className="bg-white h-10 w-full rounded-2xl px-2 my-2"
            />
            <input
              type="date"
              name="date"
              value={date}
              onChange={handleDateChange}
              className="rounded-xl h-10"
            />
            <input
              type="text"
              placeholder="Latitude"
              value={location?.lat || ""}
              className="bg-white h-10 w-full rounded-2xl px-2 my-2"
              
            />
            <input
              type="text"
              placeholder="Longitude"
              value={location?.lng || ""}
              className="bg-white h-10 w-full rounded-2xl px-2 my-2"
            
            />
            <button className="bg-green-500 h-10 w-full rounded-2xl px-2 my-2" onClick={() => setComplaint(false)}>Submit</button>
          </div>
        )}
        </div>

       

        <div className="footer bottom-0 w-full flex justify-center items-center sticky m-0">
          <Footer />
        </div>
      </div>
    </>
  );
};

export default MapPage;
