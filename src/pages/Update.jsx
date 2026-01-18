import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import supabase from '../config/supabaseClient'

const Update = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [recipe, setRecipe] = useState('')
  const [rating, setRating] = useState('')
  const [formError, setFormError] = useState(null)
  const [success, setSuccess] = useState(false)

  // Fetch the smoothie data on component mount
  useEffect(() => {
    const fetchSmoothie = async () => {
      const { data, error } = await supabase
        .from('smoothies')
        .select()
        .eq('id', id)
        .single()

      if (error) {
        navigate('/', { replace: true })
        console.log(error)
      }
      if (data) {
        setTitle(data.title)
        setRecipe(data.recipe)
        setRating(data.rating)
      }
    }

    fetchSmoothie()
  }, [id, navigate])

  // Auto-dismiss success message after 3 seconds
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(false)
      }, 2000)
      
      return () => clearTimeout(timer)
    }
  }, [success])

  const handleSubmit = async (e) => {
    e.preventDefault()

    // reset error and success
    setFormError(null)
    setSuccess(false)

    // validate form
    if (!title || !recipe || !rating) {
      setFormError('Please fill in all the fields correctly')
      return
    }

    // Convert rating to number and validate
    const numRating = Number(rating)
    if (numRating < 1 || numRating > 10) {
      setFormError('Rating must be between 1 and 10')
      return
    }

    // update smoothie in supabase
    const { data, error } = await supabase
      .from('smoothies')
      .update({ title, recipe, rating: numRating })
      .eq('id', id)
      .select()
    
    if (error) {
      console.log(error)
      setFormError('Failed to update the smoothie')
      return
    }

    if (data) {
      console.log(data)
      setFormError(null)
      setSuccess(true)
      // Navigate to home page after 1.5 seconds
      setTimeout(() => {
        navigate('/')
      }, 2500)
    }
  }

  // Reset success message when user starts typing
  const handleTitleChange = (e) => {
    setTitle(e.target.value)
    setSuccess(false)
  }

  const handleRecipeChange = (e) => {
    setRecipe(e.target.value)
    setSuccess(false)
  }

  const handleRatingChange = (e) => {
    setRating(e.target.value)
    setSuccess(false)
  }

  return (
    <div className="page update">
      <form onSubmit={handleSubmit} className='form-container'>
        <h2>Update Smoothie</h2>
        <label>
          <span>Smoothie Title:</span>
          <input
            id="title"
            type="text"
            onChange={handleTitleChange}
            value={title}
          />
        </label>
        <label>
          <span>Recipe:</span>
          <textarea
            id="recipe"
            onChange={handleRecipeChange}
            value={recipe}
          ></textarea>
        </label>
        <label>
          <span>Rating:</span>
          <input
            id="rating"
            type="number"
            onChange={handleRatingChange}
            value={rating}
          />
        </label>
        <button className="btn">Update Recipe</button>
        {formError && <p className="error">{formError}</p>}
        {success && <p className="success">Smoothie updated successfully!</p>}
      </form>
    </div>
  )
}

export default Update