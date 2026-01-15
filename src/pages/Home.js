import supabase from '../config/supabaseClient'
import { useEffect, useState } from 'react'

// components
import SmoothieCard from '../components/SmoothieCard'

const Home = () => {
  const [Error, setError]= useState(null)
  const [smoothies, setSmoothies]= useState(null)
  const [orderBy, setOrderBy]= useState('created_at')

  useEffect(() => {

    const fetchSmoothies = async () => {
      const { data, error } = await supabase
        .from('smoothies')
        .select()
        .order(orderBy, { ascending: false })

      if (error) {
        setError('Could not fetch the data')
        setSmoothies(null)
        console.log(error)
      }

      if (data) {
        setSmoothies(data)
        setError(null)
      }
    }
    fetchSmoothies()
  }, [orderBy])

  return (
    <main className="page home">
      {Error && <p>{Error}</p>}
      {smoothies && (
        <div className="smoothies">
          <div className="order-by">
            <p>Order by:</p>
            <select 
              onChange={(e) => setOrderBy(e.target.value)}
              value={orderBy}
            >
              <option value="created_at">Newest</option>
              <option value="rating">Rating</option>
              <option value="title">Title</option>
            </select>
          </div>
          <div className="smoothie-grid" >
            {smoothies.map(smoothie => (
                <SmoothieCard key={smoothie.id} smoothie={smoothie} />
            ))}
          </div>
        </div>
      )}                              
    </main>
  )
}

export default Home