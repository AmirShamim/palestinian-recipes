export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-header mt-12 py-8 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-white/80">
              &copy; {currentYear} Palestinian Food Recipes by{" "}
              <span className="text-orange-500 font-medium">Malak Miqdad</span>
            </p>
            <p className="text-white/50 text-sm mt-1">
              All recipes are authentic and crafted with love.
            </p>
          </div>

          <div className="flex gap-6">
            <a
              href="#"
              className="text-white/60 hover:text-orange-500 transition-colors text-sm"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-orange-500 transition-colors text-sm"
            >
              Terms of Use
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-orange-500 transition-colors text-sm"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
