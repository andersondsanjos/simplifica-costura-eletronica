<?php
declare(strict_types=1);

// The credentials live one level above the web root, never in JavaScript or
// in a public directory. Each domain has its own private config file.
$configFile = dirname(__DIR__, 2) . '/private/meta-capi-config.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    echo 'Método não permitido.';
    exit;
}
if (!is_readable($configFile)) {
    http_response_code(503);
    exit;
}

$config = require $configFile;
$input = json_decode(file_get_contents('php://input'), true);
$allowed = ['PageView', 'ViewContent', 'InitiateCheckout', 'scroll_depth'];

if (!is_array($input) || !in_array($input['event_name'] ?? '', $allowed, true)
    || empty($input['event_id']) || empty($config['pixel_id']) || empty($config['access_token'])) {
    http_response_code(400);
    exit;
}

$userData = ['client_user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? ''];
if (!empty($input['fbp'])) $userData['fbp'] = $input['fbp'];
if (!empty($input['fbc'])) $userData['fbc'] = $input['fbc'];
if (!empty($_SERVER['REMOTE_ADDR'])) $userData['client_ip_address'] = $_SERVER['REMOTE_ADDR'];

$payload = ['data' => [[
    'event_name' => $input['event_name'],
    'event_time' => time(),
    'event_id' => $input['event_id'],
    'event_source_url' => $input['event_source_url'] ?? '',
    'action_source' => 'website',
    'user_data' => $userData,
    'custom_data' => is_array($input['custom_data'] ?? null) ? $input['custom_data'] : new stdClass(),
]]];

$endpoint = 'https://graph.facebook.com/v21.0/' . rawurlencode($config['pixel_id'])
    . '/events?access_token=' . rawurlencode($config['access_token']);
$curl = curl_init($endpoint);
curl_setopt_array($curl, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => json_encode($payload), CURLOPT_HTTPHEADER => ['Content-Type: application/json'], CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8]);
$response = curl_exec($curl);
$status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
curl_close($curl);

http_response_code($status >= 200 && $status < 300 ? 204 : 202);
exit;

