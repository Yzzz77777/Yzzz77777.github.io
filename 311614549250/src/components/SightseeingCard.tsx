import { Sightseeing } from "../data/sightseeing";

interface SightseeingCardProps {
  sightseeing: Sightseeing;
  onCardClick: (sightseeing: Sightseeing) => void;
}

const SightseeingCard = ({ sightseeing, onCardClick }: SightseeingCardProps) => {
  return (
    <div 
      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col"
      onClick={() => onCardClick(sightseeing)}
    >
      <div className="relative overflow-hidden h-48">
        <img 
          src={sightseeing.imageUrl} 
          alt={sightseeing.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-70"></div>
        <h3 className="absolute bottom-3 left-3 text-white text-xl font-bold">{sightseeing.name}</h3>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
          <span className="bg-white/90 text-blue-600 px-4 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
            查看详情
          </span>
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <p className="text-gray-600 text-sm line-clamp-2 flex-grow">{sightseeing.description}</p>
        <div className="mt-3 flex justify-between items-center">
          <span className="text-xs text-gray-500">
            <i className="fas fa-map-marker-alt mr-1"></i> {sightseeing.location.split('，')[0]}
          </span>
          <span className="text-xs text-gray-500">
            {sightseeing.hasTicket ? <i className="fas fa-ticket-alt mr-1 text-green-500"></i> : <i className="fas fa-ticket-alt mr-1 text-red-500"></i>}
            {sightseeing.hasTicket ? sightseeing.ticketPrice : "免费"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SightseeingCard;