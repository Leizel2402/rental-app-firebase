import { useState, useEffect } from 'react';
import { SearchFiltersComponent } from '../components/SearchFilters';
import { PropertyCard } from '../components/PropertyCard';
import { Property, SearchFilters } from '../types';
import { motion } from 'framer-motion';
import { Home as HomeIcon, Search } from 'lucide-react';

export function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<SearchFilters>({
    city: '',
    minRent: 0,
    maxRent: 10000,
    beds: 0,
    baths: 0,
  });

  useEffect(() => {
    // Load properties from local JSON
    fetch('/data/properties.json')
      .then((response) => response.json())
      .then((data: Property[]) => {
        setProperties(data);
        setFilteredProperties(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading properties:', error);
        setLoading(false);
      });
  }, []);

 const handleSearch = (activeFilters: SearchFilters = filters) => {
  const filtered = properties.filter((property) => {
    const keyword = activeFilters.keyword?.toLowerCase() || "";

    const matchesKeyword =
      !keyword ||
      property.city.toLowerCase().includes(keyword) ||
      property.state.toLowerCase().includes(keyword) ||
      property.title.toLowerCase().includes(keyword) ||
      property.description.toLowerCase().includes(keyword);

    const matchesRent =
      property.rent >= activeFilters.minRent &&
      property.rent <= activeFilters.maxRent;

    const matchesBeds =
      activeFilters.beds === 0 || property.beds >= activeFilters.beds;
    const matchesBaths =
      activeFilters.baths === 0 || property.baths >= activeFilters.baths;

    return matchesKeyword && matchesRent && matchesBeds && matchesBaths;
  });

  setFilteredProperties(filtered);
};


  useEffect(() => {
    handleSearch();
  }, [properties]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading properties...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl inline-block mb-6">
                <HomeIcon className="h-16 w-16 text-white" />
              </div>
              <h1 className="text-4xl sm:text-6xl font-bold mb-6">
                Find Your Perfect
                <span className="block text-yellow-400">Rental Home</span>
              </h1>
              <p className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto">
                Discover amazing rental properties in top cities across the country. 
                Your dream home is just a search away.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Search and Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchFiltersComponent
          filters={filters}
          onFiltersChange={setFilters}
          onSearch={handleSearch}
        />

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="bg-blue-100 p-2 rounded-lg mr-3">
              <Search className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              {filteredProperties.length} Properties Found
            </h2>
          </div>
        </div>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-16"
          >
            <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md mx-auto">
              <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <Search className="h-12 w-12 text-gray-400" />
              </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No Properties Found</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-8">
              Try adjusting your search filters to find more rental properties.
            </p>
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                setFilters({
                  city: '',
                  minRent: 0,
                  maxRent: 10000,
                  beds: 0,
                  baths: 0,
                });
                handleSearch();
              }}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
            >
              Reset Filters
            </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}