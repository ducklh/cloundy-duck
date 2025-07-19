import React, { useState } from 'react';
import FoodWheel from './FoodWheel';

const Header: React.FC = () => {
    const [isFoodWheelOpen, setIsFoodWheelOpen] = useState(false);

    return (
        <>
            <header className="bg-white shadow-md">
                <div className="container mx-auto px-4 py-4">
                    <nav className="flex justify-center items-center">
                        <ul className="flex space-x-8">
                            <li>
                                <a
                                    href="#chung-ta"
                                    className="text-pink-custom-600 hover:text-pink-custom-800 font-medium text-lg transition-colors duration-200"
                                >
                                    Chúng ta
                                </a>
                            </li>
                            <li>
                                <button
                                    onClick={() => setIsFoodWheelOpen(true)}
                                    className="text-pink-custom-600 hover:text-pink-custom-800 font-medium text-lg transition-colors duration-200"
                                >
                                    Ăn gì
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>

            <FoodWheel
                isOpen={isFoodWheelOpen}
                onClose={() => setIsFoodWheelOpen(false)}
            />
        </>
    );
};

export default Header; 