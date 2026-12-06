export default function Footer() {
  return (
    <footer className="mt-20 relative">

      {/* 🌊 Top Wavy Shape */}
      <svg viewBox="0 0 1440 320" className="-mb-2">
        <path
          fill="#22c55e"
          d="M0,256L1440,128V320H0Z"
        ></path>
      </svg>

      {/* Bottom Footer Bar */}
      <div className="bg-green-600 text-white text-center py-6">
        <p className="text-lg font-medium">
          © 2025 AgriLink — Built for Farmers with ❤️
        </p>
      </div>
    </footer>
  );
}
