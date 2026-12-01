#!/usr/bin/env python3
"""Consulta local (0 tokens) de Guías Didácticas MINEDUC 2026 en Markdown.

Ejemplos:
  python3 scripts/consultar_guias_mineduc.py --listar --curso 1o-medio
  python3 scripts/consultar_guias_mineduc.py --curso 1o-medio --asignatura matematica --oa 7
  python3 scripts/consultar_guias_mineduc.py --curso 1o-medio --asignatura matematica --oa 7 --texto "error" --max 5
  python3 scripts/consultar_guias_mineduc.py --curso 8o-basico --asignatura lengua --texto "rúbrica" --pagina-completa
"""

from __future__ import annotations

import argparse
import re
import sys
import unicodedata
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent / "docs" / "guias-mineduc-2026"

CURSO_ALIASES = {
    "1b": "1o-basico", "1": "1o-basico", "1o-basico": "1o-basico", "1_basico": "1o-basico",
    "2b": "2o-basico", "2": "2o-basico", "2o-basico": "2o-basico", "2_basico": "2o-basico",
    "3b": "3o-basico", "3": "3o-basico", "3o-basico": "3o-basico", "3_basico": "3o-basico",
    "4b": "4o-basico", "4": "4o-basico", "4o-basico": "4o-basico", "4_basico": "4o-basico",
    "5b": "5o-basico", "5": "5o-basico", "5o-basico": "5o-basico", "5_basico": "5o-basico",
    "6b": "6o-basico", "6": "6o-basico", "6o-basico": "6o-basico", "6_basico": "6o-basico",
    "7b": "7o-basico", "7": "7o-basico", "7o-basico": "7o-basico", "7_basico": "7o-basico",
    "8b": "8o-basico", "8": "8o-basico", "8o-basico": "8o-basico", "8_basico": "8o-basico",
    "1m": "1o-medio", "1o-medio": "1o-medio", "1_medio": "1o-medio",
    "2m": "2o-medio", "2o-medio": "2o-medio", "2_medio": "2o-medio",
    "3m": "3o-medio", "3o-medio": "3o-medio", "3_medio": "3o-medio",
    "4m": "4o-medio", "4o-medio": "4o-medio", "4_medio": "4o-medio",
}

PAGE_SPLIT_RE = re.compile(r"(?=^## Página \d+\b)", re.M)


def norm(text: str) -> str:
    nfkd = unicodedata.normalize("NFKD", text)
    return "".join(ch for ch in nfkd if not unicodedata.combining(ch)).lower()


def resolve_curso(curso: str | None) -> Path | None:
    if not curso:
        return None
    key = norm(curso).replace("º", "o").replace("°", "o").replace(" ", "-")
    slug = CURSO_ALIASES.get(key, key)
    target = BASE_DIR / slug
    if not target.is_dir():
        available = sorted(d.name for d in BASE_DIR.iterdir() if d.is_dir())
        print(f"Curso no encontrado: '{curso}'. Disponibles: {', '.join(available)}", file=sys.stderr)
        sys.exit(1)
    return target


def collect_files(curso_dir: Path | None, asignatura: str | None) -> list[Path]:
    dirs = [curso_dir] if curso_dir else sorted(d for d in BASE_DIR.iterdir() if d.is_dir())
    asig_norm = norm(asignatura) if asignatura else None
    files: list[Path] = []
    for d in dirs:
        for md in sorted(d.glob("*.md")):
            if asig_norm and asig_norm not in norm(md.name):
                continue
            files.append(md)
    return files


def build_oa_regex(oa_arg: str) -> re.Pattern[str]:
    num = re.sub(r"[^\d]", "", oa_arg)
    if not num:
        return re.compile(re.escape(oa_arg), re.I)
    # Coincide con "OA 7", "OA7", "OA 07", "OA07", evitando "OA 70"
    n_int = int(num)
    return re.compile(rf"\bOA\s*0?{n_int}(?!\d)", re.I)


def main() -> None:
    parser = argparse.ArgumentParser(description="Consulta local de Guías Didácticas MINEDUC 2026 (.md)")
    parser.add_argument("--curso", help="Ej: 1b, 8b, 1m, 1o-medio, 4o-medio")
    parser.add_argument("--asignatura", help="Subcadena de asignatura. Ej: matematica, lengua, historia, ingles, biologia")
    parser.add_argument("--oa", help="Número o código de OA. Ej: 7 o OA7")
    parser.add_argument("--texto", help="Palabra o frase a buscar (sin distinguir tildes ni mayúsculas)")
    parser.add_argument("--listar", action="store_true", help="Lista los archivos .md que coinciden con el filtro")
    parser.add_argument("--max", type=int, default=8, help="Máximo de páginas a mostrar (default: 8)")
    parser.add_argument("--chars", type=int, default=1400, help="Caracteres por página en modo resumen (default: 1400)")
    parser.add_argument("--pagina-completa", action="store_true", help="Imprime el texto completo de cada página coincidente")
    args = parser.parse_args()

    if not BASE_DIR.is_dir():
        print(f"No existe la carpeta de guías: {BASE_DIR}", file=sys.stderr)
        sys.exit(1)

    curso_dir = resolve_curso(args.curso)
    files = collect_files(curso_dir, args.asignatura)

    if args.listar or (not args.oa and not args.texto):
        print(f"Archivos encontrados ({len(files)}):")
        for f in files:
            rel = f.relative_to(BASE_DIR)
            kb = f.stat().st_size / 1024
            print(f"  - {rel} ({kb:.0f} KB)")
        return

    oa_re = build_oa_regex(args.oa) if args.oa else None
    texto_norm = norm(args.texto) if args.texto else None

    shown = 0
    total_matches = 0

    for md in files:
        content = md.read_text(encoding="utf-8", errors="ignore")
        pages = PAGE_SPLIT_RE.split(content)
        for page in pages:
            if not page.startswith("## Página "):
                continue
            if oa_re and not oa_re.search(page):
                continue
            if texto_norm and texto_norm not in norm(page):
                continue
            total_matches += 1
            if shown < args.max:
                shown += 1
                header = page.splitlines()[0]
                rel = md.relative_to(BASE_DIR)
                print(f"\n{'=' * 72}")
                print(f"[{shown}] {rel} | {header}")
                print("=" * 72)
                body = page if args.pagina_completa else page[: args.chars]
                print(body.strip())
                if not args.pagina_completa and len(page) > args.chars:
                    print(f"... [truncado a {args.chars} caracteres; usa --pagina-completa para ver todo]")

    print(f"\nTotal de páginas coincidentes: {total_matches} (mostradas: {shown})")


if __name__ == "__main__":
    main()
