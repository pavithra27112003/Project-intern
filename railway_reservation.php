<?php
// Database connection
$host = "localhost"; // XAMPP default
$user = "root";      // XAMPP default user
$password = "";      // Leave blank for XAMPP default
$dbname = "railway_system"; // Your database name

$conn = new mysqli($host, $user, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Handle form submission
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $departure = $_POST["from"];
    $destination = $_POST["to"];
    $travel_date = $_POST["date"];
    $travel_class = $_POST["class"];

    // Insert into database
    $sql = "INSERT INTO bookings (departure, destination, travel_date, travel_class) 
            VALUES ('$departure', '$destination', '$travel_date', '$travel_class')";

    if ($conn->query($sql) === TRUE) {
        echo "Booking successful!";
    } else {
        echo "Error: " . $sql . "<br>" . $conn->error;
    }
}

$conn->close();
?>
