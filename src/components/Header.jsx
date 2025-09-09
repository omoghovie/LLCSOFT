import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { BellIcon, UserCircleIcon, PlayIcon, Squares2X2Icon } from '@heroicons/react/24/outline';

const Header = () => {
  const userPosts = useSelector((state) => state.posts.userPosts);

  return (
    <header className="bg-white shadow-md text-gray-800 py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <button className="bg-purple-900 p-2.5 rounded-lg hover:bg-purple-800 transition-colors">
            <PlayIcon className="h-5 w-5 text-white" />
          </button>
          <Link to="/" className="text-base font-semibold tracking-wide text-purple-900">
            ARBIT BLOG
          </Link>
        </div>

        <div className="flex items-center space-x-6">
          <Link
            to="/create"
            className="border border-gray-300 text-gray-700 hover:border-gray-400 px-4 py-1 rounded-lg transition-colors relative"
          >
            <span className="absolute -top-2.5 left-1/2 transform -translate-x-1/2 bg-white text-blue-600 rounded-full px-2 text-sm font-medium border border-gray-200">10</span>
            <span className="text-lg font-medium block pt-1">Post</span>
          </Link>
          
          <button className="hover:text-blue-600 transition-colors">
            <BellIcon className="h-6 w-6" />
          </button>

          <button className="hover:text-blue-600 transition-colors">
            <Squares2X2Icon className="h-6 w-6" />
          </button>
          
          <button className="p-0.5 rounded-full border-2 border-gray-200 hover:border-blue-600 transition-colors overflow-hidden">
            <img 
              src="https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=John+Doe" 
              alt="Profile" 
              className="h-8 w-8 rounded-full object-cover"
            />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
