import { useEffect, useState } from "react";
import songService from "../../services/songService";

export default function UploadSong() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    durationSeconds: "",
    languageId: "",
    manualCategoryIds: "",
  });

  const [languages, setLanguages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [audioFile, setAudioFile] = useState(null);
  const [coverImage, setCoverImage] = useState(null);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const [metaLoading, setMetaLoading] = useState(true);

  useEffect(() => {
    loadMeta();
  }, []);

  const loadMeta = async () => {
    try {
      setMetaLoading(true);
      const meta = await songService.getMeta();

      const safeLanguages = Array.isArray(meta?.languages) ? meta.languages : [];
      const safeCategories = Array.isArray(meta?.categories) ? meta.categories : [];

      setLanguages(safeLanguages);
      setCategories(safeCategories);

      if (safeLanguages.length > 0) {
        setForm((prev) => ({
          ...prev,
          languageId: String(safeLanguages[0].id),
        }));
      }
    } catch {
      setLanguages([]);
      setCategories([]);
    } finally {
      setMetaLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCategoryToggle = (categoryId) => {
    const normalizedId = String(categoryId);

    setSelectedCategories((prev) => {
      if (prev.includes(normalizedId)) {
        return prev.filter((id) => id !== normalizedId);
      }
      return [...prev, normalizedId];
    });
  };

  const resetForm = () => {
    setForm((prev) => ({
      title: "",
      description: "",
      durationSeconds: "",
      languageId: languages.length > 0 ? String(languages[0].id) : "",
      manualCategoryIds: "",
    }));

    setSelectedCategories([]);
    setAudioFile(null);
    setCoverImage(null);

    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach((input) => {
      input.value = "";
    });
  };

  const getFinalCategoryIds = () => {
    if (selectedCategories.length > 0) {
      return selectedCategories;
    }

    if (form.manualCategoryIds.trim()) {
      return form.manualCategoryIds
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean);
    }

    return [];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    if (!form.title.trim()) {
      setMessage("Title is required");
      setMessageType("error");
      return;
    }

    if (!audioFile) {
      setMessage("Audio file is required");
      setMessageType("error");
      return;
    }

    if (!form.durationSeconds || Number(form.durationSeconds) <= 0) {
      setMessage("Valid duration is required");
      setMessageType("error");
      return;
    }

    if (!form.languageId) {
      setMessage("Language is required");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      const finalCategoryIds = getFinalCategoryIds();

      const formData = new FormData();
      formData.append("Title", form.title);
      formData.append("Description", form.description);
      formData.append("DurationSeconds", form.durationSeconds);
      formData.append("LanguageId", form.languageId);
      formData.append("AudioFile", audioFile);

      if (coverImage) {
        formData.append("CoverImage", coverImage);
      }

      finalCategoryIds.forEach((categoryId) => {
        formData.append("CategoryIds", categoryId);
      });

      await songService.uploadSong(formData);

      setMessage("Song uploaded successfully. Waiting for admin approval.");
      setMessageType("success");
      resetForm();
    } catch (error) {
      setMessage(
        error?.response?.data?.message ||
          error?.response?.data?.Message ||
          error?.response?.data ||
          error?.message ||
          "Upload failed. Please try again."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white p-6">
      <div className="max-w-3xl mx-auto bg-[#121826] rounded-3xl p-6 md:p-8 border border-white/5 shadow-xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Upload Song</h1>
          <p className="text-gray-400 mt-2">
            Add your new song for admin review and approval.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 text-sm text-gray-300">Song Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter song title"
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-blue-400"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-gray-300">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Write a short description about the song"
              rows="4"
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-blue-400"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Duration (seconds)
              </label>
              <input
                type="number"
                name="durationSeconds"
                value={form.durationSeconds}
                onChange={handleChange}
                placeholder="Enter duration in seconds"
                className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-blue-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-300">Language</label>

              {languages.length > 0 ? (
                <select
                  name="languageId"
                  value={form.languageId}
                  onChange={handleChange}
                  disabled={metaLoading}
                  className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-blue-400"
                >
                  <option value="">Select language</option>
                  {languages.map((language) => (
                    <option
                      key={language.id}
                      value={String(language.id)}
                      className="text-black"
                    >
                      {language.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="number"
                  name="languageId"
                  value={form.languageId}
                  onChange={handleChange}
                  placeholder="Enter language ID manually"
                  className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-blue-400"
                />
              )}

              <p className="text-xs text-gray-500 mt-2">
                {languages.length > 0
                  ? "Choose a language from the list."
                  : "Language list not loaded, so enter the language ID manually."}
              </p>
            </div>
          </div>

          <div>
            <label className="block mb-3 text-sm text-gray-300">Categories</label>

            {categories.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {categories.map((category) => {
                  const checked = selectedCategories.includes(String(category.id));

                  return (
                    <label
                      key={category.id}
                      className={`rounded-2xl border px-4 py-3 cursor-pointer transition ${
                        checked
                          ? "border-blue-400 bg-blue-500/10 text-white"
                          : "border-white/10 bg-white/5 text-gray-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleCategoryToggle(category.id)}
                        className="hidden"
                      />
                      {category.name}
                    </label>
                  );
                })}
              </div>
            ) : (
              <div>
                <input
                  type="text"
                  name="manualCategoryIds"
                  value={form.manualCategoryIds}
                  onChange={handleChange}
                  placeholder="Enter category IDs manually, separated by commas. Example: 1,2,3"
                  className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-blue-400"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Category list not loaded, so enter category IDs manually.
                </p>
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Audio File
              </label>
              <input
                type="file"
                accept="audio/*"
                onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                className="w-full text-sm text-gray-300 rounded-2xl bg-white/5 border border-white/10 px-4 py-3"
              />
              <p className="text-xs text-gray-500 mt-2">
                Upload the music file here.
              </p>
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Cover Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setCoverImage(e.target.files?.[0] || null)}
                className="w-full text-sm text-gray-300 rounded-2xl bg-white/5 border border-white/10 px-4 py-3"
              />
              <p className="text-xs text-gray-500 mt-2">
                Upload the song thumbnail here.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-semibold py-3 hover:scale-[1.01] transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Uploading..." : "Upload Song"}
          </button>

          {message && (
            <div
              className={`rounded-2xl px-4 py-3 text-sm ${
                messageType === "success"
                  ? "bg-green-500/15 border border-green-400/20 text-green-300"
                  : "bg-red-500/15 border border-red-400/20 text-red-300"
              }`}
            >
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}