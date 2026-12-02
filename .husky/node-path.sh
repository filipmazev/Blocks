# IMPORTANT: GUI git clients (GitHub Desktop, Tower, IDE integrations) start hooks with a minimal PATH that excludes a
# version-managed Node installation, so `npm` would be missing. Resolve a supported Node before the hook body runs.
if ! command -v npm >/dev/null 2>&1; then
    for candidate in \
        "${NVM_DIR:-$HOME/.nvm}/versions/node/v24.22.1/bin" \
        "$HOME"/.nvm/versions/node/*/bin \
        "$HOME/.volta/bin" \
        "$HOME/.asdf/shims" \
        /opt/homebrew/bin \
        /usr/local/bin; do
        [ -x "$candidate/npm" ] && [ -x "$candidate/node" ] || continue

        major=$("$candidate/node" -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)

        if [ "${major:-0}" -ge 22 ] 2>/dev/null; then
            PATH="$candidate:$PATH"
            export PATH
            break
        fi
    done
fi

if ! command -v npm >/dev/null 2>&1; then
    echo "husky - npm was not found; install Node 24 or add its bin directory to PATH" >&2
    exit 127
fi
