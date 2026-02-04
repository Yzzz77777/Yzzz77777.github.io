import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { cities } from "../data/cities";
import { sightseeingData, Sightseeing } from "../data/sightseeing";
import { foodData, Food } from "../data/food";
import { secretTalksData, SecretTalk } from "../data/secretTalks";
import SightseeingCard from "../components/SightseeingCard";
import FoodCard from "../components/FoodCard";
import Carousel from "../components/Carousel";
import Modal from "../components/Modal";

export default function CityDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const cityId = parseInt(id || "1");
  
  // 状态管理模态框显示
  const [showSightseeingModal, setShowSightseeingModal] = useState(false);
  const [selectedSightseeing, setSelectedSightseeing] = useState<Sightseeing | null>(null);
  
  const [showFoodModal, setShowFoodModal] = useState(false);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);

  // 状态管理悄悄话模态框
  const [showSecretTalkModal, setShowSecretTalkModal] = useState(false);
  const [secretTalks, setSecretTalks] = useState<SecretTalk[]>([]);
  
  // 查找对应的城市信息
  const city = cities.find(city => city.id === cityId);
  
  // 如果城市不存在，显示错误信息
  if (!city) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">城市不存在</h2>
        <button 
          onClick={() => navigate(-1)} 
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
        >
          返回
        </button>
      </div>
    );
  }
  
  // 获取该城市的景点、小吃和悄悄话数据，如果没有则使用默认数据
  const sightseeings = sightseeingData[cityId] || sightseeingData[1];
  const foods = foodData[cityId] || foodData[1];
  const citySecretTalks = secretTalksData[cityId] || secretTalksData[1];

  // 点击景点卡片处理函数
  const handleSightseeingClick = (sightseeing: Sightseeing) => {
    setSelectedSightseeing(sightseeing);
    setShowSightseeingModal(true);
  };

  // 点击小吃卡片处理函数
  const handleFoodClick = (food: Food) => {
    setSelectedFood(food);
    setShowFoodModal(true);
  };

  // 点击悄悄话按钮处理函数
  const handleSecretTalkClick = () => {
    setSecretTalks(citySecretTalks);
    setShowSecretTalkModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 城市头部信息 */}
      <div className="relative h-64 md:h-80">
        <img 
          src={city.imageUrl} 
          alt={city.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12">
          <button 
            onClick={() => navigate(-1)} 
            className="absolute top-6 left-6 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
          >
            <i className="fas fa-arrow-left"></i>
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-white">{city.name}</h1>
          <p className="text-white/90 mt-2 max-w-2xl">{city.description}</p>
        </div>
      </div>

      {/* 主要内容区域 */}
      <main className="container mx-auto px-4 py-12">
        {/* 热门景点 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
            <i className="fas fa-monument text-blue-600 mr-2"></i> 热门景点
          </h2>
          <Carousel 
            items={sightseeings} 
            renderItem={(sightseeing) => (
              <SightseeingCard 
                sightseeing={sightseeing} 
                onCardClick={handleSightseeingClick} 
              />
            )} 
            itemsPerPage={3}
          />
         </section>

        {/* 特色小吃 */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
            <i className="fas fa-utensils text-red-600 mr-2"></i> 特色小吃
          </h2>
          <Carousel 
            items={foods} 
            renderItem={(food) => (
              <FoodCard 
                food={food} 
                onCardClick={handleFoodClick} 
              />
            )} 
            itemsPerPage={3}
          />
        </section>
      </main>

      {/* 景点详情模态框 */}
      {selectedSightseeing && (
        <Modal 
          isOpen={showSightseeingModal} 
          onClose={() => setShowSightseeingModal(false)}
          className="animate-fadeIn"
        >
          <div className="relative">
            <img 
              src={selectedSightseeing.imageUrl} 
              alt={selectedSightseeing.name} 
              className="w-full h-64 object-cover rounded-t-xl"
            />
            <button 
              onClick={() => setShowSightseeingModal(false)} 
              className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-colors duration-300"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{selectedSightseeing.name}</h3>
            <p className="text-gray-600 mb-6">{selectedSightseeing.description}</p>
            
            <div className="space-y-4 text-gray-700">
              <div className="flex items-start">
                <i className="fas fa-map-marker-alt text-red-500 mt-1 mr-3 flex-shrink-0"></i>
                <div>
                  <h4 className="font-medium">位置</h4>
                  <p>{selectedSightseeing.location}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <i className={`fas fa-ticket-alt ${selectedSightseeing.hasTicket ? 'text-green-500' : 'text-red-500'} mt-1 mr-3 flex-shrink-0`}></i>
                <div>
                  <h4 className="font-medium">门票</h4>
                  <p>{selectedSightseeing.hasTicket ? selectedSightseeing.ticketPrice : "免费"}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <i className="fas fa-thumbs-up text-blue-500 mt-1 mr-3 flex-shrink-0"></i>
                <div>
                  <h4 className="font-medium">推荐理由</h4>
                  <p>{selectedSightseeing.recommendation}</p>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* 小吃详情模态框 */}
      {selectedFood && (
        <Modal 
          isOpen={showFoodModal} 
          onClose={() => setShowFoodModal(false)}
          className="animate-fadeIn"
        >
          <div className="relative">
            <img 
              src={selectedFood.imageUrl} 
              alt={selectedFood.name} 
              className="w-full h-64 object-cover rounded-t-xl"
            />
            <button 
              onClick={() => setShowFoodModal(false)} 
              className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-colors duration-300"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{selectedFood.name}</h3>
            <p className="text-gray-600 mb-6">{selectedFood.description}</p>
            
            <div className="space-y-4 text-gray-700">
              <div className="flex items-start">
                <i className="fas fa-map-marker-alt text-red-500 mt-1 mr-3 flex-shrink-0"></i>
                <div>
                  <h4 className="font-medium">发源地</h4>
                  <p>{selectedFood.origin}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <i className="fas fa-info-circle text-blue-500 mt-1 mr-3 flex-shrink-0"></i>
                <div>
                  <h4 className="font-medium">特点</h4>
                  <p>{selectedFood.features}</p>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* 悄悄话模态框 */}
      <Modal 
        isOpen={showSecretTalkModal} 
        onClose={() => setShowSecretTalkModal(false)}
        className="animate-fadeIn"
      >
        <div className="relative">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-32 rounded-t-xl flex items-center justify-center">
            <h3 className="text-2xl font-bold text-white flex items-center">
              <i className="fas fa-comment-dots mr-2"></i> 本地人私藏小秘密
            </h3>
          </div>
          <button 
            onClick={() => setShowSecretTalkModal(false)} 
            className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-colors duration-300"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="p-6">
          <div className="space-y-6">
            {secretTalks.map((talk, index) => (
              <div 
                key={talk.id} 
                className="bg-gray-50 p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <h4 className="text-lg font-semibold text-purple-700 mb-2">{talk.title}</h4>
                <p className="text-gray-700">{talk.content}</p>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* 悄悄话悬浮按钮 */}
      <button
        onClick={handleSecretTalkClick}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-purple-300 focus:ring-opacity-50 flex items-center justify-center z-30"
        aria-label="查看本地人悄悄话"
      >
         <i className="fas fa-user-secret text-xl"></i>
      </button>

      {/* 页脚 */}
      <footer className="bg-white border-t border-gray-200 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">© 2026 探索旅行 - 发现全球精彩</p>
        </div>
      </footer>
    </div>
  );
}