<?php
// $title задаётся на каждой странице перед подключением header
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?php echo $title; ?> | News Board</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<header class="header">
    <div class="container">
        <div class="top-bar">
            <a href="register.php">Вход / Регистрация</a>
            <span>Язык: RU</span>
        </div>

        <div class="head-row">
            <nav>
                <!-- меню заполняется скриптом js/menu.js -->
                <ul id="menu"></ul>
            </nav>
            <a class="logo" href="index.php">NEWS BOARD.</a>
            <span class="more">☰ ЕЩЁ</span>
        </div>
    </div>
</header>

<main>
