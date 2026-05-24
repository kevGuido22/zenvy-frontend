const PlaceCard = ({name, category, city, country, img, onClick}) => {
  return (
    <div
      className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden cursor-pointer"
      onClick={onClick}
    >
      {/* Imagen */}
      <img src={img} alt={name} className="w-full h-40 object-cover" />

      {/* Info */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{name}</h2>

        <p className="text-sm text-gray-500">{category}</p>

        <p className="text-sm text-gray-400 mt-1">
          {city}, {country}
        </p>

        {/* Botón */}
        <button className="mt-4 w-full bg-emerald-600 text-white py-2 rounded-lg text-sm hover:bg-emerald-700 transition cursor-pointer">
          Ver lugar
        </button>
      </div>
    </div>
  );
};

export default PlaceCard;
