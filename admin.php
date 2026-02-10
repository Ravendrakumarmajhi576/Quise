<?php
$conn = mysqli_connect("localhost","root","","exam_system");
$res = mysqli_query($conn,"SELECT * FROM results");
?>

<table border="1">
<tr>
<th>Roll</th><th>Total</th><th>Correct</th>
<th>Wrong</th><th>Score</th><th>Status</th>
</tr>

<?php while($row=mysqli_fetch_assoc($res)){ ?>
<tr>
<td><?= $row['roll_number'] ?></td>
<td><?= $row['total_questions'] ?></td>
<td><?= $row['correct_answers'] ?></td>
<td><?= $row['wrong_answers'] ?></td>
<td><?= $row['score'] ?></td>
<td><?= $row['status'] ?></td>
</tr>
<?php } ?>
</table>
