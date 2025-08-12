import React, { useState } from 'react'
import { LocateFixed } from "lucide-react";

type HeaderProps = {
  onSearch: (city: string) => void;
  onGeoLocate: (lat: number, lon: number) => void;
};


function Header({ onSearch, onGeoLocate }: HeaderProps) {
        const [city, setCity] = useState("");
        const [showSearch, setShowSearch] = useState(false);
        
        const handleSearch = (e: React.FormEvent) => {
            e.preventDefault();
            if (city.trim()) {
                onSearch(city);
                setShowSearch(false); // Close modal
                setCity(""); // Clear input
            }
        };
        
        const handleGeoLocate = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser.");
            return;
        }
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
            const { latitude, longitude } = position.coords;
            onGeoLocate(latitude, longitude);
            },
            () => alert("Unable to retrieve your location.")
        );
        };
  return (
    <header className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/20 backdrop-blur-md shadow-md px-4 py-3 rounded mb-6">
      <h1 className="text-lg sm:text-xl font-semibold text-blue-900">🌤️ Weather App</h1>

      <form onSubmit={handleSearch} className="flex w-full max-w-xl gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city..."
          className="flex-grow px-4 py-2 rounded border outline-none"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded whitespace-nowrap">
          Search
        </button>
        <button
          type="button"
          onClick={handleGeoLocate}
          className="bg-gray-200 text-blue-600 px-2 rounded hover:bg-gray-300 flex items-center"
          title="Use current location"
        >
          <LocateFixed />
        </button>
      </form>
    </header>
  )
}

export default Header
