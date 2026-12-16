#!/usr/bin/env bash
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
[[ "${GITHUB_REPOSITORY:-}" == can-art99/flow && "${GITHUB_REF:-}" == refs/heads/test/native-lumen ]]
[[ "${GITHUB_EVENT_NAME:-}" == push && "${RUNNER_OS:-}" == macOS ]]
internal=true
if [[ "$(cat ios-request.txt)" == "store-1.0" ]]; then
  internal=false
else
  grep -Eq '^testflight-[0-9]+$' ios-request.txt
fi
[[ "${APPLE_TEAM_ID:-}" =~ ^[A-Z0-9]{10}$ ]]
[[ "${ASC_KEY_ID:-}" =~ ^[A-Za-z0-9]{10}$ ]]
[[ "${ASC_ISSUER_ID:-}" =~ ^[a-fA-F0-9-]{36}$ ]]
: "${ASC_PRIVATE_KEY:?Missing private key}" "${RUNNER_TEMP:?Missing temp folder}"
stage="$(mktemp -d "$RUNNER_TEMP/flow.XXXXXXXX")"
trap 'rm -rf "$stage"' EXIT
key="$stage/AuthKey_$ASC_KEY_ID.p8"
printf '%s\n' "$ASC_PRIVATE_KEY" | tr -d '\r' > "$key"
unset ASC_PRIVATE_KEY
openssl pkey -in "$key" -noout
auth=(-allowProvisioningUpdates -authenticationKeyPath "$key" -authenticationKeyID "$ASC_KEY_ID" -authenticationKeyIssuerID "$ASC_ISSUER_ID")
archive="$RUNNER_TEMP/FLOW.xcarchive"
app="$archive/Products/Applications/FLOW.app"
id="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$app/Info.plist")"
[[ "$id" == 'com.canart99.flow' ]] || { echo "Unexpected app identifier"; exit 1; }
build="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleVersion' "$app/Info.plist")"
[[ "$build" == "$GITHUB_RUN_NUMBER.$GITHUB_RUN_ATTEMPT" ]] || { echo "Unexpected build"; exit 1; }
if [[ "$internal" == false ]]; then
  [[ "$(/usr/libexec/PlistBuddy -c 'Print :CFBundleShortVersionString' "$app/Info.plist")" == 1.0 ]]
fi
echo "Exporting Flowy build $build internal only: $internal"
cat > "$stage/export.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
  <key>method</key><string>app-store-connect</string>
  <key>destination</key><string>upload</string>
  <key>teamID</key><string>$APPLE_TEAM_ID</string>
  <key>signingStyle</key><string>automatic</string>
  <key>testFlightInternalTestingOnly</key><$internal/>
  <key>manageAppVersionAndBuildNumber</key><false/>
  <key>uploadSymbols</key><true/>
</dict></plist>
PLIST
plutil -lint "$stage/export.plist"
xcodebuild -exportArchive -archivePath "$archive" -exportPath "$stage/export" \
  -exportOptionsPlist "$stage/export.plist" "${auth[@]}"
