import { useState } from "react";

interface CarouselProps {
  items: any[];
  renderItem: (item: any) => React.ReactNode;
  itemsPerPage?: number;
  className?: string;
}

const Carousel = ({ items, renderItem, itemsPerPage = 3, className = "" }: CarouselProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(items.length / itemsPerPage);
  
  const handlePrev = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };
  
  const handleNext = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };
  
  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = items.slice(startIndex, endIndex);

  return (
    <div className={`relative ${className}`}>
      <div className="flex flex-wrap -mx-2">
        {currentItems.map((item, index) => (
          <div key={item.id || index} className="w-full md:w-1/3 px-2 mb-6">
            {renderItem(item)}
          </div>
        ))}
      </div>
      
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-4">
          <button 
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 mr-2"
            onClick={handlePrev}
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          
          <div className="flex mx-4">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 mx-1 rounded-full transition-all duration-300 ${
                  currentPage === index ? "bg-blue-600 w-6" : "bg-gray-300"
                }`}
                onClick={() => setCurrentPage(index)}
              />
            ))}
          </div>
          
          <button 
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 ml-2"
            onClick={handleNext}
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default Carousel;