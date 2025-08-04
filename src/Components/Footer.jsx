import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-orange-500 text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl mb-4">CARSHI</h3>
            <p className="text-gray-300 mb-4">
              Authentic Somali cuisine served with passion and tradition in Mogadishu.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/carshisomali" target="_blank" rel="noopener noreferrer">
                <Facebook className="h-5 w-5 hover:text-blue-400 cursor-pointer transition-colors" />
              </a>
              <a href="https://www.instagram.com/carshi_hq/" target="_blank" rel="noopener noreferrer">
                <Instagram className="h-5 w-5 hover:text-blue-400 cursor-pointer transition-colors" />
              </a>
              <a href="https://twitter.com/carshisomali" target="_blank" rel="noopener noreferrer">
                <Twitter className="h-5 w-5 hover:text-blue-400 cursor-pointer transition-colors" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#home" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-blue-400 transition-colors">About</a></li>
              <li><a href="#menu" className="hover:text-blue-400 transition-colors">Menu</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Dine In</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Takeout</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Catering</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Private Events</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4">Contact Info</h4>
            <div className="text-gray-300 space-y-2">
              <p>456 Hargeisa Road</p>
              <p>Mogadishu, Somalia</p>
              <p>+252 61 234 5678</p>
              <p>info@carshisomali.com</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2025 Carshi Somali Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
