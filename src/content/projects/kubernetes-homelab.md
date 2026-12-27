---
title: Kubernetes home lab
summary: A small Kubernetes cluster that runs on a Windows PC, with monitoring and logging included.
order: 6
stack: [k3s, WSL2, Terraform, Helm, PowerShell]
links:
  - { label: Source on GitHub, url: https://github.com/rob901/kubernetes-homelab }
---

This is a practice cluster for a Windows machine you already own. It runs k3s inside WSL2, and you can reach it over SSH from any computer on the same network.

Terraform installs the cluster services:

- MetalLB and NGINX Ingress for incoming traffic
- cert-manager for certificates
- Prometheus, Grafana and Alertmanager for monitoring
- Loki and Promtail for logs

The README is a step-by-step guide, from a fresh Windows install to a running cluster.
