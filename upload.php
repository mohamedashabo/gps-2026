<?php
// Simple file upload handler for GPS 2026 deployment
// Place this in /var/www/html/upload.php and access via browser

$target_dir = "/var/www/gps-2026/";
$target_file = $target_dir . basename($_FILES["fileToUpload"]["name"]);

if (!file_exists($target_dir)) {
    mkdir($target_dir, 0777, true);
}

if (move_uploaded_file($_FILES["fileToUpload"]["tmp_name"], $target_file)) {
    // Extract if it's a tar.gz
    if (pathinfo($target_file, PATHINFO_EXTENSION) == 'gz') {
        $phar = new PharData($target_file);
        $phar->extractTo($target_dir);
        echo "✅ Files extracted successfully!";
    } else {
        echo "✅ File uploaded: " . basename($_FILES["fileToUpload"]["name"]);
    }
} else {
    echo "❌ Upload failed";
}
?>

<!-- HTML Form -->
<!DOCTYPE html>
<html>
<body>
<h2>Upload GPS 2026 Site</h2>
<form action="upload.php" method="post" enctype="multipart/form-data">
    <input type="file" name="fileToUpload" accept=".tar.gz,.zip">
    <input type="submit" value="Upload" name="submit">
</form>
</body>
</html>