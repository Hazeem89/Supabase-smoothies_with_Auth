import supabase from '../config/supabaseClient'
import { useEffect, useState } from 'react'

// components
import SmoothieCard from '../components/SmoothieCard'

const Home = () => {
  const [Error, setError]= useState(null)
  const [smoothies, setSmoothies]= useState(null)

  useEffect(() => {

    const fetchSmoothies = async () => {
      const { data, error } = await supabase
        .from('smoothies')
        .select()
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
  }, [])

  return (
    <main className="page home">
      {Error && <p>{Error}</p>}
      {smoothies && (
        <div className="smoothies">
          {smoothies.map(smoothie => (
            <div className="smoothie-grid" >
              <SmoothieCard smoothie={smoothie} key={smoothie.id} />
            </div>
          ))}
        </div>
      )}                              
    </main>
  )
}

export default Home