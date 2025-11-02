<?php include "koneksi_logbook.php"; ?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Tambah Data Logbook</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f4f7f8;
            margin: 0;
            padding: 20px;
        }

        .container {
            max-width: 600px;
            margin: auto;
        }

        h2 {
            text-align: center;
            color: #003366;
        }

        form {
            background: #fff;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            margin-bottom: 20px;
        }

        label {
            display: block;
            margin-top: 15px;
            font-weight: bold;
            color: #333;
        }

        input[type="text"],
        input[type="date"],
        select,
        textarea {
            width: 100%;
            padding: 10px;
            margin-top: 5px;
            border: 1px solid #ccc;
            border-radius: 5px;
            box-sizing: border-box;
        }

        textarea {
            resize: vertical;
        }

        .btn {
            margin-top: 20px;
            padding: 12px 20px;
            background-color: #003366;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            width: 100%;
            font-size: 16px;
        }

        .btn:hover {
            background-color: #0055a5;
        }

        .back-link {
            display: block;
            text-align: center;
            margin-top: 15px;
            color: #003366;
            text-decoration: none;
        }

        .back-link:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>

<div class="container">
    <h2>Tambah Data Logbook</h2>

    <!-- Form Input Manual -->
    <form method="POST" action="">
        <label>Tanggal:</label>
        <input type="date" name="tanggal" required>

        <label>Nama:</label>
        <input type="text" name="nama" required>

         <label>Alamat:</label>
        <input type="text" name="alamat" required>

        <label>Aduan:</label>
        <textarea name="aduan" required></textarea>

        <label>Kategori:</label>
        <select name="kategori" required>
            <option value="">-- Pilih Kategori --</option>
            <option value="Pelayanan Publik">Pelayanan Publik</option>
            <option value="Infrastruktur & Fasilitas Umum">Infrastruktur & Fasilitas Umum</option>
            <option value="Lingkungan & Kebersihan">Lingkungan & Kebersihan</option>
            <option value="Keamanan & Ketertiban">Keamanan & Ketertiban</option>
            <option value="Sosial & Kesejahteraan">Sosial & Kesejahteraan</option>
            <option value="Ekonomi & Perdagangan">Ekonomi & Perdagangan</option>
            <option value="Kebutuhan pokok harian">Kebutuhan pokok harian</option>
            <option value="Budaya, Pariwisata & Olahraga">Budaya, Pariwisata & Olahraga</option>
        </select>

        <label>Penjawab:</label>
        <input type="text" name="penjawab">

        <label>Jawaban:</label>
        <textarea name="jawaban"></textarea>

        <label>Penyiar:</label>
        <input type="text" name="penyiar">

        <label>Operator:</label>
        <input type="text" name="operator">

        <label>Terusan:</label>
        <input type="text" name="terusan">

        <button type="submit" name="submit" class="btn">Simpan</button>
    </form>

    <a href="logbook.php" class="back-link">← Kembali ke Data Logbook</a>
</div>

<?php
// Simpan data manual
if (isset($_POST['submit'])) {
    $tanggal   = $_POST['tanggal'];
    $nama      = $_POST['nama'];
    $alamat      = $_POST['alamat'];
    $aduan     = $_POST['aduan'];
    $kategori  = $_POST['kategori'];
    $penjawab  = $_POST['penjawab'];
    $jawaban   = $_POST['jawaban'];
    $penyiar   = $_POST['penyiar'];
    $operator  = $_POST['operator'];
    $terusan   = $_POST['terusan'];

    $query = "INSERT INTO logbook (tanggal, nama, alamat, aduan, kategori, penjawab, jawaban, penyiar, operator, terusan) 
              VALUES ('$tanggal', '$nama', '$alamat', '$aduan', '$kategori', '$penjawab', '$jawaban', '$penyiar', '$operator', '$terusan')";

    if (mysqli_query($conn, $query)) {
        // Redirect otomatis ke logbook.php setelah berhasil input
        header("Location: logbook.php");
        exit;
    } else {
        echo "<p style='color:red; text-align:center;'>❌ Gagal menambahkan data: " . mysqli_error($conn) . "</p>";
    }
}
?>

</body>
</html>
