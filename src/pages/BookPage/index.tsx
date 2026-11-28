import { useParams } from 'react-router'

const BookPage = () => {
  const { id } = useParams()
  return <h1>BookPage: {id}</h1>
}

export default BookPage
