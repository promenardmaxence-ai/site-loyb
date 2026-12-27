<?php
// loyb.fr — reçoit les visites envoyées par js/site.js (sans cookie, sans adresse IP enregistrée)
header('Cache-Control: no-store'); header('X-Robots-Tag: noindex');
http_response_code(204);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') exit;
$hote = preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? '');
if (parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST) !== parse_url('http://' . $hote, PHP_URL_HOST)) exit;
$champ = fn($k, $n) => is_string($_POST[$k] ?? null) ? substr($_POST[$k], 0, $n) : '';
$type = $champ('t', 10); $page = $champ('p', 150);
if ($page === '/index.html') $page = '/';
// uniquement des pages qui existent vraiment sur le site
if (!in_array($type, ['vue', 'tel', 'mail', 'form'], true) || !preg_match('#^/([a-z0-9-]+/)?([a-z0-9-]+\.html)?$#', $page)) exit;
if (!is_file(__DIR__ . ($page === '/' ? '/index.html' : $page))) exit;
$source = strtolower((string)parse_url($champ('r', 500), PHP_URL_HOST));
$source = preg_replace('/^www\./', '', $source);
if ($source === $hote || !preg_match('/^[a-z0-9.-]{3,80}$/', $source)) $source = '';
$camp = strtolower($champ('u', 40));
if ($source === '' && preg_match('/^[a-z0-9_-]{2,40}$/', $camp)) $source = $camp;
require __DIR__ . '/admin/lib.php';
loyb_ajouter($type, $page, $source);
