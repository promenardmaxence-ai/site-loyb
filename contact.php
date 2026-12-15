<?php
// loyb.fr — généré par _src/build.mjs depuis _src/contact.php.tpl (ne pas modifier à la main)
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /contact.html'); exit; }
function champ($k, $max = 120) { return trim(mb_substr(str_replace(["\r", "\n"], ' ', (string)($_POST[$k] ?? '')), 0, $max)); }
// piège à robots : champ caché qui doit rester vide
if (!empty($_POST['site_web'])) { header('Location: /merci.html'); exit; }
$prenom = champ('prenom', 80); $contact = champ('contact', 120);
$besoin = champ('besoin'); $activite = champ('activite'); $delai = champ('delai'); $budget = champ('budget');
$message = trim(mb_substr((string)($_POST['message'] ?? ''), 0, 5000));
$email = filter_var($contact, FILTER_VALIDATE_EMAIL) ? $contact : '';
$chiffres = preg_replace('/\D/', '', $contact);
if ($prenom === '' || ($email === '' && strlen($chiffres) < 9)) { header('Location: /contact.html?erreur=1#devis'); exit; }
$to = 'pro.menardmaxence@gmail.com';
$subject = '=?UTF-8?B?' . base64_encode('Demande de devis loyb.fr : ' . $prenom . ($besoin ? ' — ' . $besoin : '')) . '?=';
$body = "Nouvelle demande depuis loyb.fr\n\n"
  . "Prénom : $prenom\n" . ($email ? "E-mail : $email\n" : "Téléphone : $contact\n")
  . "\nBesoin : $besoin\nActivité : $activite\nDémarrage : $delai\nBudget : $budget\n"
  . ($message !== '' ? "\nMessage :\n$message\n" : '');
$headers = "From: Loyb <contact@loyb.fr>\r\n" . ($email ? "Reply-To: $email\r\n" : '')
  . "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit";
$ok = mail($to, $subject, $body, $headers, '-fcontact@loyb.fr');
header('Location: ' . ($ok ? '/merci.html' : '/contact.html?erreur=1#devis'));
