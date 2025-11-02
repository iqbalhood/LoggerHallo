<?php include "koneksi_logbook.php"; ?>
<!DOCTYPE html>
<html>
<head>
    <title>Data Logbook</title>
    <style>
       body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
        }

        header {
            background-color: #003366;
            color: white;
            padding: 10px;
        }

        .main {
            display: flex;
            flex-direction: column;
            padding: 20px;
        }

        .slider {
            margin-bottom: 20px;
        }

        h3 {
            background-color: #f0f0f0;
            padding: 10px;
        }

        table {
            border-collapse: collapse;
            width: 100%;
            margin-top: 10px;
        }

        th, td {
            border: 1px solid #ccc;
            padding: 8px;
            text-align: left;
        }

        th {
            background-color: #eee;
        }

        .top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
            flex-wrap: wrap;
            gap: 10px;
        }

        .btn-tambah {
            background-color: #28a745;
            color: white;
            padding: 10px 15px;
            text-decoration: none;
            border-radius: 4px;
        }
        

        .btn-tambah:hover {
            background-color: #218838;
        }
        .btn-stk {
            background-color: #003366;
            color: white;
            padding: 10px 15px;
            text-decoration: none;
            border-radius: 4px;
        }

        .btn-stk:hover {
            background-color: #0055a5;
        }

        .search-box {
            display: flex;
            flex-wrap: wrap;
            gap: 5px;
            align-items: center;
        }

        .search-input, .filter-select, .date-input {
            padding: 8px;
            border: 1px solid #ccc;
            border-radius: 4px;
        }

        .btn-search {
            padding: 8px 12px;
            border: none;
            background-color: #003366;
            color: white;
            border-radius: 4px;
            cursor: pointer;
        }

        .btn-search:hover {
            background-color: #0055a5;
        }

        .btn-reset {
            padding: 8px 12px;
            border: none;
            background-color: red;
            color: white;
            border-radius: 4px;
            cursor: pointer;
            text-decoration: none;
        }
        #popupExport {
    width: 300px; 
    text-align: center;
}
#popupExport h3 {
    margin-top: 0;
    color: #003366;
}
    </style>
</head>
<body>

<header>
    <h1>Data Logbook</h1>
</header>

<div class="main">
    <div class="slider">
        <h3>Daftar Aduan</h3>

        <!-- Baris atas: Tombol tambah & Search+Filter -->
        <div class="top-bar">
            <a href="tambah_logbook.php" class="btn-tambah">+ Tambah Data</a>
            <div class="top-bar">
            <a href="statistik.php" class="btn-stk">📊</a>

            <form method="GET" class="search-box">
                <input type="text" name="keyword" class="search-input" placeholder="Cari semua data..." value="<?= isset($_GET['keyword']) ? $_GET['keyword'] : '' ?>">

                <select name="kategori" class="filter-select">
                    <option value="">-- Semua Kategori --</option>
                    <option value="Pelayanan Publik" <?= (isset($_GET['kategori']) && $_GET['kategori']=="Pelayanan Publik")?"selected":"" ?>>Pelayanan Publik</option>
                    <option value="Infrastruktur & Fasilitas Umum" <?= (isset($_GET['kategori']) && $_GET['kategori']=="Infrastruktur & Fasilitas Umum")?"selected":"" ?>>Infrastruktur & Fasilitas Umum</option>
                    <option value="Lingkungan & Kebersihan" <?= (isset($_GET['kategori']) && $_GET['kategori']=="Lingkungan & Kebersihan")?"selected":"" ?>>Lingkungan & Kebersihan</option>
                    <option value="Keamanan & Ketertiban" <?= (isset($_GET['kategori']) && $_GET['kategori']=="Keamanan & Ketertiban")?"selected":"" ?>>Keamanan & Ketertiban</option>
                    <option value="Sosial & Kesejahteraan" <?= (isset($_GET['kategori']) && $_GET['kategori']=="Sosial & Kesejahteraan")?"selected":"" ?>>Sosial & Kesejahteraan</option>
                    <option value="Ekonomi & Perdagangan" <?= (isset($_GET['kategori']) && $_GET['kategori']=="Ekonomi & Perdagangan")?"selected":"" ?>>Ekonomi & Perdagangan</option>
                    <option value="Kebutuhan pokok harian" <?= (isset($_GET['kategori']) && $_GET['kategori']=="Kebutuhan pokok harian")?"selected":"" ?>>Kebutuhan pokok harian</option>
                    <option value="Budaya, Pariwisata & Olahraga" <?= (isset($_GET['kategori']) && $_GET['kategori']=="Budaya, Pariwisata & Olahraga")?"selected":"" ?>>Budaya, Pariwisata & Olahraga</option>
                </select>
                <button type="submit" class="btn-search">Cari</button>
                <?php if (!empty($_GET['keyword']) || !empty($_GET['kategori']) || !empty($_GET['tanggal_awal']) || !empty($_GET['tanggal_akhir'])): ?>
                    <a href="logbook.php" class="btn-reset">Reset</a>
                <?php endif; ?>
            </form>
            <button onclick="document.getElementById('popupExport').style.display='block'" 
        class="btn-stk">📥 Export Excel</button>
        </div>
        <div id="popupExport" style="
    display:none;
    position:fixed;
    top:50%;
    left:50%;
    transform:translate(-50%,-50%);
    background:#fff;
    padding:20px;
    box-shadow:0 4px 8px rgba(0,0,0,0.2);
    border-radius:8px;
    z-index:999;">
    <h3>Pilih Bulan Export</h3>
    <form method="GET" action="export_excel.php">
        <label>Bulan Awal:</label><br>
        <input type="month" name="bulan_awal" required><br><br>
        <label>Bulan Akhir:</label><br>
        <input type="month" name="bulan_akhir" required><br><br>
        <button type="submit" class="btn-search">Export</button>
        <button type="button" onclick="document.getElementById('popupExport').style.display='none'" 
                class="btn-reset">Tutup</button>
    </form>
</div>

        <table>
            <tr>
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
                <th>Aksi</th>
            </tr>

<?php
// Base query
$query = "SELECT * FROM logbook WHERE 1=1";

// Filter keyword (semua kolom)
if (!empty($_GET['keyword'])) {
    $keyword = mysqli_real_escape_string($conn, $_GET['keyword']);
    $query .= " AND (
        no LIKE '%$keyword%' OR
        tanggal LIKE '%$keyword%' OR
        nama LIKE '%$keyword%' OR
        alamat LIKE '%$keyword%' OR
        aduan LIKE '%$keyword%' OR
        kategori LIKE '%$keyword%' OR
        penjawab LIKE '%$keyword%' OR
        jawaban LIKE '%$keyword%' OR
        penyiar LIKE '%$keyword%' OR
        operator LIKE '%$keyword%' OR
        terusan LIKE '%$keyword%'
    )";
}

// Filter kategori
if (!empty($_GET['kategori'])) {
    $kategori = mysqli_real_escape_string($conn, $_GET['kategori']);
    $query .= " AND kategori='$kategori'";
}

// Filter rentang tanggal
if (!empty($_GET['tanggal_awal']) && !empty($_GET['tanggal_akhir'])) {
    $tgl_awal = mysqli_real_escape_string($conn, $_GET['tanggal_awal']);
    $tgl_akhir = mysqli_real_escape_string($conn, $_GET['tanggal_akhir']);
    $query .= " AND tanggal BETWEEN '$tgl_awal' AND '$tgl_akhir'";
}

$query .= " ORDER BY no DESC"; 

$result = mysqli_query($conn, $query);

if (mysqli_num_rows($result) > 0) {
    $nomor = 1; 
    while ($row = mysqli_fetch_assoc($result)) {
        echo "<tr>
            <td>".$nomor."</td>
            <td>{$row['tanggal']}</td>
            <td>{$row['nama']}</td>
            <td>{$row['alamat']}</td>
            <td>{$row['aduan']}</td>
            <td>{$row['kategori']}</td>
            <td>{$row['penjawab']}</td>
            <td>{$row['jawaban']}</td>
            <td>{$row['penyiar']}</td>
            <td>{$row['operator']}</td>
            <td>{$row['terusan']}</td>
            <td>
                <a href='edit_logbook.php?no={$row['no']}'>Edit</a> | 
                <a href='hapus_logbook.php?no={$row['no']}' onclick=\"return confirm('Yakin ingin menghapus?')\">Hapus</a>
            </td>
        </tr>";
        $nomor++;
    }
} else {
    echo "<tr><td colspan='11'>Tidak ada data ditemukan.</td></tr>";
}
?>
        </table>
    </div>
</div>

</body>
</html>
