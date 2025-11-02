<?php
include "koneksi_logbook.php";

// Pastikan ada parameter no
if (!isset($_GET['no']) || empty($_GET['no'])) {
    echo "ID tidak ditemukan!";
    exit;
}

$no = intval($_GET['no']);

// Ambil data lama
$query = "SELECT * FROM logbook WHERE no = $no";
$result = mysqli_query($conn, $query);

if (mysqli_num_rows($result) == 0) {
    echo "Data tidak ditemukan!";
    exit;
}

$data = mysqli_fetch_assoc($result);

// Update data jika form disubmit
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

    $update = "UPDATE logbook SET 
                tanggal='$tanggal', 
                nama='$nama',
                alamat='$alamat',
                aduan='$aduan', 
                kategori='$kategori', 
                penjawab='$penjawab', 
                jawaban='$jawaban', 
                penyiar='$penyiar', 
                operator='$operator', 
                terusan='$terusan'
               WHERE no=$no";

    if (mysqli_query($conn, $update)) {
        echo "<script>alert('Data berhasil diperbarui!'); window.location.href='logbook.php';</script>";
        exit;
    } else {
        echo "<p style='color:red; text-align:center;'>❌ Gagal update data: " . mysqli_error($conn) . "</p>";
    }
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Edit Data Logbook</title>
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
    <h2>Edit Data Logbook</h2>

    <!-- Form Edit -->
    <form method="POST" action="">
        <label>Tanggal:</label>
        <input type="date" name="tanggal" value="<?= $data['tanggal'] ?>" required>

        <label>Nama:</label>
        <input type="text" name="nama" value="<?= $data['nama'] ?>" required>

        <label>Alamat:</label>
        <input type="text" name="alamat" value="<?= $data['alamat'] ?>" required>

        <label>Aduan:</label>
        <textarea name="aduan" required><?= $data['aduan'] ?></textarea>

        <label>Kategori:</label>
        <select name="kategori" required>
            <option value="">-- Pilih Kategori --</option>
            <option value="Pelayanan Publik" <?= ($data['kategori']=="Pelayanan Publik")?"selected":""; ?>>Pelayanan Publik</option>
            <option value="Infrastruktur & Fasilitas Umum" <?= ($data['kategori']=="Infrastruktur & Fasilitas Umum")?"selected":""; ?>>Infrastruktur & Fasilitas Umum</option>
            <option value="Lingkungan & Kebersihan" <?= ($data['kategori']=="Lingkungan & Kebersihan")?"selected":""; ?>>Lingkungan & Kebersihan</option>
            <option value="Keamanan & Ketertiban" <?= ($data['kategori']=="Keamanan & Ketertiban")?"selected":""; ?>>Keamanan & Ketertiban</option>
            <option value="Sosial & Kesejahteraan" <?= ($data['kategori']=="Sosial & Kesejahteraan")?"selected":""; ?>>Sosial & Kesejahteraan</option>
            <option value="Ekonomi & Perdagangan" <?= ($data['kategori']=="Ekonomi & Perdagangan")?"selected":""; ?>>Ekonomi & Perdagangan</option>
            <option value="Kebutuhan pokok harian" <?= ($data['kategori']=="Kebutuhan pokok harian")?"selected":""; ?>>Kebutuhan pokok harian</option>
            <option value="Budaya, Pariwisata & Olahraga" <?= ($data['kategori']=="Budaya, Pariwisata & Olahraga")?"selected":""; ?>>Budaya, Pariwisata & Olahraga</option>
        </select>

        <label>Penjawab:</label>
        <input type="text" name="penjawab" value="<?= $data['penjawab'] ?>">

        <label>Jawaban:</label>
        <textarea name="jawaban"><?= $data['jawaban'] ?></textarea>

        <label>Penyiar:</label>
        <input type="text" name="penyiar" value="<?= $data['penyiar'] ?>">

        <label>Operator:</label>
        <input type="text" name="operator" value="<?= $data['operator'] ?>">

        <label>Terusan:</label>
        <input type="text" name="terusan" value="<?= $data['terusan'] ?>">

        <button type="submit" name="submit" class="btn">Update</button>
    </form>

    <a href="logbook.php" class="back-link">← Kembali ke Data Logbook</a>
</div>

</body>
</html>
