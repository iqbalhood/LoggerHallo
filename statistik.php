<?php
include "koneksi_logbook.php"; // koneksi ke database logbook

// Ambil data jumlah kegiatan per kategori
$sql = "SELECT kategori, COUNT(*) AS total FROM logbook GROUP BY kategori ORDER BY total DESC";
$result = $conn->query($sql);

$kategori_labels = [];
$kategori_totals = [];

while ($row = $result->fetch_assoc()) {
    $kategori_labels[] = $row['kategori'];
    $kategori_totals[] = $row['total'];
}
$conn->close();
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Statistik Logbook</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f6f8;
            margin: 0;
            padding: 20px;
        }
        header {
            background-color: #003366;
            color: white;
            text-align: center;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
        }
        .card {
            background-color: white;
            max-width: 800px;
            margin: 0 auto;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        h2 {
            text-align: center;
            color: #003366;
        }
        canvas {
            margin-top: 20px;
        }
        .btn-back {
            display: block;
            width: 120px;
            margin: 20px auto;
            padding: 10px 15px;
            text-align: center;
            text-decoration: none;
            background-color: #003366;
            color: white;
            border-radius: 6px;
        }
        .btn-back:hover {
            background-color: #0055a5;
        }
    </style>
</head>
<body>
<header>
    <h1>Statistik Logbook</h1>
</header>

<div class="card">
    <h2>Jumlah Aduan per Kategori</h2>
    <canvas id="chartKategori" width="700" height="350"></canvas>
    <a href="logbook.php" class="btn-back">Kembali</a>
</div>

<script>
const ctx = document.getElementById('chartKategori').getContext('2d');
new Chart(ctx, {
    type: 'bar', // bisa diganti 'pie' atau 'doughnut'
    data: {
        labels: <?= json_encode($kategori_labels) ?>,
        datasets: [{
            label: 'Jumlah Aduan',
            data: <?= json_encode($kategori_totals) ?>,
            backgroundColor: [
                '#36a2eb','#ff6384','#ffcd56','#4bc0c0','#9966ff','#ff9f40','#00a65a','#d2d6de'
            ],
            borderRadius: 5,
            borderSkipped: false
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { display: false },
            title: {
                display: true,
                text: 'Jumlah Aduan Berdasarkan Kategori',
                font: { size: 18 }
            }
        },
        scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1 } },
            x: { ticks: { autoSkip: false } }
        }
    }
});
</script>

</body>
</html>
