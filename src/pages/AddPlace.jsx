import { useForm } from "react-hook-form";
import { useState } from "react";

const AddPlace = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [images, setImages] = useState([]);
  const [previewImgs, setPreviewImgs] = useState();
  const [error, setError] = useState(null);

  const onSubmit = async (data) => {
    console.log(data);
  };

  return (
    <section>
      <h2 className="text-2xl font-bold mb-8">Agregar lugar</h2>
      <form className="flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
        {/* Imagen */}

        <div className="w-full mx-auto mt-2 grid gap-2">
          <p className="text-lg">Selecciona una imagen</p>
          <label className="flex flex-col items-center justify-center w-full min-h-80 p-2 border border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
            <div className="gap-2 grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] w-full justify-center">
              {previewImgs?.map((preview, index) => (
                <img
                  key={index}
                  src={preview}
                  alt={`preview-${index}`}
                  className="w-full h-80 object-cover rounded-lg m-auto"
                />
              ))}
            </div>

            <div className="flex flex-col items-center text-center">
              <p className="mb-1 text-sm text-gray-500">JPG, PNG, JPEG</p>
              <span className="px-4 py-2 mt-2 text-white bg-zinc-800 rounded-lg hover:bg-zinc-900">
                Seleccionar imagen
              </span>
            </div>

            <input
              {...register("image", {
                required: "Debes seleccionar una imagen*",
                onChange: (e) => {
                  const files = Array.from(e.target.files);

                  setImages(files);
                  setPreviewImgs(
                    files.map((file) => URL.createObjectURL(file)),
                  );
                },
                validate: {
                  maxFiles: (files) =>
                    files.length <= 5 || "Puedes subir un máximo de 5 imágenes",

                  fileType: (files) =>
                    Array.from(files).every((file) =>
                      file.type.startsWith("image/"),
                    ) || "Todos los archivos deben de ser imágenes",

                  fileSize: (files) =>
                    Array.from(files).every(
                      (file) => file.size <= 2 * 1024 * 2014,
                    ) || "Cada imagen debe ser menor a 2MB",
                },
              })}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
            />
          </label>
          {errors.image && (
            <span className="text-red-400 text-sm">{errors.image.message}</span>
          )}
        </div>

        <div>
          
        </div>

        <div className="grid gap-2">
          <label htmlFor="name" className="text-lg">
            Agregar nombre
          </label>
          <input
            type="text"
            name=""
            id="name"
            className="border border-gray-300 rounded-lg"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="description" className="text-lg">
            Agregar descripción
          </label>
          <textarea
            name="description"
            id="description"
            className="border rounded-lg border-gray-300 h-40"
            {...register("description")}
          ></textarea>
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="w-full bg-emerald-600 text-white py-2 cursor-pointer rounded-lg mt-10 hover:bg-emerald-700 transition"
        >
          Publicar reseña
        </button>
      </form>
    </section>
  );
};

export default AddPlace;
