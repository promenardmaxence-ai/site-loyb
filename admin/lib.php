<?php
// loyb.fr — statistiques maison : fonctions partagées par mesure.php, contact.php et admin/index.php.
// Les données et le mot de passe sont écrits HORS du dossier public (un niveau au-dessus du site) :
// jamais dans ce dépôt, qui est public, et jamais effacés par un déploiement.
date_default_timezone_set('Europe/Paris');
const LOYB_CODE_SHA = 'a9c2bb6a3d31a24398c2a982c21ecd0963bea47a9839378d5623086720795b7a'; // empreinte du code de première connexion (le code n'est pas dans le dépôt)
const LOYB_TYPES = ['vue', 'tel', 'mail', 'form', 'devis'];

function loyb_dossier() {
  $d = dirname(__DIR__, 2) . '/loyb-stats';
  if (!is_dir($d)) @mkdir($d, 0700, true);
  return $d;
}
function loyb_lire($nom) {
  $f = loyb_dossier() . '/' . $nom;
  $j = is_file($f) ? json_decode((string)file_get_contents($f), true) : null;
  return is_array($j) ? $j : [];
}
function loyb_ecrire($nom, $data) {
  $f = loyb_dossier() . '/' . $nom; $tmp = $f . '.' . bin2hex(random_bytes(4));
  if (@file_put_contents($tmp, json_encode($data)) === false) return false;
  @chmod($tmp, 0600);
  return rename($tmp, $f);
}
// identifiant anonyme : change chaque jour, impossible de retrouver l'adresse IP (la clé du jour est jetée)
function loyb_visiteur() {
  $jour = date('Y-m-d');
  $h = @fopen(loyb_dossier() . '/sel.json', 'c+');
  if (!$h) return '';
  flock($h, LOCK_EX);
  $s = json_decode((string)stream_get_contents($h), true);
  if (!is_array($s) || ($s['jour'] ?? '') !== $jour) {
    $s = ['jour' => $jour, 'sel' => bin2hex(random_bytes(16))];
    ftruncate($h, 0); rewind($h); fwrite($h, json_encode($s)); fflush($h);
  }
  flock($h, LOCK_UN); fclose($h);
  return substr(hash_hmac('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . ($_SERVER['HTTP_USER_AGENT'] ?? ''), $s['sel']), 0, 12);
}
function loyb_robot() {
  $ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
  return $ua === '' || preg_match('/bot|crawl|spider|slurp|headless|lighthouse|preview|monitor|curl|wget|python|scan|facebookexternalhit/i', $ua);
}
function loyb_ajouter($type, $page, $source = '') {
  if (!in_array($type, LOYB_TYPES, true) || !empty($_COOKIE['loyb_moi']) || loyb_robot()) return;
  $f = loyb_dossier() . '/' . date('Y-m') . '.jsonl';
  if (is_file($f) && filesize($f) > 15000000) return; // garde-fou contre un envoi massif
  if (!is_file($f)) loyb_purger();
  $l = ['t' => time(), 'e' => $type, 'p' => $page, 'v' => loyb_visiteur(), 's' => $source, 'm' => preg_match('/Mobi|Android/i', $_SERVER['HTTP_USER_AGENT'] ?? '') ? 1 : 0];
  if (@file_put_contents($f, json_encode($l, JSON_UNESCAPED_SLASHES) . "\n", FILE_APPEND | LOCK_EX) === false && !headers_sent() && basename($_SERVER['SCRIPT_NAME'] ?? '') === 'mesure.php') http_response_code(507); // écriture impossible
}
// conservation : 13 mois
function loyb_purger() {
  $limite = date('Y-m', strtotime('first day of -13 months'));
  foreach (glob(loyb_dossier() . '/????-??.jsonl') ?: [] as $f) if (basename($f, '.jsonl') < $limite) @unlink($f);
}
// parcourt les événements entre deux instants
function loyb_evenements($de, $a) {
  for ($m = strtotime(date('Y-m-01', $de)); $m < $a; $m = strtotime('+1 month', $m)) {
    $f = loyb_dossier() . '/' . date('Y-m', $m) . '.jsonl';
    if (!is_file($f) || !($h = fopen($f, 'r'))) continue;
    while (($l = fgets($h)) !== false) {
      $e = json_decode($l, true);
      if (is_array($e) && $e['t'] >= $de && $e['t'] < $a) yield $e;
    }
    fclose($h);
  }
}
