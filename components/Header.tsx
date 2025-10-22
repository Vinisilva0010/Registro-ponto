
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <svg
              className="h-10 w-10 text-indigo-500"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4ZM10.2929 7.29289C9.90237 6.90237 9.2692 6.90237 8.87868 7.29289L6.17157 10H10V12H6L5.29289 12.7071C4.90237 13.0976 4.90237 13.7308 5.29289 14.1213L8.87868 17.7071C9.2692 18.0976 9.90237 18.0976 10.2929 17.7071C10.6834 17.3166 10.6834 16.6834 10.2929 16.2929L8.41421 14.4142L14.7071 14.4142C15.0976 14.4142 15.4142 14.0976 15.4142 13.7071V10.7071C15.4142 10.3166 15.0976 10 14.7071 10H10.4142L10.2929 7.29289Z"
              />
            </svg>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Zanvexis <span className="text-indigo-400">Ponto Online</span>
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
