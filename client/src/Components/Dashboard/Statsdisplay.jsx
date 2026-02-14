import Poster from "../Poster/Poster";
import { Parallax, ParallaxLayer } from '@react-spring/parallax'
import './DashBoard.css'
const StatsDisplay = ({ stats, name }) => {
  if (!stats) return null;

  return (
    <div>

    <Parallax pages={4} style={{ top: '0', left: '0' }}>

<ParallaxLayer offset={0} speed={2}>
        <h1>{name}'s LetterBoxd Stats</h1>
        
 
      </ParallaxLayer>
<ParallaxLayer  offset={0.3} speed={3}><h2>You watched a total of {stats.total_movies} Movies </h2>

</ParallaxLayer>
<ParallaxLayer  offset={1} speed={3.5}>
  <div className="container">
    <h3>Thats a total of  </h3> <h3 className="Colors"> {110*stats.total_movies} </h3> <h3> Minutes </h3>
    </div>
     <div className="container">
     <h3 className="Colors"> {Math.round(110*stats.total_movies/420)} </h3> <h3> Books Read </h3>
     </div>
     <div className="container">
     <h3>Or  </h3> <h3 className="Colors"> {Math.round(110*stats.total_movies/30)} </h3> <h3> League Of Legends Matches Played </h3>
     
    </div>
    
</ParallaxLayer>

<ParallaxLayer offset={0.8} speed={2}>
  
<h2>Oldest Movie: {stats['oldest movie'].name} ({stats['oldest movie'].year})</h2>
      <Poster image_query={stats['oldest movie'].name}></Poster>
<h2>Newest movie : {stats['newest movie'].name} ({stats['newest movie'].year})</h2>
      <Poster image_query={stats['newest movie'].name}></Poster>

</ParallaxLayer >

<ParallaxLayer offset={0.5} speed={2}>
<div className="container">
        {stats['highest rated last year'].map((movie, index) => (
          <div key={index}>{movie} <Poster image_query={movie}></Poster></div> 
        ))}
      </div> 

</ParallaxLayer>

    </Parallax>





      {/* <h1>{name}'s LetterBoxd Stats</h1>
      <p>Total Movies: {stats.total_movies}</p>

      <p>Oldest Movie: {stats['oldest movie'].name} ({stats['oldest movie'].year})</p>
      <Poster image_query={stats['oldest movie'].name}></Poster>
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
      </ul> */}
    </div>
  )
}

export default StatsDisplay
