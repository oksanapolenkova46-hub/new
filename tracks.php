<?php
$title = "Треки и альбомы";
include "includes/data.php";
include "includes/header.php";
?>

<div class="container">
    <h1 class="page-title">Треки / Альбомы</h1>

    <?php foreach ($albums as $a) { ?>
        <section class="block album">
            <img src="images/<?php echo $a["image"]; ?>" alt="">
            <div>
                <h2><?php echo $a["name"]; ?> (<?php echo $a["year"]; ?>)</h2>
                <button class="btn show-tracks">Показать треки</button>
                <ol class="track-list hidden">
                    <?php foreach ($a["tracks"] as $t) { ?>
                        <li><?php echo $t; ?></li>
                    <?php } ?>
                </ol>
            </div>
        </section>
    <?php } ?>
</div>

<?php include "includes/footer.php"; ?>
