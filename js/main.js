"use strict";

const cards = [
  {
    label: "1",
    link: "./pages/1.html",
  },
  {
    label: "2",
    link: "./pages/2.html",
  },
  {
    label: "3",
    link: "./pages/3.html",
  },
  {
    label: "4",
    link: "./pages/4.html",
  },
  {
    label: "5",
    link: "./pages/5.html",
  },
  {
    label: "6",
    link: "./pages/6.html",
  },
  {
    label: "7",
    link: "./pages/7.html",
  },
  {
    label: "8",
    link: "./pages/8.html",
  },
  {
    label: "9",
    link: "./pages/9.html",
  },
  {
    label: "10",
    link: "./pages/10.html",
  },
  {
    label: "11",
    link: "./pages/11.html",
  },
  {
    label: "12",
    link: "./pages/12.html",
  },
  {
    label: "13",
    link: "./pages/13.html",
  },
  {
    label: "14",
    link: "./pages/14.html",
  },
  {
    label: "15",
    link: "./pages/15.html",
  },
  {
    label: "16",
    link: "./pages/16.html",
  },
  {
    label: "17",
    link: "./pages/17.html",
  },
  {
    label: "18",
    link: "./pages/18.html",
  },
  {
    label: "19",
    link: "./pages/19.html",
  },
  {
    label: "20",
    link: "./pages/20.html",
  },
  {
    label: "21",
    link: "./pages/21.html",
  },
  {
    label: "22",
    link: "./pages/22.html",
  },
];

const root = document.getElementById("root");

cards.forEach(({ label, link }) => {
  const newItem = `
    <a class="card" href="${link}">
      <div
        class="card__label"
      >
        ${label}
      </div>
    </a>
  `;
  root.innerHTML += newItem;
});
