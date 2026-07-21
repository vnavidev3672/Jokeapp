import React from "react";
import Button from "./Button";
import "./Joke.css";
import axios from "axios";
import { fetchApi, axiosApi } from "../services/APIaccess";

const Joke = () => {
  const [joke, setJoke] = React.useState("");

  //function to access joke api//
  // const fetchApi = () => {
  //   fetch("https://sv443.net/jokeapi/v2/joke/Programming?type=single")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       console.log(data);
  //       setJoke(data.joke);
  //     });
  // };

  // const axiosApi = () => {
  //   axios
  //     // .get("https://sv443.net/jokeapi/v2/joke/Programming?type=single")
  //     // .then((res) => {
  //     //   console.log(res.data);
  //     //   setJoke(res.data.joke);
  //     // });
  //     .get("https://official-joke-api.appspot.com/jokes/random/1")
  //     .then((res) => {
  //       console.log(res.data);
  //       setJoke(res.data[0].setup);
  //     });
  // };
  return (
    <div className="joke">
      {/* <Button callApi={fetchApi} /> */}
      {/* <Button callApi={axiosApi} /> */}
      <Button callApi={() => axiosApi(setJoke)} />
      <p>{joke}</p>
    </div>
  );
};

export default Joke;
