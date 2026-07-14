export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold text-blue-500">WorldWise</h2>
          <p className="text-gray-400 mt-2">
            Discover facts. Think critically.
          </p>
        </div>

        <div className="flex gap-8 mt-6 md:mt-0 text-gray-300">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>

      </div>

      <p className="text-center text-gray-500 mt-8 text-sm">
        © 2026 WorldWise. All rights reserved.
      </p>
    </footer>
  );
}