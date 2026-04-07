import { useEffect, useState } from 'react'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import type { Book } from './types/Book'
import './index.css'

// COLE AQUI A SUA URL DO CRUDCRUD
const BASE_URL = 'https://crudcrud.com/api/d048004b2cca4fd09ca79bf5472cd3a5/livros'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchBooks()
  }, [])

  async function fetchBooks() {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(BASE_URL)

      if (!response.ok) {
        throw new Error('Erro ao buscar livros.')
      }

      const data: Book[] = await response.json()
      setBooks(data)
    } catch (err) {
      console.error(err)
      setError('Não foi possível carregar os livros.')
    } finally {
      setLoading(false)
    }
  }

  async function addBook(book: Book) {
    try {
      setError('')

      const response = await fetch(BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(book)
      })

      if (!response.ok) {
        throw new Error('Erro ao adicionar livro.')
      }

      await fetchBooks()
    } catch (err) {
      console.error(err)
      setError('Não foi possível adicionar o livro.')
    }
  }

  async function deleteBook(id: string) {
    try {
      setError('')

      const response = await fetch(`${BASE_URL}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Erro ao remover livro.')
      }

      await fetchBooks()
    } catch (err) {
      console.error(err)
      setError('Não foi possível remover o livro.')
    }
  }

  return (
    <main className="container">
      <h1>Catálogo de Livros</h1>

      <BookForm onAddBook={addBook} />

      {loading && <p>Carregando livros...</p>}
      {error && <p className="error-message">{error}</p>}

      <BookList
        books={books}
        onDeleteBook={deleteBook}
      />
    </main>
  )
}

export default App