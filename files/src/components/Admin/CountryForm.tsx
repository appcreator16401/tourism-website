'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';

interface CountryFormProps {
  onSuccess: () => void;
}

export default function CountryForm({ onSuccess }: CountryFormProps) {
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      // API call to create country
      console.log('Creating country:', data);
      reset();
      onSuccess();
    } catch (error) {
      console.error('Error creating country:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-lg shadow mb-8">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-2">Country Name</label>
          <input
            {...register('name', { required: true })}
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Continent</label>
          <select {...register('continent')} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
            <option>Asia</option>
            <option>Europe</option>
            <option>Africa</option>
            <option>North America</option>
            <option>South America</option>
            <option>Oceania</option>
          </select>
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-semibold mb-2">Description</label>
          <textarea
            {...register('description')}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            rows={4}
          />
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-semibold mb-2">Featured Image URL</label>
          <input
            {...register('image')}
            type="url"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Creating...' : 'Create Country'}
      </button>
    </form>
  );
}