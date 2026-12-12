import React, { useState } from 'react';
import FoodWheel from './FoodWheel';

const Header: React.FC = () => {
    const [isFoodWheelOpen, setIsFoodWheelOpen] = useState(false);

    return (
        <>
            <header className="site-header">
                <div className="site-header__inner">
                    <a className="site-brand" href="#dau-trang" aria-label="Về đầu trang">
                        <span className="site-brand__mark" aria-hidden="true">♥</span>
                        <span className="site-brand__copy">
                            <strong>Hồng Đức &amp; Hải Vân</strong>
                            <span>Một chuyện tình nhỏ</span>
                        </span>
                    </a>

                    <nav className="site-nav" aria-label="Điều hướng chính">
                        <a className="site-nav__link" href="#chung-ta">Chúng mình</a>
                        <a className="site-nav__link" href="#ky-niem">Kỷ niệm</a>
                        <button
                            type="button"
                            onClick={() => setIsFoodWheelOpen(true)}
                            className="site-nav__button"
                        >
                            Hôm nay ăn gì? <span aria-hidden="true">↗</span>
                        </button>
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