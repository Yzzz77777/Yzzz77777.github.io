import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { cities } from "../data/cities";
import CityCard from "../components/CityCard";
import Carousel from "../components/Carousel";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCities, setFilteredCities] = useState(cities);
  const [showSearchResult, setShowSearchResult] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredCities(cities);
      setShowSearchResult(false);
    } else {
      const results = cities.filter(city => 
        city.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCities(results);
      setShowSearchResult(true);
    }
  }, [searchTerm]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // 搜索逻辑已经在useEffect中处理
  };

  // 处理随机选择城市
  const handleRandomCity = () => {
    const randomIndex = Math.floor(Math.random() * cities.length);
    const randomCity = cities[randomIndex];
    navigate(`/city/${randomCity.id}`);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部搜索栏 */}
      <header className="bg-white shadow-sm py-6 sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">探索旅行</h1>
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索旅游城市..."
                value={searchTerm}
                onChange={handleInputChange}
                className="w-full py-3 px-5 pl-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
              <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            </div>
          </form>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="container mx-auto px-4 py-12">
        {/* 搜索结果展示 */}
        {showSearchResult && filteredCities.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">搜索结果 ({filteredCities.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredCities.map(city => (
                <CityCard key={city.id} city={city} />
              ))}
            </div>
          </div>
        )}

        {/* 热门城市展示 */}
        {!showSearchResult && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">热门旅游城市</h2>
            <Carousel 
              items={cities} 
              renderItem={(city) => <CityCard city={city} />} 
              itemsPerPage={3}
            />
          </div>
        )}

        {/* 搜索无结果提示 */}
        {showSearchResult && filteredCities.length === 0 && (
          <div className="text-center py-12">
            <i className="fas fa-search text-gray-300 text-5xl mb-4"></i>
            <h3 className="text-xl font-medium text-gray-700 mb-2">未找到匹配的城市</h3>
            <p className="text-gray-500">请尝试其他搜索词</p>
          </div>
        )}
      </main>

      {/* 随机城市盲盒 */}
      <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center">
        <div className="text-center mb-6">
          <p className="text-xl text-gray-700 font-medium">试试随机了解一个城市吧</p>
        </div>
        <button
          onClick={handleRandomCity}
          className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50 flex items-center"
        >
          <i className="fas fa-gift mr-2"></i> 开盲盒
        </button>
      </div>

      {/* 页脚 */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">© 2026 探索旅行 - 发现全球精彩</p>
        </div>
      </footer>
    </div>
  );
}