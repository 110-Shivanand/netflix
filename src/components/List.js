// import MOVIES from "./movieData";
// import "./List.css";

// const List = ({ title, category }) => {
//   const movies = MOVIES[category] || [];

//   return (
//     <div className="list">
//       <h2 className="list__title">{title}</h2>

//       <div className="list__track">
//         {movies.map((movie) => (
//           <div key={movie.id} className="list__card">
//             <img
//               src={movie.image}
//               alt={movie.title}
//               className="list__poster"
//             />
//             <div className="list__overlay">
//               <h3>{movie.title}</h3>
//               <p>⭐ {movie.rating}</p>
//               <p>{movie.year}</p>
//               <p>{movie.description}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default List;


import MOVIES from "./movieData";
import "./List.css";

const List = ({ title, category }) => {
  const movies = MOVIES[category] || [];

  return (
    <div className="list">
      <h2 className="list__title">{title}</h2>

      <div className="list__track">
        {movies.map((movie) => (
          <div key={movie.id} className="list__card">
            <img
              src={movie.image}
              alt={movie.title}
              className="list__poster"
              loading="lazy"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://placehold.co/300x450/1c1c1c/666666?text=${encodeURIComponent(movie.title)}`;
              }}
            />

            <div className="list__overlay">
              <div className="list__overlay-top">
                <span className="list__badge">
                  ⭐ {movie.rating}
                </span>
                <span className="list__year">{movie.year}</span>
              </div>

              <div className="list__overlay-bottom">
                <h3 className="list__movie-title">{movie.title}</h3>
                <p className="list__description">{movie.description}</p>

                <div className="list__actions">
                  <button className="list__btn list__btn--play">▶ Play</button>
                  <button className="list__btn list__btn--list">+ My List</button>
                </div>
              </div>
            </div>

            {/* Rank badge on card corner */}
            <div className="list__rank">#{movies.indexOf(movie) + 1}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;