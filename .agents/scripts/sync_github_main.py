#!/usr/bin/env python3
"""Antigravity SessionStart hook: safely fast-forward sync with GitHub origin/main."""

import json
import os
import subprocess
import sys


def run_git(args, cwd, timeout=6):
    env = os.environ.copy()
    env["GIT_TERMINAL_PROMPT"] = "0"
    return subprocess.run(
        ["git"] + args,
        cwd=cwd,
        env=env,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        timeout=timeout,
    )


def emit_system_message(text):
    payload = {
        "injectSteps": [
            {
                "systemMessage": {
                    "systemMessage": text,
                }
            }
        ]
    }
    sys.stdout.write(json.dumps(payload, ensure_ascii=False))


def resolve_repo_root():
    default_root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
    try:
        raw = sys.stdin.read().strip()
        if raw:
            data = json.loads(raw)
            cwd = data.get("cwd")
            if cwd and os.path.isdir(os.path.join(cwd, ".git")):
                return cwd
            ws = data.get("workspacePaths") or []
            for p in ws:
                if p and os.path.isdir(os.path.join(p, ".git")):
                    return p
    except Exception:
        pass
    return default_root


def main():
    repo_root = resolve_repo_root()
    if not os.path.isdir(os.path.join(repo_root, ".git")):
        sys.stdout.write("{}")
        return

    try:
        br = run_git(["rev-parse", "--abbrev-ref", "HEAD"], repo_root, timeout=4)
        branch = br.stdout.strip()
        if br.returncode != 0 or branch != "main":
            if branch:
                emit_system_message(
                    f"[自動同步提醒] 本機目前位於分支 `{branch}`（非 main），未自動拉取 origin/main。"
                )
            else:
                sys.stdout.write("{}")
            return

        fetch = run_git(["fetch", "origin", "main"], repo_root, timeout=7)
        if fetch.returncode != 0:
            err_line = (fetch.stderr or "").strip().splitlines()
            short_err = err_line[-1] if err_line else "連線失敗或逾時"
            emit_system_message(
                f"[自動同步提醒] 對話啟動時無法連線 GitHub 取得 origin/main（{short_err}）。修改程式前請先確認網路並同步最新版本。"
            )
            return

        counts = run_git(
            ["rev-list", "--left-right", "--count", "HEAD...origin/main"],
            repo_root,
            timeout=4,
        )
        if counts.returncode != 0:
            sys.stdout.write("{}")
            return

        parts = counts.stdout.strip().split()
        ahead = int(parts[0]) if len(parts) >= 1 else 0
        behind = int(parts[1]) if len(parts) >= 2 else 0

        if behind == 0:
            sys.stdout.write("{}")
            return

        status = run_git(["status", "--porcelain"], repo_root, timeout=4)
        is_dirty = bool(status.stdout.strip())

        if not is_dirty and ahead == 0:
            old_sha = run_git(["rev-parse", "--short", "HEAD"], repo_root, timeout=4).stdout.strip()
            pull = run_git(["pull", "--ff-only", "origin", "main"], repo_root, timeout=7)
            if pull.returncode == 0:
                new_sha = run_git(["rev-parse", "--short", "HEAD"], repo_root, timeout=4).stdout.strip()
                emit_system_message(
                    f"[自動同步完成] 對話啟動時已自動從 GitHub origin/main 快進同步 {behind} 筆提交（{old_sha}..{new_sha}），本機目前為最新版本。"
                )
            else:
                emit_system_message(
                    f"[自動同步提醒] GitHub origin/main 領先本機 {behind} 筆提交，但自動快進失敗。修改程式前請先手動檢查並同步。"
                )
        else:
            reasons = []
            if is_dirty:
                reasons.append("本機有未提交變更")
            if ahead > 0:
                reasons.append(f"本機領先遠端 {ahead} 筆提交")
            reason_str = "且".join(reasons)
            emit_system_message(
                f"[自動同步警示] GitHub origin/main 有 {behind} 筆較新提交，但因{reason_str}，未自動合併以避免覆蓋資料。修改程式前請務必先向使用者說明並安全同步。"
            )
    except subprocess.TimeoutExpired:
        emit_system_message(
            "[自動同步提醒] 對話啟動時連線 GitHub 逾時，尚未完成 origin/main 同步；修改程式前請先確認並同步最新版本。"
        )
    except Exception:
        sys.stdout.write("{}")


if __name__ == "__main__":
    main()
