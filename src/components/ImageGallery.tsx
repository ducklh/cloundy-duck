import React from 'react';
import LoveAnimation from './LoveAnimation';
import LoveAnimation3 from './LoveAnimation3';
import LoveAnimation1 from './LoveAnimation1';
import LoveAnimation2 from './LoveAnimation2';
import LoveAnimation4 from './LoveAnimation4';

const ImageGallery: React.FC = () => {
    const images = [
        {
            id: 1,
            title: "19/07/2024",
            description: "Lần đầu gặp em",
            image: "/album/0.jpg"
        },
        {
            id: 2,
            title: "11/05/2025",
            description: "Sinh nhật em",
            image: "/album/1.jpg"
        },
        {
            id: 3,
            title: "Cùng đi Hội An",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/2.jpg"
        },
        {
            id: 4,
            title: "Vincom",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/3.jpg"
        },
        {
            id: 5,
            title: "Vincom",
            description: "Những khoảnh khắc quý giá",
            image: "/album/4.jpg"
        },
        {
            id: 6,
            title: "Album ảnh hồi bé của em",
            description: "Những khoảnh khắc ngọt ngào",
            image: "/album/5.jpg"
        },
        {
            id: 7,
            title: "Kỷ niệm đẹp",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/6.jpg"
        },
        {
            id: 8,
            title: "Jia Coffee",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/7.jpg"
        },
        {
            id: 9,
            title: "Những kỷ niệm đẹp",
            description: "Những khoảnh khắc đáng nhớ",
            image: "/album/8.jpg"
        },
        {
            id: 10,
            title: "Thời gian bên nhau",
            description: "Những trải nghiệm ngọt ngào",
            image: "/album/9.jpg"
        },
        {
            id: 11,
            title: "Kỷ niệm tuyệt vời",
            description: "Những khoảnh khắc quý giá",
            image: "/album/10.jpg"
        },
        {
            id: 12,
            title: "Khoảnh khắc đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/11.jpg"
        },
        {
            id: 13,
            title: "Những kỷ niệm đáng nhớ",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/12.jpg"
        },
        {
            id: 14,
            title: "Thời gian yêu nhau",
            description: "Những khoảnh khắc ngọt ngào",
            image: "/album/13.jpg"
        },
        {
            id: 15,
            title: "Kỷ niệm quý giá",
            description: "Những khoảnh khắc đẹp",
            image: "/album/14.jpg"
        },
        {
            id: 16,
            title: "Khoảnh khắc đáng nhớ",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/15.jpg"
        },
        {
            id: 17,
            title: "Thời gian bên nhau",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/16.jpg"
        },
        {
            id: 18,
            title: "Kỷ niệm đẹp",
            description: "Những khoảnh khắc quý giá",
            image: "/album/17.jpg"
        },
        {
            id: 19,
            title: "Những khoảnh khắc đẹp",
            description: "Những trải nghiệm ngọt ngào",
            image: "/album/19.jpg"
        },
        {
            id: 20,
            title: "Kỷ niệm tuyệt vời",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/20.jpg"
        },
        {
            id: 21,
            title: "Thời gian yêu nhau",
            description: "Những khoảnh khắc đáng nhớ",
            image: "/album/21.jpg"
        },
        {
            id: 22,
            title: "Khoảnh khắc quý giá",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/22.jpg"
        },
        {
            id: 23,
            title: "Những kỷ niệm đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/23.jpg"
        },
        {
            id: 24,
            title: "Kỷ niệm đáng nhớ",
            description: "Những khoảnh khắc ngọt ngào",
            image: "/album/24.jpg"
        },
        {
            id: 25,
            title: "Thời gian bên nhau",
            description: "Những khoảnh khắc quý giá",
            image: "/album/25.jpg"
        },
        {
            id: 26,
            title: "Khoảnh khắc đẹp",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/26.jpg"
        },
        {
            id: 27,
            title: "Những kỷ niệm đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/27.jpg"
        },
        {
            id: 28,
            title: "Kỷ niệm tuyệt vời",
            description: "Những khoảnh khắc đáng nhớ",
            image: "/album/28.jpg"
        },
        {
            id: 29,
            title: "Thời gian yêu nhau",
            description: "Những trải nghiệm ngọt ngào",
            image: "/album/29.jpg"
        },
        {
            id: 30,
            title: "Khoảnh khắc quý giá",
            description: "Những khoảnh khắc đẹp",
            image: "/album/30.jpg"
        },
        {
            id: 31,
            title: "Những kỷ niệm đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/31.jpg"
        },
        {
            id: 32,
            title: "Kỷ niệm đáng nhớ",
            description: "Những khoảnh khắc quý giá",
            image: "/album/32.jpg"
        },
        {
            id: 33,
            title: "Thời gian bên nhau",
            description: "Những trải nghiệm tuyệt vời",
            image: "/album/33.jpg"
        },
        {
            id: 34,
            title: "Khoảnh khắc đẹp",
            description: "Những khoảnh khắc ngọt ngào",
            image: "/album/34.jpg"
        },
        {
            id: 35,
            title: "Những kỷ niệm đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/35.jpg"
        },
        {
            id: 36,
            title: "Kỷ niệm tuyệt vời",
            description: "Những khoảnh khắc đáng nhớ",
            image: "/album/36.jpg"
        },
        {
            id: 37,
            title: "Thời gian yêu nhau",
            description: "Những trải nghiệm ngọt ngào",
            image: "/album/37.jpg"
        },
        {
            id: 38,
            title: "Khoảnh khắc quý giá",
            description: "Những khoảnh khắc đẹp",
            image: "/album/38.jpg"
        },
        {
            id: 39,
            title: "Những kỷ niệm đẹp",
            description: "Chia sẻ niềm vui cùng nhau",
            image: "/album/39.jpg"
        },
        {
            id: 40,
            title: "Kỷ niệm đáng nhớ",
            description: "Những khoảnh khắc quý giá",
            image: "/album/40.jpg"
        },
    ];

    return (
        <section className="memories" id="ky-niem">
            <div className="memories__inner">
                <div className="section-heading">
                    <p className="section-heading__eyebrow">Album của chúng mình</p>
                    <h2>Những ngày đáng nhớ</h2>
                    <p>Mỗi bức ảnh là một câu chuyện nhỏ, và câu chuyện đẹp nhất là những ngày mình có nhau.</p>
                </div>

                <div className="memories__grid">
                    {images.map((item, index) => (
                        <React.Fragment key={item.id}>
                            <article className="memory-card">
                                <div className="memory-card__image-wrap">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="memory-card__image"
                                        loading={index < 3 ? "eager" : "lazy"}
                                        decoding="async"
                                    />
                                    <span className="memory-card__heart" aria-hidden="true">♥</span>
                                </div>
                                <div className="memory-card__copy">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </article>

                            {(index + 1) % 6 === 0 && (
                                <div className="memories__interlude">
                                    <div className="memories__interlude-copy">
                                        <p className="section-heading__eyebrow">Những điều bé xinh</p>
                                        <h3>Tình yêu của chúng ta</h3>
                                        <p>Một chút dễ thương giữa album ngày dài.</p>
                                    </div>
                                    {(() => {
                                        const animationIndex = Math.floor((index + 1) / 6) - 1;
                                        const animations = [
                                            <LoveAnimation key="love" />,
                                            <LoveAnimation1 key="love1" />,
                                            <LoveAnimation2 key="love2" />,
                                            <LoveAnimation3 key="love3" />,
                                            <LoveAnimation4 key="love4" />
                                        ];
                                        return animations[animationIndex % animations.length];
                                    })()}
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ImageGallery; 