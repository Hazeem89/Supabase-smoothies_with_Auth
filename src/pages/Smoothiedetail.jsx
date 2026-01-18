import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { FaTrash, FaArrowLeft } from 'react-icons/fa6'
import { FaEdit } from "react-icons/fa"
import supabase from '../config/supabaseClient'
import { useAuth } from '../context/AuthContext'

const SmoothieDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [smoothie, setSmoothie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch the smoothie data on component mount
  useEffect(() => {
    const fetchSmoothie = async () => {
      const { data, error } = await supabase
        .from('smoothies')
        .select()
        .eq('id', id)
        .single()

      if (error) {
        setError('Smoothie not found')
        setLoading(false)
        console.log(error)
      }
      if (data) {
        setSmoothie(data)
        setLoading(false)
      }
    }

    fetchSmoothie()
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete "${smoothie.title}"?`)) {
      return
    }

    const { error } = await supabase
      .from('smoothies')
      .delete()
      .eq('id', id)

    if (error) {
      console.log(error)
      alert('Failed to delete smoothie')
      return
    }

    alert('Smoothie deleted successfully!')
    navigate('/')
  }

  if (loading) {
    return <div className="page smoothie-detail">Loading...</div>
  }

  if (error) {
    return (
      <div className="page smoothie-detail">
        <p className="error">{error}</p>
        <Link to="/" className="btn">Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="page smoothie-detail">
      <div className="detail-header">
        <Link to="/" className="back-button">
          <FaArrowLeft /> Back to List
        </Link>
        {user && user.id === smoothie.user_id && (
          <div className="actions">
            <Link to={`/update/${id}`} className="update-tag">
              <FaEdit /> Edit
            </Link>
            <span className="delete-tag">
              <button onClick={handleDelete}>
                <FaTrash /> Delete
              </button>
            </span>
          </div>
        )}
      </div>

      <div className="detail-content">
        <h2>{smoothie.title}</h2>
        <div className="rating-large">
          Rating: {smoothie.rating}/10
        </div>
        <div className="recipe-section">
          <h3>Recipe:</h3>
          <p>{smoothie.recipe}</p>
        </div>
        {smoothie.created_at && (
          <div className="metadata">
            <small>Created: {new Date(smoothie.created_at).toLocaleDateString()}</small>
          </div>
        )}
      </div>
    </div>
  )
}

export default SmoothieDetail