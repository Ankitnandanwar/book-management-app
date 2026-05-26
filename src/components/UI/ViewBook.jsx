import Modal from "../layout/Modal";

const ViewBook = ({
  isOpen,
  onClose,
  book,
}) => {

  if (!book) return null;

  const volumeInfo = book.volumeInfo;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Book Details"
    >

      <div className="grid gap-6 md:grid-cols-3">

        {/* Book Image */}
        <div className="flex justify-center">

          <img
            src={
              volumeInfo.imageLinks?.thumbnail ||
              "https://via.placeholder.com/200x300?text=No+Image"
            }
            alt={volumeInfo.title}
            className="
              h-65
              w-full max-w-45
              rounded-xl
              object-cover
              shadow-md
            "
          />

        </div>

        {/* Book Details */}
        <div className="space-y-4 md:col-span-2">

          {/* Title */}
          <div>

            <h2 className="text-2xl font-bold text-gray-900">
              {volumeInfo.title}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              by{" "}
              {volumeInfo.authors
                ? volumeInfo.authors.join(", ")
                : "Unknown Author"}
            </p>

          </div>

          {/* Genre + Year */}
          <div className="flex flex-wrap gap-3">

            <span
              className="
                rounded-full
                bg-blue-100
                px-4 py-1
                text-sm font-medium
                text-blue-700
              "
            >
              {volumeInfo.categories
                ? volumeInfo.categories[0]
                : "Unknown Genre"}
            </span>

            <span
              className="
                rounded-full
                bg-gray-100
                px-4 py-1
                text-sm font-medium
                text-gray-700
              "
            >
              {volumeInfo.publishedDate
                ? volumeInfo.publishedDate.substring(0, 4)
                : "N/A"}
            </span>

          </div>

          {/* Description */}
          <div>

            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              Description
            </h3>

            <p className="max-h-62.5 overflow-y-auto pr-2 text-sm leading-7 text-gray-600">

              {volumeInfo.description
                ? volumeInfo.description
                : "No description available for this book."}

            </p>

          </div>

        </div>

      </div>

    </Modal>
  );
};

export default ViewBook;