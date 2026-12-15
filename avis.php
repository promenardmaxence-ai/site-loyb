<?php
// loyb.fr — avis Google en direct (Places API New), lus par js/site.js pour le bloc « Avis clients ».
// La clé n'est PAS dans ce dépôt (public) : elle est lue dans un fichier placé UN NIVEAU AU-DESSUS
// du dossier du site sur Hostinger (hors de public_html, donc jamais accessible depuis le web) :
//   loyb-avis-config.php  →  <?php return ['key' => 'AIza…', 'place_id' => 'ChIJ…'];
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function fin($code, $data) { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }

$cfgFile = dirname(__DIR__) . '/loyb-avis-config.php';
if (!is_file($cfgFile)) fin(503, ['error' => 'non configuré']);
$cfg = include $cfgFile;
$key = $cfg['key'] ?? ''; $place = $cfg['place_id'] ?? '';
if (!$key || !preg_match('/^[A-Za-z0-9_-]{10,}$/', $place)) fin(503, ['error' => 'non configuré']);

$ch = curl_init('https://places.googleapis.com/v1/places/' . $place . '?languageCode=fr');
curl_setopt_array($ch, [
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT => 6,
  CURLOPT_HTTPHEADER => [
    'X-Goog-Api-Key: ' . $key,
    'X-Goog-FieldMask: rating,userRatingCount,googleMapsUri,reviews',
  ],
]);
$raw = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);
if ($raw === false || $status !== 200) fin(502, ['error' => 'Google indisponible']);
$g = json_decode($raw, true);
if (!is_array($g)) fin(502, ['error' => 'réponse illisible']);

// on garde les avis rédigés (avec texte), notés 4 ou 5 étoiles ; texte original de l'auteur (pas la traduction automatique)
$reviews = [];
foreach ($g['reviews'] ?? [] as $r) {
  $text = trim($r['originalText']['text'] ?? $r['text']['text'] ?? '');
  $rating = (int)($r['rating'] ?? 0);
  if ($text === '' || $rating < 4) continue;
  $reviews[] = [
    'author' => $r['authorAttribution']['displayName'] ?? 'Client Google',
    'authorUrl' => $r['authorAttribution']['uri'] ?? null,
    'rating' => $rating,
    'text' => $text,
    'when' => $r['relativePublishTimeDescription'] ?? '',
  ];
}

fin(200, [
  'rating' => $g['rating'] ?? null,
  'count' => $g['userRatingCount'] ?? null,
  'url' => $g['googleMapsUri'] ?? null,
  'reviews' => $reviews,
]);
