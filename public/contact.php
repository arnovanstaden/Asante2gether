<?php
// Contact form handler

const RECIPIENT = 'info@asante2gether.co.za';
// Must be an address on the site's own domain, so that SPF/DKIM pass
const SENDER = 'no-reply@asante2gether.co.za';

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;

function respond(bool $ok, int $status, string $error = ''): void
{
    if (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false) {
        http_response_code($status);
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    } else {
        // The fragment lets the page show the result without JavaScript
        header('Location: ' . ($ok ? '/?sent=1#contact-sent' : '/?error=1#contact-error'), true, 303);
    }
    exit;
}

function field(string $key): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

// Removes line breaks, which could otherwise be used to inject mail headers
function single_line(string $value): string
{
    return trim(str_replace(["\r", "\n", "\0"], ' ', $value));
}

function length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

function encode_header(string $value): string
{
    if (function_exists('mb_encode_mimeheader')) {
        mb_internal_encoding('UTF-8');
        return mb_encode_mimeheader($value, 'UTF-8', 'B', "\r\n");
    }
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(false, 405, 'Method not allowed');
}

// Honeypot: people never see this field, so only bots fill it in
if (field('website') !== '') {
    respond(true, 200);
}

$name = single_line(field('name'));
$email = single_line(field('email'));
$message = str_replace(["\r\n", "\r"], "\n", field('message'));

if (
    $name === '' || length($name) > MAX_NAME ||
    length($email) > MAX_EMAIL || !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $message === '' || length($message) > MAX_MESSAGE
) {
    respond(false, 422, 'Please check your name, email address and message');
}

$subject = encode_header('Website enquiry from ' . $name);
$body = "Name: $name\nEmail: $email\n\nMessage:\n$message\n";
$headers = implode("\r\n", [
    'From: Asante2gether Website <' . SENDER . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
]);

if (!mail(RECIPIENT, $subject, chunk_split(base64_encode($body)), $headers, '-f' . SENDER)) {
    respond(false, 500, 'The message could not be sent');
}

respond(true, 200);
