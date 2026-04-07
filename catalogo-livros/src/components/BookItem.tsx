import type { Book } from '../types/Book'

type BookItemProps = {
  book: Book
  onDeleteBook: (id: string) => Promise<void>
}

function BookItem({ book, onDeleteBook }: BookItemProps) {
  return (
    <li className="book-item">
      <div>
        <h3>{book.title}</h3>
        <p><strong>Autor:</strong> {book.author}</p>
        <p><strong>Status:</strong> {book.status}</p>
      </div>

      <div className="book-actions">
        <button
          onClick={() => book._id && onDeleteBook(book._id)}
          className="delete-btn"
        >
          Remover
        </button>
      </div>
    </li>
  )
}

export default BookItem