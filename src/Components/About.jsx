import { ImageWithFallback } from "../ImageWithFallback";

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl mb-6 text-primary">
              Our Story
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Since 1990, Carshi Somali Restaurant has been serving 
                authentic Somali cuisine in the heart of the city. 
                Our passion for traditional recipes passed down 
                through generations drives everything we do.
              </p>
              <p>
                We source the freshest ingredients, using locally 
                grown spices and produce to create dishes full of 
                rich and vibrant flavors. From aromatic camel meat 
                stews to fragrant rice dishes, every plate tells a 
                story of Somali heritage and hospitality.
              </p>
              <p>
                Our experienced chefs blend time-honored cooking 
                techniques with modern presentation, offering a 
                unique dining experience that celebrates Somali culture.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl text-orange-500 mb-2">
                  30+
                </div>
                <div className="text-gray-600">
                  Years of Excellence
                </div>
              </div>
              <div>
                <div className="text-3xl text-orange-500 mb-2">
                  4000+
                </div>
                <div className="text-gray-600">
                  Happy Customers
                </div>
              </div>
              <div>
                <div className="text-3xl text-orange-500 mb-2">
                  10
                </div>
                <div className="text-gray-600">
                  Master Chefs
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://hiiraan.ca/2022/images/Oct/20221019638017422921129060.jpg" 
              alt="Chef Abdi Ali"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-lg max-w-xs">
              <h4 className="mb-2 text-primary">
                Chef Abdi Ali
              </h4>
              <p className="text-sm text-gray-600">
                Head Chef & Owner with 20+ years experience crafting 
                authentic Somali flavors
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
