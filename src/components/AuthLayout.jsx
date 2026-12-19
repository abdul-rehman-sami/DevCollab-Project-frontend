// The layout shared by the Login and Register pages:
// a big rounded card with the form on the left and a picture on the right.
// Each page puts its own form inside, using {children}.

function AuthLayout({ children }) {
  return (
    // Plain white page background
    <div className="min-h-screen flex items-center justify-center p-5 bg-white font-sans">
      {/* Big white card, split into 2 columns on medium screens and up */}
      {/* The shadow has no offset, so it shows evenly on all 4 sides */}
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-stone-50 rounded-3xl shadow-[0_0_45px_rgba(39,66,69,0.20)] p-3 md:h-[650px]">
        {/* LEFT: the form */}
        <div className="flex items-center justify-center px-6 py-10 sm:px-12">
          <div className="w-full max-w-sm">{children}</div>
        </div>

        {/* RIGHT: the picture (hidden on small phones) */}
        <div className="hidden md:block relative h-full rounded-2xl overflow-hidden bg-darkblue">
          <Picture />

          {/* Text on top of the picture */}
          <div className="absolute bottom-10 left-10 right-10 text-sapling">
            <p className="text-2xl font-semibold">Build great things, together.</p>
            <p className="mt-2 text-sm opacity-80">
              Plan projects, share tasks and track progress with your team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// A simple drawing of a sun, hills and trees, made with SVG shapes.
function Picture() {
  return (
    <svg
      viewBox="0 0 400 560"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
    >
      {/* Sky */}
      <rect width="400" height="560" fill="#274245" />

      {/* Sun */}
      <circle cx="280" cy="150" r="60" fill="#dfd6ae" />

      {/* Hills, from back to front */}
      <path d="M0 330 Q120 240 240 310 T400 280 V560 H0 Z" fill="#3a5a5c" />
      <path d="M0 390 Q100 320 210 380 T400 350 V560 H0 Z" fill="#4c6f6f" opacity="0.9" />
      <path d="M0 450 Q150 390 300 440 T400 430 V560 H0 Z" fill="#1c3133" />

      {/* Trees (a triangle on a small trunk) */}
      <polygon points="70,330 90,390 50,390" fill="#1c3133" />
      <rect x="67" y="390" width="6" height="14" fill="#1c3133" />

      <polygon points="110,345 126,395 94,395" fill="#1c3133" />
      <rect x="107" y="395" width="6" height="12" fill="#1c3133" />

      <polygon points="330,300 352,365 308,365" fill="#2c4a4c" />
      <rect x="327" y="365" width="6" height="14" fill="#2c4a4c" />
    </svg>
  );
}

export default AuthLayout;
