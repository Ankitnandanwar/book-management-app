import { useEffect, useState } from "react";
import BooksTable from "../components/UI/BookTable";
import Button from "../components/layout/Button";
import SearchBook from "../components/UI/SearchBook"
import SelectGenere from "../components/UI/SelectGenere"

import ViewBook from "../components/UI/ViewBook";
import AddBook from "../components/UI/AddBook";
import EditBook from "../components/UI/EditBook";
import DeleteBook from "../components/UI/DeleteBook";

const BookPage = () => {

    const [books, setBooks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("");

    const [selectedBook, setSelectedBook] = useState(null);
    const [isViewOpen, setIsViewOpen] = useState(false);

    const [isAddOpen, setIsAddOpen] = useState(false);

    const [isEditOpen, setIsEditOpen] = useState(false);
    const [editBook, setEditBook] = useState(null);

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);

    const [deleteBook, setDeleteBook] = useState(null);

    // fetch books from the api
    useEffect(() => {
        const fetchBooks = async () => {
            try {
                setIsLoading(true);
                const API_KEY = import.meta.env.VITE_GOOGLE_BOOK_API_KEY;
                const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=programming&maxResults=20&key=${API_KEY}`)
                const data = await response.json();
                console.log(data);
                setBooks(data.items || []);
            }
            catch (error) {
                setError("Failed to fetch books. Please try again later.", error);
            }
            finally {
                setIsLoading(false);
            }
        }
        fetchBooks();
    }, [])

    // filter books
    const filteredBooks = books.filter((book) => {
        const title =
            book.volumeInfo.title?.toLowerCase() || "";

        const author =
            book.volumeInfo.authors?.join(" ").toLowerCase() || "";

        const genre =
            book.volumeInfo.categories?.[0] || "";


        const search =
            searchTerm.toLowerCase();

        const matchesSearch =
            title.includes(search) ||
            author.includes(search);

        const matchesGenre =
            selectedGenre === "" ||
            genre === selectedGenre;

        return matchesSearch && matchesGenre;
    })

    // select genre
    const genres = [
        ...new Set(
            books
                .map(
                    (book) =>
                        book.volumeInfo.categories?.[0]
                )
                .filter(Boolean)
        ),
    ];

    // handle add book
    const handleAddBook = (newBook) => {
        setBooks((prev) => [newBook, ...prev]);
    };

    // handle edit book
    const handleEditBook = (updatedBook) => {

        setBooks((prevBooks) =>
            prevBooks.map((book) =>
                book.id === updatedBook.id
                    ? updatedBook
                    : book
            )
        );
    };

    // handle delete book
    const handleDeleteBook = (bookId) => {

        setBooks((prevBooks) =>
            prevBooks.filter(
                (book) => book.id !== bookId
            )
        );
    };


    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Loading books...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-red-500">{error}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
                            Book Management
                        </h1>

                        <p className="mt-2 text-gray-600">Manage your books efficiently</p>
                    </div>

                    <Button
                        onClick={() => setIsAddOpen(true)}
                        title="Add Book" className="px-5 py-2" />
                </div>


                <div className="mb-6 flex flex-col gap-6 rounded-xl md:flex-row md:items-center md:justify-between">
                    <SearchBook value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    <SelectGenere value={selectedGenre}
                        onChange={(e) =>
                            setSelectedGenre(e.target.value)
                        }
                        genres={genres} />
                </div>

                <BooksTable
                    books={filteredBooks}
                    onView={(book) => {
                        setSelectedBook(book);
                        setIsViewOpen(true);
                    }}
                    onEdit={(book) => {
                        setEditBook(book);
                        setIsEditOpen(true);
                    }}
                    onDelete={(book) => {
                        setDeleteBook(book);
                        setIsDeleteOpen(true);
                    }}
                />
                <ViewBook
                    isOpen={isViewOpen}
                    onClose={() => setIsViewOpen(false)}
                    book={selectedBook}
                />
                <AddBook
                    isOpen={isAddOpen}
                    onClose={() => setIsAddOpen(false)}
                    onAddBook={handleAddBook}
                />
                <EditBook
                    isOpen={isEditOpen}
                    onClose={() => setIsEditOpen(false)}
                    book={editBook}
                    onEditBook={handleEditBook}
                />
                <DeleteBook
                    isOpen={isDeleteOpen}
                    onClose={() => setIsDeleteOpen(false)}
                    onDelete={handleDeleteBook}
                    book={deleteBook}
                />
            </div>
        </div>
    )
}

export default BookPage