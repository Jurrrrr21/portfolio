export default function Header() {
  return (
    <header>
        <nav className="container mx-auto flex items-center justify-between p-4">
            <h1 className="text-2xl font-bold text-gray-800">
                <a href="#home">Jr<span className="text-blue-800">.</span></a>
            </h1>
            <ul className="flex space-x-10 bg-white shadow-md px-4 py-1 rounded-lg">
                <li><a href="#home" className="text-gray-900 hover:text-blue-800 p-[3px] rounded-lg text-[13px]">Home</a></li>
                <li><a href="#about" className="text-gray-900 hover:text-blue-800 p-[3px] rounded-lg text-[13px]">About Me</a></li>
                <li><a href="#projects" className="text-gray-900 hover:text-blue-800 p-[3px] rounded-lg text-[13px]">Projects</a></li>
                <li><a href="#contact" className="text-gray-900 hover:text-blue-800 p-[3px] rounded-lg text-[13px]">Contact Me</a></li>
            </ul>
            <button className="bg-white rounded-lg shadow-md p-[3px]">Toggle Dark</button>
        </nav>
    </header>
  );
}