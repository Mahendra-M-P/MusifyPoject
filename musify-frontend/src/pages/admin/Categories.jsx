import { useEffect, useState } from "react";
import songService from "../../services/songService";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      setMessage("");
      const data = await songService.getCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      setCategories([]);
      setMessage(
        error?.response?.data?.message ||
          error?.response?.data?.Message ||
          (typeof error?.response?.data === "string" ? error.response.data : "") ||
          error?.message ||
          "Failed to load categories."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategory.trim()) {
      setMessage("Category name is required.");
      return;
    }

    try {
      setAdding(true);
      setMessage("");
      const created = await songService.createCategory(newCategory.trim());
      setCategories((prev) => [created, ...prev]);
      setNewCategory("");
      setMessage("Category added successfully.");
    } catch (error) {
      setMessage(
        error?.response?.data?.message ||
          error?.response?.data?.Message ||
          (typeof error?.response?.data === "string" ? error.response.data : "") ||
          error?.message ||
          "Failed to add category."
      );
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Categories</h1>
          <p className="text-gray-400 mt-2">
            Manage available song categories.
          </p>
        </div>

        <div className="bg-[#121826] border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Add new category..."
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="flex-1 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 outline-none focus:border-blue-400"
          />

          <button
            onClick={handleAddCategory}
            disabled={adding}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-medium disabled:opacity-60"
          >
            {adding ? "Adding..." : "Add Category"}
          </button>
        </div>

        {message && (
          <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
            {message}
          </div>
        )}

        {loading ? (
          <div className="bg-[#121826] border border-white/5 rounded-3xl p-10 text-center text-gray-400">
            Loading categories...
          </div>
        ) : categories.length === 0 ? (
          <div className="bg-[#121826] border border-white/5 rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-semibold mb-2">No categories found</h2>
            <p className="text-gray-400">Add your first category above.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-[#121826] border border-white/5 rounded-3xl p-5"
              >
                <h3 className="text-xl font-semibold">{category.name}</h3>
                <p className="text-sm text-gray-400 mt-2">
                  ID: {category.id}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;