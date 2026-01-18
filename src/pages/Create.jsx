import { useState, useEffect } from 'react'
import supabase from '../config/supabaseClient'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Create = () => {
  const Navigate = useNavigate()
  const { user } = useAuth()

  const [smoothies, setSmoothies] = useState(null)
  const [title, setTitle] = useState('')
  const [recipe, setRecipe] = useState('')
  const [rating, setRating] = useState('')
  const [formError, setFormError] = useState(null)
  const [success, setSuccess] = useState(false)

  const fetchSmoothies = async () => {
    const { data, error } = await supabase
      .from('smoothies')
      .select()
    if (error) {
      setFormError('Could not fetch the data')
      setSmoothies(null)
      console.log(error)
    }
    if (data) {
      setSmoothies(data)
      setFormError(null)
    }
  }

  // Fetch smoothies on component mount
  useEffect(() => {
    fetchSmoothies()
  }, [])

  // Auto-dismiss success message after 3 seconds
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(false)
      }, 3000)
      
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

    // Check for duplicate BEFORE inserting
    const findDuplicate = smoothies && smoothies.find(smoothie => smoothie.title === title)
    if (findDuplicate) {
      setFormError('A smoothie with this title already exists')
      return
    }

    // insert new smoothie into supabase (with user_id)
    const { data, error } = await supabase
      .from('smoothies')
      .insert([{ title, recipe, rating: numRating, user_id: user.id }])
      .select()
    
    if (error) {
      console.log(error)
      setFormError('Please fill in all the fields correctly')
      return
    }

    if (data) {
      console.log(data)
      setFormError(null)
      setTitle('')
      setRecipe('')
      setRating('')
      setSuccess(true)
      fetchSmoothies()  // Refresh the smoothies list to include the new 
      // Navigate to home page after 2 seconds
      setTimeout(() => {
        Navigate('/')
      }, 2000)
      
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
    <div className="page create">
      <form onSubmit={handleSubmit} className='form-container'>
        <h2>Add a New Smoothie</h2>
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
        <button className="btn">Add Recipe</button>
        {formError && <p className="error">{formError}</p>}
        {success && <p className="success">Smoothie added successfully!</p>}
      </form>
    </div>
  )
}

export default Create