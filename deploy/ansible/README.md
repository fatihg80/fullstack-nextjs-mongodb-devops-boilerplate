# Ansible (deploy/ansible)

Provisions the EC2 for the app:
- Installs Docker
- Runs the app container with `MONGODB_URI` (Atlas recommended for cloud)

## Usage
```bash
cd deploy/ansible
ansible-playbook -i inventory site.yml
```
