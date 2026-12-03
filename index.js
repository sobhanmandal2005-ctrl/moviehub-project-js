
const movieForm = document.querySelector("#search-movie");
const movieInput = document.querySelector("#movie-input");
const movieHub = document.querySelector("#movie-hub");


movieForm.addEventListener("submit", (e) => {
   e.preventDefault();

   let query = movieInput.value.trim();

   if(!query){
    return;
   }

   searchMovies(query);
});


async function searchMovies(movieName){

  movieHub.innerHTML = `
    <p class="col-span-full text-gray-400 py-8">
      Searching movies...
    </p>
  `;

  try {

    let response = await fetch(
      `https://www.omdbapi.com/?apikey=73fcef11&s=${encodeURIComponent(movieName)}`
    );

    let data = await response.json();

    console.log(data);

    if(data.Response === "True"){
       displayMovies(data.Search);
    } else {
      movieHub.innerHTML = `
        <p class="col-span-full text-gray-400 py-8">
          ${data.Error}
        </p>
      `;
    }

  } catch(error) {

    movieHub.innerHTML = `
      <p class="col-span-full text-red-400 py-8">
        Something went wrong. Please try again.
      </p>
    `;

    console.error(error);

  }

}


function displayMovies(movies){

  movieHub.innerHTML = "";

  movies.forEach((movie) => {

    const div = document.createElement("div");

    div.dataset.id = movie.imdbID;

    div.className = "movie-card group cursor-pointer";

    div.innerHTML = `

      <div class="relative overflow-hidden aspect-[2/3] bg-[#151d29] rounded-lg">

        ${
          movie.Poster !== "N/A"
          ? `<img
              src="${movie.Poster}"
              alt="${movie.Title}"
              class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            >`
          : `<div class="w-full h-full flex items-center justify-center text-gray-500 text-sm">Poster unavailable</div>`
        }

        <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition"></div>

      </div>

      <div class="pt-4">

        <div class="flex justify-between items-start gap-2">

          <h3 class="font-semibold text-sm text-gray-200 group-hover:text-blue-400 transition line-clamp-2">
            ${movie.Title}
          </h3>

          <span class="text-blue-400 text-sm opacity-0 group-hover:opacity-100 transition">
            ↗
          </span>

        </div>

        <div class="flex items-center gap-2 mt-2">

          <span class="text-xs text-gray-500">${movie.Year}</span>

          <span class="w-1 h-1 rounded-full bg-gray-600"></span>

          <span class="text-[10px] uppercase tracking-wider text-gray-600">
            ${movie.Type}
          </span>

        </div>

      </div>

    `;

    movieHub.append(div);

  });

}


movieHub.addEventListener("click", (e) => {

  const movieCard = e.target.closest(".movie-card");

  if(!movieCard) return;

  const imdbID = movieCard.dataset.id;

  location.href = `movie-details.html?id=${imdbID}`;

});
