import React, { useState, useEffect } from 'react';

const LoveCounter: React.FC = () => {
    const [timeElapsed, setTimeElapsed] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const startDate = new Date('2024-07-19T10:00:00');

        const updateTimer = () => {
            const now = new Date();
            const difference = now.getTime() - startDate.getTime();

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            setTimeElapsed({ days, hours, minutes, seconds });
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="love-clock" aria-label="Thời gian bên nhau">
            <div className="love-clock__inner">
                <div className="love-clock__intro">
                    <p className="section-heading__eyebrow">Từ ngày 19 tháng 7, 2024</p>
                    <h2>Mình đã bên nhau</h2>
                    <p>Và còn nhiều ngày thật đẹp phía trước.</p>
                </div>
                <div className="love-clock__values" aria-live="off">
                    <div className="love-clock__unit">
                        <span className="love-clock__value">{timeElapsed.days}</span>
                        <span className="love-clock__label">Ngày</span>
                    </div>
                    <div className="love-clock__unit">
                        <span className="love-clock__value">{timeElapsed.hours}</span>
                        <span className="love-clock__label">Giờ</span>
                    </div>
                    <div className="love-clock__unit">
                        <span className="love-clock__value">{timeElapsed.minutes}</span>
                        <span className="love-clock__label">Phút</span>
                    </div>
                    <div className="love-clock__unit">
                        <span className="love-clock__value">{timeElapsed.seconds}</span>
                        <span className="love-clock__label">Giây</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LoveCounter; 