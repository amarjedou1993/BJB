#!/usr/bin/env bash
# Regenerates src/components/v13/gen from the v13 boards in design/v13.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 tools/make-client-live.py >/dev/null
python3 tools/make-signin-live.py >/dev/null
python3 tools/make-contact-live.py >/dev/null
python3 tools/make-careers-live.py >/dev/null
python3 tools/make-admin-live.py >/dev/null
python3 tools/make-mobile-admin-live.py >/dev/null
python3 tools/fix-process.py
python3 tools/fix-public.py
python3 tools/fix-case.py
out=src/components/v13/gen
for f in StartLive SignInLive ClientLive Main Services Packages HowWeWork About ContactLive CareersLive Privacy Terms NotFound WorkIndex ClientSpace AI CaseStudy Client Admin AdminLive AdminStates SignIn StartProject; do
  k=$(echo $f | sed -E 's/([a-z])([A-Z])/\1-\2/g' | tr A-Z a-z)
  extra=""; case $f in CaseStudy|StartProject|StartLive|SignInLive) extra="--rtl-root";; Services|Packages|HowWeWork|About|ContactLive|CareersLive|Privacy|Terms|NotFound|WorkIndex|ClientSpace) extra="--phone";; esac
  python3 tools/dc2jsx.py design/v13/$f.dc.html $out/$k.tsx $extra
done
for f in MobileHome MobileAI MobileCase MobileClient MobileClientLive MobileAdmin MobileAdminLive; do
  k=$(echo $f | sed -E 's/([a-z])([A-Z])/\1-\2/g' | tr A-Z a-z)
  extra=""; case $f in MobileClient|MobileAdmin) ;; *) extra="";; esac
  python3 tools/dc2jsx.py design/v13/$f.dc.html $out/$k.tsx --idp m- $extra
done
