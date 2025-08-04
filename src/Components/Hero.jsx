import { ImageWithFallback } from "../ImageWithFallback";

export function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg"
          alt="Restaurant interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl mb-6">
          Enjoy Our Delicious 
          <span className="block text-orange-400">Meal </span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Experience the finest Somali dining with fresh
          ingredients, traditional recipes, and modern elegance
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 bg-orange-500 text-white hover:text-orange-500 hover:bg-white h-10 px-8">
            View Menu
          </button>
          <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 border bg-transparent text-white hover:bg-orange-500 hover:text-white h-10 px-8 border-white">
            Book Table
          </button>
        </div>
      </div>
    </section>
  );
}