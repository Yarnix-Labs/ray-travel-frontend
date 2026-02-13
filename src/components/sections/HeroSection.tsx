import { MapPin, Search, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import heroImageBridge from "@/assets/images/bridge.jpg";

// Destination regions for the dropdown
const regions = ["All Regions", "Central Province", "Southern Province", "Western Province", "Uva Province"];

// Package types for the dropdown
const packageTypes = ["All Types", "Adventure", "Cultural", "Romantic", "Family", "Luxury"];

// Stats data
const stats = [
  { value: "Expert", label: "Local Knowledge" },
  { value: "Secure", label: "Online Booking" },
  { value: "24/7", label: "Travel Support" },
];

export const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [selectedType, setSelectedType] = useState("All Types");
  const [isRegionOpen, setIsRegionOpen] = useState(false);
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const navigate = useNavigate();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setIsRegionOpen(false);
      setIsTypeOpen(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (selectedRegion !== "All Regions") params.set("region", selectedRegion);
    if (selectedType !== "All Types") params.set("type", selectedType);
    navigate(`/destinations${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Static Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImageBridge})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container flex flex-col items-center text-center px-4 pt-32 md:pt-40 pb-16">
        <div className="flex flex-col items-center space-y-6">
          {/* Location Badge */}
          <div className="flex items-center gap-2 text-white/90 text-sm md:text-base">
            <MapPin className="w-4 h-4 text-[#26B1B8]" />
            <span>Sigiriya • Ella • Galle • Kandy</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-white italic leading-tight">
              Your Gateway to <span className="text-[#26B1B8] md:hidden">Sri Lanka's</span>
            </h1>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-[#26B1B8] italic leading-tight">
              <span className="hidden md:inline">Sri Lanka's</span> Adventure
            </h2>
          </div>

          {/* Subtitle */}
          <p className="text-sm md:text-lg text-white/80 max-w-2xl leading-relaxed px-4">
            Discover breathtaking destinations, immerse in rich culture,
            and create unforgettable memories on your perfect Sri Lankan journey.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="w-full max-w-4xl mt-8">
            <div className="flex items-center bg-white rounded-full shadow-2xl shadow-black/30 overflow-hidden p-1 md:p-0">
              {/* Search Input */}
              <div className="flex-1 flex items-center px-4 py-2 md:py-4 md:border-r border-gray-200">
                <Search className="w-4 h-4 md:w-5 md:h-5 text-gray-400 mr-2 md:mr-3 flex-shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search destinations..."
                  className="w-full bg-transparent text-gray-800 placeholder:text-gray-400 focus:outline-none text-xs md:text-base"
                />
              </div>

              {/* Region Dropdown - Hidden on mobile */}
              <div className="hidden md:block relative border-r border-gray-200">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsRegionOpen(!isRegionOpen);
                    setIsTypeOpen(false);
                  }}
                  className="flex items-center justify-between w-40 px-4 py-4 text-gray-700 text-base hover:bg-gray-50 transition-colors"
                >
                  <span className="truncate">{selectedRegion}</span>
                  <ChevronDown className={cn("w-4 h-4 ml-2 transition-transform", isRegionOpen && "rotate-180")} />
                </button>
                {isRegionOpen && (
                  <div className="absolute top-full left-0 right-0 w-48 bg-white rounded-lg shadow-xl z-50 py-2 mt-1">
                    {regions.map((region) => (
                      <button
                        key={region}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedRegion(region);
                          setIsRegionOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors",
                          selectedRegion === region ? "text-[#26B1B8] font-medium" : "text-gray-700"
                        )}
                      >
                        {region}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Type Dropdown - Hidden on mobile */}
              <div className="hidden md:block relative border-r border-gray-200">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsTypeOpen(!isTypeOpen);
                    setIsRegionOpen(false);
                  }}
                  className="flex items-center justify-between w-36 px-4 py-4 text-gray-700 text-base hover:bg-gray-50 transition-colors"
                >
                  <span className="truncate">{selectedType}</span>
                  <ChevronDown className={cn("w-4 h-4 ml-2 transition-transform", isTypeOpen && "rotate-180")} />
                </button>
                {isTypeOpen && (
                  <div className="absolute top-full left-0 right-0 w-44 bg-white rounded-lg shadow-xl z-50 py-2 mt-1">
                    {packageTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedType(type);
                          setIsTypeOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors",
                          selectedType === type ? "text-[#26B1B8] font-medium" : "text-gray-700"
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-[#26B1B8] hover:bg-[#20999F] text-white font-semibold px-4 md:px-8 py-2 md:py-4 rounded-full md:rounded-none transition-all duration-300 hover:shadow-lg active:scale-[0.98]"
              >
                <Search className="w-4 h-4" />
                <span className="hidden md:inline">Search Destinations</span>
                <span className="md:hidden">Search</span>
              </button>
            </div>
          </form>

          {/* Stats Section */}
          <div className="grid grid-cols-3 w-full max-w-md gap-4 mt-8 md:mt-12 md:flex md:items-center md:justify-center md:gap-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-lg md:text-3xl font-bold text-white tracking-tight">{stat.value}</div>
                <div className="text-[10px] md:text-sm text-white/70 mt-1 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
