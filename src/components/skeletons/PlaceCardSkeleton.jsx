const PlaceCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse">
      
      {/* Imagen */}
      <div className="w-full h-40 bg-gray-300"></div>

      {/* Contenido */}
      <div className="p-4 space-y-3">
        
        {/* Título */}
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>

        {/* Categoría */}
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>

        {/* Ubicación */}
        <div className="h-3 bg-gray-200 rounded w-2/3"></div>

      </div>
    </div>
  );
};

export default PlaceCardSkeleton;