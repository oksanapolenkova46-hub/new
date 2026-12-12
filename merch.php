<?php
$title = "Мерч";
include "includes/data.php";
include "includes/header.php";
?>

<div class="container">
    <h1 class="page-title">Мерч</h1>
    <p class="cart">Корзина: <span id="cartCount">0</span> шт.</p>

    <div class="cards three">
        <?php foreach ($merch as $m) { ?>
            <div class="product">
                <img src="images/<?php echo $m["image"]; ?>" alt="">
                <h3><?php echo $m["name"]; ?></h3>
                <p><?php echo $m["price"]; ?> ₽</p>
                <button class="btn buy-btn">В корзину</button>
            </div>
        <?php } ?>
    </div>
</div>

<?php include "includes/footer.php"; ?>
