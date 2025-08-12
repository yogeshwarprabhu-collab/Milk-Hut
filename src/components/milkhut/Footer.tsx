import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="mt-20 border-t bg-background">
      <div className="container py-12 grid gap-8 md:grid-cols-4">
        <div>
          <h3 className="font-display text-xl">Milk Hut</h3>
          <p className="mt-2 text-sm text-foreground/70">Freshness you can taste.</p>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="mt-2 text-sm text-foreground/70">Phone: +91 7094200010</p>
          <p className="text-sm text-foreground/70">Email: info@milkhut.in</p>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-2 space-y-2 text-sm">
            <li><a href="#about" className="hover:underline">About Us</a></li>
            <li><a href="#products" className="hover:underline">Products</a></li>
            <li><a href="#farms" className="hover:underline">Our Farms</a></li>
            <li><a href="#order" className="hover:underline">Order Online</a></li>
          </ul>
        </div>
        <div>   
          <h4 className="font-semibold">Follow Us</h4>
          <div className="mt-2 flex gap-3">
            {/* <a aria-label="Facebook" href="PP className="p-2 rounded-full border hover:bg-secondary">
              <Facebook className="h-5 w-5" />
            </a> */}
            <a aria-label="Instagram" href="https://www.instagram.com/milkhut_/?utm_source=ig_web_button_share_sheet" className="p-2 rounded-full border hover:bg-secondary">
              <Instagram className="h-5 w-5" /> 
            </a>
            {/* <a aria-label="Twitter" href="#" className="p-2 rounded-full border hover:bg-secondary">
              <Twitter className="h-5 w-5" />
            </a> */}
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-6 text-sm text-foreground/70 text-center">
          © Milk Hut – Freshness You Can Taste
        </div>
      </div>
    </footer>
  );
};

export default Footer;