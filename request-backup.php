<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reject(int $status, string $error): void {
    http_response_code($status);
    echo json_encode(['error' => $error]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    reject(405, 'method');
}
$origin = getenv('REPAIR_ORIGIN');
if (!$origin || !preg_match('~^https://[a-z0-9.-]+(?::[0-9]{1,5})?$~D', $origin)) {
    reject(503, 'configuration');
}
if (($_SERVER['HTTP_ORIGIN'] ?? '') !== $origin ||
    'https://' . strtolower($_SERVER['HTTP_HOST'] ?? '') !== $origin ||
    !in_array(strtolower($_SERVER['HTTPS'] ?? ''), ['on', '1'], true) ||
    ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') !== 'same-origin') {
    reject(403, 'origin');
}
if (!preg_match('~^application/json(?:\s*;\s*charset=utf-8)?$~iD', $_SERVER['CONTENT_TYPE'] ?? '')) {
    reject(415, 'content_type');
}
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 4096) reject(413, 'body_size');
$raw = file_get_contents('php://input', false, null, 0, 4097);
if ($raw === false || strlen($raw) > 4096) reject(413, 'body_size');
$data = json_decode($raw, true, 4);
$limits = ['name' => 80, 'contact' => 120, 'problem' => 800, 'source' => 64];
if (!is_array($data) || count($data) !== count($limits)) reject(400, 'fields');
foreach ($limits as $key => $max) {
    $v = $data[$key] ?? null;
    if (!is_string($v) || preg_match('/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u', $v) ||
        !preg_match('/\S/u', $v) || !preg_match('/^.{1,' . $max . '}$/uD', $v)) reject(400, 'fields');
    $data[$key] = trim($v);
}
if (preg_match('/review|отзыв/iu', $data['source'])) reject(400, 'fields');

$emailOn = getenv('REPAIR_MAIL_ENABLED') === '1';
$token = getenv('REPAIR_SMS_RU_API_ID');
$smsOn = is_string($token) && $token !== '';
$email = $emailOn ? 'not_accepted' : 'not_configured';
$sms = $smsOn ? 'not_accepted' : 'not_configured';
if ($emailOn || $smsOn) {
    // Only the socket peer is trusted. Never use client-supplied forwarding headers.
    $ip = @inet_pton($_SERVER['REMOTE_ADDR'] ?? '');
    $dir = realpath(getenv('REPAIR_STATE_DIR') ?: '/nonexistent/repair-state');
    $root = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    if ($ip === false || !$dir || !$root || !is_dir($dir) || (fileperms($dir) & 0077) ||
        strpos($dir . DIRECTORY_SEPARATOR, rtrim($root, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR) === 0) reject(503, 'configuration');
    try {
        umask(0077);
        $db = new PDO('sqlite:' . $dir . '/repair.sqlite', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
        $db->exec('PRAGMA busy_timeout=1500');
        $db->exec('BEGIN IMMEDIATE');
        $db->exec('CREATE TABLE IF NOT EXISTS secret (id INTEGER PRIMARY KEY, k TEXT NOT NULL)');
        $db->exec('INSERT OR IGNORE INTO secret VALUES (1, hex(randomblob(32)))');
        $key = $db->query('SELECT k FROM secret WHERE id=1')->fetchColumn();
        $peer = hash_hmac('sha256', $ip, $key);
        $db->exec('CREATE TABLE IF NOT EXISTS attempts (t INTEGER NOT NULL, peer TEXT NOT NULL)');
        $now = time();
        $db->prepare('DELETE FROM attempts WHERE t <= ?')->execute([$now - 86400]);
        $q = $db->prepare('SELECT COUNT(*), COUNT(CASE WHEN t > ? THEN 1 END), COUNT(CASE WHEN peer = ? AND t > ? THEN 1 END) FROM attempts');
        $q->execute([$now - 3600, $peer, $now - 3600]);
        [$day, $hour, $personal] = $q->fetch(PDO::FETCH_NUM);
        if ($day >= 30 || $hour >= 8 || $personal >= 2) {
            $db->exec('ROLLBACK');
            reject(429, 'rate_limit');
        }
        $db->prepare('INSERT INTO attempts VALUES (?, ?)')->execute([$now, $peer]);
        $db->exec('COMMIT');
        $db = null;
    } catch (Throwable $ignored) {
        reject(503, 'limiter_unavailable');
    }
}

if ($emailOn && function_exists('mail')) {
    $body = '';
    foreach ($limits as $key => $unused) $body .= ucfirst($key) . ': ' . $data[$key] . "\r\n";
    try {
        if (@mail('i@kirillhalu.ru', 'Repair request', chunk_split(base64_encode($body)),
            "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64")) $email = 'accepted';
    } catch (Throwable $ignored) {}
}
if ($smsOn && function_exists('curl_init')) {
    try {
        $ch = curl_init('https://sms.ru/sms/send');
        // Bound SMS cost and omit the fault description from the gateway.
        $msg = 'Repair: ' . $data['contact'];
        curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => false, CURLOPT_CONNECTTIMEOUT => 3, CURLOPT_TIMEOUT => 8,
            CURLOPT_POSTFIELDS => http_build_query(['api_id' => $token, 'to' => '79886400069', 'msg' => $msg, 'json' => 1])]);
        $reply = json_decode((string)curl_exec($ch), true);
        if (curl_getinfo($ch, CURLINFO_HTTP_CODE) === 200 && ($reply['status'] ?? '') === 'OK' &&
            ($reply['sms']['79886400069']['status'] ?? '') === 'OK') $sms = 'accepted';
    } catch (Throwable $ignored) {}
}
$ok = $email === 'accepted' || $sms === 'accepted';
http_response_code($ok ? 202 : (($emailOn || $smsOn) ? 502 : 503));
echo json_encode(['email' => $email, 'sms' => $sms]);
