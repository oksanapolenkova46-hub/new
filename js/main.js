// ---------- Вкладки на главной ----------
var tab1 = document.getElementById("tab1");
var tab2 = document.getElementById("tab2");
var list1 = document.getElementById("list1");
var list2 = document.getElementById("list2");

if (tab1 && tab2) {
    tab1.onclick = function () {
        list1.classList.remove("hidden");
        list2.classList.add("hidden");
        tab1.classList.add("active");
        tab2.classList.remove("active");
    };
    tab2.onclick = function () {
        list2.classList.remove("hidden");
        list1.classList.add("hidden");
        tab2.classList.add("active");
        tab1.classList.remove("active");
    };
}

// ---------- Подсчёт суммы билетов ----------
var countSelect = document.getElementById("count");
var ticketPrice = document.getElementById("ticketPrice");
var totalSpan = document.getElementById("total");

if (countSelect) {
    countSelect.onchange = function () {
        var sum = Number(ticketPrice.textContent) * Number(countSelect.value);
        totalSpan.textContent = sum;
    };
}

// ---------- Форма регистрации и окно "Успешная покупка" ----------
var registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.onsubmit = function (event) {
        event.preventDefault(); // не перезагружаем страницу

        var name = document.getElementById("name").value;
        var email = document.getElementById("email").value;
        var phone = document.getElementById("phone").value;
        var error = document.getElementById("error");

        if (name == "" || email == "" || phone == "") {
            error.textContent = "Заполните все поля!";
            return;
        }
        if (email.indexOf("@") == -1) {
            error.textContent = "В почте должен быть знак @";
            return;
        }

        error.textContent = "";
        document.getElementById("modal").classList.remove("hidden");
    };
}

// ---------- Мерч: счётчик корзины ----------
var buyButtons = document.getElementsByClassName("buy-btn");
var cartCount = document.getElementById("cartCount");
var cart = 0;

for (var i = 0; i < buyButtons.length; i++) {
    buyButtons[i].onclick = function () {
        cart = cart + 1;
        cartCount.textContent = cart;
    };
}

// ---------- Треки: показать / скрыть ----------
var showButtons = document.getElementsByClassName("show-tracks");

for (var j = 0; j < showButtons.length; j++) {
    showButtons[j].onclick = function () {
        // список треков стоит сразу после кнопки
        var list = this.nextElementSibling;
        list.classList.toggle("hidden");

        if (list.classList.contains("hidden")) {
            this.textContent = "Показать треки";
        } else {
            this.textContent = "Скрыть треки";
        }
    };
}
