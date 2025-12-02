import Link from "next/link";

export default function NavBarSection() {
  return (
    <nav className="absolute top-0 left-0 w-full h-20 z-50 flex justify-center items-center">
      <div className="w-full max-w-[1400px] px-6 flex justify-between items-center">
        {/* Left Side */}
        <div className="flex items-center gap-10">
          <Link href="/" className="text-lg font-bold text-white flex items-center gap-2">
            {/* Simple Logo Placeholder */}
            <div className="w-5 h-5 bg-[#8A53FB] rounded-sm"></div>
            TaskFlow
          </Link>
          
          {/* Desktop Links */}
          <div className="hidden md:flex gap-6">
            {["Product", "Solutions", "Enterprise", "Pricing"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Link href="#" className="hidden sm:block text-sm font-medium text-white/70 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-white px-5 py-2 rounded-md bg-white/5 border border-white/15 hover:bg-white/15 hover:border-white/30 transition-all duration-200"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}