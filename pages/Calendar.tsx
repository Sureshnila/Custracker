import React from 'react';
import { Customer } from '../types';

interface CalendarProps {
  customers: Customer[];
}

const CalendarPage: React.FC<CalendarProps> = ({ customers }) => {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const paddingDays = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  // Group customers by due date
  const dueMap: Record<number, Customer[]> = {};
  customers.forEach(c => {
    const d = new Date(c.dueDate);
    if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
      const day = d.getDate();
      if (!dueMap[day]) dueMap[day] = [];
      dueMap[day].push(c);
    }
  });

  const monthNames = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

  return (
    <div className="space-y-6">
       <div>
           <h2 className="text-2xl font-bold text-gray-900">Calendar</h2>
           <p className="text-gray-500 text-sm">Overview of due dates for {monthNames[currentMonth]} {currentYear}.</p>
       </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-7 gap-1 mb-4 text-center">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="font-semibold text-gray-500 text-sm py-2">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1 md:gap-2">
          {paddingDays.map(d => (
            <div key={`pad-${d}`} className="h-24 md:h-32 bg-gray-50 rounded-lg"></div>
          ))}
          {days.map(day => {
            const isToday = day === today.getDate();
            const dueList = dueMap[day] || [];
            return (
              <div 
                key={day} 
                className={`h-24 md:h-32 p-2 border rounded-lg flex flex-col transition-all hover:shadow-md
                  ${isToday ? 'border-indigo-500 ring-2 ring-indigo-50' : 'border-gray-100 bg-white'}
                `}
              >
                <span className={`text-sm font-semibold w-7 h-7 flex items-center justify-center rounded-full mb-1
                    ${isToday ? 'bg-indigo-600 text-white' : 'text-gray-700'}`}>
                  {day}
                </span>
                
                <div className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
                  {dueList.map(c => (
                    <div key={c.id} className="text-xs bg-red-50 text-red-700 px-1.5 py-1 rounded border border-red-100 truncate">
                      ${c.loanAmount} - {c.name.split(' ')[0]}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 20px;
        }
      `}</style>
    </div>
  );
};

export default CalendarPage;
