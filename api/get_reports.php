<?php
header("Content-Type: application/json; charset=UTF-8");
require_once "db.php";

$sql = "SELECT * FROM daily_reports";
$result = $conn->query($sql);

$data = [["id" => "1", "metric" => "Выручка", "today" => "1250.00", "yesterday" => "11980.50", "change_percent" => "3.92", "weekday_value" => "10875.00", "week_ago_value" => "9950.20"],];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}


 
echo json_encode($data, JSON_UNESCAPED_UNICODE);
$conn->close();



?>
