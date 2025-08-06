import { FaTwitter, FaLinkedin, FaInstagram, FaGithubSquare } from "react-icons/fa";

const NavBar = () => {
    return (
        <nav className="flex items-center justify-between py-6">
            <div className="flex flex-shrink-0 items-center">
                <a href="/" aria-label="Home" className="text-2xl font-bold">
                    
                </a>
            </div>
            <div className="m-8 flex items-center justify-center gap-4 text-2xl">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" 
                   className='text-black hover:text-gray-700 transition-colors duration-300 transform hover:scale-110'>
                    <FaTwitter size={20} color="white" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" 
                   className='text-black hover:text-gray-700 transition-colors duration-300 transform hover:scale-110'>
                    <FaLinkedin size={20} color="white"/>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                   className='text-black hover:text-gray-700 transition-colors duration-300 transform hover:scale-110'>
                    <FaInstagram size={20} color="white" />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" 
                   className='text-black hover:text-gray-700 transition-colors duration-300 transform hover:scale-110'>
                    <FaGithubSquare size={20} color="white"/>
                </a>
            </div>
        </nav>
    );
}

export default NavBar;
