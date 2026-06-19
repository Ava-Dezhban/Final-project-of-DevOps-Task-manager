# DevOps Bootcamp Final Project

This project demonstrates the deployment of a Task Manager application on a Kubernetes cluster built with Kubespray.

## Infrastructure

* Kubernetes cluster with 3 virtual machines
* Offline registry mirrors using Nexus
* Helm and Helmfile for platform management
* ArgoCD for GitOps-based deployment

## CI/CD

* GitLab CI for build automation
* Docker images stored in Nexus
* Automatic synchronization with ArgoCD

## Observability

* VictoriaMetrics for metrics collection
* Loki and Grafana Alloy for log aggregation
* Grafana dashboards for monitoring

## Application

* Local validation with Docker Compose
* Kubernetes manifests for frontend and backend services
* Horizontal and vertical autoscaling support

## Load Testing

* Grafana k6 for performance and stress testing

