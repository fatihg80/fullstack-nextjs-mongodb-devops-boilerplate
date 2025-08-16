variable "region" { type = string }
variable "bucket_name" { type = string }
variable "ami_id" { type = string }
variable "instance_type" { type = string  default = "t3.micro" }
variable "env" { type = string default = "dev" }
