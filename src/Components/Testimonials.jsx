import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Ayan Aden",
    text: "A wonderful experience! The Bariis Iskukaris and Maraq Mukimo were full of authentic flavors. The hospitality made us feel right at home.",
    rating: 5
  },
  {
    id: 2,
    name: "Hassan Mohamed",
    text: "The Sambuusa is crispy and delicious, and the atmosphere is warm and welcoming. Carshi Somali Restaurant is a gem in the city.",
    rating: 5
  },
  {
    id: 3,
    name: "Zahra Warsame",
    text: "Traditional Somali dishes served with genuine care. The Canjeero with honey was delightful. Highly recommend booking ahead!",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4 text-primary">What Our Guests Say</h2>
          <p className="text-xl text-gray-600">Real reviews from our valued customers</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border text-center p-6">
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-orange-400 text-orange-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
              <p className="text-primary">— {testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
