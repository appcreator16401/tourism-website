'use client';

import { useState } from 'react';
import CountryForm from '@components/Admin/CountryForm';
import CountryList from '@components/Admin/CountryList';

export default function CountriesAdmin() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Countries</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'Add Country'}
        </button>
      </div>

      {showForm && <CountryForm onSuccess={() => setShowForm(false)} />}

      <CountryList />
    </div>
  );
}