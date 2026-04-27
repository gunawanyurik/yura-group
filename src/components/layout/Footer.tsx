import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy-950 py-12 text-center text-white border-t-4 border-gold-500">
      <div className="container mx-auto px-6">
        <div className="flex justify-center mb-6">
          <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-gold-500 shadow-lg">
            <Image src="/logo-yura.png" alt="Logo Resmi YURA Group Jember" fill className="object-cover" />
          </div>
        </div>
        <h3 className="text-2xl font-bold mb-4">
          <span className="text-white">YURA</span>
          <span className="text-gold-500"> Ecosystem</span>
        </h3>
        <p className="text-gold-300 italic mb-8">"Satu Visi, Banyak Peluang, Satu Sistem"</p>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12 text-navy-300">
          <a href="https://instagram.com/yurabusinessgroup" target="_blank" rel="noopener noreferrer" className="hover:text-gold-500 transition-colors">@yurabusinessgroup</a>
          <span className="hidden md:block w-1.5 h-1.5 bg-gold-500 rounded-full"></span>
          <p className="text-center md:text-left">
            Jember, Jawa Timur, Indonesia
          </p>
        </div>
        
        <div className="border-t border-navy-800 pt-8 text-sm text-navy-400 pb-8 md:pb-0">
          &copy; {new Date().getFullYear()} YURA Business Ecosystem. All Rights Reserved. Built with Heart from Jember.
        </div>
      </div>
    </footer>
  );
}
