// App.js
import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import FilterButtons from './components/FilterButtons';
import { TaskProvider } from './context/TaskContext';
import Logo from './components/Logo';
function App() {
  const [storageStatus, setStorageStatus] = useState('');

  useEffect(() => {
    // Check if localStorage is available
    try {
      localStorage.setItem('test', 'test');
      localStorage.removeItem('test');
     
    } catch (e) {
      setStorageStatus('Warning: LocalStorage not available. Data will not persist.');
    }
  }, []);

  return (
    <TaskProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-10">
            <div className="flex flex-col items-center justify-center mb-6">
              <div className="flex justify-center mb-4">
              <Logo />
            </div>
              
              <h1 className="text-4xl font-bold text-gray-800 mb-3">
                Task Manager
              </h1>
             
              <p className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                {storageStatus}
              </p>
            </div>
          </header>

          <main>
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <TaskForm />
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <TaskStats />
                <FilterButtons />
              </div>
              
              <TaskList />
            </div>
          </main>

          <footer className="mt-12 text-center text-gray-500 text-sm">
            <p>Tasks are saved in your browser's local storage</p>
            <p className="mt-1">© {new Date().getFullYear()} Task Manager</p>
          </footer>
        </div>
      </div>
    </TaskProvider>
  );
}

export default App;