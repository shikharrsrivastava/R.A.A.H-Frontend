import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState('login'); // 'login', 'signup', 'admin'

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      
      <div className="w-full max-w-md bg-gray-800 rounded-xl border border-gray-700 p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-blue-400">R.A.A.H. Portal</h2>
          <p className="text-gray-400 text-sm mt-2">Authentication Gateway</p>
        </div>

        {/* Tabs */}
        <div className="flex mb-6 border-b border-gray-700">
          <button 
            className={`flex-1 pb-2 font-medium ${activeTab === 'login' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-500'}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button 
            className={`flex-1 pb-2 font-medium ${activeTab === 'signup' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-500'}`}
            onClick={() => setActiveTab('signup')}
          >
            Signup
          </button>
          <button 
            className={`flex-1 pb-2 font-medium ${activeTab === 'admin' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-500'}`}
            onClick={() => setActiveTab('admin')}
          >
            Admin
          </button>
        </div>

        {/* Form Fields */}
        <form className="flex flex-col gap-4">
          <input 
            type="email" 
            placeholder="Email Address" 
            className="p-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="p-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          />
          
          {/* Show Role selection only for Admin or Signup */}
          {activeTab !== 'login' && (
            <select className="p-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500">
              <option value="user">Standard User</option>
              <option value="official">Govt Official</option>
              <option value="contractor">Repair Contractor</option>
            </select>
          )}

          {/* This button will eventually route to the dashboard on submit */}
          <Link to="/dashboard" className="w-full mt-4">
            <button type="button" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition-all">
              {activeTab === 'login' ? 'Sign In' : activeTab === 'signup' ? 'Create Account' : 'Request Admin Access'}
            </button>
          </Link>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-gray-500 hover:text-gray-300">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}