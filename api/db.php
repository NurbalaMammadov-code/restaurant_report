<?php
$host = "localhost";
$user = "root";
$pass = ""; // Пароль по умолчанию в XAMPP пустой.
$dbname = "restaurant_db";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die(json_encode(["error" => "Database connection failed: " . $conn->connect_error]));
}

$conn->set_charset("utf8mb4");
?>
