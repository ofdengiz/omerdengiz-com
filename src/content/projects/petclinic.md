---
sheet: "03"
order: 3
title: Spring PetClinic CI/CD on AWS EKS
summary: >-
  Jenkins pipelines for nightly, QA, staging and production that build the
  services, push images to ECR and deploy versioned Helm charts on AWS.
context: Nioyatech LLC · Spring PetClinic
stack:
  - Jenkins
  - AWS EKS
  - Helm
  - ECR
  - Rancher
  - Terraform
  - Ansible
  - Maven
  - Docker
  - Selenium
  - Prometheus
  - Grafana
source: https://github.com/ofdengiz/petclinic-microservices-with-db
cells:
  - label: Discipline
    value: CI/CD · Containers
  - label: Services
    value: Spring microservices
  - label: Target
    value: AWS EKS
    accent: true
metrics:
  - value: "4"
    label: Pipelines
    note: nightly · QA · staging · prod
  - value: "2"
    label: Test gates
    note: Maven · Selenium
    accent: true
notes:
  - title: Every release is versioned
    body: >-
      Each run tags its images with the build number, stamps the same number
      into the Helm chart and publishes the chart. What is running in an
      environment can always be traced to one build, and an earlier version
      can be reinstalled by number.
  - title: Rancher for cluster access, not cluster magic
    body: >-
      Rancher provides a consistent management surface across clusters. It is
      deliberately not doing the deployment. That stays in the pipeline, so
      the delivery path is legible from the Jenkinsfile alone.
revisions:
  - >-
    Build once and promote. Each environment currently has its own pipeline
    that builds its own images. Promoting one tested image by digest would
    guarantee that production runs exactly what QA approved.
  - >-
    Move the pipeline to GitHub Actions. Jenkins worked well for this setup,
    but a self-hosted controller is one more piece of infrastructure to patch
    and maintain.
  - >-
    Store the Helm charts as OCI artefacts in ECR instead of a separate S3
    chart repository, so images and charts live in one registry.
---

## What it is

Spring PetClinic decomposed into microservices, with a Jenkins pipeline that
takes a commit through build, test, image publication, and rollout to
Kubernetes on AWS.

The application is based on Spring PetClinic. The work covered the delivery
side end to end, from build and test through deployment and monitoring.

## The pipeline

Maven builds each service and runs its unit tests. Images are tagged with the
build number and pushed to **AWS ECR**, and the Helm chart is versioned and
published to an S3-backed chart repository.

The nightly pipeline builds a disposable kubeadm cluster on EC2 with Terraform
and Ansible and runs the Selenium suite against it. The weekly QA pipeline
deploys to **Amazon EKS**, staging runs on a Rancher-managed cluster, and
production has its own pipeline and namespace. Each one builds the services,
pushes its images and installs the chart version it published (see note 1).

## Observability

Prometheus scrapes the cluster and the services; Grafana carries the
dashboards. The pipeline can report a green build, but a green build that
produces a service failing its readiness probe is not a successful delivery.
Having the metrics in the same place as the rollout closes that gap.
