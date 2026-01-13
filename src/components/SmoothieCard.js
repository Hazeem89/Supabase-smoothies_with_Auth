const SmoothieCard = ({ smoothie }) => {
    return (
        <div className="smoothie-card">
            <h3>{smoothie.title}</h3>
            <p>{smoothie.recipe}</p>
            <div className="rating">Rating: {smoothie.rating}/10</div>
        </div>
    )
}
export default SmoothieCard