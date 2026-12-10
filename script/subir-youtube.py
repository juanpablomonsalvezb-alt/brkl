#!/usr/bin/env python3
"""Automatizador de subida a YouTube Studio en visibilidad Oculto (Unlisted) para Barkley.

Usa Google Chrome real con un perfil persistente dedicado (~/.barkley-youtube/chrome-profile)
para evitar bloqueos de inicio de sesión de Google, evitar la restricción de "Privado"
de proyectos sin auditoría de YouTube Data API y evitar el tope de 6 videos/día de la API.

Subcomandos:
  login      Abre Chrome en YouTube Studio para iniciar sesión una vez en @barkleyonline1.
  verificar  Comprueba que la sesión sigue activa y apunta al canal esperado.
  subir      Sube los videos/podcasts definidos en --plan <archivo.json> como Oculto.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
from pathlib import Path
from typing import Any

from playwright.sync_api import BrowserContext, Page, TimeoutError as PlaywrightTimeoutError, sync_playwright

DEFAULT_PROFILE_DIR = Path.home() / ".barkley-youtube" / "chrome-profile"
DEFAULT_META_PATH = Path.home() / ".barkley-youtube" / "canal.json"
DEFAULT_CANAL = "@barkleyonline1"
STUDIO_URL = "https://studio.youtube.com"

EXIT_SESSION_EXPIRED = 10
EXIT_WRONG_CHANNEL = 11

YT_ID_RE = re.compile(
    r"(?:youtu\.be/|youtube\.com/(?:shorts/|watch\?v=|embed/))([A-Za-z0-9_-]{11})"
)
CHANNEL_ID_RE = re.compile(r"/channel/(UC[A-Za-z0-9_-]+)")


def log(msg: str) -> None:
    print(f"[youtube] {msg}", file=sys.stderr, flush=True)


def emit(payload: dict[str, Any]) -> None:
    print(json.dumps(payload, ensure_ascii=False), flush=True)


def normalize_handle(value: str | None) -> str:
    raw = (value or "").strip().lower()
    if not raw:
        return ""
    return raw if raw.startswith("@") else f"@{raw}"


def extract_video_id(text: str | None) -> str | None:
    if not text:
        return None
    m = YT_ID_RE.search(text)
    return m.group(1) if m else None


def resolve_profile_dir() -> Path:
    env_dir = os.environ.get("BARKLEY_YT_PROFILE", "").strip()
    path = Path(env_dir).expanduser() if env_dir else DEFAULT_PROFILE_DIR
    path.mkdir(parents=True, exist_ok=True)
    return path


def launch_chrome(playwright: Any, profile_dir: Path, headless: bool) -> BrowserContext:
    args = [
        "--disable-blink-features=AutomationControlled",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-infobars",
    ]
    launch_kwargs: dict[str, Any] = {
        "user_data_dir": str(profile_dir),
        "headless": headless,
        "args": args,
        "ignore_default_args": ["--enable-automation"],
        "viewport": {"width": 1366, "height": 900},
        "locale": "es-CL",
    }
    try:
        return playwright.chromium.launch_persistent_context(channel="chrome", **launch_kwargs)
    except Exception as exc:
        log(f"Aviso: no se pudo iniciar Chrome del sistema ({exc}); usando Chromium de Playwright.")
        return playwright.chromium.launch_persistent_context(**launch_kwargs)


def wait_for_studio_channel(page: Page, timeout_s: int = 30) -> tuple[str | None, str]:
    """Espera a que YouTube Studio cargue y devuelve (channel_id, current_url)."""
    deadline = time.time() + timeout_s
    while time.time() < deadline:
        url = page.url
        if "accounts.google.com" in url:
            return None, url
        m = CHANNEL_ID_RE.search(url)
        if m:
            return m.group(1), url
        try:
            cid = page.evaluate(
                """() => {
                    const cfg = window.ytcfg && typeof window.ytcfg.get === 'function' ? window.ytcfg.get('CHANNEL_ID') : null;
                    if (cfg) return cfg;
                    const m = (location.pathname || '').match(/\\/channel\\/(UC[A-Za-z0-9_-]+)/);
                    return m ? m[1] : null;
                }"""
            )
            if cid:
                return str(cid), url
        except Exception:
            pass
        time.sleep(0.5)
    return None, page.url


def inspect_active_channel(page: Page, channel_id: str) -> dict[str, str]:
    """Lee el nombre y el @handle real del canal activo sin salir de la sesión."""
    nombre = ""
    try:
        name_el = page.locator("ytcp-navigation-drawer #entity-name, #entity-name").first
        if name_el.is_visible(timeout=5000):
            nombre = name_el.inner_text().strip()
    except Exception:
        pass

    handle = ""
    # Consulta ligera de la página pública del canal en una pestaña temporal para leer su @handle canónico.
    probe = page.context.new_page()
    try:
        probe.goto(f"https://www.youtube.com/channel/{channel_id}", wait_until="domcontentloaded", timeout=20000)
        final_url = probe.url
        m = re.search(r"youtube\.com/(@[A-Za-z0-9_.-]+)", final_url)
        if m:
            handle = m.group(1)
        if not handle:
            handle_found = probe.evaluate(
                """() => {
                    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
                    const m1 = canonical.match(/youtube\\.com\\/(@[A-Za-z0-9_.-]+)/);
                    if (m1) return m1[1];
                    const html = document.documentElement.innerHTML;
                    const m2 = html.match(/"canonicalBaseUrl":"\\/(@[A-Za-z0-9_.-]+)"/);
                    return m2 ? m2[1] : '';
                }"""
            )
            if handle_found:
                handle = str(handle_found)
        if not nombre:
            title = probe.title()
            nombre = re.sub(r"\s*-\s*YouTube\s*$", "", title).strip()
    except Exception as exc:
        log(f"Aviso leyendo @handle del canal {channel_id}: {exc}")
    finally:
        try:
            probe.close()
        except Exception:
            pass

    return {
        "channelId": channel_id,
        "nombre": nombre,
        "handle": normalize_handle(handle),
    }


def channel_matches(info: dict[str, str], expected_canal: str) -> bool:
    expected = normalize_handle(expected_canal)
    if not expected:
        return True
    actual_handle = normalize_handle(info.get("handle"))
    if actual_handle and actual_handle == expected:
        return True
    # Si YouTube devolvió nombre pero no handle, comprueba metadato guardado previamente para ese channelId.
    if DEFAULT_META_PATH.exists():
        try:
            cached = json.loads(DEFAULT_META_PATH.read_text(encoding="utf-8"))
            if (
                cached.get("channelId") == info.get("channelId")
                and normalize_handle(cached.get("handle")) == expected
            ):
                return True
        except Exception:
            pass
    return False


def save_channel_meta(info: dict[str, str]) -> None:
    DEFAULT_META_PATH.parent.mkdir(parents=True, exist_ok=True)
    payload = {**info, "verificadoEn": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
    DEFAULT_META_PATH.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def cmd_login(args: argparse.Namespace) -> int:
    profile_dir = resolve_profile_dir()
    expected = normalize_handle(args.canal)
    log(f"Abriendo Google Chrome con perfil persistente en {profile_dir}")
    log(f"Inicia sesión en YouTube Studio y selecciona el canal {expected}. Esperando hasta {args.timeout}s...")

    with sync_playwright() as p:
        ctx = launch_chrome(p, profile_dir, headless=False)
        try:
            page = ctx.pages[0] if ctx.pages else ctx.new_page()
            page.goto(STUDIO_URL, wait_until="domcontentloaded", timeout=60000)

            deadline = time.time() + args.timeout
            channel_id = None
            while time.time() < deadline:
                m = CHANNEL_ID_RE.search(page.url)
                if m and "accounts.google.com" not in page.url:
                    # Esperar a que el dashboard de Studio esté realmente pintado.
                    try:
                        page.locator("ytcp-navigation-drawer, #create-icon").first.wait_for(state="visible", timeout=5000)
                        channel_id = m.group(1)
                        break
                    except Exception:
                        pass
                time.sleep(1.0)

            if not channel_id:
                emit({"ok": False, "motivo": "Tiempo agotado esperando inicio de sesión en YouTube Studio."})
                return EXIT_SESSION_EXPIRED

            info = inspect_active_channel(page, channel_id)
            if expected and info.get("handle") and normalize_handle(info["handle"]) != expected:
                log(
                    f"Canal actual: {info['handle']} ({info['nombre']}). "
                    f"Cambia en Chrome al canal {expected} (avatar arriba a la derecha -> Cambiar de cuenta)..."
                )
                # Dar oportunidad de cambiar de cuenta sin reiniciar
                while time.time() < deadline:
                    m2 = CHANNEL_ID_RE.search(page.url)
                    if m2 and m2.group(1) != channel_id:
                        channel_id = m2.group(1)
                        info = inspect_active_channel(page, channel_id)
                        if channel_matches(info, expected):
                            break
                    time.sleep(2.0)

            save_channel_meta(info)
            matched = channel_matches(info, expected)
            emit(
                {
                    "ok": matched,
                    "channelId": info["channelId"],
                    "nombre": info["nombre"],
                    "handle": info["handle"],
                    "canalEsperado": expected,
                    "perfil": str(profile_dir),
                    "motivo": None if matched else f"El canal activo ({info['handle'] or info['nombre']}) no coincide con {expected}.",
                }
            )
            return 0 if matched else EXIT_WRONG_CHANNEL
        finally:
            ctx.close()


def cmd_verificar(args: argparse.Namespace) -> int:
    profile_dir = resolve_profile_dir()
    expected = normalize_handle(args.canal)
    with sync_playwright() as p:
        ctx = launch_chrome(p, profile_dir, headless=not args.visible)
        try:
            page = ctx.pages[0] if ctx.pages else ctx.new_page()
            page.goto(STUDIO_URL, wait_until="domcontentloaded", timeout=45000)
            channel_id, url = wait_for_studio_channel(page, timeout_s=25)
            if not channel_id:
                emit(
                    {
                        "ok": False,
                        "codigo": "SESSION_EXPIRED",
                        "url": url,
                        "motivo": "No hay sesión activa en YouTube Studio. Ejecuta: npm run youtube:login",
                    }
                )
                return EXIT_SESSION_EXPIRED
            info = inspect_active_channel(page, channel_id)
            matched = channel_matches(info, expected)
            if matched:
                save_channel_meta(info)
            emit(
                {
                    "ok": matched,
                    "codigo": "OK" if matched else "WRONG_CHANNEL",
                    "channelId": info["channelId"],
                    "nombre": info["nombre"],
                    "handle": info["handle"],
                    "canalEsperado": expected,
                    "motivo": None
                    if matched
                    else f"Canal activo {info['handle'] or info['nombre']} distinto de {expected}.",
                }
            )
            return 0 if matched else EXIT_WRONG_CHANNEL
        finally:
            ctx.close()


def clear_and_type_textbox(page: Page, selector: str, value: str) -> None:
    box = page.locator(selector).first
    box.wait_for(state="visible", timeout=20000)
    box.click()
    modifier = "Meta" if sys.platform == "darwin" else "Control"
    page.keyboard.press(f"{modifier}+A")
    page.keyboard.press("Backspace")
    time.sleep(0.2)
    # Usar insert_text para velocidad y fidelidad con acentos/caracteres Unicode.
    page.keyboard.insert_text(value)
    time.sleep(0.3)


def wait_for_video_url(page: Page, timeout_s: int = 45) -> str:
    deadline = time.time() + timeout_s
    while time.time() < deadline:
        try:
            hrefs = page.evaluate(
                """() => Array.from(document.querySelectorAll('a[href*="youtu.be/"], a[href*="youtube.com/shorts/"], a[href*="youtube.com/watch"]'))
                    .map(a => a.getAttribute('href') || a.href || '')
                    .filter(Boolean)"""
            )
            for href in hrefs:
                vid = extract_video_id(href)
                if vid:
                    return f"https://youtu.be/{vid}"
        except Exception:
            pass
        time.sleep(0.8)
    raise RuntimeError("No se pudo leer el enlace youtu.be del video recién subido en YouTube Studio.")


def try_upload_thumbnail(page: Page, miniatura_path: str) -> tuple[bool, str | None]:
    if not miniatura_path or not os.path.isfile(miniatura_path):
        return False, "archivo_no_encontrado"
    try:
        # Asegura que el editor de miniaturas esté en vista
        editor = page.locator("ytcp-video-thumbnail-editor").first
        if editor.count() > 0:
            try:
                editor.scroll_into_view_if_needed(timeout=4000)
            except Exception:
                pass
        file_input = page.locator(
            'ytcp-video-thumbnail-editor input[type="file"], #file-loader[type="file"], input[type="file"][accept*="image"]'
        ).first
        if file_input.count() == 0:
            return False, "selector_miniatura_no_disponible"
        disabled = file_input.is_disabled()
        if disabled:
            return False, "miniatura_bloqueada_por_shorts"
        file_input.set_input_files(miniatura_path)
        time.sleep(2.5)
        return True, None
    except Exception as exc:
        return False, f"miniatura_omitida: {exc}"


def wait_for_upload_finished(page: Page, timeout_s: int = 600) -> None:
    """Espera hasta que finalice la transferencia del archivo a los servidores de YouTube."""
    deadline = time.time() + timeout_s
    last_status = ""
    while time.time() < deadline:
        try:
            status_text = page.evaluate(
                """() => {
                    const labels = Array.from(document.querySelectorAll(
                        'ytcp-video-upload-progress .progress-label, .progress-label.ytcp-video-upload-progress'
                    ));
                    return labels.map(el => (el.textContent || '').trim()).filter(Boolean).join(' | ');
                }"""
            )
            if status_text and status_text != last_status:
                log(f"  progreso: {status_text}")
                last_status = status_text

            low = (status_text or "").lower()
            # Todavía transfiriendo bytes al servidor
            still_uploading = (
                "subiendo" in low
                or "uploading" in low
                or "cargando" in low
            ) and ("100%" not in low) and ("completa" not in low) and ("complete" not in low)

            done_btn = page.locator("#done-button").first
            done_disabled = True
            if done_btn.count() > 0:
                aria_disabled = done_btn.get_attribute("aria-disabled")
                has_disabled_attr = done_btn.get_attribute("disabled") is not None
                done_disabled = (aria_disabled == "true") or has_disabled_attr

            if not still_uploading and not done_disabled:
                return
        except Exception:
            pass
        time.sleep(2.0)
    raise TimeoutError(f"La subida superó {timeout_s}s (último estado: {last_status}).")


def upload_one_video(page: Page, channel_id: str, item: dict[str, Any]) -> dict[str, Any]:
    oa = str(item["oa"])
    tipo = str(item["tipo"])
    archivo = str(item["archivo"])
    miniatura = str(item.get("miniatura") or "")
    titulo = str(item["titulo"]).strip()[:100]
    descripcion = str(item.get("descripcion") or "").strip()[:5000]

    if not os.path.isfile(archivo):
        raise FileNotFoundError(f"No existe el archivo de video: {archivo}")

    log(f"Subiendo {oa} · {tipo} ({Path(archivo).name}) como Oculto...")
    upload_url = f"{STUDIO_URL}/channel/{channel_id}/videos/upload?d=ud"
    page.goto(upload_url, wait_until="domcontentloaded", timeout=45000)
    time.sleep(1.5)

    # Localiza el input de archivo del modal de subida; si no abrió por query param, abre con el botón Crear.
    file_input = page.locator('ytcp-uploads-file-picker input[type="file"], input[type="file"][name="Filedata"]').first
    try:
        file_input.wait_for(state="attached", timeout=10000)
    except PlaywrightTimeoutError:
        create_btn = page.locator("ytcp-button#create-icon, #create-icon").first
        create_btn.wait_for(state="visible", timeout=15000)
        create_btn.click()
        time.sleep(0.6)
        upload_menu = page.locator("tp-yt-paper-item#text-item-0, #text-item-0").first
        upload_menu.wait_for(state="visible", timeout=10000)
        upload_menu.click()
        file_input = page.locator('ytcp-uploads-file-picker input[type="file"], input[type="file"][name="Filedata"]').first
        file_input.wait_for(state="attached", timeout=15000)

    file_input.set_input_files(archivo)

    # Espera al formulario de detalles
    page.locator("#title-textarea #textbox").first.wait_for(state="visible", timeout=60000)
    time.sleep(1.0)

    # 1. Leer URL definitiva del video
    video_url = wait_for_video_url(page, timeout_s=45)
    video_id = extract_video_id(video_url) or ""
    log(f"  enlace asignado por YouTube: {video_url}")

    # 2. Título
    clear_and_type_textbox(page, "#title-textarea #textbox", titulo)

    # 3. Descripción
    if descripcion:
        try:
            clear_and_type_textbox(page, "#description-textarea #textbox", descripcion)
        except Exception as exc:
            log(f"  aviso al escribir descripción: {exc}")

    # 4. Miniatura personalizada
    miniatura_ok, miniatura_aviso = try_upload_thumbnail(page, miniatura)
    if miniatura_ok:
        log("  miniatura personalizada cargada.")
    elif miniatura_aviso:
        log(f"  aviso miniatura ({miniatura_aviso}); continuando con la subida.")

    # 5. Audiencia: No es contenido creado para niños (permite incrustar sin restricciones de YouTube Kids)
    not_kids = page.locator('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]').first
    not_kids.scroll_into_view_if_needed(timeout=10000)
    not_kids.click()
    time.sleep(0.4)

    # 6. Avanzar hasta la pestaña Visibilidad
    unlisted_radio = page.locator('tp-yt-paper-radio-button[name="UNLISTED"]').first
    for _ in range(5):
        if unlisted_radio.is_visible():
            break
        next_btn = page.locator("#next-button").first
        next_btn.wait_for(state="visible", timeout=15000)
        next_btn.click()
        time.sleep(0.8)

    # 7. Marcar explícitamente OCULTO (UNLISTED) y verificar antes de guardar
    unlisted_radio.wait_for(state="visible", timeout=15000)
    unlisted_radio.scroll_into_view_if_needed(timeout=5000)
    unlisted_radio.click()
    time.sleep(0.5)

    aria_checked = unlisted_radio.get_attribute("aria-checked")
    checked_attr = unlisted_radio.get_attribute("checked")
    if aria_checked != "true" and checked_attr is None:
        raise RuntimeError("No se pudo confirmar visibilidad Oculto (UNLISTED). Abortando antes de guardar.")

    # 8. Esperar fin de transferencia y pulsar Guardar
    wait_for_upload_finished(page, timeout_s=600)
    done_btn = page.locator("#done-button").first
    done_btn.wait_for(state="visible", timeout=15000)
    done_btn.click()
    log("  pulsado Guardar (visibilidad Oculto); esperando confirmación de YouTube Studio...")

    # 9. Confirmar que YouTube cerró el asistente o mostró el diálogo de video publicado/guardado
    deadline = time.time() + 90
    saved = False
    while time.time() < deadline:
        share_dialog = page.locator("ytcp-video-share-dialog, ytcp-uploads-still-processing-dialog").first
        if share_dialog.count() > 0 and share_dialog.is_visible():
            saved = True
            try:
                close_btn = share_dialog.locator("#close-button, ytcp-button#close-button").first
                if close_btn.is_visible(timeout=2000):
                    close_btn.click()
            except Exception:
                pass
            break
        uploads_dialog = page.locator("ytcp-uploads-dialog").first
        if uploads_dialog.count() == 0 or not uploads_dialog.is_visible():
            saved = True
            break
        time.sleep(1.0)

    if not saved:
        raise RuntimeError("No se confirmó el cierre del asistente de guardado en YouTube Studio.")

    time.sleep(1.5)
    return {
        "ok": True,
        "oa": oa,
        "tipo": tipo,
        "videoId": video_id,
        "url": video_url,
        "visibilidad": "Oculto",
        "miniaturaSubida": miniatura_ok,
        "miniaturaAviso": miniatura_aviso,
    }


def cmd_subir(args: argparse.Namespace) -> int:
    plan_path = Path(args.plan)
    plan: list[dict[str, Any]] = json.loads(plan_path.read_text(encoding="utf-8"))
    if not plan:
        log("No hay videos pendientes en el plan.")
        return 0

    profile_dir = resolve_profile_dir()
    expected = normalize_handle(args.canal)

    with sync_playwright() as p:
        ctx = launch_chrome(p, profile_dir, headless=not args.visible)
        try:
            page = ctx.pages[0] if ctx.pages else ctx.new_page()
            page.goto(STUDIO_URL, wait_until="domcontentloaded", timeout=45000)
            channel_id, url = wait_for_studio_channel(page, timeout_s=25)
            if not channel_id:
                emit(
                    {
                        "ok": False,
                        "codigo": "SESSION_EXPIRED",
                        "url": url,
                        "motivo": "Sesión vencida en YouTube Studio. Ejecuta: npm run youtube:login",
                    }
                )
                return EXIT_SESSION_EXPIRED

            info = inspect_active_channel(page, channel_id)
            if not args.omitir_verificacion_canal and not channel_matches(info, expected):
                emit(
                    {
                        "ok": False,
                        "codigo": "WRONG_CHANNEL",
                        "channelId": info["channelId"],
                        "nombre": info["nombre"],
                        "handle": info["handle"],
                        "canalEsperado": expected,
                        "motivo": (
                            f"Canal activo ({info['handle'] or info['nombre']}) distinto de {expected}. "
                            "Ejecuta npm run youtube:login y cambia al canal oficial de Barkley."
                        ),
                    }
                )
                return EXIT_WRONG_CHANNEL

            save_channel_meta(info)
            log(f"Canal verificado: {info['handle'] or info['nombre']} ({channel_id}).")

            fallos = 0
            for item in plan:
                try:
                    result = upload_one_video(page, channel_id, item)
                    result["canal"] = info["handle"] or expected
                    emit(result)
                except Exception as exc:
                    fallos += 1
                    emit(
                        {
                            "ok": False,
                            "oa": item.get("oa"),
                            "tipo": item.get("tipo"),
                            "motivo": str(exc),
                        }
                    )
            return 1 if fallos else 0
        finally:
            ctx.close()


def main() -> int:
    parser = argparse.ArgumentParser(description="Automatizador de subida a YouTube Studio (Oculto) para Barkley.")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_login = sub.add_parser("login", help="Iniciar sesión una vez en YouTube Studio (@barkleyonline1).")
    p_login.add_argument("--canal", default=DEFAULT_CANAL)
    p_login.add_argument("--timeout", type=int, default=300)

    p_ver = sub.add_parser("verificar", help="Verificar sesión y canal activo en YouTube Studio.")
    p_ver.add_argument("--canal", default=DEFAULT_CANAL)
    p_ver.add_argument("--visible", action="store_true")

    p_sub = sub.add_parser("subir", help="Subir videos pendientes en modo Oculto.")
    p_sub.add_argument("--plan", required=True)
    p_sub.add_argument("--canal", default=DEFAULT_CANAL)
    p_sub.add_argument("--visible", action="store_true")
    p_sub.add_argument("--omitir-verificacion-canal", action="store_true")

    args = parser.parse_args()
    if args.cmd == "login":
        return cmd_login(args)
    if args.cmd == "verificar":
        return cmd_verificar(args)
    if args.cmd == "subir":
        return cmd_subir(args)
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
