// components/TaskStats.js
import React from 'react';
import { useTasks } from '../context/TaskContext';

const TaskStats = () => {
  const { 
    totalCount, 
    completedCount, 
    pendingCount, 
    clearCompletedTasks,
    clearAllTasks 
  } = useTasks();

  // Calculate completion percentage
  const completionPercentage = totalCount > 0 
    ? Math.round((completedCount / totalCount) * 100) 
    : 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl">
          <div className="text-2xl font-bold text-blue-700">{totalCount}</div>
          <div className="text-sm text-blue-600">Total Tasks</div>
        </div>
        
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl">
          <div className="text-2xl font-bold text-green-700">{completedCount}</div>
          <div className="text-sm text-green-600">Completed</div>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-xl">
          <div className="text-2xl font-bold text-yellow-700">{pendingCount}</div>
          <div className="text-sm text-yellow-600">Pending</div>
        </div>
      </div>

      {/* Progress Bar */}
      {totalCount > 0 && (
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress</span>
            <span>{completionPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div 
              className="bg-green-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Clear Buttons */}
      <div className="flex flex-wrap gap-2 mt-4">
        {completedCount > 0 && (
          <button
            onClick={clearCompletedTasks}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-sm font-medium"
          >
            Clear Completed ({completedCount})
          </button>
        )}
        
        {totalCount > 0 && (
          <button
            onClick={clearAllTasks}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm font-medium"
          >
            Clear All Tasks
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskStats;