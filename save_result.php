<?php
$conn = mysqli_connect("localhost","root","","exam_system");

$data = json_decode(file_get_contents("php://input"), true);

$stmt = $conn->prepare("INSERT INTO results 
(roll_number,total_questions,correct_answers,wrong_answers,score,status)
VALUES (?,?,?,?,?,?)");

$stmt->bind_param("siiiis",
$data['roll'],
$data['total'],
$data['correct'],
$data['wrong'],
$data['score'],
$data['status']
);

$stmt->execute();
?>
