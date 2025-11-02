<?php
include "koneksi_logbook.php";

// Ambil input bulan awal dan akhir
if (isset($_GET['bulan_awal']) && isset($_GET['bulan_akhir'])) {
    $bulan_awal = $_GET['bulan_awal']; // format: YYYY-MM
    $bulan_akhir = $_GET['bulan_akhir']; // format: YYYY-MM
} else {
    die("Bulan awal dan akhir harus diisi.");
}

// Convert ke format tanggal
$tgl_awal = $bulan_awal . "-01"; // tanggal awal bulan
// tanggal akhir = tanggal terakhir di bulan
$tgl_akhir = date("Y-m-t", strtotime($bulan_akhir . "-01")); 

// Query berdasarkan rentang bulan
$query = "SELECT * FROM logbook 
          WHERE tanggal BETWEEN '$tgl_awal' AND '$tgl_akhir'
          ORDER BY tanggal DESC";
$result = mysqli_query($conn, $query);

// Header untuk Excel
header("Content-Type: application/vnd.ms-excel");
header("Content-Disposition: attachment; filename=logbook_".date('YmdHis').".xls");
header("Pragma: no-cache");
header("Expires: 0");

// Buat tabel
echo "<table border='1'>";
echo "<tr>
<th>No</th>
<th>Tanggal</th>
<th>Nama</th>
<th>Alamat</th>
<th>Aduan</th>
<th>Kategori</th>
<th>Penjawab</th>
<th>Jawaban</th>
<th>Penyiar</th>
<th>Operator</th>
<th>Terusan</th>
</tr>";

$no = 1;
while ($row = mysqli_fetch_assoc($result)) {
    echo "<tr>
    <td>".$no."</td>
    <td>".$row['tanggal']."</td>
    <td>".$row['nama']."</td>
    <td>".$row['alamat']."</td>
    <td>".$row['aduan']."</td>
    <td>".$row['kategori']."</td>
    <td>".$row['penjawab']."</td>
    <td>".$row['jawaban']."</td>
    <td>".$row['penyiar']."</td>
    <td>".$row['operator']."</td>
    <td>".$row['terusan']."</td>
    </tr>";
    $no++;
}
echo "</table>";
?>
