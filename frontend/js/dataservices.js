//Data services, every fetch to our API lives in this file
//It only talks to the server, it never touches the page

const baseURL = "http://localhost:5106/api/movie";

export const movieFetch = async () => {
    const response = await fetch(baseURL);
    
    //We check if API sends back a 2xx if not we throw error
    if(!response.ok){
        throw new Error(`GET failed: ${response.status}`);
    }

    const data = await response.json();
    return data
}

export const createMovie = async (movie) => {
    const response = await fetch(baseURL + "/addmovie",{
        method: "POST",
        //tells the api the body is JSON
        headers: { "Content-Type": "application/json"},
        //fetch sends text, so turn the object into a JSON string
        body: JSON.stringify(movie)
    });

    //always check status code after fetch
    if(!response.ok){
        throw new Error(`POST failed: ${response.status}`);
    }

    const data = await response.json();
    return data;
};

export const getById = async (id) => {
    const response = await fetch(`${baseURL}/getbyid/${id}`);

    if(!response.ok){
        throw new Error(`GET failed: ${response.status}`);
    }

    const data = await response.json();
    return data;
};

//sends the changed movie as JSON, the id goes in the URL, not the body
export const updateMovie = async (id, movie) => {
    const response = await fetch(`${baseURL}/update/${id}`,{
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(movie)
    });

    if(!response.ok){
        throw new Error(`PUT failed: ${response.status}`);
    }

    return await response.json();
};

//A good delete comes back 204 No Content, so there's no JSON to read
export const deleteMovie = async (id) => {
    const response = await fetch(`${baseURL}/delete/${id}`,{ method: "DELETE" });

    if(!response.ok){
        throw new Error(`DELETE failed: ${response.status}`);
    };

};