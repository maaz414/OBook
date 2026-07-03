import { useState } from "react";
import { Menu, X, Search,ArrowRight,Play,BookOpenText,LibraryBig,TabletSmartphone} from "lucide-react";
import title from "./assets/title.png";
import main from "./assets/main.png";
import badge from "./components/badge.jsx";
export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    "Home",
    "Books",
    "Categories",
    "About",
    "Contact",
  ];

  return (
    <>
    <header className="min-w-[360px] sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center align-left justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          
          <img
        src={title}
        alt="BookVerse Logo"
        className="h-20 w-20"
      />
      <div className="flex flex-col items-start gap-1">
        <h1 className="text-4xl font-bold text-slate-900 leading-none">
            Open Book
        </h1>
          <p className="text-xs tracking-[0.3em] uppercase text-slate-500 pl-3">LIBRARY FOR ALL</p>
      </div>
        
        </div>

        {/* Desktop Menu */}
        <nav className="hidden min-[1170px]:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item}
              href="#"
              className="font-small text-gray-700 transition hover:text-blue-600"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Desktop Right */}
        <div className="hidden items-center gap-4 md:flex">

          <div className=" flex-1 min-[1112px]:flex-none flex items-center rounded-xl border border-gray-300 px-4 py-2">
            <Search size={18} className="text-gray-500 shrink-0 " />
            <input
              type="text"
              placeholder="Search books..."
              className="ml-2 w-full bg-transparent outline-none"
            />
          </div>

          <button className="rounded-xl bg-[#052859] px-5 py-2 font-medium text-white transition hover:bg-blue-700">
            Login
          </button>

        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          open ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="space-y-4 border-t bg-white px-4 py-5">

          {navLinks.map((item) => (
            <a
              key={item}
              href="#"
              className="block rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-blue-600"
            >
              {item}
            </a>
          ))}

          <div className="flex items-center rounded-lg border px-3 py-2">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search books..."
              className="ml-2 flex-1 outline-none"
            />
          </div>

          <button className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white hover:bg-blue-700">
            Login
          </button>

        </div>
      </div>
    </header>
    <main>
      <div className="relative flex items-center justify-between">

        
          <div className="absolute w-50 left-16 top-10 z-10 ">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900">Every Book.</h1>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900">Every Reader.</h1>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-400">No Barriers.</h1>
            <div className="flex flex-wrap w-80">
              <p className="pt-5 ">Open Book is a digital library where every book has access and every mind has the right to read</p>
            </div>

            <div className="flex flex-row justify-start gap-4 pt-5 ">
              <div className="flex flex-row items-center rounded-xl bg-[#052859] px-5 py-2 gap-2 text-white transition hover:bg-orange-300">
                  <button className=" font-medium ">
                  Explore Books
                  </button>
                  <ArrowRight size={18}/>
              </div>
              <div className="flex flex-row items-center rounded-xl px-5 py-2 gap-2 text-[#052859]  border border-[#052859]  transition hover:bg-orange-300">
                <Play size={18} />
                <button>Watch Video</button>                
              </div>
              
            </div>

          <div>
            <div className=" w-full flex flex-col flex-wrap items-start pt-10 gap-8">
              <div className="flex flex-row items-center gap-4">
                <div className="w-14 h-14 rounded-full border border-gray-300 bg-gray-200 flex items-center justify-center">
                 <BookOpenText size={30} className="w-6 h-6 text-gray-700"/>
                </div>
            <div className="flex flex-col">
              <h3>Open Access</h3>
              <h3>Free to read for all</h3>
            </div>
              </div>
            <div className="flex flex-row items-center gap-4">
              <div className="w-14 h-14 rounded-full border border-gray-300 bg-gray-200 flex items-center justify-center">
                 <LibraryBig size={30} className="w-6 h-6 text-gray-700"/>
                </div>
          <div className="flex flex-col">
            <h3>Diverse Collection</h3>
            <h3>Books for every interest</h3>
          </div>
            </div>
          <div className="flex flex-row items-center gap-4">
            <div className="w-14 h-14 rounded-full border border-gray-300 bg-gray-200 flex items-center justify-center">
                 <TabletSmartphone size={30} className="w-6 h-6 text-gray-700"/>
            </div>
          <div className="flex flex-col">
            <h3>Anytime, Anywhere</h3>
            <h3>Read on any device</h3>
          </div>
          </div>
          
          </div>
          </div>
             
          </div>
          
          <img
              src={main}
              alt="Main Image"
              className=" pt-10 ml-auto w-[75%] h-auto opacity-50 md:opacity-60 lg:opacity-90 "
            />
          
          
          </div>
         <div className="flex flex-row items-center gap-4">
                <div className="w-14 h-14 rounded-full border border-gray-300 bg-gray-200 flex items-center justify-center">
                 <BookOpenText size={30} className="w-6 h-6 text-gray-700"/>
                </div>
            <div className="flex flex-col">
              <h3>Book For All</h3>
              <h3>We believe reading is a right, not a privilege.</h3>
            </div>
            <badge />
              </div>
    </main>
    
    </>
    
  );
}