import React, { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import './Dashboard.css';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const formatDateToISO = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const formatDisplayDate = (isoStr) => {
  if (!isoStr) return 'Select follow-up date';
  const [y, m, d] = isoStr.split('-');
  const dateObj = new Date(Number(y), Number(m) - 1, Number(d));
  return dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

export default function DatePickerPopup({ value, onChange, direction = 'down' }) {
  const [isOpen, setIsOpen] = useState(false);
  const initialDate = value ? new Date(value) : new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDay = (day) => {
    const selected = new Date(viewYear, viewMonth, day);
    onChange(formatDateToISO(selected));
    setIsOpen(false);
  };

  const handleQuickSelect = (daysToAdd) => {
    const target = new Date();
    target.setDate(target.getDate() + daysToAdd);
    onChange(formatDateToISO(target));
    setViewYear(target.getFullYear());
    setViewMonth(target.getMonth());
    setIsOpen(false);
  };

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const todayISO = formatDateToISO(new Date());

  const blanks = Array(firstDayOfMonth).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="date-picker-wrapper" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`date-trigger-btn ${isOpen ? 'open' : ''}`}
      >
        <span style={{ color: value ? '#fff' : '#6b7280' }}>
          {formatDisplayDate(value)}
        </span>
        <CalendarIcon size={16} color="#818cf8" />
      </button>

      {isOpen && (
        <div
          className="calendar-popover"
          style={
            direction === 'up'
              ? { top: 'auto', bottom: 'calc(100% + 8px)' }
              : { bottom: 'auto', top: 'calc(100% + 8px)' }
          }
        >
          <div className="calendar-quick-row">
            <button type="button" onClick={() => handleQuickSelect(0)} className="quick-date-chip">
              Aaj
            </button>
            <button type="button" onClick={() => handleQuickSelect(1)} className="quick-date-chip">
              Kal
            </button>
            <button type="button" onClick={() => handleQuickSelect(7)} className="quick-date-chip">
              +7 Days
            </button>
          </div>

          <div className="calendar-header">
            <button type="button" onClick={handlePrevMonth} className="cal-nav-btn">
              <ChevronLeft size={16} />
            </button>
            <span>
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button type="button" onClick={handleNextMonth} className="cal-nav-btn">
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="calendar-weekdays">
            {WEEKDAYS.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          <div className="calendar-days-grid">
            {blanks.map((_, idx) => (
              <div key={`blank-${idx}`} className="cal-day-btn empty" />
            ))}
            {days.map((day) => {
              const currentISO = formatDateToISO(new Date(viewYear, viewMonth, day));
              const isSelected = value === currentISO;
              const isToday = todayISO === currentISO;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  className={`cal-day-btn ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="calendar-footer">
            <button
              type="button"
              onClick={() => {
                onChange('');
                setIsOpen(false);
              }}
              className="cal-clear-btn"
            >
              Clear Date
            </button>
            <button type="button" onClick={() => setIsOpen(false)} className="cal-close-btn">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}