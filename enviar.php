<?php
declare(strict_types=1);

/**
 * e-ibz.com — Manejador seguro de envío de correo para Hostinger (PHP 8+)
 * Sube este archivo junto al contenido compilado en public_html/
 */

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate');

function respond(int $statusCode, array $payload): void
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function stripHeaderControls(string $value): string
{
    return trim((string) preg_replace('/[\r\n\0]+/', ' ', $value));
}

function safeLength(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

// 1. Solo permitir peticiones POST
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Método no permitido.']);
}

// 2. Verificar origen en peticiones cross-site
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $serverHost = strtolower((string) preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
    $allowedHosts = array_filter([
        $serverHost,
        'e-ibz.com',
        'www.e-ibz.com',
    ]);
    if ($originHost === '' || !in_array($originHost, $allowedHosts, true)) {
        respond(403, ['ok' => false, 'error' => 'Origen no autorizado.']);
    }
}

// 3. Límite de envíos por IP (máx. 5 envíos cada 10 minutos)
$clientIp = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateLimitFile = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR)
    . DIRECTORY_SEPARATOR
    . 'eibz_mail_'
    . hash('sha256', $clientIp)
    . '.json';
$now = time();
$windowSeconds = 600;
$maxRequests = 5;

$timestamps = [];
if (is_file($rateLimitFile)) {
    $rawRate = @file_get_contents($rateLimitFile);
    if (is_string($rawRate)) {
        $decodedRate = json_decode($rawRate, true);
        if (is_array($decodedRate)) {
            $timestamps = array_values(array_filter(
                $decodedRate,
                static fn($ts): bool => is_int($ts) && ($now - $ts) < $windowSeconds
            ));
        }
    }
}

if (count($timestamps) >= $maxRequests) {
    respond(429, [
        'ok' => false,
        'error' => 'Has enviado varias consultas seguidas. Espera unos minutos e inténtalo de nuevo.',
    ]);
}

// 4. Leer cuerpo JSON o formulario (máximo 16 KB)
$contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
$data = [];

if (str_contains($contentType, 'application/json')) {
    $rawBody = file_get_contents('php://input', false, null, 0, 16384);
    if (!is_string($rawBody) || trim($rawBody) === '') {
        respond(400, ['ok' => false, 'error' => 'Solicitud vacía o inválida.']);
    }
    $decoded = json_decode($rawBody, true);
    if (!is_array($decoded)) {
        respond(400, ['ok' => false, 'error' => 'Formato JSON inválido.']);
    }
    $data = $decoded;
} else {
    $data = $_POST;
}

// 5. Campo trampa anti-spam (honeypot)
$honeypot = trim((string) ($data['website'] ?? ''));
if ($honeypot !== '') {
    respond(200, ['ok' => true, 'message' => 'Consulta recibida.']);
}

// 6. Validar y sanear entradas
$nombre = stripHeaderControls((string) ($data['nombre'] ?? ''));
$email = stripHeaderControls((string) ($data['email'] ?? ''));
$areaRaw = stripHeaderControls((string) ($data['area'] ?? ''));
$mensaje = trim(str_replace("\0", '', (string) ($data['mensaje'] ?? '')));

$allowedAreas = [
    'Identidad Digital Integral',
    'Oratoria e Impacto',
    'Gestión de Redes Sociales',
    'Textos y Redacción Profesional',
    'Consultoría en IA',
];
$area = in_array($areaRaw, $allowedAreas, true) ? $areaRaw : $allowedAreas[0];

if (safeLength($nombre) < 2 || safeLength($nombre) > 120) {
    respond(400, ['ok' => false, 'error' => 'Indica tu nombre o entidad (entre 2 y 120 caracteres).']);
}

if (
    safeLength($email) > 254 ||
    preg_match('/[\r\n,;]/', $email) === 1 ||
    filter_var($email, FILTER_VALIDATE_EMAIL) === false
) {
    respond(400, ['ok' => false, 'error' => 'Introduce un correo electrónico válido.']);
}

if (safeLength($mensaje) < 10 || safeLength($mensaje) > 3000) {
    respond(400, ['ok' => false, 'error' => 'Cuéntanos brevemente tu reto (entre 10 y 3000 caracteres).']);
}

// 7. Configurar destinatario y remitente del dominio en Hostinger
$toEmail = trim((string) (getenv('EIBZ_TO_EMAIL') ?: 'idigital@e-ibz.com'));
if (filter_var($toEmail, FILTER_VALIDATE_EMAIL) === false) {
    $toEmail = 'idigital@e-ibz.com';
}

$fromEmail = trim((string) (getenv('EIBZ_FROM_EMAIL') ?: 'no-reply@e-ibz.com'));
if (filter_var($fromEmail, FILTER_VALIDATE_EMAIL) === false) {
    $fromEmail = 'no-reply@e-ibz.com';
}

$subjectRaw = sprintf('Consulta e-ibz.com (%s) - %s', $area, $nombre);
$encodedSubject = function_exists('mb_encode_mimeheader')
    ? mb_encode_mimeheader($subjectRaw, 'UTF-8', 'B', "\r\n")
    : '=?UTF-8?B?' . base64_encode($subjectRaw) . '?=';

$bodyLines = [
    'Nueva consulta recibida desde www.e-ibz.com',
    '==========================================',
    '',
    'Nombre / Entidad: ' . $nombre,
    'Correo electrónico: ' . $email,
    'Área seleccionada: ' . $area,
    'Fecha: ' . gmdate('Y-m-d H:i:s') . ' UTC',
    '',
    'Mensaje:',
    $mensaje,
];
$body = implode("\r\n", $bodyLines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: e-IBZ Web <' . $fromEmail . '>',
    'Reply-To: ' . $email,
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail(
    $toEmail,
    $encodedSubject,
    $body,
    implode("\r\n", $headers),
    '-f ' . $fromEmail
);

if (!$sent) {
    // Reintento sin parámetro adicional -f en servidores con restricciones de sendmail
    $sent = @mail($toEmail, $encodedSubject, $body, implode("\r\n", $headers));
}

if (!$sent) {
    respond(500, [
        'ok' => false,
        'error' => 'No se pudo entregar el correo desde el servidor. Escríbenos directamente a idigital@e-ibz.com.',
    ]);
}

$timestamps[] = $now;
@file_put_contents($rateLimitFile, json_encode($timestamps), LOCK_EX);

respond(200, [
    'ok' => true,
    'message' => 'Tu consulta se ha enviado correctamente.',
]);
