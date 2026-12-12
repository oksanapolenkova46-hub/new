// Меню сайта. Чтобы добавить пункт - допиши строчку в список.
var menuItems = [
    { name: "Главная", link: "index.php" },
    { name: "Новости", link: "news.php" },
    { name: "Биография", link: "biography.php" },
    { name: "Концерты", link: "concerts.php" },
    { name: "Мерч", link: "merch.php" },
    { name: "Треки / Альбомы", link: "tracks.php" }
];

var menu = document.getElementById("menu");

// узнаём, на какой мы странице
var path = window.location.pathname;
var currentPage = path.substring(path.lastIndexOf("/") + 1);
if (currentPage == "") {
    currentPage = "index.php";
}

for (var i = 0; i < menuItems.length; i++) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.textContent = menuItems[i].name;
    a.href = menuItems[i].link;

    if (menuItems[i].link == currentPage) {
        a.className = "current";
    }

    li.appendChild(a);
    menu.appendChild(li);
}
