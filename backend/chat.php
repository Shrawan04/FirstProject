<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "chat_app";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);

    if (isset($data['endpoint']) && $data['endpoint'] === 'login') {
        // Handle login
        $roll_no = $conn->real_escape_string($data['roll_no']);
        $password = $conn->real_escape_string($data['password']);
        
        $query = "SELECT * FROM users WHERE roll_no='$roll_no' AND password='$password'";
        $result = $conn->query($query);
        
        if ($result->num_rows > 0) {
            echo json_encode(["success" => true, "message" => "Login successful"]);
        } else {
            echo json_encode(["success" => false, "message" => "Invalid credentials"]);
        }
    } else {
        echo json_encode(["error" => "Invalid endpoint"]);
    }
}

$conn->close();
?>
