const StatsDisplay = ({ stats, name }) => {
  if (!stats) return null;

  return (
    <div>
      <h1>{name}'s LetterBoxd Stats</h1>
      <p>Total Movies: {stats.total_movies}</p>
      <p>Oldest Movie: {stats['oldest movie'].name} ({stats['oldest movie'].year})</p>
      <p>Newest Movie: {stats['newest movie'].name} ({stats['newest movie'].year})</p>
      <p>Average Rating: {stats['average rating']}</p>

      <h3>Lowest Rated Movies</h3>
      <ul>
        {stats['lowest rated all time'].map((movie, index) => (
          <li key={index}>{movie}</li>
        ))}
      </ul>

      <h3>Highest Rated Last Year</h3>
      <ul>
        {stats['highest rated last year'].map((movie, index) => (
          <li key={index}>{movie}</li>
        ))}
      </ul>
    </div>
  )
}

export default StatsDisplay
