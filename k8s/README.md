# Kubernetes (k8s/)

Deploy on a K8s cluster with MongoDB Atlas or local Mongo (change the secret accordingly).

```bash
kubectl apply -f k8s/secret.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```
