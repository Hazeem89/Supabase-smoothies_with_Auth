import { Link } from "react-router-dom"
import supabase from '../config/supabaseClient'
import { useAuth } from '../context/AuthContext'
import { FaEdit } from "react-icons/fa"
import { FaTrashCan } from "react-icons/fa6"

const SmoothieCard = ({ smoothie }) => {
    const { user } = useAuth()

    const handleDelete = async () => {
        // Confirm before deleting
        if (!window.confirm(`Are you sure you want to delete "${smoothie.title}"?`)) {
            return
        }

        const { error } = await supabase
            .from('smoothies')
            .delete()
            .eq('id', smoothie.id)

        if (error) {
            console.log(error)
            alert('Failed to delete smoothie')
            return
        }

        // Show success message
        alert('Smoothie deleted successfully!')
        
        // Refresh the page
        window.location.reload()
    }

    return (
        <div className="smoothie-card">
            <Link to={`/smoothies/${smoothie.id}`}>
            <h3>{smoothie.title}</h3>
            </Link>
            <p>{smoothie.recipe}</p>
            <div className="rating">{smoothie.rating}/10</div>
            {user && user.id === smoothie.user_id && (
                <div className="card-actions">
                    <span className="update-tag">
                        <Link to={`/update/${smoothie.id}`}><FaEdit /></Link>
                    </span>
                    <span className="delete-tag">
                        <button onClick={handleDelete}>
                            <FaTrashCan />
                        </button>
                    </span>
                </div>
            )}
        </div>
    )
}

export default SmoothieCard