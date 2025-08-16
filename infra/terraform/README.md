# Terraform (infra/terraform)

Creates:
- S3 bucket for artifacts
- EC2 instance (for Ansible provisioning)

## Usage
```bash
cd infra/terraform
terraform init
terraform plan -var-file=example.tfvars
terraform apply -var-file=example.tfvars
```
