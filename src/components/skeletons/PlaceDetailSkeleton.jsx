const PlaceDetailSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10 animate-pulse">
      <div className="max-w-4xl mx-auto">
        
        {/* Imagen */}
        <div className="w-full h-64 bg-gray-300 rounded-2xl shadow-sm"></div>

        {/* Info */}
        <div className="mt-6 space-y-3">
          <div className="h-6 bg-gray-300 rounded w-2/3"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>

        {/* Reviews */}
        <div className="mt-10">
          <div className="h-5 bg-gray-300 rounded w-1/4 mb-4"></div>

          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="bg-white p-4 rounded-xl shadow-sm space-y-2"
              >
                <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
                <div className="h-3 bg-gray-200 rounded w-5/6"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Formulario */}
        <div className="mt-10 bg-white p-6 rounded-xl shadow-sm">
          <div className="h-5 bg-gray-300 rounded w-1/3 mb-4"></div>

          {/* Select */}
          <div className="h-10 bg-gray-200 rounded-lg mb-4"></div>

          {/* Textarea */}
          <div className="h-24 bg-gray-200 rounded-lg mb-4"></div>

          {/* Input file */}
          <div className="h-10 bg-gray-200 rounded-lg mb-4"></div>

          {/* Botón */}
          <div className="h-10 bg-gray-300 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};

export default PlaceDetailSkeleton;