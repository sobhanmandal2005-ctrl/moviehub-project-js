
const movieDetail = document.querySelector("#movie-details");

const params = new URLSearchParams(location.search);

const imdbID = params.get("id");


if(imdbID) {
  searchMovie(imdbID.trim());
} else {
  movieDetail.innerHTML = `
    <p class="text-red-400">Movie ID not found.</p>
  `;
}


async function searchMovie(imdbID){

  movieDetail.innerHTML = `
    <p class="text-gray-400 py-10">Loading movie details...</p>
  `;

  try {

    let response = await fetch(
      `https://www.omdbapi.com/?apikey=73fcef11&i=${encodeURIComponent(imdbID)}&plot=full`
    );

    let data = await response.json();

    console.log(data);

    if(data.Response === "True"){
       displayMovie(data);
    } else {
      movieDetail.innerHTML = `
        <p class="text-red-400">${data.Error}</p>
      `;
    }

  } catch(error) {

    movieDetail.innerHTML = `
      <p class="text-red-400">Unable to load movie details.</p>
    `;

    console.error(error);

  }

}


function displayMovie(data){

  movieDetail.innerHTML = `

    <div class="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-9 lg:gap-14">

      <!-- Poster -->
      <div>

        ${
          data.Poster !== "N/A"
          ? `<img
              src="${data.Poster}"
              alt="${data.Title}"
              class="w-full max-w-[300px] mx-auto md:mx-0 rounded-lg border border-white/10 shadow-xl"
            >`
          : `<div class="w-full aspect-[2/3] bg-[#151d29] rounded-lg flex items-center justify-center text-gray-500">Poster unavailable</div>`
        }

      </div>


      <!-- Movie information -->
      <div class="min-w-0">

        <p class="text-xs text-blue-400 tracking-[3px] font-bold uppercase mb-4">
          ${data.Type || "Movie"} / ${data.Year}
        </p>

        <h1 class="text-4xl md:text-6xl font-black tracking-tight leading-tight">
          ${data.Title}
        </h1>


        <!-- Metadata -->
        <div class="flex flex-wrap gap-3 mt-7 text-sm text-gray-400">

          <span>${data.Released}</span>

          <span class="text-gray-700">/</span>

          <span>${data.Rated}</span>

          <span class="text-gray-700">/</span>

          <span>${data.Runtime}</span>

        </div>


        <!-- Genre -->
        <div class="flex flex-wrap gap-2 mt-5">

          ${(data.Genre || "Genre unavailable").split(",").map(genre => `
            <span class="px-3 py-1.5 rounded-md bg-[#19263a] border border-blue-400/10 text-blue-300 text-xs">
              ${genre.trim()}
            </span>
          `).join("")}

        </div>


        <!-- Rating -->
        <div class="mt-9 flex items-center gap-4 border-y border-white/10 py-5">

          <div class="w-12 h-12 flex items-center justify-center bg-[#18263a] rounded-lg text-blue-400 text-2xl">
            ★
          </div>

          <div>
            <p class="text-2xl font-bold">
              ${data.imdbRating} <span class="text-sm text-gray-500">/ 10</span>
            </p>

            <p class="text-xs text-gray-500 mt-1">
              IMDb Rating
            </p>
          </div>

        </div>


        <!-- Plot -->
        <section class="mt-9">

          <p class="text-xs text-blue-400 font-bold tracking-[3px] uppercase mb-4">
            The story
          </p>

          <p class="text-gray-300 leading-8 text-sm md:text-base">
            ${data.Plot}
          </p>

        </section>


        <!-- Details -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 mt-10 pt-8 border-t border-white/10">

          <section>
            <p class="text-xs text-gray-500 uppercase tracking-widest mb-3">Director</p>
            <p class="text-gray-200 text-sm font-medium">${data.Director}</p>
          </section>

          <section>
            <p class="text-xs text-gray-500 uppercase tracking-widest mb-3">Writer</p>
            <p class="text-gray-200 text-sm font-medium">${data.Writer}</p>
          </section>

          <section class="sm:col-span-2">
            <p class="text-xs text-gray-500 uppercase tracking-widest mb-3">Cast & Actors</p>
            <p class="text-gray-200 text-sm leading-7">${data.Actors}</p>
          </section>

          <section>
            <p class="text-xs text-gray-500 uppercase tracking-widest mb-3">Language</p>
            <p class="text-gray-200 text-sm">${data.Language}</p>
          </section>

          <section>
            <p class="text-xs text-gray-500 uppercase tracking-widest mb-3">Country</p>
            <p class="text-gray-200 text-sm">${data.Country}</p>
          </section>

        </div>


        <!-- IMDb -->
        <a
          href="https://www.imdb.com/title/${data.imdbID}/"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-4 mt-10 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-white text-sm font-semibold transition">

          View on IMDb
          <span>↗</span>

        </a>

      </div>

    </div>

  `;

}
