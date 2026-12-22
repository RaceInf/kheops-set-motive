#!/usr/bin/env python3
"""Assemble admin.html à partir des morceaux de tools/admin/.

Un seul fichier livré (aucun cadre n'est chargé depuis l'extérieur, donc
l'aperçu et la production se comportent pareil), mais un source découpé
pour rester lisible : coquille, noyau, vues, routeur.

Usage : python3 build-admin.py   →   admin.html
"""
import pathlib

parts = [
    '01-tete.html',
    '03-noyau.js',
    '04-vues-dash.js',
    '05-vues-boutique.js',
    '06-vues-pages.js',
    '09-vues-messages.js',
    '07-routeur.js',
    '08-pied.html',
]
root = pathlib.Path('/home/user/kheops')
morceaux = []
for nom in parts:
    f = root / 'tools' / 'admin' / nom
    assert f.exists(), f
    morceaux.append(f.read_text(encoding='utf-8'))
sortie = root / 'admin.html'
sortie.write_text(''.join(morceaux), encoding='utf-8')
print(f'admin.html : {len(sortie.read_text(encoding="utf-8")) // 1024} Ko, {len(parts)} morceaux')
