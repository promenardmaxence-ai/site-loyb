<?php
// loyb.fr — généré par _src/build.mjs depuis _src/contact.php.tpl (ne pas modifier à la main)
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /contact.html'); exit; }
function champ($k, $max = 200) { return trim(mb_substr(str_replace(["\r", "\n"], ' ', (string)($_POST[$k] ?? '')), 0, $max)); }
// piège à robots : champ caché qui doit rester vide
if (!empty($_POST['site_web'])) { header('Location: /merci.html'); exit; }
$nom = champ('nom'); $entreprise = champ('entreprise'); $email = champ('email'); $tel = champ('tel', 40); $sujet = champ('sujet', 80);
$message = trim(mb_substr((string)($_POST['message'] ?? ''), 0, 5000));
if ($nom === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) { header('Location: /contact.html?erreur=1#devis'); exit; }
$to = 'pro.menardmaxence@gmail.com';
$subject = '=?UTF-8?B?' . base64_encode('Demande de devis loyb.fr : ' . $nom . ($sujet ? ' — ' . $sujet : '')) . '?=';
$body = "Nouvelle demande depuis loyb.fr\n\n"
  . "Nom : $nom\nEntreprise : $entreprise\nE-mail : $email\nTéléphone : $tel\nBesoin : $sujet\n\nMessage :\n$message\n";
$headers = "From: Loyb <contact@loyb.fr>\r\nReply-To: $email\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit";
$ok = mail($to, $subject, $body, $headers, '-fcontact@loyb.fr');
header('Location: ' . ($ok ? '/merci.html' : '/contact.html?erreur=1#devis'));
