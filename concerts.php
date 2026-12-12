<?php
$title = "Концерты";
include "includes/data.php";
include "includes/header.php";
?>

<div class="container">
    <h1 class="page-title">Концерты</h1>

    <?php foreach ($concerts as $c) { ?>
        <div class="concert">
            <div class="concert-date"><?php echo $c["date"]; ?></div>
            <div class="concert-info">
                <h3><?php echo $c["city"]; ?></h3>
                <p><?php echo $c["place"]; ?></p>
            </div>
            <div class="concert-price">от <?php echo $c["price"]; ?> ₽</div>
            <a class="btn" href="tickets.php?id=<?php echo $c["id"]; ?>">Купить билеты</a>
        </div>
    <?php } ?>
</div>

<?php include "includes/footer.php"; ?>
