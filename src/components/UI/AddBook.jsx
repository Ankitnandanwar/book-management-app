import { useState } from "react";
import Modal from "../layout/Modal";
import Button from "../layout/Button";

const AddBook = ({
  isOpen,
  onClose,
  onAddBook,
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

  // Handle input changes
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

    // Create new book object
    const newBook = {
      id: Date.now().toString(),

      volumeInfo: {
        title: formData.title,
        authors: [formData.author],
        categories: [formData.genre],
        publishedDate: formData.year,
      },
    };

    onAddBook(newBook);

    // Reset form
    setFormData({
      title: "",
      author: "",
      genre: "",
      year: "",
    });

    setErrors({});

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Book"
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
            placeholder="Enter book title"
            className="
              h-11 w-full
              rounded-lg border border-gray-300
              px-4
              text-sm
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
            placeholder="Enter author name"
            className="
              h-11 w-full
              rounded-lg border border-gray-300
              px-4
              text-sm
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
            placeholder="Enter genre"
            className="
              h-11 w-full
              rounded-lg border border-gray-300
              px-4
              text-sm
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
            placeholder="Enter publication year"
            className="
              h-11 w-full
              rounded-lg border border-gray-300
              px-4
              text-sm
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

        {/* Footer Buttons */}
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
            title="Add Book"
            type="submit"
            className="px-5 py-2"
          />

        </div>

      </form>

    </Modal>
  );
};

export default AddBook;