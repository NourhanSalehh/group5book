import React, { useState, createContext, useContext } from 'react';
import { useEffect } from 'react';
import one from "../../assets/1.jpg";
import two from "../../assets/2.jpg";
import three from "../../assets/3.jpg";
import four from "../../assets/4.jpg";
import five from "../../assets/5.jpg"


const ProfileContext = createContext();

const ProfileProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true' ? true : false;
    });
const [currentProfilePic, setCurrentProfilePic] = useState(() => {
    return localStorage.getItem('profilePic') || 'profile1';
    });
const [username, setUsername] = useState(() => {
    return localStorage.getItem('username') || '';
    });
const [userFeeling, setUserFeeling] = useState(() => {
    return localStorage.getItem('userFeeling') || '😊';
});

    useEffect(() => {
        localStorage.setItem('darkMode', darkMode);
        localStorage.setItem('profilePic', currentProfilePic);
        localStorage.setItem('username', username);
        localStorage.setItem('userFeeling', userFeeling);
    
    if (darkMode) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    }, [darkMode, currentProfilePic, username, userFeeling]);

    const resetAll = () => {
        setDarkMode(false);
        setCurrentProfilePic('profile1');
        setUsername('');
        setUserFeeling('😊');
    };

return (
    <ProfileContext.Provider 
        value={{
            darkMode,
            setDarkMode,
            currentProfilePic,
            setCurrentProfilePic,
            username,
            setUsername,
            userFeeling,
            setUserFeeling,
            resetAll
        }}
    >
    {children}
    </ProfileContext.Provider>
);
};

const useProfile = () => {
    return useContext(ProfileContext);
};

const profileImages = {
    profile1: one,
    profile2: two,
    profile3: three,
    profile4: four,
    profile5: five
};

const feelings = [
    '😊', '😂', '😍', '😎', '😢',
    '😡', '🙄', '😴', '🤔', '🤯'
];

const ProfileSidebar = () => {
    const {
        darkMode,
        setDarkMode,
        currentProfilePic,
        setCurrentProfilePic,
        username,
        setUsername,
        userFeeling,
        setUserFeeling,
        resetAll
    } = useProfile();

return (
    <div className={`fixed left-0 top-0 h-full w-64 flex flex-col border-r transition-colors duration-300 ${
        darkMode 
        ? 'bg-gray-800 text-white border-gray-700' 
        : 'bg-white text-gray-800 border-gray-200'
    }`}>
    {/* Profile Section */}
        <div className="p-4 flex flex-col items-center">
        <div className="relative mb-4">
            <img 
                src={profileImages[currentProfilePic]} 
                alt={`User profile ${currentProfilePic}`}
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
            />
        </div>
            <h2 className='username mb-3 '>nour</h2>
            <div className="flex space-x-2 mb-4">
                {Object.keys(profileImages).map((pic) => (
                    <button
                    key={pic}
                    onClick={() => setCurrentProfilePic(pic)}
                    className={`w-10 h-10 rounded-full overflow-hidden border-2 ${
                        currentProfilePic === pic 
                        ? 'border-blue-500' 
                        : darkMode 
                            ? 'border-gray-600' 
                            : 'border-gray-300'
                }`}
            >
                <img 
                    src={profileImages[pic]} 
                    alt={`Profile ${pic}`}
                    className="w-full h-full object-cover"
                />
            </button>
            ))}
        </div>
        
        <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            className={`w-full px-3 py-2 mb-4 rounded-md transition-colors duration-300 ${
                darkMode 
                ? 'bg-gray-700 text-white placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500' 
                : 'bg-gray-100 text-gray-800 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500'
            }`}
        />
        
        <div className="w-full mb-4">
            <div className={`flex items-center justify-between mb-2 px-2 ${
            darkMode ? 'text-gray-300' : 'text-gray-500'
            }`}>
            <span>How are you feeling?</span>
            <span>{userFeeling}</span>
        </div>
        <div className="grid grid-cols-5 gap-2">
            {feelings.map((feeling) => (
            <button
                key={feeling}
                onClick={() => setUserFeeling(feeling)}
                className={`w-full py-2 rounded-md transition-colors duration-300 flex items-center justify-center text-xl ${
                    userFeeling === feeling
                        ? 'bg-blue-500 text-white'
                        : darkMode
                        ? 'hover:bg-gray-700 bg-gray-800'
                        : 'hover:bg-gray-100 bg-white'
                }`}
            >
                {feeling}
            </button>
            ))}
            </div>
        </div>
    </div>
      {/* Theme and Reset Controls */}
        <div className="mt-auto p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
            <span className="font-medium">Dark Mode</span>
            <button
            onClick={() => setDarkMode(!darkMode)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
            darkMode ? 'bg-blue-500' : 'bg-gray-300'
            }`}
            >
            <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                darkMode ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
        </button>
    </div>
        
        <button
            onClick={resetAll}
            className={`w-full py-2 px-4 rounded-md transition-colors duration-300 ${
                darkMode
                ? 'bg-gray-700 hover:bg-gray-600 text-white'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
          }`}
        >
            Reset All 
        </button>
      </div>
    </div>
  );
};

export { ProfileSidebar, ProfileProvider, useProfile };

