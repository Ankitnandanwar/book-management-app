import Button from "../layout/Button";

const BooksTable = ({ books, onView, onEdit, onDelete }) => {

  return (
    <div className="overflow-x-auto rounded border border-gray-200 bg-white shadow-sm mt-10">
      <div className="max-h-100 overflow-auto">
        <table className="min-w-full table-fixed">

          {/* Table Header */}
          <thead className="bg-gray-100">
            <tr>

              <th className="sticky top-0 z-20
  bg-gray-100 px-6 py-2 text-left text-sm font-semibold text-gray-900">
                Title
              </th>

              <th className="sticky top-0 z-20
  bg-gray-100 px-6 py-2 text-left text-sm font-semibold text-gray-900">
                Author
              </th>

              <th className="sticky top-0 z-20
  bg-gray-100 px-6 py-2 text-left text-sm font-semibold text-gray-900">
                Genre
              </th>

              <th className="whitespace-nowrap sticky top-0 z-20
  bg-gray-100 px-6 py-2 text-left text-sm font-semibold text-gray-900">
                Publication Year
              </th>

              <th className="sticky top-0 z-20
  bg-gray-100 px-6 py-2 text-right text-sm font-semibold text-gray-900">
                Actions
              </th>

            </tr>
          </thead>

          {/* Table Body */}
          <tbody>

            {books.length > 0 ? (
              books.map((book) => (
                <tr
                  key={book.id}
                  className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                >

                  {/* Title */}
                  <td className="px-6 py-2 text-sm font-medium text-gray-800">
                    {book.volumeInfo.title}
                  </td>

                  {/* Author */}
                  <td className="px-6 py-2 text-sm text-gray-600">
                    {book.volumeInfo.authors ? book.volumeInfo.authors.join(", ") : "Unknown Author"}
                  </td>

                  {/* Genre */}
                  <td className="px-6 py-2">
                    <span className="whitespace-nowrap rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                      {book.volumeInfo.categories ? book.volumeInfo.categories[0] : "Unknown Genre"}
                    </span>
                  </td>

                  {/* Year */}
                  <td className="px-6 py-2 text-sm text-gray-600">
                    {book.volumeInfo.publishedDate ? book.volumeInfo.publishedDate.substring(0, 4) : "N/A"}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-3 text-sm text-right">
                    <div className="flex items-center justify-end gap-2 whitespace-nowrap">

                      <Button
                        title="View"
                        onClick={() => onView(book)}
                        className="bg-gray-600 text-gray-700 hover:bg-gray-800 px-4 py-1.5"
                      />

                      <Button
                        title="Edit"
                        onClick={() => onEdit(book)}
                        className="px-4 py-1.5"
                      />

                      <Button
                        title="Delete"
                        onClick={() => onDelete(book)}
                        className="bg-red-600 hover:bg-red-700 px-4 py-1.5"
                      />

                    </div>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-16 text-center"
                >

                  <div className="flex flex-col items-center justify-center">

                    <h3 className="text-lg font-semibold text-gray-800">
                      No books found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Start by adding your first book
                    </p>

                  </div>

                </td>
              </tr>
            )}

          </tbody>

        </table>
      </div>
    </div>
  );
};

export default BooksTable;