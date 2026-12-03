# Shane Hooker Music

This personal GitHub Pages repository includes the **The Kindness Coos** prototype at [`/christmas-coo/`](christmas-coo/).

The current release is a static, mobile-first demo. It uses local mock data only: no real payments, claims, donations, accounts, or backend calls are enabled.

## Local preview

From the repository root in the VS Code terminal:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000/christmas-coo/>.

See [`christmas-coo/docs/ARCHITECTURE.md`](christmas-coo/docs/ARCHITECTURE.md) and [`christmas-coo/docs/ROADMAP.md`](christmas-coo/docs/ROADMAP.md) for the implementation plan and security boundaries.
