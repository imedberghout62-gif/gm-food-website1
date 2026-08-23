'use client';

import { useState, useEffect, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';

interface Category {
  id: string;
  name: string;
}

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  // Image upload states
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    shortDesc: '',
    description: '',
    categoryId: '',
    packaging: '',
    moq: '',
    incoterm: 'FOB Algiers',
    shelfLife: '',
    container20: '',
    container40: '',
    origin: 'Algeria',
    hsCode: '',
    certificationsStr: 'HACCP, Halal, EUR.1 eligible',
    imageUrl: '', // Fallback remote URL
    published: true,
  });

  // Fetch available categories for the dropdown
  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCategories(data);
          if (data.length > 0) setForm((prev) => ({ ...prev, categoryId: data[0].id }));
        }
      })
      .catch((err) => console.error('Failed to load categories:', err));
  }, []);

  // Handle local image file selection from PC
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      // Generate instant local preview URL
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let finalImageUrl = form.imageUrl;

    // 1. Handle PC Image Upload first (if selected)
    if (selectedFile) {
      const formData = new FormData();
      formData.append('file', selectedFile);

      try {
        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        const uploadData = await uploadRes.json();

        if (!uploadRes.ok) {
          alert(`Image Upload Error: ${uploadData.error || uploadRes.statusText}`);
          setLoading(false);
          return;
        }

        finalImageUrl = uploadData.url;
      } catch (err: any) {
        console.error('File Upload failed:', err);
        alert(`Failed to upload image from PC: ${err.message || 'Network error'}`);
        setLoading(false);
        return;
      }
    }

    // 2. Format certifications array
    const certifications = form.certificationsStr
      .split(',')
      .map((c) => c.trim())
      .filter((c) => c.length > 0);

    // 3. Post complete product payload
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, imageUrl: finalImageUrl, certifications }),
      });

      if (res.ok) {
        alert('Product published successfully!');
        router.refresh();
      } else {
        const err = await res.json();
        alert(`Error saving product: ${err.error || 'Server error'}`);
      }
    } catch (error) {
      alert('Failed to submit product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white rounded-xl shadow-lg my-10 border border-gray-100">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Add New B2B Export Product</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Core Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700">Product Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              placeholder="e.g. Deglet Nour Dates Extra"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Category *</label>
            <select
              required
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="w-full mt-1 p-2 border rounded-lg bg-white text-sm"
            >
              {categories.length === 0 ? (
                <option value="">No categories found</option>
              ) : (
                categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700">Short Description *</label>
          <input
            type="text"
            required
            value={form.shortDesc}
            onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
            className="w-full mt-1 p-2 border rounded-lg text-sm"
            placeholder="Brief summary for product cards..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700">Full Description *</label>
          <textarea
            rows={4}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full mt-1 p-2 border rounded-lg text-sm"
            placeholder="Detailed specifications, processing method, quality description..."
          />
        </div>

        {/* Media / Image Upload Section */}
        <div className="border-t pt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-3">Product Image</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
              {/* PC Upload Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Upload from PC
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
                />
                <p className="text-[11px] text-gray-400 mt-1">PNG, JPG, or WEBP up to 5MB</p>
              </div>

              {/* Or Remote Image URL */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Or Image URL (Optional)
                </label>
                <input
                  type="url"
                  disabled={!!selectedFile}
                  value={form.imageUrl}
                  onChange={(e) => {
                    setForm({ ...form, imageUrl: e.target.value });
                    setImagePreview(e.target.value);
                  }}
                  className="w-full p-2 border rounded-lg text-sm disabled:bg-gray-100 disabled:text-gray-400"
                  placeholder="https://..."
                />
              </div>
            </div>

            {/* Live Image Preview */}
            <div className="flex flex-col items-center justify-center border border-dashed rounded-xl p-4 min-h-[140px] bg-gray-50">
              {imagePreview ? (
                <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-gray-200 group">
                  <img
                    src={imagePreview}
                    alt="Product preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFile(null);
                      setImagePreview(null);
                      setForm((prev) => ({ ...prev, imageUrl: '' }));
                    }}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center shadow hover:bg-red-700 transition"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <div className="text-center text-gray-400">
                  <p className="text-xs font-medium">No image selected</p>
                  <p className="text-[10px] mt-0.5">Select a file or paste a web link</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* B2B Export Specifications */}
        <div className="border-t pt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Export & Logistics Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600">MOQ</label>
              <input
                type="text"
                value={form.moq}
                onChange={(e) => setForm({ ...form, moq: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
                placeholder="e.g. 1 Pallet / 500kg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Incoterms</label>
              <input
                type="text"
                value={form.incoterm}
                onChange={(e) => setForm({ ...form, incoterm: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
                placeholder="FOB Algiers"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">HS Code</label>
              <input
                type="text"
                value={form.hsCode}
                onChange={(e) => setForm({ ...form, hsCode: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
                placeholder="e.g. 0804.10"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Packaging Specs</label>
              <input
                type="text"
                value={form.packaging}
                onChange={(e) => setForm({ ...form, packaging: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
                placeholder="Cartons 5kg, Vacuum sealed"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Shelf Life</label>
              <input
                type="text"
                value={form.shelfLife}
                onChange={(e) => setForm({ ...form, shelfLife: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
                placeholder="12 Months"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600">Certifications</label>
              <input
                type="text"
                value={form.certificationsStr}
                onChange={(e) => setForm({ ...form, certificationsStr: e.target.value })}
                className="w-full mt-1 p-2 border rounded-lg text-sm"
                placeholder="HACCP, Halal, EUR.1 eligible"
              />
            </div>
          </div>
        </div>

        {/* Container Loading Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600">20ft Container Load</label>
            <input
              type="text"
              value={form.container20}
              onChange={(e) => setForm({ ...form, container20: e.target.value })}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              placeholder="e.g. 11 Metric Tons"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600">40ft Container Load</label>
            <input
              type="text"
              value={form.container40}
              onChange={(e) => setForm({ ...form, container40: e.target.value })}
              className="w-full mt-1 p-2 border rounded-lg text-sm"
              placeholder="e.g. 24 Metric Tons"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-700 text-white py-3 rounded-lg font-semibold hover:bg-emerald-800 transition disabled:opacity-50 text-sm"
        >
          {loading ? 'Publishing Product...' : 'Publish Product to Catalog'}
        </button>
      </form>
    </div>
  );
}