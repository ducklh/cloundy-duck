import React, { useState, useEffect } from 'react';

const SlideBanner: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            title: "Những khoảnh khắc đẹp",
            subtitle: "Chia sẻ niềm vui cùng nhau",
            image: "/banner/1.png"
        },
        {
            id: 2,
            title: "Kỷ niệm tuyệt vời",
            subtitle: "Những khoảnh khắc quý giá",
            image: "/banner/2.png"
        },
        {
            id: 3,
            title: "Thời gian bên nhau",
            subtitle: "Những khoảnh khắc ngọt ngào",
            image: "/banner/3.png"
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [slides.length]);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    return (
        <div className="relative bg-gradient-to-r from-pink-custom-50 to-pink-custom-100 py-12">
            <div className="container mx-auto px-4">
                <div className="relative overflow-hidden rounded-lg shadow-xl">
                    <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                        {slides.map((slide, index) => (
                            <div key={slide.id} className="w-full flex-shrink-0">
                                <div className="relative h-96">
                                    <img
                                        src={slide.image}
                                        alt={slide.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                                        <div className="text-center text-white">
                                            <h2 className="text-4xl font-bold mb-4">{slide.title}</h2>
                                            <p className="text-xl">{slide.subtitle}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation dots */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 rounded-full transition-colors duration-200 ${index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SlideBanner; 