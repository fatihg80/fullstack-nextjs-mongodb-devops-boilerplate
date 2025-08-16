terraform {
  required_version = ">= 1.5.0"
  required_providers { aws = { source = "hashicorp/aws", version = "~> 5.0" } }
}

provider "aws" { region = var.region }

resource "aws_s3_bucket" "artifacts" { bucket = var.bucket_name }

resource "aws_instance" "app" {
  ami           = var.ami_id
  instance_type = var.instance_type
  tags = { Name = "nextjs-mongo-ec2", Env = var.env }
}
