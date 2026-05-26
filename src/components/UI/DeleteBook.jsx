import Modal from "../layout/Modal";
import Button from "../layout/Button";

const DeleteBook = ({
  isOpen,
  onClose,
  onDelete,
  book,
}) => {

  if (!book) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Book"
    >

      <div className="space-y-6">

        {/* Warning Icon */}
        <div className="flex justify-center">

          <div
            className="
              flex h-16 w-16 items-center justify-center
              rounded-full
              bg-red-100
            "
          >

            <span className="text-3xl">
              ⚠️
            </span>

          </div>

        </div>

        {/* Message */}
        <div className="text-center">

          <h3 className="text-xl font-semibold text-gray-900">
            Are you sure?
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-600">

            You are about to delete

            <span className="font-semibold text-gray-900">
              {" "}
              "{book.volumeInfo.title}"
            </span>

            . This action cannot be undone.

          </p>

        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-center">

          <Button
            title="Cancel"
            onClick={onClose}
            className="
                bg-gray-800 text-white
                hover:bg-gray-700
              px-5 py-2
            "
          />

          <Button
            title="Delete"
            onClick={() => {
              onDelete(book.id);
              onClose();
            }}
            className="
              bg-red-600
              hover:bg-red-700
              px-5 py-2
            "
          />

        </div>

      </div>

    </Modal>
  );
};

export default DeleteBook;