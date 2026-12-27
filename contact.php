<?php
// loyb.fr — généré par _src/build.mjs depuis _src/contact.php.tpl (ne pas modifier à la main)
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /contact.html'); exit; }
function champ($k, $max = 120) { return trim(mb_substr(str_replace(["\r", "\n"], ' ', (string)($_POST[$k] ?? '')), 0, $max)); }
// piège à robots : champ caché qui doit rester vide
if (!empty($_POST['site_web'])) { header('Location: /merci.html'); exit; }
$contact = champ('contact', 120);
$besoin = champ('besoin'); $activite = champ('activite'); $delai = champ('delai');
$email = filter_var($contact, FILTER_VALIDATE_EMAIL) ? $contact : '';
$chiffres = preg_replace('/\D/', '', $contact);
if (($email === '' && strlen($chiffres) < 9)) { header('Location: /contact.html?erreur=1#devis'); exit; }
$to = 'pro.menardmaxence@gmail.com';
$subject = '=?UTF-8?B?' . base64_encode('Demande de devis loyb.fr : ' . $contact . ($besoin ? ' — ' . $besoin : '')) . '?=';
$body = "Nouvelle demande depuis loyb.fr\n\n"
  . ($email ? "E-mail : $email\n" : "Téléphone : $contact\n")
  . "\nBesoin : $besoin\nActivité : $activite\nDémarrage : $delai\n";
$headers = "From: Loyb <contact@loyb.fr>\r\n" . ($email ? "Reply-To: $email\r\n" : '')
  . "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit";
$ok = mail($to, $subject, $body, $headers, '-fcontact@loyb.fr');
// statistiques (loyb.fr/admin) : on compte la demande, jamais son contenu ; une erreur ici ne bloque pas l'envoi
if ($ok) { try { require_once __DIR__ . '/admin/lib.php'; loyb_ajouter('devis', '/contact.html'); } catch (Throwable $e) {} }
header('Location: ' . ($ok ? '/merci.html' : '/contact.html?erreur=1#devis'));
