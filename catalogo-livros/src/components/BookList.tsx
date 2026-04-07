import type { Book } from '../types/Book'
import BookItem from './BookItem'

type BookListProps = {
  books: Book[]
  onDeleteBook: (id: string) => Promise<void>
}

function BookList({ books, onDeleteBook }: BookListProps) {
  return (
    <section className="book-list">
      <h2>Lista de livros</h2>

      {books.length === 0 ? (
        <p>Nenhum livro cadastrado.</p>
      ) : (
        <ul>
          {books.map((book) => (
            <BookItem
              key={book._id}
              book={book}
              onDeleteBook={onDeleteBook}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

export default BookList