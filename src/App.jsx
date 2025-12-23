import React from "react";
import Card from "./components/Card";

const App = () => {

  const avengersHeroes = [
    {
      name: "Iron Man",
      description:
        "A genius billionaire who fights evil using advanced powered armor.",
      imgurl:
        "https://i.pinimg.com/736x/85/29/de/8529dec42c0402e1fa0d932c1622793f.jpg",
      likeCount: 12500,
      commentCounts: 980,
    },
    {
      name: "Captain America",
      description:
        "A super soldier known for his leadership, shield, and strong moral code.",
      imgurl:
        "https://i.pinimg.com/736x/55/d8/f4/55d8f4740a6629e6dd31cb812fd470f7.jpg",
      likeCount: 11000,
      commentCounts: 860,
    },
    {
      name: "Thor",
      description: "The God of Thunder who wields the mighty hammer Mjolnir.",
      imgurl:
        "https://i.pinimg.com/736x/6d/ab/d2/6dabd294da8f4a3ce9c739d91ada3d2a.jpg",
      likeCount: 13400,
      commentCounts: 1020,
    },
    {
      name: "Hulk",
      description:
        "A scientist who transforms into a green powerhouse when angry.",
      imgurl:
        "https://i.pinimg.com/736x/f5/34/05/f53405d00db60370a41bd488d291f8a5.jpg",
      likeCount: 14200,
      commentCounts: 1110,
    },
    {
      name: "Black Widow",
      description:
        "A highly skilled spy and combat expert with a mysterious past.",
      imgurl:
        "https://i.pinimg.com/1200x/aa/6b/4b/aa6b4bc8bfff61d39f1b00fe1a440df7.jpg",
      likeCount: 9800,
      commentCounts: 740,
    },
    {
      name: "Hawkeye",
      description:
        "A master archer with exceptional accuracy and combat skills.",
      imgurl:
        "https://i.pinimg.com/736x/97/93/da/9793daeae4fe83305c6861cfd796c584.jpg",
      likeCount: 7600,
      commentCounts: 520,
    },
    {
      name: "Spider-Man",
      description:
        "A young superhero with spider-like abilities and a strong sense of responsibility.",
      imgurl: "https://i.pinimg.com/736x/24/16/dc/2416dc370749c426dd7dff58a4bdd2d7.jpg",
      likeCount: 15000,
      commentCounts: 1320,
    },
    {
      name: "Doctor Strange",
      description:
        "The Sorcerer Supreme who protects reality using mystic arts.",
      imgurl:
        "https://i.pinimg.com/736x/d6/60/32/d66032d6230d8bf2d714514ba2b7cd64.jpg",
      likeCount: 10400,
      commentCounts: 810,
    },
    {
      name: "Black Panther",
      description:
        "The king of Wakanda who fights using advanced technology and enhanced abilities.",
      imgurl:
        "https://i.pinimg.com/1200x/5d/25/f0/5d25f0eca9681ad1a89eebc5a71e1712.jpg",
      likeCount: 11800,
      commentCounts: 900,
    },
    {
      name: "Scarlet Witch",
      description:
        "A powerful Avenger capable of manipulating reality and chaos magic.",
      imgurl:
        "https://i.pinimg.com/1200x/ac/b3/13/acb313aa38d9dcb7d54f1c870a3490b3.jpg",
      likeCount: 12100,
      commentCounts: 950,
    },
  ];

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="flex w-[90%] flex-wrap gap-4">
        {/* <Card /> */}
        {avengersHeroes.map(function(elem){
          return <Card user = {elem} />
        })}
      </div>
    </div>
  );
};

export default App;
