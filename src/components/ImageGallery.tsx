import React from 'react';

const ImageGallery: React.FC = () => {
    const images = [
        {
            id: 1,
            title: "Khoảnh khắc đẹp",
            description: "Những kỷ niệm đáng nhớ",
            image: "/album/0.png"
        },
        {
            id: 2,
            title: "Thời gian bên nhau",
            description: "Những khoảnh khắc quý giá",
            image: "/album/1.png"
        },
        {
            id: 3,
            title: "Kỷ niệm ngọt ngào",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/2.png"
        },
        {
            id: 4,
            title: "Những khoảnh khắc đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/3.png"
        },
        {
            id: 5,
            title: "Kỷ niệm đáng nhớ",
            description: "Những khoảnh khắc quý giá",
            image: "/album/4.png"
        },
        {
            id: 6,
            title: "Thời gian yêu nhau",
            description: "Những khoảnh khắc ngọt ngào",
            image: "/album/5.png"
        },
        {
            id: 7,
            title: "Kỷ niệm đẹp",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/6.png"
        },
        {
            id: 8,
            title: "Khoảnh khắc quý giá",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/7.png"
        },
        {
            id: 9,
            title: "Những kỷ niệm đẹp",
            description: "Những khoảnh khắc đáng nhớ",
            image: "/album/8.png"
        },
        {
            id: 10,
            title: "Thời gian bên nhau",
            description: "Những trải nghiệm ngọt ngào",
            image: "/album/9.png"
        },
        {
            id: 11,
            title: "Kỷ niệm tuyệt vời",
            description: "Những khoảnh khắc quý giá",
            image: "/album/10.png"
        },
        {
            id: 12,
            title: "Khoảnh khắc đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/11.png"
        },
        {
            id: 13,
            title: "Những kỷ niệm đáng nhớ",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/12.png"
        },
        {
            id: 14,
            title: "Thời gian yêu nhau",
            description: "Những khoảnh khắc ngọt ngào",
            image: "/album/13.png"
        },
        {
            id: 15,
            title: "Kỷ niệm quý giá",
            description: "Những khoảnh khắc đẹp",
            image: "/album/14.png"
        },
        {
            id: 16,
            title: "Khoảnh khắc đáng nhớ",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/15.png"
        },
        {
            id: 17,
            title: "Thời gian bên nhau",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/16.png"
        },
        {
            id: 18,
            title: "Kỷ niệm đẹp",
            description: "Những khoảnh khắc quý giá",
            image: "/album/17.png"
        },
        {
            id: 19,
            title: "Những khoảnh khắc đẹp",
            description: "Những trải nghiệm ngọt ngào",
            image: "/album/19.png"
        },
        {
            id: 20,
            title: "Kỷ niệm tuyệt vời",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/20.png"
        },
        {
            id: 21,
            title: "Thời gian yêu nhau",
            description: "Những khoảnh khắc đáng nhớ",
            image: "/album/21.png"
        },
        {
            id: 22,
            title: "Khoảnh khắc quý giá",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/22.png"
        },
        {
            id: 23,
            title: "Những kỷ niệm đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/23.png"
        },
        {
            id: 24,
            title: "Kỷ niệm đáng nhớ",
            description: "Những khoảnh khắc ngọt ngào",
            image: "/album/24.png"
        },
        {
            id: 25,
            title: "Thời gian bên nhau",
            description: "Những khoảnh khắc quý giá",
            image: "/album/25.png"
        },
        {
            id: 26,
            title: "Khoảnh khắc đẹp",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/26.png"
        },
        {
            id: 27,
            title: "Những kỷ niệm đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/27.png"
        },
        {
            id: 28,
            title: "Kỷ niệm tuyệt vời",
            description: "Những khoảnh khắc đáng nhớ",
            image: "/album/28.png"
        },
        {
            id: 29,
            title: "Thời gian yêu nhau",
            description: "Những trải nghiệm ngọt ngào",
            image: "/album/29.png"
        },
        {
            id: 30,
            title: "Khoảnh khắc quý giá",
            description: "Những khoảnh khắc đẹp",
            image: "/album/30.png"
        },
        {
            id: 31,
            title: "Những kỷ niệm đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/31.png"
        },
        {
            id: 32,
            title: "Kỷ niệm đáng nhớ",
            description: "Những khoảnh khắc quý giá",
            image: "/album/32.png"
        },
        {
            id: 33,
            title: "Thời gian bên nhau",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/33.png"
        },
        {
            id: 34,
            title: "Khoảnh khắc đẹp",
            description: "Những khoảnh khắc ngọt ngào",
            image: "/album/34.png"
        },
        {
            id: 35,
            title: "Những kỷ niệm đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/35.png"
        },
        {
            id: 36,
            title: "Kỷ niệm tuyệt vời",
            description: "Những khoảnh khắc đáng nhớ",
            image: "/album/36.png"
        },
        {
            id: 37,
            title: "Thời gian yêu nhau",
            description: "Những trải nghiệm ngọt ngào",
            image: "/album/37.png"
        },
        {
            id: 38,
            title: "Khoảnh khắc quý giá",
            description: "Những khoảnh khắc đẹp",
            image: "/album/38.png"
        },
        {
            id: 39,
            title: "Những kỷ niệm đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/39.png"
        },
        {
            id: 40,
            title: "Kỷ niệm đáng nhớ",
            description: "Những khoảnh khắc quý giá",
            image: "/album/40.png"
        },
    ];

    return (
        <section className="py-16 bg-gradient-to-b from-white to-pink-custom-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-pink-custom-800 mb-4">
                        Khám phá những điều tuyệt vời
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Chia sẻ những khoảnh khắc đẹp và những món ăn ngon cùng nhau
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {images.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
                        >
                            <div className="relative overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-96 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-pink-custom-800 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600">
                                    {item.description}
                                </p>
                                {/* <button className="mt-4 px-6 py-2 bg-pink-custom-500 text-white rounded-lg hover:bg-pink-custom-600 transition-colors duration-200">
                                    Xem thêm
                                </button> */}
                            </div>
                        </div>
                    ))}
                </div>

                {/* <div className="text-center mt-12">
                    <button className="px-8 py-3 bg-pink-custom-600 text-white rounded-lg hover:bg-pink-custom-700 transition-colors duration-200 text-lg font-medium">
                        Xem tất cả
                    </button>
                </div> */}
            </div>
        </section>
    );
};

export default ImageGallery; 