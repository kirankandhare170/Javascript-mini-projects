const APIURL =
    "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";
const IMGPATH = "https://image.tmdb.org/t/p/w1280";
const SEARCHAPI =
    "https://api.themoviedb.org/3/search/movie?&api_key=04c35731a5ee918f014970082a0088b1&query=";

const movieBox = document.querySelector("#movie-box");

const getMovies = async (url) => {
    try {
        const response = await fetch(url);
        const data = await response.json();
        showMovies(data);
    } catch (error) {
        console.error("Error fetching movies:", error);
    }
};

getMovies(APIURL);

const showMovies = (data) => {
    movieBox.innerHTML = ""; // Clear previous results
    data.results.forEach(element => {
        let box = document.createElement("div");
        box.classList.add("box");
        if (element.poster_path) {
            box.innerHTML = `<img src="${IMGPATH + element.poster_path}" alt="">`;
        } else {
            box.innerHTML = `<div class="no-image">No Image Available</div>`;
        }
        movieBox.appendChild(box);
    });
};

document.querySelector("#search").addEventListener("keyup", function (event) {
    if (event.target.value !== "") {
        getMovies(SEARCHAPI + event.target.value);
    } else {
        getMovies(APIURL);
    }
});
