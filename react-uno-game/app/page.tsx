import Link from 'next/link';
import Card from '../components/Card';

export default function Home() {

  return (
    <main className="w-full h-screen flex flex-col items-center justify-center table-environment text-white relative overflow-hidden">
      {/* 🧶 Linen Texture Overlay */}
      <div className="linen-texture absolute inset-0 opacity-10 pointer-events-none"></div>

      {/* 🎭 Decorative Hero Cards */}
      <div className="absolute top-20 left-[15%] -rotate-12 animate-card-in flex gap-6 pointer-events-none opacity-40">
        <Card color="red" value="7" />
        <Card color="blue" value="Skip" />
      </div>
      <div className="absolute bottom-20 right-[15%] rotate-12 animate-card-in flex gap-6 pointer-events-none opacity-40" style={{ animationDelay: '0.5s' }}>
        <Card color="yellow" value="Reverse" />
        <Card color="green" value="Draw 2" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-16 transform transition-all duration-1000 cursor-default animate-card-in">
          <div className="relative z-10 bg-black/60 backdrop-blur-3xl border-2 border-white/10 p-20 rounded-[4rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] text-center">
            <h1 className="text-[10rem] font-[900] italic text-transparent bg-clip-text bg-gradient-to-b from-[#F9D71C] to-[#d4b40d] drop-shadow-2xl mb-2 tracking-tighter leading-none">
              UNO!
            </h1>
            <div className="h-2 w-48 bg-[#F9D71C] mx-auto rounded-full mb-8 shadow-[0_0_20px_#F9D71C]"></div>
            <p className="text-3xl font-[900] tracking-[0.6em] uppercase opacity-60 italic">Elite Series</p>
          </div>
        </div>

        <Link href="/game">
          <button className="group relative px-24 py-10 bg-white text-black font-[900] italic text-3xl rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] hover:shadow-[#F9D71C]/20 hover:-translate-y-4 hover:scale-105 transition-all active:scale-95 overflow-hidden">
            <span className="relative z-10 tracking-[0.3em] uppercase">Enter Arena</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#F9D71C] to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </Link>
      </div>

      <footer className="absolute bottom-12 opacity-20 text-[10px] font-black tracking-[1em] uppercase">
        Digital Excellence &middot; BishmeetaThapa
      </footer>
    </main>
  );
}
