// components/FilterButtons.js
import React from 'react';
import { useTasks } from '../context/TaskContext';

const FilterButtons = () => {
  const { filter, setFilter } = useTasks();
  const filters = [
    { key: 'all', label: 'All Tasks', icon: '📋' },
    { key: 'pending', label: 'Pending', icon: '⏳' },
    { key: 'completed', label: 'Completed', icon: '✅' },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map(({ key, label, icon }) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
            filter === key
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <span>{icon}</span>
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;