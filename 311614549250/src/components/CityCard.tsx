import { City } from "../data/cities";
import { useNavigate } from "react-router-dom";

interface CityCardProps {
  city: City;
}

const CityCard = ({ city }: CityCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/city/${city.id}`);
  };

  return (
    <div 
      className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full flex flex-col"
      onClick={handleClick}
    >
      <div className="relative overflow-hidden h-48">
        <img 
          src={city.imageUrl} 
          alt={city.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80"></div>
        <h3 className="absolute bottom-3 left-3 text-white text-xl font-bold">{city.name}</h3>
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <p className="text-gray-600 text-sm line-clamp-2 flex-grow">{city.description}</p>
        <div className="mt-3 text-right">
          <span className="inline-flex items-center text-blue-600 text-sm font-medium">
            了解更多 <i className="fas fa-arrow-right ml-1 text-xs group-hover:ml-2 transition-all duration-300"></i>
          </span>
        </div>
      </div>
    </div>
  );
};

export default CityCard;