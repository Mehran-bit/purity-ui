const Footer = () => {
  return (
    <footer className="flex flex-col md:flex-row items-center justify-between p-[1vh] text-gray-600 text-[0.9vw]">
      <div className="flex items-center mb-[0.5vh] md:mb-0">
        <span>
          © 2025, Made with ❤️ by{" "}
          Mehran Ali{" "}
          for a better web.
        </span>
      </div>

      {/* Right section: Navigation links */}
      <nav className="flex space-x-[1vw]">
        <a
          href="/"
          className="text-gray-600 hover:text-blue-600 transition-colors"
        >
          Creative Tim
        </a>
        <a
          href="/"
          className="text-gray-600 hover:text-blue-600 transition-colors"
        >
          Blog
        </a>
        <a
          href="/"
          className="text-gray-600 hover:text-blue-600 transition-colors"
        >
          License
        </a>
      </nav>
    </footer>
  );
};

export default Footer;
