import { useState, useCallback, useEffect } from 'react';

interface FormDataType {
  city: string;
  check_in: string;
  check_out: string;
  adults: number | null;
  children: number | null;
}

function App() {

  const [searchResult, setSearchResult] = useState<any>(null);

  const [formData, setFormData] = useState<FormDataType>({
    city: '',
    check_in: '',
    check_out: '',
    adults: 0,
    children: 0,
  });

  const submitForm = useCallback(async (e: any) => {
    e.preventDefault();
    console.log('Form submitted:', formData);

    const params = new URLSearchParams(formData);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/listings?${params.toString()}`).then(r => r.json());
      setSearchResult(response);
    } catch (e) {
      console.error(e);
    }

    // Here you can handle the form submission, e.g., send data to an API
  }, [formData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <h1 className="text-4xl font-bold text-white text-center mb-12">
          Find Your Perfect Stay
        </h1>

        <div className="bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-700 p-2">
          <form
            className="flex flex-col md:flex-row items-stretch gap-0"
            onSubmit={submitForm}>
            {/* City Field */}
            <div className="flex-1 border-r border-gray-600">
              <div className="p-4 h-full">
                <label htmlFor="city" className="block text-sm font-medium text-gray-300 mb-1">
                  Where
                </label>
                <input
                  required
                  type="text"
                  id="city"
                  value={formData.city}
                  onChange={(e: any) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Search destinations"
                  className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none text-lg font-medium"
                />
              </div>
            </div>

            {/* Check-in Date */}
            <div className="flex-1 border-r border-gray-600">
              <div className="p-4 h-full">
                <label htmlFor="checkin" className="block text-sm font-medium text-gray-300 mb-1">
                  Check in
                </label>
                <input
                  required
                  type="date"
                  id="checkin"
                  value={formData.check_in}
                  onChange={(e: any) => setFormData({ ...formData, check_in: e.target.value })}
                  className="w-full bg-transparent text-white focus:outline-none text-lg font-medium"
                />
              </div>
            </div>

            {/* Check-out Date */}
            <div className="flex-1 border-r border-gray-600">
              <div className="p-4 h-full">
                <label htmlFor="checkout" className="block text-sm font-medium text-gray-300 mb-1">
                  Check out
                </label>
                <input
                  type="date"
                  required
                  id="checkout"
                  value={formData.check_out}
                  onChange={(e: any) => setFormData({ ...formData, check_out: e.target.value })}
                  className="w-full bg-transparent text-white focus:outline-none text-lg font-medium"
                />
              </div>
            </div>

            {/* Adults Field */}
            <div className="flex-1 border-r border-gray-600">
              <div className="p-4 h-full">
                <label htmlFor="adults" className="block text-sm font-medium text-gray-300 mb-1">
                  Adults
                </label>
                <input
                  type="number"
                  required
                  id="adults"
                  min="0"
                  max="10"
                  value={formData.adults || ''}
                  onChange={(e: any) => setFormData({ ...formData, adults: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                  className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none text-lg font-medium"
                />
              </div>
            </div>

            {/* Children Field */}
            <div className="flex-1 border-r border-gray-600">
              <div className="p-4 h-full">
                <label htmlFor="children" className="block text-sm font-medium text-gray-300 mb-1">
                  Children
                </label>
                <input
                  type="number"
                  id="children"
                  min="0"
                  max="10"
                  value={formData.children || ''}
                  onChange={(e: any) => setFormData({ ...formData, children: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                  className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none text-lg font-medium"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="flex-none">
              <button
                type="submit"
                className="h-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white font-semibold px-8 rounded-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-800 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span className="hidden md:inline">Search</span>
                </div>
              </button>
            </div>
          </form>
        </div>

        {/* Mobile layout */}
        <div className="md:hidden mt-6 bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-700 p-6">
          <form className="space-y-4">
            <div>
              <label htmlFor="city-mobile" className="block text-sm font-medium text-gray-300 mb-2">
                Where
              </label>
              <input
                type="text"
                id="city-mobile"
                placeholder="Search destinations"
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkin-mobile" className="block text-sm font-medium text-gray-300 mb-2">
                  Check in
                </label>
                <input
                  type="date"
                  id="checkin-mobile"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="checkout-mobile" className="block text-sm font-medium text-gray-300 mb-2">
                  Check out
                </label>
                <input
                  type="date"
                  id="checkout-mobile"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="adults-mobile" className="block text-sm font-medium text-gray-300 mb-2">
                  Adults
                </label>
                <input
                  type="number"
                  id="adults-mobile"
                  min="0"
                  max="10"
                  value={formData.adults || ''}
                  onChange={(e: any) => setFormData({ ...formData, adults: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="children-mobile" className="block text-sm font-medium text-gray-300 mb-2">
                  Children
                </label>
                <input
                  type="number"
                  id="children-mobile"
                  min="0"
                  max="10"
                  value={formData.children || ''}
                  onChange={(e: any) => setFormData({ ...formData, children: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-800 shadow-lg"
            >
              Search
            </button>
          </form>
        </div>
      </div>
      {!!searchResult && (
        <div className='absolute bottom-0 left-0 right-0 bg-black/20 text-white text-xs font-monospace overflow-auto max-h-[200px]'>
          {JSON.stringify(searchResult)}
        </div>
      )}
    </div>
  );
}

export default App
