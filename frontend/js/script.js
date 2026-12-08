import { movieFetch, createMovie, updateMovie, getById, deleteMovie } from "./dataservices.js";


const status = document.getElementById("status");
const list = document.getElementById("movies");

//Form Elements
const form = document.getElementById("movie-form");
const title = document.getElementById("title");
const director = document.getElementById("director");
const releaseYear = document.getElementById("year");
const rating = document.getElementById("rating");
const saveButton = document.getElementById("saveButton");
const cancelButton = document.getElementById("cancelButton");

//the id of the movie we're editing, or null when the form is adding a new one
let editingId = null;

//get the one movie, then copying its values into the form
const handleEdit = async (id) => {
    try {
        console.log(id)
        const movie = await getById(id);

        //copy the value of the movie into the forms
        //filling in the blanks
        title.value = movie.title;
        director.value = movie.director;
        releaseYear.value = movie.releaseYear;
        rating.value = movie.rating;

        //remember which movie this is, so the next submit sends a PUT
        editingId = movie.id;
        saveButton.textContent = "Save Changes";
        cancelButton.hidden = false;
    } catch (error) {
        status.textContent = "Couldn't load the movie. Check the console."
        console.log(error);
    }
};

const handleDelete = async (id) => {
    try {
        await deleteMovie(id);
        loadMovies();        
    } catch (error) {
        status.textContent = "Couldn't delete that movie. Check the console.";
        console.log(error);
    }
};

//arrow functions do NOT need to be async
//building an <li> for each movie on our list
const showMovies = (movies) => {
    //clear out the old list first so movies don't show up twice
    list.textContent = "";
    //movies is the list, and movie is the element inside our list
    movies.forEach((movie) => {
        console.log(movie);
        const item = document.createElement("li");
        item.classList.add("movie");

        const titleHeader = document.createElement("h2");
        titleHeader.textContent = `${movie.title} ${movie.releaseYear}`;

        const details = document.createElement("p");
        details.textContent = `${movie.director}, rating ${movie.rating}/10`;

        //Each button remembers its own movie Id, so it edits or deleted the correct one
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => handleEdit(movie.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => handleDelete(movie.id));


        item.appendChild(titleHeader);
        item.appendChild(details);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        list.appendChild(item);
    });
};

//GET every movie and show them on the page
//try/catch for any function that calls a FETCH!
const loadMovies = async () => {

    try {
        const movies = await movieFetch();
        showMovies(movies);
        status.textContent = `${movies.length} movies`
    } catch (error) {
        //tell the user something went wrong and put the details on the console
        status.textContent = "Couldn't load movies. Check console.";
        console.log(error);
    }
};

form.addEventListener("submit", async (event) => {
    event.preventDefault(); //stops the page from reloading

    //this object becomes JSON body, its shape matches our CreateMovieDto
    const movie = {
        title: title.value,
        director: director.value,
        releaseYear: releaseYear.value,
        rating: rating.value
    }

    //if editingId HAS an id, we are editing the movie, if not we are adding a movie to our DB
    if(editingId === null){
        await createMovie(movie);
    }else{
        await updateMovie(editingId, movie);
    }

    //emptys the form and reloads the list so the new movie shows up
    form.reset();
    loadMovies();
});

// const movieFetch = async () => {
//     // Try / Catch: if anything inside "try" fails, we jump to "catch" instead of crashing
//     try {
//         const response = await fetch(baseURL);

//         //we check response.ok ourselves and throw if the status isn't 2xx
//         if(!response.ok){
//             throw new Error(`Request failed: ${response.status}`);
//         };

//         const data = await response.json();
//         //data is a list of movies
//         showMovies(data);
//         status.textContent = "";

//     } catch (error){
//         status.textContent = "Couldn't load movies. Check the console.";
//         console.log(error);
//     }

// }

// movieFetch();

//this object becomes the JSON body. its shape matches CreateMovieDTO
// const movie = {
//     title: "2Fast 2Furious",
//     director: "Callen Thomasson",
//     releaseYear: 2001,
//     rating: 100
// }

// const CreateMovie = async (newMovie) => {
//     const response = await fetch(baseURL + "/addmovie", {
//         method: "POST",
//         //tells the API that the body is JSON
//         headers: { "Content-type": "application/json" },
//         body: JSON.stringify(newMovie)
//     });

//     if(!response.ok){
//         status.textContent = "Movie already exists within the DB.";
//         throw new Error(`${response.status}`);
//     }

//     const data = await response.json();
//     console.log(data);
// }

// CreateMovie(movie);
loadMovies();