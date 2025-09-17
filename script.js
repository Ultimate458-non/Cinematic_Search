const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const sliderTrack = document.getElementById('slider-track');
const leftArrow = document.querySelector('.nav-arrow.left');
const rightArrow = document.querySelector('.nav-arrow.right');

leftArrow.addEventListener('click', () => {
  sliderTrack.scrollBy({ left: -220, behavior: 'smooth' });
});

rightArrow.addEventListener('click', () => {
  sliderTrack.scrollBy({ left: 220, behavior: 'smooth' });
});


const OMDB_API_KEY = 'Enter_Your_OMDB_API_Key_Here'; // Replace with your OMDB API key

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const query = input.value.trim();
  if (query) {
    sliderTrack.innerHTML = `<div style="text-align:center; width:100%;">Searching...</div>`;
    await searchMovies(query);
  }
});

async function searchMovies(query) {
  try {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}`);
    const data = await res.json();

    if (data.Response === 'False') {
      sliderTrack.innerHTML = `<div style="text-align:center; width:100%;">${data.Error}</div>`;
      return;
    }

    // Fetch full details for each movie
    const movies = await Promise.all(
      data.Search.slice(0, 5).map(async (movie) => {
        const detailRes = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${movie.imdbID}`);
        return await detailRes.json();
      })
    );

    displayMovies(movies);

  } catch (error) {
    sliderTrack.innerHTML = `<div style="text-align:center; width:100%;">Error fetching data. Try again.</div>`;
    console.error('Fetch error:', error);
  }
}

function displayMovies(movies) {
  const repeatedMovies = [...movies, ...movies]; // Repeat for looping effect
  sliderTrack.innerHTML = repeatedMovies.map(movie => `
    <div class="movie-card">
      <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}" alt="${movie.Title} poster" />
      <div class="movie-card-content">
        <div class="movie-title">${movie.Title}</div>
        <div class="movie-info">Year: ${movie.Year}</div>
        <div class="movie-info">IMDB Rating: ${movie.imdbRating && movie.imdbRating !== 'N/A' ? movie.imdbRating : 'Not Rated'}</div>
      </div>
    </div>
  `).join('');
}
