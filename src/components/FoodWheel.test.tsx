import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import FoodWheel from './FoodWheel';

test('shows the food picker and its current menu', () => {
    render(<FoodWheel isOpen onClose={jest.fn()} />);

    expect(screen.getByRole('dialog', { name: /hôm nay ăn gì/i })).toBeInTheDocument();
    expect(screen.getByText('Cơm gà')).toBeInTheDocument();
    expect(screen.getByText('Bún bò')).toBeInTheDocument();
});

test('lets a couple add and remove menu items', () => {
    render(<FoodWheel isOpen onClose={jest.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: 'Chỉnh sửa' }));

    fireEvent.change(screen.getByRole('textbox', { name: 'Tên món ăn mới' }), {
        target: { value: 'Phở cuốn' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Thêm món ăn' }));

    expect(screen.getByText('Phở cuốn')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Xóa Bún bò' }));

    expect(screen.queryByText('Bún bò')).not.toBeInTheDocument();
});
