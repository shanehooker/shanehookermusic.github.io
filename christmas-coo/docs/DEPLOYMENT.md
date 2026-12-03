# Local preview and deployment notes

## Local preview

From the repository root:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/christmas-coo/`. Query-string coo links can be tested at `http://localhost:8000/christmas-coo/coo.html?id=COO001`.

If Python is unavailable, use any local static server available in VS Code. Opening the HTML directly may work for basic pages but a local server is preferred for realistic routing behavior.

## Production checklist

Do not publish the prototype as a production financial application. Before deployment, review the architecture and security documents, implement and test the backend, configure a private production workbook, verify administrator authentication, and confirm that all real-money features remain disabled until approved.

No production deployment, Git push, DNS modification, secret creation, or external account permission change was performed for this prototype.
