const movies = [
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
  {
    title: "Cristiano Ronaldo. ",
    rating: 8.0,
    year: 1985,
    years: "40 years",
    category: "Fudbal",
    img: "https://cdn.nur.kz/images/1120x630/6a4408ec0e1ea24e.jpeg?version=1",
  },
];

const container = document.getElementById("movieContainer");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");

function showMovies(list) {
  container.innerHTML = "";
  list.forEach((movie) => {
    container.innerHTML += `
      <div class="movie-card">
          <img src="${movie.img}" alt="">
          <h3>${movie.title}</h3>
          <p class="info">⭐️ ${movie.rating} • ${movie.year} • ${movie.years}</p>
          <p class="info">${movie.category}</p>
          <button  class="more-btn">More info</button>
          
      </div>
      `;
  });
}

searchBtn.onclick = () => {
  let text = searchInput.value.toLowerCase();
  let category = categorySelect.value;
  let sort = sortSelect.value;

  let list = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(text) &&
      (category === "all" ? true : m.category === category)
  );

  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  if (sort === "years") list.sort((a, b) => b.years - a.years);

  showMovies(list);
};

showMovies(movies);
