function NavBar() {
  return (
    <nav className="bg-black text-white px-8 md:px-16 lg:px-24">
      <div className=" py-2 flex justify-center items-center">
        <div className="space-x-6 font-bold">
          <a href="#home" className=" hover:text-yellow-400">
            Home
          </a>
          <a href="#home" className="hover:text-yellow-400">
            About Me
          </a>
          <a href="#home" className="hover:text-yellow-400">
            Projects
          </a>
          <a href="#home" className="hover:text-yellow-400">
            Contacts
          </a>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
