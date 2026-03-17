function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 shadow-sm">

      <div className="flex items-center gap-2">
        <div className="bg-green-500 text-white p-2 rounded-lg">🌿</div>
        <h1 className="text-xl font-bold">PlantGuard</h1>
      </div>

      <ul className="flex gap-8 text-gray-600">
        <li className="cursor-pointer">Home</li>
        <li className="cursor-pointer">About</li>
        <li className="cursor-pointer">Mission & Vision</li>
        <li className="cursor-pointer">Contact</li>
      </ul>

      <div className="flex gap-4">
        <button className="text-gray-600">Login</button>

        <button className="bg-green-500 text-white px-4 py-2 rounded-lg">
          Sign Up
        </button>
      </div>

    </nav>
  );
}

export default Navbar;