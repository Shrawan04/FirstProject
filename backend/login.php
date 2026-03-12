<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "chat_app"); // Change 'your_database'

if ($conn->connect_error) {
    die(json_encode(["error" => "Database connection failed: " . $conn->connect_error]));
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    die(json_encode(["error" => "Invalid request method"]));
}

$data = json_decode(file_get_contents("php://input"), true);

// Debugging: Log received data
error_log(print_r($data, true));

if (!isset($data["username"]) || !isset($data["password"]) || !isset($data["class"])) {
    die(json_encode(["success" => false, "error" => "Missing parameters"]));
}

$username = $conn->real_escape_string($data["username"]);
$password = $conn->real_escape_string($data["password"]);
$class = $conn->real_escape_string($data["class"]);

$query = "SELECT full_name FROM users WHERE roll_no = '$username' AND password = '$password' AND class = '$class'";
$result = $conn->query($query);

if ($result->num_rows === 1) {
    $row = $result->fetch_assoc();
    echo json_encode(["success" => true, "name" => $row['full_name']]);
} else {
    echo json_encode(["success" => false, "error" => "Invalid credentials"]);
}

$conn->close();
?>
