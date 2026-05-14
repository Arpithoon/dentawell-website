export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-12">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center">
             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2c-4.418 0-8 3.582-8 8 0 4.135 4.545 10.745 7.07 13.568.497.553 1.363.553 1.86 0 C15.455 20.745 20 14.135 20 10c0-4.418-3.582-8-8-8z"/><path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></svg>
          </div>
          <span className="text-lg font-medium tracking-tight">DentaWell</span>
        </div>
        
        <p className="text-muted text-sm font-inter text-center md:text-left">
          &copy; {new Date().getFullYear()} DentaWell Clinic. All rights reserved. Precision Dentistry Reimagined.
        </p>
        
        <div className="flex gap-6 mt-4 md:mt-0 text-sm font-medium text-muted">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
