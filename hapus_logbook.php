<?php
include "koneksi_logbook.php"; // koneksi ke database

if (isset($_GET['no']) && !empty($_GET['no'])) {
    $no = intval($_GET['no']); // pastikan integer

    // Query hapus data berdasarkan no
    $query = "DELETE FROM logbook WHERE no = $no";

    if (mysqli_query($conn, $query)) {
        echo "<script>alert('Data berhasil dihapus!'); window.location.href='logbook.php';</script>";
    } else {
        echo "Gagal menghapus data: " . mysqli_error($conn);
    }
} else {
    echo "ID tidak ditemukan!";
}
?>
