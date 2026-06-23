import React, { useState, useEffect } from 'react';
import './ColorConverter.css';

const ColorConverter: React.FC = () => {
  const [hexInput, setHexInput] = useState<string>('');
  const [rgb, setRgb] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [bgColor, setBgColor] = useState<string>('#ffffff');

  // Функция проверки HEX-строки (полной, с #)
  const isValidHex = (hex: string): boolean => {
    return /^#[0-9A-Fa-f]{6}$/.test(hex);
  };

  // Функция конвертации HEX в RGB
  const hexToRgb = (hex: string): string | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return null;
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    return `rgb(${r}, ${g}, ${b})`;
  };

  // Обработчик изменения ввода
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setHexInput(value);

    // Если длина меньше 7 – сбрасываем ошибку и результат
    if (value.length < 7) {
      setError('');
      setRgb('');
      return;
    }

    // Если ровно 7 символов – проверяем
    if (value.length === 7) {
      if (isValidHex(value)) {
        setError('');
        const rgbValue = hexToRgb(value);
        if (rgbValue) {
          setRgb(rgbValue);
          setBgColor(value); // меняем фон
        }
      } else {
        setError('Некорректный HEX-код. Используйте формат #RRGGBB');
        setRgb('');
      }
    }
  };

  // Сброс фона при монтировании (опционально)
  useEffect(() => {
    document.body.style.backgroundColor = bgColor;
    return () => {
      document.body.style.backgroundColor = '#ffffff';
    };
  }, [bgColor]);

  return (
    <div className="converter-container">
      <h1>Конвертер HEX → RGB</h1>
      <div className="input-group">
        <label htmlFor="hex-input">Введите HEX-код:</label>
        <input
          id="hex-input"
          type="text"
          value={hexInput}
          onChange={handleInputChange}
          placeholder="#ffffff"
          maxLength={7}
          className={error ? 'error' : ''}
        />
      </div>
      {error && <div className="error-message">{error}</div>}
      {rgb && !error && (
        <div className="result">
          <p>RGB: <strong>{rgb}</strong></p>
          <div
            className="color-preview"
            style={{ backgroundColor: hexInput }}
          />
        </div>
      )}
    </div>
  );
};

export default ColorConverter;