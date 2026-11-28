import { useEffect, useRef, useState } from 'react';

const emptyForm = {
  name: '',
  address: '',
  city: '',
  latitude: '',
  longitude: '',
  chargerType: 'CCS2',
  powerKW: '',
  pricePerUnit: '',
  totalSlots: ''
};

export default function StationForm({ editingStation, onSave, onCancelEdit, loading }) {
  const [formData, setFormData] = useState(emptyForm);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (editingStation) {
      setFormData({
        name: editingStation.name || '',
        address: editingStation.address || '',
        city: editingStation.city || '',
        latitude: String(editingStation.latitude ?? ''),
        longitude: String(editingStation.longitude ?? ''),
        chargerType: editingStation.chargerType || 'CCS2',
        powerKW: String(editingStation.powerKW ?? ''),
        pricePerUnit: String(editingStation.pricePerUnit ?? ''),
        totalSlots: String(editingStation.totalSlots ?? '')
      });
    } else {
      setFormData(emptyForm);
    }

    nameInputRef.current.focus();
  }, [editingStation]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSave({
      ...formData,
      latitude: Number(formData.latitude),
      longitude: Number(formData.longitude),
      powerKW: Number(formData.powerKW),
      pricePerUnit: Number(formData.pricePerUnit),
      totalSlots: Number(formData.totalSlots)
    });

    if (ok && !editingStation) {
      setFormData(emptyForm);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-gray-900">
          {editingStation ? 'Edit Station' : 'Add New Station'}
        </h2>
        {editingStation && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="station-name" className="mb-1 block text-sm font-medium text-gray-700">
            Station Name
          </label>
          <input
            ref={nameInputRef}
            id="station-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Voltora Hub - SG Highway"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="station-city" className="mb-1 block text-sm font-medium text-gray-700">
            City
          </label>
          <input
            id="station-city"
            name="city"
            type="text"
            value={formData.city}
            onChange={handleChange}
            required
            placeholder="Ahmedabad"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="station-address" className="mb-1 block text-sm font-medium text-gray-700">
            Address
          </label>
          <input
            id="station-address"
            name="address"
            type="text"
            value={formData.address}
            onChange={handleChange}
            required
            placeholder="Near Pakwan Cross Road, SG Highway"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="station-lat" className="mb-1 block text-sm font-medium text-gray-700">
            Latitude
          </label>
          <input
            id="station-lat"
            name="latitude"
            type="number"
            step="any"
            value={formData.latitude}
            onChange={handleChange}
            required
            placeholder="23.0387"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="station-lng" className="mb-1 block text-sm font-medium text-gray-700">
            Longitude
          </label>
          <input
            id="station-lng"
            name="longitude"
            type="number"
            step="any"
            value={formData.longitude}
            onChange={handleChange}
            required
            placeholder="72.5117"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="station-charger" className="mb-1 block text-sm font-medium text-gray-700">
            Charger Type
          </label>
          <select
            id="station-charger"
            name="chargerType"
            value={formData.chargerType}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          >
            <option value="CCS2">CCS2</option>
            <option value="CHAdeMO">CHAdeMO</option>
            <option value="Type 2">Type 2</option>
          </select>
        </div>

        <div>
          <label htmlFor="station-power" className="mb-1 block text-sm font-medium text-gray-700">
            Power (kW)
          </label>
          <input
            id="station-power"
            name="powerKW"
            type="number"
            min="0"
            step="any"
            value={formData.powerKW}
            onChange={handleChange}
            required
            placeholder="60"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="station-price" className="mb-1 block text-sm font-medium text-gray-700">
            Price per kWh (Rs)
          </label>
          <input
            id="station-price"
            name="pricePerUnit"
            type="number"
            min="0"
            step="any"
            value={formData.pricePerUnit}
            onChange={handleChange}
            required
            placeholder="18"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="station-slots" className="mb-1 block text-sm font-medium text-gray-700">
            Total Slots
          </label>
          <input
            id="station-slots"
            name="totalSlots"
            type="number"
            min="1"
            value={formData.totalSlots}
            onChange={handleChange}
            required
            placeholder="4"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50 sm:w-auto"
        >
          {editingStation ? 'Update Station' : 'Add Station'}
        </button>
      </div>
    </form>
  );
}
