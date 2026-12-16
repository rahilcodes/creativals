<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Robots-Tag: noindex, nofollow');
header('X-Content-Type-Options: nosniff');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'error' => 'method_not_allowed',
        'message' => 'Only POST requests are accepted.',
    ]);
    exit;
}

$raw = file_get_contents('php://input', false, null, 0, 32769);
if ($raw === false || strlen($raw) === 0 || strlen($raw) > 32768) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => 'invalid_payload_size',
        'message' => 'Empty or oversized submission payload.',
    ]);
    exit;
}

$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => 'invalid_json',
        'message' => 'Request body must be valid JSON.',
    ]);
    exit;
}

$cleanLine = static function ($value, int $maxLen = 200): string {
    $str = is_string($value) ? $value : '';
    $str = preg_replace('/[\r\n\0]+/', ' ', $str) ?? '';
    return trim(mb_substr($str, 0, $maxLen, 'UTF-8'));
};

$cleanText = static function ($value, int $maxLen = 2000): string {
    $str = is_string($value) ? $value : '';
    $str = str_replace("\0", '', $str);
    return trim(mb_substr($str, 0, $maxLen, 'UTF-8'));
};

// Silently discard automated bot submissions caught by hidden honeypot field.
if ($cleanLine($data['hp_website'] ?? '', 100) !== '') {
    echo json_encode([
        'ok' => true,
        'id' => 'cx_filtered',
        'emailDispatched' => true,
        'storedOnServer' => false,
        'filtered' => true,
    ]);
    exit;
}

$id = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($data['id'] ?? ''));
if ($id === '') {
    $id = 'cx_' . gmdate('YmdHis') . '_' . bin2hex(random_bytes(3));
}

$name = $cleanLine($data['name'] ?? '', 120);
$email = $cleanLine($data['email'] ?? '', 180);
$phone = $cleanLine($data['phone'] ?? '', 60);
$website = $cleanLine($data['website'] ?? '', 250);
$market = $cleanLine($data['market'] ?? 'india', 40);
$scope = $cleanLine($data['scope'] ?? 'General Growth Diagnostic', 160);
$leadType = $cleanLine($data['leadType'] ?? 'commercial', 60);
$source = $cleanLine($data['source'] ?? 'website_form', 80);
$notes = $cleanText($data['notes'] ?? '', 2000);
$pagePath = $cleanLine($data['page_path'] ?? '/', 200);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || ($website === '' && $scope === '')) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => 'validation_failed',
        'message' => 'Name, a valid email address, and business URL or role are required.',
    ]);
    exit;
}

$attrInput = is_array($data['attribution'] ?? null) ? $data['attribution'] : [];
$attribution = [
    'landing_page' => $cleanLine($attrInput['landing_page'] ?? '', 200),
    'initial_referrer' => $cleanLine($attrInput['initial_referrer'] ?? '', 300),
    'utm_source' => $cleanLine($attrInput['utm_source'] ?? '', 100),
    'utm_medium' => $cleanLine($attrInput['utm_medium'] ?? '', 100),
    'utm_campaign' => $cleanLine($attrInput['utm_campaign'] ?? '', 150),
    'gclid' => $cleanLine($attrInput['gclid'] ?? '', 150),
    'fbclid' => $cleanLine($attrInput['fbclid'] ?? '', 150),
];

$safeHeaderName = str_replace(['"', '<', '>', '\\'], '', $name);
$to = 'hello@creativals.com';
$subjectPrefix = $leadType === 'careers_application' ? '[Creativals Careers]' : '[Creativals Enquiry]';
$subjectLabel = $website !== '' ? $website : $scope;
$subject = $cleanLine("{$subjectPrefix} {$subjectLabel} — {$name} ({$market})", 180);

$submittedUtc = gmdate('Y-m-d H:i:s') . ' UTC';
$lines = [
    'New website submission via creativals.com',
    '==================================================',
    "Reference ID : {$id}",
    "Submitted    : {$submittedUtc}",
    "Enquiry Type : {$leadType} ({$source})",
    "Market Desk  : {$market}",
    "Name         : {$name}",
    "Email        : {$email}",
    "Phone / WA   : " . ($phone !== '' ? $phone : 'Not provided'),
    "Business/URL : " . ($website !== '' ? $website : 'Not provided'),
    "Scope / Role : {$scope}",
    "Page Path    : {$pagePath}",
    '--------------------------------------------------',
    'Notes / Brief:',
    $notes !== '' ? $notes : '(None entered)',
    '--------------------------------------------------',
    'Attribution:',
    'Landing Page : ' . ($attribution['landing_page'] !== '' ? $attribution['landing_page'] : '(unknown)'),
    'Referrer     : ' . ($attribution['initial_referrer'] !== '' ? $attribution['initial_referrer'] : '(direct)'),
    'UTM          : ' . (implode(' / ', array_filter([
        $attribution['utm_source'] ? 'source=' . $attribution['utm_source'] : '',
        $attribution['utm_medium'] ? 'medium=' . $attribution['utm_medium'] : '',
        $attribution['utm_campaign'] ? 'campaign=' . $attribution['utm_campaign'] : '',
        $attribution['gclid'] ? 'gclid=' . $attribution['gclid'] : '',
        $attribution['fbclid'] ? 'fbclid=' . $attribution['fbclid'] : '',
    ])) ?: '(none)'),
];
$body = implode("\r\n", $lines);

$headers = [
    'From: Creativals Website <hello@creativals.com>',
    "Reply-To: \"{$safeHeaderName}\" <{$email}>",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: Creativals-Enquiry-Endpoint/1.0',
];
$headerBlock = implode("\r\n", $headers);

$emailDispatched = @mail($to, $subject, $body, $headerBlock, '-fhello@creativals.com');
if (!$emailDispatched) {
    $emailDispatched = @mail($to, $subject, $body, $headerBlock);
}

// Persist server backup JSONL outside public_html wherever writable, falling back to protected .leads/
$distDir = dirname(__DIR__);
$webRoot = dirname($distDir);
$domainRoot = dirname($webRoot);
if (basename($webRoot) === 'public_html' && is_dir($domainRoot) && is_writable($domainRoot)) {
    $logDir = $domainRoot . DIRECTORY_SEPARATOR . 'private_leads';
    $needsHtaccess = false;
} else {
    $logDir = __DIR__ . DIRECTORY_SEPARATOR . '.leads';
    $needsHtaccess = true;
}

if (!is_dir($logDir)) {
    @mkdir($logDir, 0750, true);
}
if ($needsHtaccess && is_dir($logDir)) {
    $protectFile = $logDir . DIRECTORY_SEPARATOR . '.htaccess';
    if (!file_exists($protectFile)) {
        @file_put_contents($protectFile, "Order deny,allow\nDeny from all\n<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n");
    }
}

$record = [
    'id' => $id,
    'received_utc' => $submittedUtc,
    'leadType' => $leadType,
    'source' => $source,
    'market' => $market,
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'website' => $website,
    'scope' => $scope,
    'notes' => $notes,
    'page_path' => $pagePath,
    'attribution' => $attribution,
    'emailDispatched' => (bool)$emailDispatched,
    'remote_ip_hash' => substr(hash('sha256', (string)($_SERVER['REMOTE_ADDR'] ?? '')), 0, 16),
];

$logLine = json_encode($record, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n";
$logFile = $logDir . DIRECTORY_SEPARATOR . 'enquiries.jsonl';
$storedOnServer = is_dir($logDir) && is_writable($logDir)
    && (@file_put_contents($logFile, $logLine, FILE_APPEND | LOCK_EX) !== false);

if (!$emailDispatched && !$storedOnServer) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'id' => $id,
        'error' => 'delivery_unavailable',
        'emailDispatched' => false,
        'storedOnServer' => false,
        'message' => 'Direct server delivery is temporarily unavailable. Please use WhatsApp or Email.',
    ]);
    exit;
}

http_response_code(200);
echo json_encode([
    'ok' => true,
    'id' => $id,
    'emailDispatched' => (bool)$emailDispatched,
    'storedOnServer' => (bool)$storedOnServer,
]);
