# teurus.online — сайт-визитка

Статичная визитка: космический фон со звёздами, bouncing DVD и полосатый TEURUS.

## Локальная разработка

```powershell
cd C:\Games\teurus-site\html
python -m http.server 5500
```

Открыть http://localhost:5500

## Деплой через GitHub

### Первый раз на VM

```bash
cd ~
git clone https://github.com/YoungTeurus/teurus-site.git
cd teurus-site
chmod +x update-vm.sh setup-caddy.sh
./update-vm.sh
./setup-caddy.sh
```

### Обновление сайта

На Windows после правок:

```powershell
cd C:\Games\teurus-site
.\deploy.ps1
```

На VM:

```bash
cd ~/teurus-site && ./update-vm.sh
```

Или одной строкой с Windows (если SSH доступен):

```powershell
ssh -i $env:USERPROFILE\.ssh\obsidian-sync teurus@158.160.43.33 'cd ~/teurus-site && ./update-vm.sh'
```

HTTPS — через Caddy в `~/obsidian-livesync` (блок `teurus.online` → `host.docker.internal:8080`).

## Структура

- `html/` — статика для nginx
- `nginx/` — конфиг nginx
- `docker-compose.yml` — отдельный стек на VM (порт 8080, снаружи закрыт security group)
- `update-vm.sh` — `git pull` + `docker compose up -d` на сервере
