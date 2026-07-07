# DNS для teurus.online (reg.ru)

Текущее состояние (проверено локально):

| Имя | Сейчас | Нужно |
|-----|--------|-------|
| `obsidian-sync` | `158.160.43.33` | без изменений |
| `@` (apex) | `95.163.244.138` | **`158.160.43.33`** |
| `www` | `95.163.244.138` | **`158.160.43.33`** |

## Шаги в reg.ru

1. Домены → `teurus.online` → DNS-серверы и зона
2. Изменить A-записи `@` и `www` на `158.160.43.33`
3. Подождать 5–30 минут, проверить:

```powershell
nslookup teurus.online
nslookup www.teurus.online
```

Оба должны вернуть `158.160.43.33`.

После обновления DNS — деплой и настройка Caddy:

```powershell
cd C:\Games\teurus-site
.\deploy.ps1
ssh -i $env:USERPROFILE\.ssh\obsidian-sync teurus@158.160.43.33 'bash ~/teurus-site/setup-caddy.sh'
```
