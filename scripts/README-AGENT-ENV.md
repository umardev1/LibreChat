# Agent / Claude env check

If agent chats don’t produce a response, confirm the API container has `ANTHROPIC_API_KEY`:

```bash
docker compose exec api node -e "require('dotenv').config(); console.log('ANTHROPIC_API_KEY:', process.env.ANTHROPIC_API_KEY ? 'SET' : 'MISSING');"
```

- **SET** – Key is present; if responses still fail, check API logs (`docker compose logs api`) and that the key is valid at [Anthropic](https://console.anthropic.com/).
- **MISSING** – Ensure `docker-compose.yml` has `env_file: - .env` under the `api` service and restart: `docker compose down && docker compose up -d`.

You can also run the script (if present in the container):

```bash
docker compose exec api node scripts/check-api-env.js
```
