<?php
// Страница покупки билетов
$title = "Покупка билетов";
include "includes/data.php";

// берём номер концерта из адреса (tickets.php?id=1)
$id = 1;
if (isset($_GET["id"])) {
    $id = (int)$_GET["id"];
}

// ищем концерт с таким номером
$concert = $concerts[0];
foreach ($concerts as $c) {
    if ($c["id"] == $id) {
        $concert = $c;
    }
}

include "includes/header.php";
?>

<div class="container narrow">
    <h1 class="page-title">Покупка билетов</h1>

    <div class="box">
        <h2><?php echo $concert["city"]; ?> — <?php echo $concert["date"]; ?></h2>
        <p><?php echo $concert["place"]; ?></p>
        <p>Цена одного билета: <b><span id="ticketPrice"><?php echo $concert["price"]; ?></span> ₽</b></p>

        <!-- форма отправляет данные на страницу регистрации -->
        <form action="register.php" method="get">
            <input type="hidden" name="id" value="<?php echo $concert["id"]; ?>">

            <label for="count">Сколько билетов?</label>
            <select name="count" id="count">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>

            <p class="total">Итого: <span id="total"><?php echo $concert["price"]; ?></span> ₽</p>

            <button class="btn" type="submit">Перейти к регистрации</button>
        </form>
    </div>
</div>

<?php include "includes/footer.php"; ?>
