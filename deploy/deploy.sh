#!/usr/bin/env bash
# 把 LSC PRO 官网构建产物部署到 VPS，由 infra_nginx 直接托管静态文件。
#
#   bash deploy/deploy.sh --dry-run   # 只构建 + 报告将要上传的内容，不碰 VPS
#   bash deploy/deploy.sh --vhost     # 安装/更新 nginx vhost 并 reload（首次部署要跑一次）
#   bash deploy/deploy.sh             # 构建 + 上传 + 冒烟测试
#
# 用 tar over ssh 而不是 rsync：Windows 的 Git Bash 不带 rsync。
# 上传到 <dir>.new 再整目录替换，避免半截状态被访客看到；旧版本留在 <dir>.old 可回滚。

set -euo pipefail

SSH_HOST="${SSH_HOST:-ai-billing-hub-prod}"     # ~/.ssh/config 里的 Host
DOMAIN="mcinter.acuventech.com"
REMOTE_DIR="/srv/sites/$DOMAIN"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SITE="$ROOT/site"

MODE="${1:-deploy}"

echo "== 构建 =="
(cd "$SITE" && npm run build)
FILES=$(find "$SITE/dist" -type f | wc -l)
SIZE=$(du -sh "$SITE/dist" | cut -f1)
echo "   dist: $FILES 个文件, $SIZE"

if [[ "$MODE" == "--dry-run" ]]; then
  echo "== DRY RUN =="
  echo "   将上传到 $SSH_HOST:$REMOTE_DIR"
  ssh "$SSH_HOST" "ls -la $REMOTE_DIR 2>/dev/null | head -5 || echo '   目标目录还不存在（首次部署）'"
  echo "   vhost: $(basename "$ROOT/deploy/$DOMAIN.conf")  →  /srv/infra/nginx/conf.d/"
  ssh "$SSH_HOST" "test -f /srv/infra/nginx/conf.d/$DOMAIN.conf && echo '   线上已有同名 vhost（会被覆盖）' || echo '   线上还没有这个 vhost'"
  exit 0
fi

if [[ "$MODE" == "--vhost" ]]; then
  echo "== 安装 nginx vhost =="
  scp "$ROOT/deploy/$DOMAIN.conf" "$SSH_HOST:/tmp/$DOMAIN.conf"
  ssh "$SSH_HOST" "sudo mv /tmp/$DOMAIN.conf /srv/infra/nginx/conf.d/$DOMAIN.conf \
    && sudo docker exec infra_nginx nginx -t \
    && sudo docker exec infra_nginx nginx -s reload \
    && echo '   vhost 已生效'"
fi

echo "== 上传 =="
tar czf - -C "$SITE/dist" . | ssh "$SSH_HOST" "
  set -e
  rm -rf $REMOTE_DIR.new && mkdir -p $REMOTE_DIR.new
  tar xzf - -C $REMOTE_DIR.new
  rm -rf $REMOTE_DIR.old
  [ -d $REMOTE_DIR ] && mv $REMOTE_DIR $REMOTE_DIR.old || true
  mv $REMOTE_DIR.new $REMOTE_DIR
  chmod -R a+rX $REMOTE_DIR
  echo '   上传完成：' \$(find $REMOTE_DIR -type f | wc -l) '个文件'
"

echo "== 冒烟测试 =="
for path in / /en/ /zh/ /en/products/ /zh/products/tl-221/ /sitemap-index.xml; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "https://$DOMAIN${path}" || echo ERR)
  printf '   %-28s %s\n' "$path" "$code"
done
