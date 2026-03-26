import { MapPin, Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import heroCeylon from "@/assets/images/hero_ceylon.jpg";



// Stats data
const stats = [
  { value: "Expert", label: "Local Knowledge" },
  { value: "Secure", label: "Online Booking" },
  { value: "24/7", label: "Travel Support" },
];

export const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    navigate(`/destinations${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Static Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroCeylon} 
          alt="Sri Lanka Travel Adventure" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container flex flex-col items-center text-center px-4 pt-32 md:pt-40 pb-4">
        <div className="flex flex-col items-center space-y-6">
          {/* Location Badge */}
          <div className="flex items-center gap-2 text-white/90 text-sm md:text-base">
            <MapPin className="w-4 h-4 text-[#26B1B8]" />
            <span>Discover the Pearl of the Indian Ocean</span>
          </div>

          {/* Main Headline */}
          <h1 className="flex flex-col items-center space-y-1 md:space-y-2">
            <span className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-white italic leading-tight">
              Your Gateway to
            </span>
            <span className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-[#26B1B8] italic leading-tight">
              Sri Lanka's <span className="hidden md:inline">Adventure</span>
            </span>
            <span className="text-3xl font-serif font-bold text-[#26B1B8] italic leading-tight md:hidden">
              Adventure
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xs md:text-base lg:text-lg xl:text-lg text-white/80 max-w-xl md:max-w-2xl lg:max-w-3xl leading-relaxed px-4">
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

              {/* Two matching words (static, not actions) */}
              <div className="hidden md:flex items-center gap-4 px-4 py-4 border-r border-gray-200 text-gray-500 text-sm">
                <span>Destinations</span>
                <span>Sri Lanka</span>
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
              <div key={index} className="text-center mt-4 sm:mt-4">
                <div className="text-base md:text-2xl lg:text-3xl xl:text-3xl font-bold text-white tracking-tight">{stat.value}</div>
                <div className="text-[9px] md:text-xs lg:text-xs xl:text-xs text-white/70 mt-1 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
