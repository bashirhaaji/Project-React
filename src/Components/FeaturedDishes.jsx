import { ImageWithFallback } from "../ImageWithFallback";


const dishes = [
  {
    id: 1,
    name: "Bariis Iskukaris",
    description: "Fragrant Somali rice cooked with spices, meat, and vegetables",
    price: "$15",
    image: "https://africandaafi.so/assets/img/portfolio/lunch/dheylo-neef.jpg"
  },
  {
    id: 2,
    name: "Maraq Mukimo",
    description: "Savory Somali soup with meat, beans, potatoes, and greens",
    price: "$12",
    image: "https://img-global.cpcdn.com/recipes/39594da3c2db94db/600x852cq80/mukimo-beef-stew-and-mixed-vegetables-recipe-main-photo.webp"
  },
  {
    id: 3,
    name: "Sambuusa",
    description: "Deep-fried pastry filled with spiced meat or vegetables",
    price: "$8",
    image: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/f39c/live/ab2446e0-d2e1-11ee-9a5b-e35447f6c53b.jpg.webp"
  },
  {
    id: 4,
    name: "Canjeero & Malawax",
    description: "Traditional Somali flatbreads served with honey or stew",
    price: "$7",
    image: "https://img.cdn4dd.com/p/fit=cover,width=1200,height=1200,format=auto,quality=90/media/photosV2/e9ca4ef5-3bce-4659-9ee9-77cc43bbd9f0-retina-large.jpg"
  }
];

export function FeaturedDishes() {
  return (
    <section id="menu" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4 text-primary">Carshi Somali Signature Dishes</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most beloved Somali dishes, crafted with authentic spices and traditional cooking methods.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish) => (
            <div key={dish.id} className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden">
                <ImageWithFallback
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl">{dish.name}</h3>
                  <span className="text-orange-500">{dish.price}</span>
                </div>
                <p className="text-gray-600">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
