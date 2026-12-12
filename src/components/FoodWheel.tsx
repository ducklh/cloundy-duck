import React, { useState } from 'react';

interface FoodWheelProps {
    isOpen: boolean;
    onClose: () => void;
}

const FoodWheel: React.FC<FoodWheelProps> = ({ isOpen, onClose }) => {
    const [isSpinning, setIsSpinning] = useState(false);
    const [selectedFood, setSelectedFood] = useState<string | null>(null);
    const [currentDisplay, setCurrentDisplay] = useState<string>('');
    const [foods, setFoods] = useState([
        'Cơm gà',
        'Bún bò',
        'Mì quảng',
        'KFC',
        'Jollibee',
        'Dooki',
        'Bún đậu',
        'Bún mắm',
        'Bánh xèo'
    ]);
    const [newFood, setNewFood] = useState('');
    const [showFoodList, setShowFoodList] = useState(false);

    const startRandomSelection = () => {
        if (isSpinning || foods.length === 0) return;

        setIsSpinning(true);
        setSelectedFood(null);
        setCurrentDisplay('');

        // Random display interval
        const interval = setInterval(() => {
            const randomFood = foods[Math.floor(Math.random() * foods.length)];
            setCurrentDisplay(randomFood);
        }, 100);

        // Stop after 5 seconds and select final food
        setTimeout(() => {
            clearInterval(interval);
            const finalFood = foods[Math.floor(Math.random() * foods.length)];
            setSelectedFood(finalFood);
            setCurrentDisplay(finalFood);
            setIsSpinning(false);
        }, 5000);
    };

    const addFood = () => {
        if (newFood.trim() !== '' && !foods.includes(newFood.trim())) {
            setFoods([...foods, newFood.trim()]);
            setNewFood('');
        }
    };

    const removeFood = (index: number) => {
        setFoods(foods.filter((_, i) => i !== index));
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            addFood();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="food-dialog">
            <section
                className="food-dialog__panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="food-dialog-title"
            >
                <header className="food-dialog__header">
                    <div>
                        <p className="food-dialog__eyebrow">Một bữa ngon cho hai người</p>
                        <h2 className="food-dialog__title" id="food-dialog-title">Hôm nay ăn gì?</h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="food-dialog__close"
                        aria-label="Đóng vòng quay món ăn"
                    >
                        ×
                    </button>
                </header>

                <div className="food-dialog__body">
                    <section className="food-dialog__wheel-section" aria-label="Kết quả chọn món">
                        <div className={`food-dialog__dial${isSpinning ? ' food-dialog__dial--spinning' : ''}`}>
                            <div className="food-dialog__dial-inner">
                                <span className="food-dialog__dish-icon" aria-hidden="true">
                                    {isSpinning ? '🎲' : selectedFood ? '✨' : '🍜'}
                                </span>
                                <p className="food-dialog__dish-name">
                                    {isSpinning
                                        ? currentDisplay || 'Đang chọn...'
                                        : selectedFood || 'Đến lượt bạn chọn'}
                                </p>
                                <p className="food-dialog__dish-hint">
                                    {isSpinning
                                        ? 'Đang tìm món ngon...'
                                        : selectedFood
                                            ? 'Món ăn dành cho hôm nay'
                                            : 'Cùng để may mắn quyết định nhé'}
                                </p>
                            </div>
                        </div>
                        <p className="food-dialog__wheel-note">
                            {foods.length > 0
                                ? `${foods.length} món ngon đang chờ bạn`
                                : 'Thêm ít nhất một món để bắt đầu'}
                        </p>
                    </section>

                    <section className="food-dialog__menu-section" aria-label="Danh sách món ăn">
                        <div className="food-dialog__menu-heading">
                            <div>
                                <p className="food-dialog__menu-eyebrow">Thực đơn của hai đứa</p>
                                <h3>Có gì ngon nhỉ?</h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowFoodList(!showFoodList)}
                                className="food-dialog__edit-button"
                                aria-expanded={showFoodList}
                            >
                                {showFoodList ? 'Xong' : 'Chỉnh sửa'}
                            </button>
                        </div>

                        {showFoodList ? (
                            <div className="food-dialog__editor">
                                <div className="food-dialog__add-row">
                                    <input
                                        type="text"
                                        value={newFood}
                                        onChange={(e) => setNewFood(e.target.value)}
                                        onKeyDown={handleKeyPress}
                                        placeholder="Thêm món mới..."
                                        aria-label="Tên món ăn mới"
                                        className="food-dialog__input"
                                    />
                                    <button
                                        type="button"
                                        onClick={addFood}
                                        className="food-dialog__add-button"
                                        aria-label="Thêm món ăn"
                                    >
                                        +
                                    </button>
                                </div>

                                <div className="food-dialog__food-list">
                                    {foods.map((food, index) => (
                                        <div key={food} className="food-dialog__food-item">
                                            <span>{food}</span>
                                            <button
                                                type="button"
                                                onClick={() => removeFood(index)}
                                                className="food-dialog__remove-button"
                                                aria-label={`Xóa ${food}`}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                    {foods.length === 0 && (
                                        <p className="food-dialog__empty">Danh sách đang trống.</p>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="food-dialog__food-chips">
                                {foods.map((food) => (
                                    <span key={food} className="food-dialog__food-chip">{food}</span>
                                ))}
                                {foods.length === 0 && (
                                    <p className="food-dialog__empty">Thêm món yêu thích của hai bạn nhé.</p>
                                )}
                            </div>
                        )}
                    </section>
                </div>

                {selectedFood && !isSpinning && (
                    <p className="food-dialog__result" role="status">
                        Hôm nay mình ăn <strong>{selectedFood}</strong> nhé!
                    </p>
                )}

                <footer className="food-dialog__actions">
                    <button
                        type="button"
                        onClick={startRandomSelection}
                        disabled={isSpinning || foods.length === 0}
                        className="food-dialog__spin-button"
                    >
                        <span aria-hidden="true">{isSpinning ? '◌' : '✦'}</span>
                        {isSpinning ? 'Đang chọn món...' : 'Chọn món cho hôm nay'}
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="food-dialog__cancel-button"
                    >
                        Để mình nghĩ thêm
                    </button>
                </footer>
            </section>
        </div>
    );
};

export default FoodWheel; 