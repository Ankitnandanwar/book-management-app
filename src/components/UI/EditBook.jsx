import { useEffect, useState } from "react";
import Modal from "../layout/Modal";
import Button from "../layout/Button";

const EditBook = ({
  isOpen,
  onClose,
  book,
  onEditBook,
}) => {

  const [formData, setFormData] =
    useState({
      title: "",
      author: "",
      genre: "",
      year: "",
    });

  const [errors, setErrors] =
    useState({});

  // Prefill form when book changes
  useEffect(() => {

    if (book) {

      setFormData({
        title:
          book.volumeInfo.title || "",

        author:
          book.volumeInfo.authors?.[0] || "",

        genre:
          book.volumeInfo.categories?.[0] || "",

        year:
          book.volumeInfo.publishedDate
            ?.substring(0, 4) || "",
      });

    }

  }, [book]);

  // Handle change
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validate form
  const validateForm = () => {

    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title =
        "Title is required";
    }

    if (!formData.author.trim()) {
      newErrors.author =
        "Author is required";
    }

    if (!formData.genre.trim()) {
      newErrors.genre =
        "Genre is required";
    }

    if (!formData.year.trim()) {
      newErrors.year =
        "Publication year is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors)
      .length === 0;
  };

  // Submit form
  const handleSubmit = (e) => {

    e.preventDefault();

    if (!validateForm()) return;

    const updatedBook = {
      ...book,

      volumeInfo: {
        ...book.volumeInfo,

        title: formData.title,

        authors: [formData.author],

        categories: [formData.genre],

        publishedDate: formData.year,
      },
    };

    onEditBook(updatedBook);

    onClose();
  };

  if (!book) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Book"
    >

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        {/* Title */}
        <div>

          <label className="mb-2 block text-sm font-medium text-gray-700">
            Title
          </label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="
              h-11 w-full
              rounded-lg border border-gray-300
              px-4 text-sm
              outline-none
              transition-all
              focus:border-blue-500
              focus:ring-4 focus:ring-blue-100
            "
          />

          {errors.title && (
            <p className="mt-1 text-sm text-red-500">
              {errors.title}
            </p>
          )}

        </div>

        {/* Author */}
        <div>

          <label className="mb-2 block text-sm font-medium text-gray-700">
            Author
          </label>

          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            className="
              h-11 w-full
              rounded-lg border border-gray-300
              px-4 text-sm
              outline-none
              transition-all
              focus:border-blue-500
              focus:ring-4 focus:ring-blue-100
            "
          />

          {errors.author && (
            <p className="mt-1 text-sm text-red-500">
              {errors.author}
            </p>
          )}

        </div>

        {/* Genre */}
        <div>

          <label className="mb-2 block text-sm font-medium text-gray-700">
            Genre
          </label>

          <input
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            className="
              h-11 w-full
              rounded-lg border border-gray-300
              px-4 text-sm
              outline-none
              transition-all
              focus:border-blue-500
              focus:ring-4 focus:ring-blue-100
            "
          />

          {errors.genre && (
            <p className="mt-1 text-sm text-red-500">
              {errors.genre}
            </p>
          )}

        </div>

        {/* Publication Year */}
        <div>

          <label className="mb-2 block text-sm font-medium text-gray-700">
            Publication Year
          </label>

          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            className="
              h-11 w-full
              rounded-lg border border-gray-300
              px-4 text-sm
              outline-none
              transition-all
              focus:border-blue-500
              focus:ring-4 focus:ring-blue-100
            "
          />

          {errors.year && (
            <p className="mt-1 text-sm text-red-500">
              {errors.year}
            </p>
          )}

        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:justify-end">

          <Button
            title="Cancel"
            type="button"
            onClick={onClose}
            className="
                bg-gray-800 text-white
                hover:bg-gray-700
              px-5 py-2
            "
          />

          <Button
            title="Save Changes"
            type="submit"
            className="px-5 py-2"
          />

        </div>

      </form>

    </Modal>
  );
};

export default EditBook;