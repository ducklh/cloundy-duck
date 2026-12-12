import React, { useEffect, useState } from 'react';

const slides = [
    {
        id: 1,
        title: "Những khoảnh khắc đẹp",
        subtitle: "Chia sẻ niềm vui cùng nhau",
        image: "/banner/1.jpg"
    },
    {
        id: 2,
        title: "Kỷ niệm tuyệt vời",
        subtitle: "Những khoảnh khắc quý giá",
        image: "/banner/2.jpg"
    },
    {
        id: 3,
        title: "Thời gian bên nhau",
        subtitle: "Những khoảnh khắc ngọt ngào",
        image: "/banner/3.jpg"
    }
];

const SlideBanner: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const goToSlide = (index: number) => setCurrentSlide(index);

    return (
        <section className="story" id="dau-trang" aria-label="Câu chuyện của chúng mình">
            <div className="story__layout">
                <div className="story__carousel" aria-label="Ảnh nổi bật">
                    <div
                        className="story__slides"
                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                    >
                        {slides.map((slide) => (
                            <div key={slide.id} className="story__slide">
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="story__image"
                                    fetchPriority={slide.id === 1 ? "high" : "auto"}
                                />
                                <div className="story__caption">
                                    <p className="story__eyebrow">Mỗi ngày bên nhau</p>
                                    <h1>{slide.title}</h1>
                                    <p>{slide.subtitle}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="story__dots" aria-label="Chọn ảnh nổi bật">
                        {slides.map((slide, index) => (
                            <button
                                key={slide.id}
                                type="button"
                                onClick={() => goToSlide(index)}
                                className={`story__dot${index === currentSlide ? " story__dot--active" : ""}`}
                                aria-label={`Hiển thị ảnh ${index + 1}: ${slide.title}`}
                                aria-current={index === currentSlide ? "true" : undefined}
                            />
                        ))}
                    </div>
                </div>

                <article className="story__letter" id="chung-ta">
                    <span className="story__letter-mark" aria-hidden="true">✉</span>
                    <p className="story__eyebrow">Một lời nhắn nhỏ</p>
                    <h2>Gửi Hải Vân yêu dấu</h2>
                    <p className="story__letter-copy">
                        Gửi Hải Vân của anh,<br />
                        Mỗi khi nhìn thấy em, trái tim anh lại rung động như lần đầu gặp gỡ.
                        Nụ cười của em là ánh sáng soi đường cho anh.
                        Anh yêu em nhiều lắm.
                    </p>
                    <div className="story__signature">
                        <span>Hồng Đức</span>
                        <span aria-hidden="true">♥</span>
                    </div>
                </article>
            </div>
        </section>
    );
};

export default SlideBanner; 