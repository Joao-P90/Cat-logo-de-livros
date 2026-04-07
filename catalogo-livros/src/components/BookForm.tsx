import { useState, type FormEvent, type ChangeEvent } from 'react'
import type { Book, BookStatus } from '../types/Book'

type BookFormProps = {
  onAddBook: (book: Book) => Promise<void>
}

type FormData = {
  title: string
  author: string
  status: BookStatus
}

function BookForm({ onAddBook }: BookFormProps) {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    author: '',
    status: 'Não lido'
  })

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!formData.title.trim() || !formData.author.trim()) {
      alert('Preencha título e autor.')
      return
    }

    const newBook: Book = {
      title: formData.title.trim(),
      author: formData.author.trim(),
      status: formData.status
    }

    await onAddBook(newBook)

    setFormData({
      title: '',
      author: '',
      status: 'Não lido'
    })
  }

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <h2>Adicionar livro</h2>

      <input
        type="text"
        name="title"
        placeholder="Título do livro"
        value={formData.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="author"
        placeholder="Autor"
        value={formData.author}
        onChange={handleChange}
      />

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        <option value="Lido">Lido</option>
        <option value="Não lido">Não lido</option>
      </select>

      <button type="submit">Adicionar</button>
    </form>
  )
}

export default BookForm