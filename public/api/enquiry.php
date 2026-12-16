<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as PHPMailerException;
use PHPMailer\PHPMailer\PHPMailer;

require_once __DIR__ . '/phpmailer/Exception.php';
require_once __DIR__ . '/phpmailer/PHPMailer.php';
require_once __DIR__ . '/phpmailer/SMTP.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Robots-Tag: noindex, nofollow');
header('X-Content-Type-Options: nosniff');

/**
 * Respond with JSON and terminate execution cleanly.
 */
function cx_json_exit(int $statusCode, array $payload): void
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Strip line breaks/null bytes and truncate single-line fields safely against header injection.
 */
function cx_clean_line($value, int $maxLen = 200): string
{
    $str = is_string($value) ? $value : '';
    $str = preg_replace('/[\r\n\0]+/', ' ', $str) ?? '';
    return trim(mb_substr($str, 0, $maxLen, 'UTF-8'));
}

/**
 * Normalize multi-line user notes without null bytes.
 */
function cx_clean_text($value, int $maxLen = 2000): string
{
    $str = is_string($value) ? $value : '';
    $str = str_replace(["\0", "\r\n", "\r"], ['', "\n", "\n"], $str);
    return trim(mb_substr($str, 0, $maxLen, 'UTF-8'));
}

/**
 * Resolve domain root above public_html and writable private lead storage directory.
 */
function cx_resolve_storage_paths(): array
{
    $distDir = dirname(__DIR__);
    $webRoot = dirname($distDir);
    $parentRoot = dirname($webRoot);
    $domainRoot = (basename($webRoot) === 'public_html' && is_dir($parentRoot)) ? $parentRoot : null;

    $envLeadsDir = trim((string)(getenv('CREATIVALS_LEADS_DIR') ?: ''));
    if ($envLeadsDir !== '') {
        $logDir = $envLeadsDir;
        $needsHtaccess = false;
    } elseif ($domainRoot !== null && is_writable($domainRoot)) {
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
            @file_put_contents(
                $protectFile,
                "Order deny,allow\nDeny from all\n<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n"
            );
        }
    }

    return [$domainRoot, $logDir];
}

/**
 * Enforce lightweight per-IP-hash rate limiting (default 10 submissions / 10 minutes).
 */
function cx_check_rate_limit(string $logDir, string $ipHash, int $limit = 10, int $windowSeconds = 600): bool
{
    if (!is_dir($logDir) || !is_writable($logDir)) {
        return true;
    }
    $rlFile = $logDir . DIRECTORY_SEPARATOR . '.ratelimit.json';
    $fp = @fopen($rlFile, 'c+');
    if (!$fp) {
        return true;
    }
    $allowed = true;
    if (@flock($fp, LOCK_EX)) {
        $raw = stream_get_contents($fp);
        $buckets = json_decode($raw ?: '{}', true);
        if (!is_array($buckets)) {
            $buckets = [];
        }
        $now = time();
        $cutoff = $now - $windowSeconds;
        foreach ($buckets as $key => $times) {
            if (!is_array($times)) {
                unset($buckets[$key]);
                continue;
            }
            $fresh = array_values(array_filter($times, static fn ($ts) => is_int($ts) && $ts >= $cutoff));
            if (empty($fresh)) {
                unset($buckets[$key]);
            } else {
                $buckets[$key] = $fresh;
            }
        }
        $hits = $buckets[$ipHash] ?? [];
        if (count($hits) >= $limit) {
            $allowed = false;
        } else {
            $hits[] = $now;
            $buckets[$ipHash] = $hits;
            ftruncate($fp, 0);
            rewind($fp);
            fwrite($fp, json_encode($buckets));
            fflush($fp);
        }
        @flock($fp, LOCK_UN);
    }
    @fclose($fp);
    return $allowed;
}

/**
 * Load Hostinger SMTP configuration strictly from out-of-webroot config or environment variables.
 */
function cx_load_smtp_config(?string $domainRoot): array
{
    $cfg = [
        'host' => 'smtp.hostinger.com',
        'port' => 465,
        'encryption' => 'ssl',
        'username' => '',
        'password' => '',
        'from_email' => 'hello@creativals.com',
        'from_name' => 'Creativals Website',
        'to_email' => 'hello@creativals.com',
        'config_source' => 'none',
    ];

    $candidates = [];
    $envCfgFile = trim((string)(getenv('CREATIVALS_SMTP_CONFIG_FILE') ?: ''));
    if ($envCfgFile !== '') {
        $candidates[] = $envCfgFile;
    }
    if ($domainRoot !== null) {
        $privateCfgDir = $domainRoot . DIRECTORY_SEPARATOR . 'private_config';
        $candidates[] = $privateCfgDir . DIRECTORY_SEPARATOR . 'smtp.json';
        $candidates[] = $privateCfgDir . DIRECTORY_SEPARATOR . 'smtp.php';
    }

    foreach ($candidates as $path) {
        if (!is_file($path) || !is_readable($path)) {
            continue;
        }
        $loaded = null;
        if (substr($path, -5) === '.json') {
            $raw = @file_get_contents($path);
            if ($raw !== false) {
                $decoded = json_decode($raw, true);
                if (is_array($decoded)) {
                    $loaded = $decoded;
                }
            }
        } elseif (substr($path, -4) === '.php') {
            $res = @include $path;
            if (is_array($res)) {
                $loaded = $res;
            }
        }
        if (is_array($loaded)) {
            foreach (['host', 'encryption', 'username', 'password', 'from_email', 'from_name', 'to_email'] as $key) {
                if (isset($loaded[$key]) && is_string($loaded[$key]) && trim($loaded[$key]) !== '') {
                    $cfg[$key] = trim($loaded[$key]);
                }
            }
            if (isset($loaded['port']) && (int)$loaded['port'] > 0 && (int)$loaded['port'] <= 65535) {
                $cfg['port'] = (int)$loaded['port'];
            }
            $cfg['config_source'] = basename($path);
            break;
        }
    }

    $envMap = [
        'CREATIVALS_SMTP_HOST' => 'host',
        'CREATIVALS_SMTP_SECURE' => 'encryption',
        'CREATIVALS_SMTP_USER' => 'username',
        'CREATIVALS_SMTP_PASS' => 'password',
        'CREATIVALS_SMTP_FROM' => 'from_email',
        'CREATIVALS_SMTP_FROM_NAME' => 'from_name',
        'CREATIVALS_SMTP_TO' => 'to_email',
    ];
    foreach ($envMap as $envKey => $cfgKey) {
        $val = getenv($envKey);
        if (is_string($val) && trim($val) !== '') {
            $cfg[$cfgKey] = trim($val);
            if ($cfg['config_source'] === 'none') {
                $cfg['config_source'] = 'env';
            }
        }
    }
    $envPort = getenv('CREATIVALS_SMTP_PORT');
    if (is_string($envPort) && (int)$envPort > 0 && (int)$envPort <= 65535) {
        $cfg['port'] = (int)$envPort;
    }

    return $cfg;
}

/**
 * Mask email into domain-only tag for privacy-safe operational logs.
 */
function cx_email_domain(string $email): string
{
    $at = strrpos($email, '@');
    return ($at !== false && $at < strlen($email) - 1) ? strtolower(substr($email, $at + 1)) : 'unknown';
}

/**
 * Convert PHPMailer/network errors into safe non-secret diagnostic codes.
 */
function cx_classify_smtp_error(string $message, string $password = ''): array
{
    $clean = $password !== '' ? str_replace($password, '[REDACTED]', $message) : $message;
    $lower = strtolower($clean);
    if (str_contains($lower, 'authenticate') || str_contains($lower, '535') || str_contains($lower, 'username and password')) {
        return ['smtp_auth_failed', 'SMTP authentication failed'];
    }
    if (str_contains($lower, 'timed out') || str_contains($lower, 'timeout')) {
        return ['smtp_timeout', 'SMTP connection timed out'];
    }
    if (str_contains($lower, 'could not connect') || str_contains($lower, 'connection refused') || str_contains($lower, 'failed to connect')) {
        return ['smtp_connect_failed', 'Could not connect to SMTP host'];
    }
    if (str_contains($lower, 'tls') || str_contains($lower, 'ssl') || str_contains($lower, 'certificate')) {
        return ['smtp_tls_failed', 'SMTP TLS/SSL handshake failed'];
    }
    return ['smtp_send_failed', 'SMTP transfer failed'];
}

/**
 * Dispatch enquiry via authenticated PHPMailer SMTP (Hostinger SSL/TLS port 465 default).
 */
function cx_send_smtp_enquiry(array $cfg, array $envelope): array
{
    $t0 = microtime(true);
    $pass = (string)($cfg['password'] ?? '');
    if (
        trim((string)($cfg['username'] ?? '')) === ''
        || trim($pass) === ''
        || str_contains($pass, 'YOUR_MAILBOX_PASSWORD')
        || str_contains($pass, 'CHANGE_ME')
        || !filter_var((string)$cfg['from_email'], FILTER_VALIDATE_EMAIL)
        || !filter_var((string)$cfg['to_email'], FILTER_VALIDATE_EMAIL)
    ) {
        return [
            'ok' => false,
            'status' => 'smtp_not_configured',
            'errorCode' => 'smtp_not_configured',
            'latencyMs' => (int)round((microtime(true) - $t0) * 1000),
        ];
    }

    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host = (string)$cfg['host'];
        $mail->SMTPAuth = true;
        $mail->Username = (string)$cfg['username'];
        $mail->Password = $pass;
        $mail->Port = (int)$cfg['port'];
        $enc = strtolower((string)($cfg['encryption'] ?? 'ssl'));
        $mail->SMTPSecure = ($enc === 'tls' || $enc === 'starttls')
            ? PHPMailer::ENCRYPTION_STARTTLS
            : PHPMailer::ENCRYPTION_SMTPS;
        $mail->Timeout = 10;
        $mail->CharSet = 'UTF-8';
        $mail->Encoding = '8bit';

        $isLocalTest = ($cfg['host'] === '127.0.0.1' || $cfg['host'] === 'localhost')
            && getenv('CREATIVALS_SMTP_TEST_ALLOW_SELF_SIGNED') === '1';
        if ($isLocalTest) {
            $mail->SMTPOptions = [
                'ssl' => [
                    'verify_peer' => false,
                    'verify_peer_name' => false,
                    'allow_self_signed' => true,
                ],
            ];
        }

        $mail->setFrom((string)$cfg['from_email'], (string)$cfg['from_name']);
        $mail->addAddress((string)$cfg['to_email'], 'Creativals Desk');
        $mail->addReplyTo($envelope['replyToEmail'], $envelope['replyToName']);
        $mail->isHTML(false);
        $mail->Subject = $envelope['subject'];
        $mail->Body = $envelope['body'];
        $mail->send();

        return [
            'ok' => true,
            'status' => 'smtp_sent',
            'errorCode' => '',
            'latencyMs' => (int)round((microtime(true) - $t0) * 1000),
        ];
    } catch (PHPMailerException|\Throwable $ex) {
        [$errCode] = cx_classify_smtp_error($ex->getMessage(), $pass);
        return [
            'ok' => false,
            'status' => 'smtp_failed',
            'errorCode' => $errCode,
            'latencyMs' => (int)round((microtime(true) - $t0) * 1000),
        ];
    }
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    cx_json_exit(405, [
        'ok' => false,
        'error' => 'method_not_allowed',
        'message' => 'Only POST requests are accepted.',
    ]);
}

$raw = file_get_contents('php://input', false, null, 0, 32769);
if ($raw === false || strlen($raw) === 0 || strlen($raw) > 32768) {
    cx_json_exit(400, [
        'ok' => false,
        'error' => 'invalid_payload_size',
        'message' => 'Empty or oversized submission payload.',
    ]);
}

$data = json_decode($raw, true);
if (!is_array($data)) {
    cx_json_exit(400, [
        'ok' => false,
        'error' => 'invalid_json',
        'message' => 'Request body must be valid JSON.',
    ]);
}

// Honeypot trap: ignore automated bot submissions cleanly without triggering SMTP.
if (cx_clean_line($data['hp_website'] ?? '', 100) !== '') {
    cx_json_exit(200, [
        'ok' => false,
        'id' => 'cx_filtered',
        'emailDispatched' => false,
        'storedOnServer' => false,
        'filtered' => true,
        'deliveryStatus' => 'filtered',
    ]);
}

$id = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($data['id'] ?? ''));
if ($id === '') {
    $id = 'cx_' . gmdate('YmdHis') . '_' . bin2hex(random_bytes(3));
}

$name = cx_clean_line($data['name'] ?? '', 120);
$email = cx_clean_line($data['email'] ?? '', 180);
$phone = cx_clean_line($data['phone'] ?? '', 60);
$website = cx_clean_line($data['website'] ?? '', 250);
$market = cx_clean_line($data['market'] ?? 'india', 40);
$scope = cx_clean_line($data['scope'] ?? 'General Growth Diagnostic', 160);
$leadType = cx_clean_line($data['leadType'] ?? 'commercial', 60);
$source = cx_clean_line($data['source'] ?? 'website_form', 80);
$notes = cx_clean_text($data['notes'] ?? '', 2000);
$pagePath = cx_clean_line($data['page_path'] ?? '/', 200);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || ($website === '' && $scope === '')) {
    cx_json_exit(400, [
        'ok' => false,
        'error' => 'validation_failed',
        'emailDispatched' => false,
        'storedOnServer' => false,
        'message' => 'Name, a valid email address, and business URL or role are required.',
    ]);
}

[$domainRoot, $logDir] = cx_resolve_storage_paths();
$ipHash = substr(hash('sha256', 'cx_rl_v1|' . (string)($_SERVER['REMOTE_ADDR'] ?? '')), 0, 16);

if (!cx_check_rate_limit($logDir, $ipHash)) {
    cx_json_exit(429, [
        'ok' => false,
        'id' => $id,
        'error' => 'rate_limited',
        'emailDispatched' => false,
        'storedOnServer' => false,
        'message' => 'Too many enquiries submitted from this connection. Please wait a few minutes or chat on WhatsApp.',
    ]);
}

$attrInput = is_array($data['attribution'] ?? null) ? $data['attribution'] : [];
$attribution = [
    'landing_page' => cx_clean_line($attrInput['landing_page'] ?? '', 200),
    'initial_referrer' => cx_clean_line($attrInput['initial_referrer'] ?? '', 300),
    'utm_source' => cx_clean_line($attrInput['utm_source'] ?? '', 100),
    'utm_medium' => cx_clean_line($attrInput['utm_medium'] ?? '', 100),
    'utm_campaign' => cx_clean_line($attrInput['utm_campaign'] ?? '', 150),
    'gclid' => cx_clean_line($attrInput['gclid'] ?? '', 150),
    'fbclid' => cx_clean_line($attrInput['fbclid'] ?? '', 150),
];

$safeHeaderName = str_replace(['"', '<', '>', '\\'], '', $name);
$subjectPrefix = $leadType === 'careers_application' ? '[Creativals Careers]' : '[Creativals Enquiry]';
$subjectLabel = $website !== '' ? $website : $scope;
$subject = cx_clean_line("{$subjectPrefix} {$subjectLabel} — {$name} ({$market})", 180);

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
    'Phone / WA   : ' . ($phone !== '' ? $phone : 'Not provided'),
    'Business/URL : ' . ($website !== '' ? $website : 'Not provided'),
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

$smtpConfig = cx_load_smtp_config($domainRoot);
$smtpResult = cx_send_smtp_enquiry($smtpConfig, [
    'replyToEmail' => $email,
    'replyToName' => $safeHeaderName !== '' ? $safeHeaderName : 'Website Visitor',
    'subject' => $subject,
    'body' => $body,
]);
$emailDispatched = (bool)$smtpResult['ok'];
$deliveryStatus = (string)$smtpResult['status'];
$errorCode = (string)$smtpResult['errorCode'];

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
    'emailDispatched' => $emailDispatched,
    'deliveryStatus' => $deliveryStatus,
    'errorCode' => $errorCode,
    'remote_ip_hash' => $ipHash,
];

$logFile = $logDir . DIRECTORY_SEPARATOR . 'enquiries.jsonl';
$storedOnServer = is_dir($logDir)
    && is_writable($logDir)
    && (@file_put_contents($logFile, json_encode($record, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX) !== false);
if ($storedOnServer && file_exists($logFile)) {
    @chmod($logFile, 0640);
}

// Privacy-safe SMTP delivery audit log (never logs passwords or full PII)
if (is_dir($logDir) && is_writable($logDir)) {
    $deliveryLogFile = $logDir . DIRECTORY_SEPARATOR . 'smtp_delivery.log';
    $deliveryLine = json_encode([
        'utc' => $submittedUtc,
        'id' => $id,
        'leadType' => $leadType,
        'source' => $source,
        'market' => $market,
        'sender_domain' => cx_email_domain($email),
        'status' => $deliveryStatus,
        'errorCode' => $errorCode,
        'latencyMs' => $smtpResult['latencyMs'],
        'storedOnServer' => $storedOnServer,
    ], JSON_UNESCAPED_SLASHES) . "\n";
    if (@file_put_contents($deliveryLogFile, $deliveryLine, FILE_APPEND | LOCK_EX) !== false) {
        @chmod($deliveryLogFile, 0640);
    }
}

if ($emailDispatched) {
    cx_json_exit(200, [
        'ok' => true,
        'id' => $id,
        'emailDispatched' => true,
        'storedOnServer' => $storedOnServer,
        'deliveryStatus' => 'smtp_sent',
        'message' => 'Enquiry sent successfully.',
    ]);
}

if ($storedOnServer) {
    cx_json_exit(200, [
        'ok' => false,
        'id' => $id,
        'error' => $errorCode !== '' ? $errorCode : 'smtp_failed',
        'emailDispatched' => false,
        'storedOnServer' => true,
        'deliveryStatus' => $deliveryStatus,
        'message' => 'Your enquiry was saved in our server backup, but email delivery could not confirm. Please use WhatsApp or Email below so our team receives it immediately.',
    ]);
}

cx_json_exit(500, [
    'ok' => false,
    'id' => $id,
    'error' => $errorCode !== '' ? $errorCode : 'delivery_unavailable',
    'emailDispatched' => false,
    'storedOnServer' => false,
    'deliveryStatus' => $deliveryStatus,
    'message' => 'Direct server delivery is temporarily unavailable. Please use WhatsApp or Email.',
]);
