import axios from "axios";
export const fetchApi = (setJoke) => {
  fetch("https://sv443.net/jokeapi/v2/joke/Programming?type=single")
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      setJoke(data.joke);
    });
};

export const axiosApi = (setJoke) => {
  axios
    // .get("https://sv443.net/jokeapi/v2/joke/Programming?type=single")
    // .then((res) => {
    //   console.log(res.data);
    //   setJoke(res.data.joke);
    // });
    .get("https://official-joke-api.appspot.com/jokes/random/1")
    .then((res) => {
      console.log(res.data);
      setJoke(res.data[0].setup);
    });
};
