# Fullstack Next.js + MongoDB DevOps Boilerplate (Atlas & Local)

This monorepo applies **all DevOps tooling** to a single Next.js + MongoDB app:
- App: Next.js + Mongo (API `/api/health`)
- Containerization: Dockerfile + docker-compose
- CI: GitHub Actions (build/test/docker)
- IaC: Terraform (EC2 + S3)
- Provisioning: Ansible (install Docker & run image on EC2)
- Orchestration: Kubernetes (Deployment/Service/Ingress)
- Monitoring: Prometheus + Grafana

---

## MongoDB: Atlas vs Local (How to choose)
- **MongoDB Atlas (recommended for cloud)**: Use a connection string like
  `mongodb+srv://USER:PASS@CLUSTER.mongodb.net/DB?retryWrites=true&w=majority&appName=APP`
  - Pros: managed backups, scaling, security, easy cloud access.
- **Local Mongo container (for local dev)**: via `docker-compose` service `mongo`.

> The app reads `MONGODB_URI` from environment variables. You can point it to Atlas or to the local container.

---

## Quickstart (Local Dev)
1. Copy `app/.env.example` to `app/.env` and set **ONE** of:
   - `MONGODB_URI=mongodb://mongo:27017/nextapp` (local docker)
   - or your **Atlas** connection string.
2. Start locally:
```bash
docker compose up -d --build
# open http://localhost:3000
# health: GET /api/health
```

---

## CI/CD (GitHub Actions)
- Workflow: `.github/workflows/ci.yml`
- On push/PR: install → build → docker build
- Optional: push image to GHCR (add secret `CR_PAT`).

---

## AWS Provisioning (Terraform)
1. Go to `infra/terraform/`, customize `example.tfvars`.
2. Run:
```bash
terraform init
terraform plan -var-file=example.tfvars
terraform apply -var-file=example.tfvars
```
3. Output EC2 public IP for Ansible.

---

## Server Provisioning (Ansible)
1. Update `deploy/ansible/inventory` with your EC2 public IP.
2. In `deploy/ansible/site.yml`, set `app_image` and `mongodb_uri`:
   - Use **Atlas** string for cloud deployments.
3. Run:
```bash
cd deploy/ansible
ansible-playbook -i inventory site.yml
```
4. Access the app on `http://EC2_PUBLIC_IP/`.

---

## Kubernetes Deployment
1. Set your container image in `k8s/deployment.yaml`.
2. Choose your Mongo source:
   - For **Atlas**: update `k8s/secret.yaml` with Atlas URI.
   - For **local K8s Mongo**: change the secret to your in-cluster Mongo service.
3. Apply:
```bash
kubectl apply -f k8s/secret.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```
4. If using local Ingress, map `next.local` in `/etc/hosts` to your ingress controller.

---

## Monitoring (Prometheus + Grafana)
```bash
cd monitoring
docker compose up -d
# Prometheus: http://localhost:9090
# Grafana:    http://localhost:3001  (admin/admin)
```
> Add exporters/dashboards to monitor the app container & EC2 node.

---

## Project Layout
```
.
├─ app/                    # Next.js app + MongoDB client
├─ .github/workflows/ci.yml
├─ Dockerfile
├─ docker-compose.yml
├─ infra/terraform/        # EC2 + S3
├─ deploy/ansible/         # Install Docker + run app image (Atlas URI supported)
├─ k8s/                    # K8s manifests + secret for Mongo URI
└─ monitoring/             # Prometheus/Grafana
```

## Security Notes
- Never commit real credentials.
- Use GitHub Encrypted Secrets for CI/CD.
- Use K8s Secrets for sensitive config.
