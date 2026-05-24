import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { getPlaceById, getReviewsByPlace } from "../services/placeService";
import PlaceDetailSkeleton from "../components/skeletons/PlaceDetailSkeleton";
import ErrorCard from "../components/cards/ErrorCard";
import StarRating from "../components/reviews/StarRating";
import { useForm, Controller } from "react-hook-form";
import { createReview } from "../services/reviewService";
import toast, { Toaster } from "react-hot-toast";
import { uploadImage } from "../services/imageService";

const PlaceDetail = () => {
  const { id } = useParams();
  const [place, setPlace] = useState({});
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [preview, setPreview] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    control,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [placeData, reviewsData] = await Promise.all([
          getPlaceById(id),
          getReviewsByPlace(id),
        ]);
        setPlace(placeData);
        setReviews(reviewsData);
      } catch (err) {
        console.log("error:", err);
        setError(err.response?.data?.message || "Error al cargar datos");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const imageFile = watch("image");

  const onSubmit = async (data) => {
    try {

      const reviewPromise = createReview({
        rating: data.rating,
        comment: data.comment,
        placeId: id,
      });

      const response = await toast.promise(reviewPromise, {
        loading: "Publicando reseña...",
        success: "Reseña publicada 🎉",
        error: (err) => err.response.data || "Error al publicar la reseña",
      });


      const review = response.data
      const file = data.image?.[0];


      await uploadImage(review.id, file);
      
      reset();
      setPreview(null);

      setReviews((prev) => [response.data, ...prev]);
    } catch (err) {
      console.log("error: ", err.response);
    }
  };

  useEffect(() => {
    if (imageFile && imageFile[0]) {
      const file = imageFile[0];
      const url = URL.createObjectURL(file);
      setPreview(url);

      return () => URL.revokeObjectURL(url);
    }
  }, [imageFile]);

  if (loading) {
    return <PlaceDetailSkeleton />;
  }

  if (error) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <ErrorCard
          title={"Ocurrió un error"}
          description={
            "No se pudo cargar el lugar. Intenta nuevamente más tarde."
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
      <div className="max-w-4xl mx-auto">
        {/* Imagen */}
        <img
          src={
            place?.image ||
            "https://www.google.com/imgres?q=puente&imgurl=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F0%2F0a%2FGolden_Gate_Bridge_2021.jpg&imgrefurl=https%3A%2F%2Fes.wikipedia.org%2Fwiki%2FPuente_Golden_Gate&docid=boOwVv2szTfvTM&tbnid=isvQDsWELUuzCM&vet=12ahUKEwjit-m4suyTAxXYkYkEHcESNMsQnPAOegQIFhAB..i&w=4030&h=2852&hcb=2&ved=2ahUKEwjit-m4suyTAxXYkYkEHcESNMsQnPAOegQIFhAB"
          }
          alt={place.name}
          className="w-full h-64 object-cover rounded-2xl shadow-sm"
        />

        {/* Info */}
        <div className="mt-6">
          <h1 className="text-3xl font-bold text-gray-800">{place.name}</h1>

          <p className="text-gray-500 mt-2">
            {place.category} · {place.city}, {place.country}
          </p>

          <p className="text-gray-600 mt-4">{place.description}</p>
        </div>

        {/* Reviews */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Reseñas</h2>

          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white p-4 rounded-xl shadow-sm"
              >
                <span>{review.user.name}</span>
                <p className="text-yellow-500">{"⭐".repeat(review.rating)}</p>

                <p className="text-gray-700 mt-2">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Formulario */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-10 bg-white p-6 rounded-xl shadow-sm"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Deja tu reseña
          </h2>
          {/* This is the test opf  */}

          {/* Rating */}
          <div className="mb-4">
            <Controller
              name="rating"
              control={control}
              rules={{ required: "Debes seleccionar una calificación*" }}
              render={({ field }) => (
                <>
                  <StarRating value={field.value} onChange={field.onChange} />
                  <p className="text-sm text-gray-500 mt-1">
                    {field.value > 0
                      ? `Calificación: ${field.value}`
                      : "Selecciona una calificación"}
                  </p>
                </>
              )}
            />

            {errors.rating && (
              <span className="text-red-400 text-sm">
                {errors.rating.message}
              </span>
            )}
          </div>

          {/* Comentario */}
          <div>
            <textarea
              {...register("comment", { required: true })}
              placeholder="Escribe tu experiencia..."
              className="w-full border border-gray-300 rounded-lg p-3 resize-none"
              rows="6"
            />
            {errors.comment && (
              <span className="text-red-400 text-sm">
                Debe de escribir su experiencia*
              </span>
            )}
          </div>

          {/* Imagen */}
          <p>Selecciona una imagen</p>

          <div className="w-full max-w-2xl mx-auto mt-2">
            <label className="flex flex-col items-center justify-center w-full min-h-80 p-2 border border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="mt-4 w-60 h-60 object-cover rounded-lg"
                />
              )}
              <p className="mb-1 text-sm text-gray-500">JPG, PNG, JPEG</p>

              <span className="px-4 py-2 mt-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
                Seleccionar imagen
              </span>

              <input
                {...register("image", {
                  required: "Debes seleccionar una imagen*",
                  validate: {
                    fileType: (files) => {
                      const file = files?.[0];
                      return (
                        (file && file.type.startsWith("image/")) ||
                        "El archivo debe ser una imagen*"
                      );
                    },
                    fileSize: (files) => {
                      const file = files?.[0];
                      return (
                        (file && file.size <= 2 * 1024 * 1024) ||
                        "La imagen debe ser menor a 2MB*"
                      );
                    },
                  },
                })}
                type="file"
                accept="image/*"
                className="hidden"
              />
            </label>
            {errors.image && (
              <span className="text-red-400 text-sm">
                {errors.image.message}
              </span>
            )}
          </div>

          {/* Botón */}
          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-2 cursor-pointer rounded-lg mt-10 hover:bg-emerald-700 transition"
          >
            Publicar reseña
          </button>
        </form>
      </div>
    </div>
  );
};

export default PlaceDetail;
