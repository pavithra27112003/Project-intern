<?php
// Database connection
$servername = "localhost";
$username = "root"; // Replace with your DB username
$password = ""; // Replace with your DB password
$dbname = "railway_reservation";

$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $from = $_POST['from'];
    $to = $_POST['to'];
    $date = $_POST['date'];
    $class = $_POST['class'];
    $train_id = $_POST['train_id'] ?? null; // Assuming train_id is sent when booking a specific train

    if ($train_id) {
        // Booking a specific train
        $sql = "SELECT seats_available FROM trains WHERE id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("i", $train_id);
        $stmt->execute();
        $result = $stmt->get_result();
        $train = $result->fetch_assoc();

        if ($train && $train['seats_available'] > 0) {
            // Update seat availability
            $new_seats = $train['seats_available'] - 1;
            $update_sql = "UPDATE trains SET seats_available = ? WHERE id = ?";
            $update_stmt = $conn->prepare($update_sql);
            $update_stmt->bind_param("ii", $new_seats, $train_id);
            if ($update_stmt->execute()) {
                echo json_encode(["success" => true, "message" => "Ticket successfully booked!"]);
            } else {
                echo json_encode(["success" => false, "message" => "Error booking ticket."]);
            }
        } else {
            echo json_encode(["success" => false, "message" => "No seats available!"]);
        }
    } else {
        // Search for trains
        $sql = "SELECT * FROM trains";
        $result = $conn->query($sql);
        $trains = [];
        while ($row = $result->fetch_assoc()) {
            $trains[] = $row;
        }
        echo json_encode($trains);
    }
} else {
    echo json_encode(["success" => false, "message" => "Invalid request method."]);
}

$conn->close();
?>
