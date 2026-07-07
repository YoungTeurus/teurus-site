$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

Push-Location $ProjectRoot

$status = git status --porcelain
if ($status) {
  git add -A
  git commit -m "Update site"
}

git push

Pop-Location
Write-Host "Pushed. On VM run: cd ~/teurus-site && ./update-vm.sh"
