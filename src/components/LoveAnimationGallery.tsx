import React, { useState } from 'react';
import LoveAnimation from './LoveAnimation';
import LoveAnimation1 from './LoveAnimation1';
import LoveAnimation2 from './LoveAnimation2';
import LoveAnimation3 from './LoveAnimation3';
import LoveAnimation4 from './LoveAnimation4';
import LoveAnimation5 from './LoveAnimation5';

const LoveAnimationGallery: React.FC = () => {
    const [currentAnimation, setCurrentAnimation] = useState(0);

    const animations = [
        { component: LoveAnimation, name: "Trái tim particles" },
        { component: LoveAnimation1, name: "Animation 1" },
        { component: LoveAnimation2, name: "Animation 2" },
        { component: LoveAnimation3, name: "Animation 3" },
        { component: LoveAnimation4, name: "Animation 4" },
        { component: LoveAnimation5, name: "Animation 5" }
    ];

    const CurrentAnimationComponent = animations[currentAnimation].component;

    return (
        <div className="mt-16">
            <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-pink-600 mb-4">
                    💕 Tình yêu của chúng ta 💕
                </h3>
                <p className="text-gray-600 text-lg mb-6">
                    Những trái tim đang nhảy múa vì tình yêu
                </p>

                {/* Navigation buttons */}
                <div className="flex justify-center space-x-2 mb-6">
                    {animations.map((animation, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentAnimation(index)}
                            className={`px-4 py-2 rounded-lg transition-colors duration-200 ${currentAnimation === index
                                    ? 'bg-pink-500 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            {animation.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Current Animation */}
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-4">
                <CurrentAnimationComponent />
            </div>
        </div>
    );
};

export default LoveAnimationGallery; 