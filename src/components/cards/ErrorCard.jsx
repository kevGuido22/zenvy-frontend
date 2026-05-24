const ErrorCard = ({title, description}) => {
  return (
    <div className="bg-gray-50 px-4">
      <div className="bg-white shadow-md rounded-2xl p-8 text-center max-w-md w-full">
        <h3 className="text-2xl font-semibold text-red-500">
          {title}
        </h3>

        <p className="text-gray-500 mt-2">
          {description}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="mt-6 bg-emerald-600 text-white px-5 py-2 rounded-lg cursor-pointer hover:bg-emerald-700 transition"
        >
          Reintentar
        </button>
      </div>
    </div>
  );
};

export default ErrorCard;
