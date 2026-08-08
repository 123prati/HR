# PeopleHub — HR Portal

A complete HR portal website built with React 18 + Vite + TypeScript on the frontend and Node/Express on the backend. It includes an embedded Azure OpenAI-powered HR assistant chat popup.

## Local Run

1. Install dependencies:
   - `cd backend && npm install`
   - `cd ../frontend && npm install`

2. Start the backend server:
   - `cd backend && npm run dev`

3. Start the frontend app:
   - `cd frontend && npm run dev`

4. Open the frontend URL shown by Vite in your browser.

## Environment Variables

Copy `.env.example` to `backend/.env` or set the values in your shell before starting the backend:

- `AZURE_OPENAI_ENDPOINT`
- `AZURE_OPENAI_API_KEY`
- `AZURE_OPENAI_DEPLOYMENT`

The frontend is configured to proxy `/api/chat` to the backend during local development.

For production, set the same values in Azure App Service application settings.

## Azure OpenAI Setup

1. Create an Azure OpenAI resource in the Azure portal.
2. Create a chat model deployment and note the deployment name.
3. Copy the endpoint URL, the API key, and the deployment name.
4. Set them in `.env` or use App Service application settings.

## Azure Deploy

### Backend: Azure App Service

```bash
az login
az group create --name peoplehub-rg --location eastus
az appservice plan create --name peoplehub-backend-plan --resource-group peoplehub-rg --sku B1 --is-linux
az webapp create --resource-group peoplehub-rg --plan peoplehub-backend-plan --name peoplehub-backend --runtime "NODE|18-lts"
az webapp config appsettings set --resource-group peoplehub-rg --name peoplehub-backend --settings \
  AZURE_OPENAI_ENDPOINT="<your-endpoint>" \
  AZURE_OPENAI_API_KEY="<your-key>" \
  AZURE_OPENAI_DEPLOYMENT="<your-deployment-name>"
```

Build and deploy the backend from the repository root:

```bash
cd backend
npm install
npm run build
cd ..
zip -r backend.zip backend/dist package.json package-lock.json
az webapp deployment source config-zip --resource-group peoplehub-rg --name peoplehub-backend --src backend.zip
```

### Frontend: Azure Static Web Apps

```bash
az login
az group create --name peoplehub-rg --location eastus
az staticwebapp create \
  --name peoplehub-frontend \
  --resource-group peoplehub-rg \
  --source . \
  --location eastus \
  --app-location frontend \
  --output-location dist \
  --branch main \
  --sku Free
```

If you prefer local deploy for the frontend when using Static Web Apps, build first:

```bash
cd frontend
npm install
npm run build
cd ..
```

## Precision

- Exact stack: `React 18 + Vite + TypeScript`, plain CSS modules, Node/Express backend.
- Exact brand colors: `#1f3a5f`, `#2e8b76`, `#f5f7fa`, `#1a1a1a`.
- Exact page count: 4 pages with Dashboard, Leave, Employees, Policies.
- Exact header text: `PeopleHub — HR Portal`.
- Exact chat launcher label: `Ask HR`.
- Exact initial agent message: `Hi, I'm your HR assistant. Ask me about leave, payroll, or policies.`
