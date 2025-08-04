import { MapPin, Phone, Clock, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4 text-primary">Visit Us</h2>
          <p className="text-xl text-gray-600">Come experience authentic Somali dining</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border">
                <div className="p-6 text-center">
                  <MapPin className="h-8 w-8 text-orange-500 mx-auto mb-3" />
                  <h3 className="mb-2">Location</h3>
                  <p className="text-gray-600">
                    Carshi Somali Restaurant<br />
                    456 Hargeisa Road<br />
                    Mogadishu, Somalia
                  </p>
                </div>
              </div>
              
              <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border">
                <div className="p-6 text-center">
                  <Phone className="h-8 w-8 text-orange-500 mx-auto mb-3" />
                  <h3 className="mb-2">Phone</h3>
                  <p className="text-gray-600">+252 61 234 5678</p>
                </div>
              </div>
              
              <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border">
                <div className="p-6 text-center">
                  <Clock className="h-8 w-8 text-orange-500 mx-auto mb-3" />
                  <h3 className="mb-2">Hours</h3>
                  <p className="text-gray-600">
                    Sun-Thu: 12pm - 10pm<br />
                    Fri-Sat: 12pm - 11pm
                  </p>
                </div>
              </div>
              
              <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border">
                <div className="p-6 text-center">
                  <Mail className="h-8 w-8 text-orange-500 mx-auto mb-3" />
                  <h3 className="mb-2">Email</h3>
                  <p className="text-gray-600">info@carshisomali.com</p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 bg-orange-500 text-white hover:bg-orange-600 h-10 px-8">
                Make Reservation
              </button>
            </div>
          </div>
          
          <div className="rounded-lg overflow-hidden h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.5984725379673!2d45.29829991508189!3d2.020599157830833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3d58418a11f0bb35%3A0x4b27972c606e7d27!2sCarshi!5e0!3m2!1sen!2sso!4v1691155600000!5m2!1sen!2sso"              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Carshi Somali Restaurant Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
