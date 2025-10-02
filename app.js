// Movie dataset
const movies = [
  // 🎬 ACTION (10)
  {id:1, title:"The Dark Knight", genre:"Action", year:2008, rating:8.9, poster:"https://www.themoviedb.org/t/p/original/h2Q0Bjzb4rOulc0ekz6mH1FFaoI.jpg", overview:"Batman faces the Joker."},
  {id:2, title:"Avengers: Endgame", genre:"Action", year:2019, rating:8.4, poster:"https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/be030e77758917.5c911d5121625.png", overview:"The Avengers assemble to defeat Thanos."},
  {id:3, title:"Gladiator", genre:"Action", year:2000, rating:8.5, poster:"https://www.themoviedb.org/t/p/original/ixsPIb7dIiZlrqbV1QVdqA9XWxm.jpg", overview:"A Roman general seeks revenge."},
  {id:4, title:"Mad Max: Fury Road", genre:"Action", year:2015, rating:8.1, poster:"https://tse1.mm.bing.net/th/id/OIP.mgk7wsvWIOotg_x2-UmEDgHaK7?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A post-apocalyptic chase."},
  {id:5, title:"John Wick", genre:"Action", year:2014, rating:7.9, poster:"https://tse1.mm.bing.net/th/id/OIP.2rmCvTxJjuPRTBQ9bOMTBgHaKz?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"An assassin seeks vengeance."},
  {id:6, title:"The Matrix", genre:"Action", year:1999, rating:8.7, poster:"https://tse3.mm.bing.net/th/id/OIP.2tHj0BKJiu8UuJb4nrpAvQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A hacker learns reality is a simulation."},
  {id:7, title:"Die Hard", genre:"Action", year:1988, rating:8.2, poster:"https://tse3.mm.bing.net/th/id/OIP.zsUeRj5Q38NkO7F1nE6ELgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A cop fights terrorists in a skyscraper."},
  {id:8, title:"Black Panther", genre:"Action", year:2018, rating:7.3, poster:"https://i.redd.it/69yiy9h9q4f01.jpg", overview:"The king of Wakanda defends his nation."},
  
  {id:9, title:"Inception", genre:"Sci-Fi", year:2010, rating:8.8, poster:"https://tse2.mm.bing.net/th/id/OIP.b8WjJA8J2IJgblXaSliy3QHaLH?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A thief enters dreams to steal secrets."},
  {id:10, title:"Interstellar", genre:"Sci-Fi", year:2014, rating:8.6, poster:"https://mir-s3-cdn-cf.behance.net/project_modules/hd/297acd129204217.616629e21fe76.png", overview:"Astronauts travel through a wormhole."},
  {id:11, title:"Blade Runner 2049", genre:"Sci-Fi", year:2017, rating:8.0, poster:"https://tse4.mm.bing.net/th/id/OIP.FMoWjrk2TfHggrd2mESrfgHaK-?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A blade runner uncovers secrets."},
  {id:12, title:"Star Wars: A New Hope", genre:"Sci-Fi", year:1977, rating:8.6, poster:"https://tse2.mm.bing.net/th/id/OIP.WOsF2BCLWjTxFpUjWM4W5wHaKX?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"Rebels fight against the Empire."},
  {id:13, title:"The Martian", genre:"Sci-Fi", year:2015, rating:8.0, poster:"https://th.bing.com/th/id/OIP.PbcFIa0LZemmhTgpT3DpbgHaK-?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3", overview:"An astronaut is stranded on Mars."},
  {id:14, title:"Avatar", genre:"Sci-Fi", year:2009, rating:7.8, poster:"https://tse4.mm.bing.net/th/id/OIP.N9JypMhyfdvaVoxSlGMJpQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"Humans battle Na'vi on Pandora."},
  {id:15, title:"Arrival", genre:"Sci-Fi", year:2016, rating:7.9, poster:"https://th.bing.com/th/id/OIP.jKNeiMI37CzsUcTMI_QqcgHaLH?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A linguist communicates with aliens."},
  {id:16, title:"E.T.", genre:"Sci-Fi", year:1982, rating:7.8, poster:"https://www.oscars.org/sites/oscars/files/et-full-movie-poster.jpg", overview:"A boy befriends an alien."},
  {id:17, title:"Jurassic Park", genre:"Sci-Fi", year:1993, rating:8.1, poster:"https://image.tmdb.org/t/p/original/7xpRzGR4jXLTXdjfFBtdE4OboJr.jpg", overview:"Dinosaurs brought back to life."},
  {id:18, title:"Dune", genre:"Sci-Fi", year:2021, rating:8.1, poster:"https://tse3.mm.bing.net/th/id/OIP.b8HgqQtH3-pJh1fDR1jorAHaIo?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A desert planet holds valuable spice."},

  // ❤️ ROMANCE (10)
  {id:19, title:"Titanic", genre:"Romance", year:1997, rating:7.8, poster:"https://i.ebayimg.com/images/g/MHIAAOSwsMhiib8p/s-l1600.jpg", overview:"A tragic love story."},
  {id:20, title:"La La Land", genre:"Romance", year:2016, rating:7.9, poster:"https://th.bing.com/th/id/OIP._dhm1S12iVe3raj1HkYlWwHaLH?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A jazz musician and actress fall in love."},
  {id:21, title:"The Notebook", genre:"Romance", year:2004, rating:7.8, poster:"https://www.themoviedb.org/t/p/original/lfA4GW15zJd7Xn4pWkFMyMUDOyi.jpg", overview:"A love story across decades."},
  {id:22, title:"Pride & Prejudice", genre:"Romance", year:2005, rating:7.8, poster:"https://tse1.explicit.bing.net/th/id/OIP.IUccNBz8WmvRFw8bOVaSEgHaF7?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"Elizabeth and Darcy overcome pride and prejudice."},
  {id:23, title:"Me Before You", genre:"Romance", year:2016, rating:7.4, poster:"https://tse1.mm.bing.net/th/id/OIP.ewFn0Czc8GahkkWavn7sEAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A young woman cares for a paralyzed man."},

  // 🧸 KIDS (10)
  {id:24, title:"Frozen", genre:"Kids", year:2013, rating:7.5, poster:"https://tse2.mm.bing.net/th/id/OIP.lXRJtmxK5lRD3hQnqGeJmAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"Two sisters go on a magical adventure."},
  {id:25, title:"Toy Story", genre:"Kids", year:1995, rating:8.3, poster:"https://tse3.mm.bing.net/th/id/OIP.nGkNoUIkCqGA6Zc94MpzEQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"Toys come to life when humans are away."},
  {id:26, title:"Shrek", genre:"Kids", year:2001, rating:7.9, poster:"https://tse3.mm.bing.net/th/id/OIP.3Nx8PJejmJJlrXyQ00iwgAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"An ogre goes on a fairy tale quest."},
  {id:27, title:"Finding Nemo", genre:"Kids", year:2003, rating:8.1, poster:"https://tse2.mm.bing.net/th/id/OIP.pvHAqKK0y1ET9tbjP2XsHwHaJD?rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A clownfish searches for his son."},
  {id:28, title:"Moana", genre:"Kids", year:2016, rating:7.6, poster:"https://th.bing.com/th/id/OIP.YHlYGkej6sFAEVhAdUitFgHaJ4?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3", overview:"A girl sails to save her people."},
  {id:29, title:"Coco", genre:"Kids", year:2017, rating:8.4, poster:"https://image.tmdb.org/t/p/original/pnPvhN2gf1DkHKb0cQyhkDhjQcs.jpg", overview:"A boy journeys to the Land of the Dead."},
  {id:30, title:"Zootopia", genre:"Kids", year:2016, rating:8.0, poster:"https://m.media-amazon.com/images/S/pv-target-images/9d4278354d7394e9c2f965e27bd224077715853a264bfb395315d3a0e5c4a4fb.jpg", overview:"A rabbit cop solves a mystery."},
  ];


// Load genres
function loadGenres(){
  const genresDiv = document.getElementById("genres");
  if(!genresDiv) return;

  const genres = [...new Set(movies.map(m => m.genre))]; // get unique genres
  genresDiv.innerHTML = "";
  genres.forEach(g => {
    const btn = document.createElement("button");
    btn.textContent = g;
    btn.onclick = () => loadMoviesByGenre(g);
    genresDiv.appendChild(btn);
  });
}

// ===== Create Movie Card =====
function createMovieCard(movie){
  const div = document.createElement("div");
  div.className = "movie-card";

  // Check if movie is in watchlist
  const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  const inWatchlist = watchlist.includes(movie.title);

  div.innerHTML = `
    <a href="movie.html?id=${movie.id}">
      <img src="${movie.poster}" alt="${movie.title}" style="width:200px;height:300px;object-fit:cover;">
      <p>${movie.title} (${movie.rating}⭐)</p>
    </a>
    <button onclick="toggleWatchlist('${movie.title}', this)">
      ${inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
    </button>
  `;
  return div;
}

// ===== Load Movies by Genre =====
function loadMoviesByGenre(genre){
  const moviesDiv = document.getElementById("movies");
  if(!moviesDiv) return;
  moviesDiv.innerHTML = "";
  movies.filter(m => m.genre === genre).forEach(m => moviesDiv.appendChild(createMovieCard(m)));
}

// ===== Load All Movies =====
function loadAllMovies(){
  const allDiv = document.getElementById("allMovies");
  if(!allDiv) return;
  allDiv.innerHTML = "";
  movies.forEach(m => allDiv.appendChild(createMovieCard(m)));
}

// ===== Search Movies =====
function searchMovies(){
  const input = document.getElementById("searchInput").value.toLowerCase();
  const filtered = movies.filter(m => m.title.toLowerCase().includes(input));
  const allDiv = document.getElementById("allMovies");
  allDiv.innerHTML = "";
  filtered.forEach(m => allDiv.appendChild(createMovieCard(m)));
}

// ===== Toggle Watchlist =====
function toggleWatchlist(title, btn){
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

  if(watchlist.includes(title)){
    watchlist = watchlist.filter(t => t !== title);
    btn.textContent = "Add to Watchlist";
    alert(`${title} removed from watchlist`);
  } else {
    watchlist.push(title);
    btn.textContent = "Remove from Watchlist";
    alert(`${title} added to watchlist`);
  }
  localStorage.setItem("watchlist", JSON.stringify(watchlist));
  displayWatchlist();
}

// ===== Display Watchlist =====
function displayWatchlist(){
  const list = JSON.parse(localStorage.getItem("watchlist")) || [];
  const div = document.getElementById("watchlist");
  if(!div) return;

  div.innerHTML = "";
  if(list.length === 0){
    div.innerHTML = "<p>No movies in watchlist.</p>";
    return;
  }

  list.forEach(title => {
    const movie = movies.find(m => m.title === title);
    if(movie) div.appendChild(createMovieCard(movie));
  });
}

// ===== Load Movie Details =====
function loadMovieDetails(id){
  const movie = movies.find(m => m.id === id);
  if(!movie) return;

  const div = document.getElementById("details");
  if(!div) return;

  div.innerHTML = `
    <h1>${movie.title} (${movie.year}) ⭐${movie.rating}</h1>
    <img src="${movie.poster}" style="width:300px;height:400px;object-fit:cover;">
    <p><b>Genre:</b> ${movie.genre}</p>
    <p>${movie.overview}</p>
    <button onclick="toggleWatchlist('${movie.title}', this)">
      ${JSON.parse(localStorage.getItem("watchlist") || "[]").includes(movie.title) ? "Remove from Watchlist" : "Add to Watchlist"}
    </button>
  `;
}