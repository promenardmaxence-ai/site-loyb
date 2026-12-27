<?php
// loyb.fr/admin — tableau de bord privé
require __DIR__ . '/lib.php';
header('Cache-Control: no-store, private'); header('X-Robots-Tag: noindex, nofollow'); header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; font-src 'self'; img-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
function h($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function n($x) { return number_format($x, 0, ',', "\u{202F}"); }
$https = ($_SERVER['HTTPS'] ?? '') === 'on' || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
function biscuit($nom, $val, $exp, $chemin) { global $https; setcookie($nom, $val, ['expires' => $exp, 'path' => $chemin, 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']); }
function retour() { header('Location: /admin/', true, 303); exit; }

// ------------------------------------------------------------------ connexion
$acces = loyb_lire('acces.json');
function connecter($acces) {
  $exp = time() + 30 * 86400;
  biscuit('loyb_admin', $exp . '.' . hash_hmac('sha256', (string)$exp, $acces['cle']), $exp, '/admin/');
  biscuit('loyb_moi', '1', time() + 390 * 86400, '/'); // vos propres visites ne sont pas comptées
}
[$exp, $sig] = array_pad(explode('.', is_string($_COOKIE['loyb_admin'] ?? null) ? $_COOKIE['loyb_admin'] : '', 2), 2, '');
$ok = $acces && ctype_digit($exp) && (int)$exp > time() && hash_equals(hash_hmac('sha256', $exp, $acces['cle']), $sig);
$erreur = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $p = fn($k) => is_string($_POST[$k] ?? null) ? $_POST[$k] : '';
  if ($p('action') === 'sortir') { biscuit('loyb_admin', '', 1, '/admin/'); retour(); }
  // 5 essais par quart d'heure et par adresse
  $essais = array_filter(loyb_lire('essais.json'), fn($e) => is_array($e) && $e[1] > time() - 900);
  $qui = hash('sha256', 'loyb' . ($_SERVER['REMOTE_ADDR'] ?? ''));
  if (($essais[$qui][0] ?? 0) >= 5) { http_response_code(429); $erreur = 'Trop d’essais. Réessayez dans 15 minutes.'; }
  else {
    $bon = false;
    if (!$acces) {
      if (!hash_equals(LOYB_CODE_SHA, hash('sha256', trim($p('code'))))) $erreur = 'Le code de première connexion est incorrect.';
      elseif (strlen($p('mdp')) < 10 || strlen($p('mdp')) > 72) { $erreur = 'Choisissez un mot de passe de 10 caractères minimum (72 maximum).'; $bon = null; }
      elseif ($p('mdp') !== $p('mdp2')) { $erreur = 'Les deux mots de passe sont différents.'; $bon = null; }
      else {
        $acces = ['mdp' => password_hash($p('mdp'), PASSWORD_DEFAULT), 'cle' => bin2hex(random_bytes(32))];
        if (loyb_ecrire('acces.json', $acces)) $bon = true; else { $erreur = 'Enregistrement impossible sur le serveur.'; $acces = []; $bon = null; }
      }
    } elseif (password_verify($p('mdp'), $acces['mdp'])) $bon = true;
    else $erreur = 'Mot de passe incorrect.';
    if ($bon) { unset($essais[$qui]); loyb_ecrire('essais.json', $essais); connecter($acces); retour(); }
    if ($bon === false) { $essais[$qui] = [($essais[$qui][0] ?? 0) + 1, time()]; loyb_ecrire('essais.json', $essais); }
  }
}

// ------------------------------------------------------------------ chiffres
if ($ok) {
  $choix = [7 => '7 jours', 30 => '30 jours', 90 => '90 jours', 365 => '12 mois'];
  $jours = (int)($_GET['j'] ?? 30); if (!isset($choix[$jours])) $jours = 30;
  $fin = strtotime('tomorrow'); $debut = strtotime("-$jours days", $fin); $avant = strtotime("-$jours days", $debut);
  $vide = ['vis' => [], 'vue' => 0, 'tel' => 0, 'mail' => 0, 'form' => [], 'devis' => 0];
  $cur = $vide; $prec = $vide; $serie = []; $pages = []; $vis = []; $contacts = []; $premier = null;
  for ($d = $debut; $d < $fin; $d = strtotime('+1 day', $d)) $serie[date('Y-m-d', $d)] = ['v' => [], 'n' => 0];
  foreach (loyb_evenements($avant, $fin) as $e) {
    $premier ??= $e['t'];
    $jour = date('Y-m-d', $e['t']); $id = $jour . $e['v'];
    if ($e['t'] < $debut) $x = &$prec; else $x = &$cur;
    $x['vis'][$id] = 1;
    if ($e['e'] === 'form') $x['form'][$id] = 1; else $x[$e['e']]++;
    unset($x);
    if ($e['t'] < $debut) continue;
    $vis[$id] ??= ['s' => '', 'm' => $e['m'], 'entree' => $e['p'], 'c' => 0];
    if ($vis[$id]['s'] === '' && $e['s'] !== '') $vis[$id]['s'] = $e['s'];
    if ($e['e'] === 'vue') {
      $serie[$jour]['v'][$id] = 1; $serie[$jour]['n']++;
      $pages[$e['p']]['n'] = ($pages[$e['p']]['n'] ?? 0) + 1; $pages[$e['p']]['v'][$id] = 1;
    }
    if (in_array($e['e'], ['tel', 'mail', 'devis'], true)) { $vis[$id]['c']++; $contacts[] = $e + ['id' => $id]; }
  }
  function source($s) {
    if ($s === '') return 'Accès direct ou inconnu';
    foreach (['google' => 'Google', 'bing.' => 'Bing', 'duckduckgo' => 'DuckDuckGo', 'ecosia' => 'Ecosia', 'qwant' => 'Qwant', 'yahoo' => 'Yahoo', 'facebook' => 'Facebook', 'fb.' => 'Facebook', 'instagram' => 'Instagram', 'linkedin' => 'LinkedIn', 'chatgpt' => 'ChatGPT', 'openai' => 'ChatGPT', 'perplexity' => 'Perplexity', 'claude.ai' => 'Claude', 'pagesjaunes' => 'Pages Jaunes'] as $k => $v) if (str_contains($s, $k)) return $v;
    return $s;
  }
  $sources = []; $entrees = []; $mobile = 0;
  foreach ($vis as $v) {
    $s = source($v['s']); $sources[$s][0] = ($sources[$s][0] ?? 0) + 1; $sources[$s][1] = ($sources[$s][1] ?? 0) + ($v['c'] ? 1 : 0);
    $entrees[$v['entree']][0] = ($entrees[$v['entree']][0] ?? 0) + 1; $entrees[$v['entree']][1] = ($entrees[$v['entree']][1] ?? 0) + ($v['c'] ? 1 : 0);
    $mobile += $v['m'];
  }
  uasort($pages, fn($a, $b) => $b['n'] <=> $a['n']); uasort($sources, fn($a, $b) => $b[0] <=> $a[0]); uasort($entrees, fn($a, $b) => $b[0] <=> $a[0]);
  $titres = ['/' => 'Accueil'];
  foreach (json_decode((string)@file_get_contents(dirname(__DIR__) . '/_src/pages.json'), true) ?: [] as $p) if ($p['path'] !== '/index.html') $titres[$p['path']] = preg_replace('/\s*\|\s*Loyb.*$/u', '', $p['title']);
  function page($p) { global $titres; return '<a href="' . h($p) . '" target="_blank" rel="noopener"><b>' . h($titres[$p] ?? $p) . '</b><small>' . h($p) . '</small></a>'; }
  // comparaison affichée seulement si la période précédente est entièrement mesurée
  $comparable = $premier !== null && $premier < strtotime('+1 day', $avant);
  function evol($a, $b) { global $comparable; if (!$comparable) return ''; $d = $a - $b; return '<small>' . ($d > 0 ? '▲ +' . n($d) : ($d < 0 ? '▼ −' . n(-$d) : '= stable')) . ' par rapport à la période d’avant</small>'; }
  $nbVis = count($cur['vis']);
  // graphique : par jour, ou par semaine au-delà de 90 jours
  $barres = []; $i = 0; $mois = ['', 'janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  $fr = fn($j) => (int)substr($j, 8) . ' ' . $mois[(int)substr($j, 5, 2)];
  foreach ($serie as $j => $s) {
    $k = $jours > 90 ? intdiv($i, 7) : $i; $i++;
    $barres[$k] ??= ['l' => ($jours > 90 ? 'Semaine du ' : '') . $fr($j), 'c' => $fr($j), 'v' => 0, 'n' => 0];
    $barres[$k]['v'] += count($s['v']); $barres[$k]['n'] += $s['n'];
  }
  $max = max(4, max(array_column($barres, 'v')));
  $pas = 10 ** floor(log10($max / 4)); foreach ([1, 2, 5, 10] as $m) if ($pas * $m * 4 >= $max) { $pas *= $m; break; }
  $pas = max(1, (int)$pas); $haut = $pas * 4;
}
?><!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>Tableau de bord | Loyb</title><link rel="icon" href="/favicon-32.png">
<style>
@font-face{font-family:Inter;src:url(/fonts/inter.woff2);font-weight:100 900}
@font-face{font-family:Fraunces;src:url(/fonts/fraunces.woff2);font-weight:300 700}
*{box-sizing:border-box}body{margin:0;background:#F7F5F0;color:#151A2C;font:16px/1.5 Inter,Arial,sans-serif}
a{color:inherit}.w{max-width:1180px;margin:auto;padding:0 20px}
header{background:#0B1020;color:#F4F2EC}header .w{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:68px}header img{height:24px;display:block}
header form{margin:0}header button{background:none;border:1px solid rgba(255,255,255,.35);color:inherit;border-radius:99px;padding:9px 16px;font:inherit;font-size:14px;cursor:pointer}
h1,h2{font-family:Fraunces,Georgia,serif;font-weight:500;letter-spacing:-.01em;margin:0}h1{font-size:34px}h2{font-size:22px}
.top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;margin:34px 0 22px}
.per{display:flex;gap:4px;background:#EEEAE1;padding:4px;border-radius:99px}.per a{padding:8px 14px;border-radius:99px;text-decoration:none;font-size:14px;font-weight:600;color:#545B6E;white-space:nowrap}.per a[aria-current]{background:#fff;color:#151A2C}
.k{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.c{background:#fff;border:1px solid rgba(21,26,44,.11);border-radius:16px;padding:22px;min-width:0}
.k span{font-size:14px;color:#545B6E}.k b{display:block;font-size:38px;line-height:1.15;font-weight:600;margin:4px 0}.k small,.s{color:#545B6E;font-size:13.5px}
.g{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:16px 0}.large{grid-column:1/-1}.s{margin:4px 0 18px}
.ch{position:relative;display:flex;margin-top:6px}.y{display:flex;flex-direction:column;justify-content:space-between;height:220px;margin:-9px 10px 0 0;font-size:12px;color:#545B6E;text-align:right;height:238px}
.pl{position:relative;flex:1;min-width:0}.ba{display:flex;height:220px;gap:2px;background:repeating-linear-gradient(#E6E3DB 0 1px,transparent 1px 55px);border-bottom:1px solid #B9B8B4}
.ba button{flex:1;min-width:0;padding:0;border:0;background:none;display:flex;align-items:flex-end;justify-content:center;cursor:default}.ba i{display:block;width:100%;max-width:26px;background:#245FE7;border-radius:4px 4px 0 0}
.ba button:hover i,.ba button:focus-visible i{background:#1A49BD}.ba button:focus-visible{outline:2px solid #245FE7}
.x{display:flex;justify-content:space-between;font-size:12px;color:#545B6E;margin-top:8px}
#t{position:absolute;top:-6px;transform:translateX(-50%);background:#0B1020;color:#fff;font-size:13px;padding:8px 12px;border-radius:8px;pointer-events:none;white-space:nowrap;z-index:2}#t[hidden]{display:none}
.sc{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:14.5px}th{text-align:left;font-size:12.5px;color:#545B6E;font-weight:600;padding:0 0 8px}td{border-top:1px solid rgba(21,26,44,.09);padding:10px 0;vertical-align:top;overflow-wrap:anywhere}
th+th,td+td{text-align:right;padding-left:14px;white-space:nowrap;font-variant-numeric:tabular-nums}td a{text-decoration:none}td a:hover b{text-decoration:underline}td b{font-weight:600}td small{display:block;color:#545B6E;font-size:12.5px}
.vide{color:#545B6E;margin:0}details{margin-top:16px;font-size:14px}summary{cursor:pointer;color:#245FE7;font-weight:600}details table{margin-top:14px}
.log{max-width:420px;margin:9vh auto;padding:0 20px}.log label{display:block;font-weight:600;font-size:14px;margin:16px 0 6px}.log input{width:100%;padding:13px 14px;border:1px solid #9A9FAE;border-radius:10px;font:inherit}
.log button{width:100%;margin-top:22px;padding:15px;border:0;border-radius:99px;background:#245FE7;color:#fff;font:600 16px Inter,Arial,sans-serif;cursor:pointer}.err{background:#FBE9E7;color:#8C1D18;padding:12px 14px;border-radius:10px;margin:16px 0 0}
.note{font-size:13.5px;color:#545B6E;margin:24px 0 50px}
@media(max-width:560px){.lc td,.lc th{white-space:normal!important}.lc td{font-size:13.5px}.lc td:nth-child(2){width:31%}.lc td:nth-child(3){width:25%}}
@media(max-width:860px){.k{grid-template-columns:1fr 1fr}.g{grid-template-columns:minmax(0,1fr)}}@media(max-width:480px){.k{gap:10px}.k .c{padding:16px}.k b{font-size:30px}.c{padding:18px}.per{width:100%;justify-content:space-between}.per a{padding:8px 10px}}
@media(max-width:360px){.per a{padding:8px 7px;font-size:13px}}
</style></head><body>
<header><div class="w"><a href="/"><img src="/img/logo-loyb.png" alt="Loyb, retour au site"></a><?php if ($ok): ?><form method="post"><button name="action" value="sortir">Se déconnecter</button></form><?php endif ?></div></header>
<?php if (!$ok): ?>
<main class="log"><h1><?= $acces ? 'Connexion' : 'Première connexion' ?></h1>
<?php if ($erreur): ?><p class="err" role="alert"><?= h($erreur) ?></p><?php endif ?>
<form method="post">
<?php if (!$acces): ?><label for="code">Code de première connexion</label><input id="code" name="code" type="text" required autocomplete="off" autocapitalize="none" spellcheck="false"><?php endif ?>
<label for="mdp"><?= $acces ? 'Mot de passe' : 'Choisissez votre mot de passe (10 caractères minimum)' ?></label><input id="mdp" name="mdp" type="password" required <?= $acces ? 'autocomplete="current-password" autofocus' : 'minlength="10" maxlength="72" autocomplete="new-password"' ?>>
<?php if (!$acces): ?><label for="mdp2">Confirmez le mot de passe</label><input id="mdp2" name="mdp2" type="password" required autocomplete="new-password"><?php endif ?>
<button><?= $acces ? 'Se connecter' : 'Créer mon accès' ?></button></form></main>
<?php else: ?>
<main class="w">
<div class="top"><h1>Tableau de bord</h1><nav class="per" aria-label="Période"><?php foreach ($choix as $j => $l): ?><a href="?j=<?= $j ?>"<?= $j === $jours ? ' aria-current="page"' : '' ?>><?= $l ?></a><?php endforeach ?></nav></div>
<section class="k" aria-label="Chiffres clés">
<div class="c"><span>Visiteurs</span><b><?= n($nbVis) ?></b><?= evol($nbVis, count($prec['vis'])) ?></div>
<div class="c"><span>Pages vues</span><b><?= n($cur['vue']) ?></b><?= evol($cur['vue'], $prec['vue']) ?></div>
<div class="c"><span>Clics sur le téléphone</span><b><?= n($cur['tel']) ?></b><?= evol($cur['tel'], $prec['tel']) ?></div>
<div class="c"><span>Demandes de devis</span><b><?= n($cur['devis']) ?></b><small><?= n(count($cur['form'])) ?> formulaire<?= count($cur['form']) > 1 ? 's' : '' ?> commencé<?= count($cur['form']) > 1 ? 's' : '' ?></small></div>
</section>
<div class="g">
<section class="c large"><h2>Visiteurs par <?= $jours > 90 ? 'semaine' : 'jour' ?></h2><p class="s">Survolez ou touchez une barre pour le détail.<?= $nbVis ? ' ' . round($mobile / max(1, count($vis)) * 100) . ' % des visiteurs sont sur mobile.' : '' ?></p>
<div class="ch"><div class="y" aria-hidden="true"><?php for ($y = 4; $y >= 0; $y--): ?><span><?= n($pas * $y) ?></span><?php endfor ?></div>
<div class="pl"><div class="ba"><?php foreach ($barres as $b): $t = $b['l'] . ' : ' . n($b['v']) . ' visiteur' . ($b['v'] > 1 ? 's' : '') . ', ' . n($b['n']) . ' page' . ($b['n'] > 1 ? 's' : '') . ' vue' . ($b['n'] > 1 ? 's' : ''); ?><button type="button" aria-label="<?= h($t) ?>"><i style="height:<?= round($b['v'] / $haut * 100, 2) ?>%"></i></button><?php endforeach ?></div>
<div class="x" aria-hidden="true"><span><?= $barres[0]['c'] ?></span><span><?= $barres[intdiv(count($barres), 2)]['c'] ?></span><span><?= end($barres)['c'] ?></span></div><div id="t" hidden></div></div></div>
<details><summary>Voir en tableau</summary><table><tr><th>Période</th><th>Visiteurs</th><th>Pages vues</th></tr><?php foreach (array_reverse($barres) as $b): ?><tr><td><?= h($b['l']) ?></td><td><?= n($b['v']) ?></td><td><?= n($b['n']) ?></td></tr><?php endforeach ?></table></details>
</section>
<section class="c large"><h2>Pages les plus vues</h2><p class="s">Toutes les pages consultées sur la période.</p><?php if (!$pages): ?><p class="vide">Aucune visite pour l’instant.</p><?php else: $r = 0; $lignes = []; foreach ($pages as $p => $d) $lignes[] = '<tr><td>' . page($p) . '</td><td>' . n($d['n']) . '</td><td>' . n(count($d['v'])) . '</td></tr>'; $tete = '<tr><th>Page</th><th>Vues</th><th>Visiteurs</th></tr>'; ?>
<div class="sc"><table><?= $tete . implode('', array_slice($lignes, 0, 12)) ?></table></div><?php if (count($lignes) > 12): ?><details><summary>Voir les <?= count($lignes) - 12 ?> autres pages</summary><table><?= $tete . implode('', array_slice($lignes, 12)) ?></table></details><?php endif; endif ?></section>
<section class="c"><h2>D’où viennent les visiteurs</h2><p class="s">Google, réseaux sociaux, autres sites…</p><?php if (!$sources): ?><p class="vide">Aucune visite pour l’instant.</p><?php else: ?><table><tr><th>Source</th><th>Visiteurs</th><th>Ont contacté</th></tr><?php foreach (array_slice($sources, 0, 12, true) as $s => $d): ?><tr><td><?= h($s) ?></td><td><?= n($d[0]) ?></td><td><?= n($d[1]) ?></td></tr><?php endforeach ?></table><?php endif ?></section>
<section class="c"><h2>Pages d’arrivée</h2><p class="s">La première page vue : celle qui attire.</p><?php if (!$entrees): ?><p class="vide">Aucune visite pour l’instant.</p><?php else: ?><table><tr><th>Page</th><th>Visiteurs</th><th>Ont contacté</th></tr><?php foreach (array_slice($entrees, 0, 10, true) as $p => $d): ?><tr><td><?= page($p) ?></td><td><?= n($d[0]) ?></td><td><?= n($d[1]) ?></td></tr><?php endforeach ?></table><?php endif ?></section>
<section class="c large"><h2>Derniers contacts</h2><p class="s">Demandes de devis, clics sur le téléphone et sur l’e-mail. Le contenu des demandes arrive dans votre boîte mail.</p><?php if (!$contacts): ?><p class="vide">Aucun contact sur cette période.</p><?php else: ?><div class="lc"><table><tr><th>Action</th><th>Source</th><th>Date</th></tr><?php foreach (array_slice(array_reverse($contacts), 0, 20) as $e): ?><tr><td><b><?= ['tel' => 'Clic sur le téléphone', 'mail' => 'Clic sur l’e-mail', 'devis' => 'Demande de devis'][$e['e']] ?></b><small><?= h($titres[$e['p']] ?? $e['p']) ?></small></td><td><?= h(source($vis[$e['id']]['s'])) ?></td><td><?= $fr(date('Y-m-d', $e['t'])) . date(', H\hi', $e['t']) ?></td></tr><?php endforeach ?></table></div><?php endif ?></section>
</div>
<p class="note">Un visiteur qui revient un autre jour est compté à nouveau : c’est le prix d’une mesure anonyme, sans cookie. Vos propres visites ne sont pas comptées sur les appareils où vous vous êtes connecté ici. Données conservées 13 mois.</p>
</main>
<script>(function(){var b=document.querySelector('.ba'),t=document.getElementById('t');function s(e){var x=e.target.closest('button');if(!x)return;t.textContent=x.getAttribute('aria-label');t.hidden=false;var w=t.offsetWidth/2,W=b.offsetWidth,c=x.offsetLeft+x.offsetWidth/2;t.style.left=Math.max(w,Math.min(W-w,c))+'px'}function o(){t.hidden=true}b.addEventListener('mouseover',s);b.addEventListener('focusin',s);b.addEventListener('click',s);b.addEventListener('mouseleave',o);b.addEventListener('focusout',o)})()</script>
<?php endif ?>
</body></html>
