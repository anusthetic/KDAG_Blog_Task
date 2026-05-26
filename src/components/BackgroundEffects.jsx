export default function BackgroundEffects() {
  return (
    <>
    
      {/* Orange Glow */}
      <div className="absolute w-96 h-96 bg-orange-500 rounded-full blur-[150px] opacity-20 right-0 top-40"></div>

      {/* Abstract Shapes */}
      <div className="absolute right-[-100px] top-40 rotate-[-35deg] opacity-90">

        <div className="w-72 h-28 bg-gradient-to-r from-orange-400 to-orange-700 rounded-full mb-8 animate-pulse"></div>

        <div className="w-96 h-32 bg-gradient-to-r from-orange-500 to-red-700 rounded-full mb-8"></div>

        <div className="w-[500px] h-36 bg-gradient-to-r from-orange-400 to-red-900 rounded-full"></div>

      </div>

      {/* Floating Particles */}

      <div className="absolute w-3 h-3 bg-white rounded-full top-20 left-40 blur-sm animate-ping"></div>

      <div className="absolute w-2 h-2 bg-white rounded-full top-60 left-96 blur-sm"></div>

      <div className="absolute w-4 h-4 bg-orange-400 rounded-full bottom-40 left-20 blur-md animate-bounce"></div>

      <div className="absolute w-2 h-2 bg-white rounded-full bottom-20 right-20 blur-sm animate-pulse"></div>

    </>
  );
}