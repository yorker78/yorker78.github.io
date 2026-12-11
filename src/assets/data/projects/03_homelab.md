---
name: 'Homelab'
subtitle: 'Self-Hosted Services and Kubernetes on One Proxmox Host'
highlight: 'About 15 self-hosted services on one Proxmox host'
skills: [Proxmox, Kubernetes, Talos, Terraform, Forgejo, Prometheus, Grafana, PostgreSQL, Linux, Claude Code]
context: 'Personal Project'
timeFrame: 'Ongoing'
dates: 'Oct 2026 - Ongoing'
teamSize: 'Solo Project'
role: 'Infrastructure Engineer'
thumbnail: '/assets/img/homelab_thumb.svg'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/talos-homelab'
---

A self-hosted lab where an AI agent works on real infrastructure through pull requests: Claude proposes changes from its own scoped accounts, and only I can merge them. It all runs on a single Minisforum MS-01 with Proxmox, hosting about 15 self-hosted services, my smart home, and a three-node Talos Kubernetes cluster built with Terraform. Nothing is exposed to the internet, and I reach it remotely over WireGuard.

## Project Overview

![Homelab map: the internet reaches a UDM Pro gateway and the UniFi network of switches and access points, which connects the MacBook, the RTX 3090 desktop, a planned Mac Mini, and the MS-01. The MS-01 runs Proxmox with 4 VMs and 15 LXC containers, backed up to a USB SSD](/assets/img/homelab_map.svg)

This homelab serves two purposes: to reduce my online subscription count and to give me a personal playground to gain experience with infrastructure management without having to pay enterprise cloud prices. Currently, every service is hosted in an LXC container with the exceptions of Home Assistant and the three-node Talos cluster which are all virtual machines. In addition to the MS-01, there is some LLM infrastructure through repurposed personal machines, my Windows 11 desktop with an RTX 3090 running llama-server, and soon my M4 Pro Mac Mini. The monitoring stack also covers the desktop.

## Problem Statement

![The Homepage dashboard with status tiles for the infrastructure, home, Kubernetes, and AI services](/assets/img/homelab_homepage.webp)

I prefer to self-host wherever that's reasonable. I made two exceptions: email, because deliverability is too tedious to manage, and password management, because I'd rather pay someone else to carry that liability than host my own system via something like VaultWarden.

The other constraint was agent governance. I wanted Claude to be able to make real changes to my infrastructure through its own accounts, with those changes going through pull requests that only I can merge.

## Process & Solution

![Flow diagram: Claude, using its own account and scoped token, opens a branch and pull request in Forgejo, automated checks run, and I review and merge. Merging runs terraform apply on the self-hosted runner for the Proxmox VMs and Talos cluster, and Home Assistant's Git pull add-on picks up main every 5 minutes|220](/assets/img/homelab_flow.svg)

The Kubernetes cluster and Home Assistant config are both managed through Forgejo, my self-hosted git server, with a self-hosted runner. For the cluster, Terraform creates the VMs on Proxmox and bootstraps Talos. Every pull request runs `terraform plan` and merging to main runs the apply, with state and cluster credentials kept on the runner and out of git. For Home Assistant, every pull request has to pass a config check before it can merge, and the merged config gets pulled onto the live system.

Claude has its own accounts with scoped tokens. It can commit to a branch and open a pull request, but main is protected and only I can merge, so changes it makes through the repos to the cluster or the smart home go through my review. That part is enforced by Forgejo, but the rest is still a working agreement: Claude runs on my laptop, which has admin access to the cluster, and tightening that is on my list.

For monitoring, Prometheus and Grafana track the LLM server, GPU, and desktop, while Uptime Kuma watches the services and sends alerts to my phone through a self-hosted ntfy server. Proxmox backs up every VM and container nightly to a separate USB SSD.

The network runs on UniFi hardware, and a Caddy reverse proxy with its own certificate authority gives every web service an HTTPS hostname on the local network. A shared PostgreSQL server gives each project its own database and role.

## Results

![Grafana dashboard for the RTX 3090, sitting idle, with gauges for utilization, power, fan, temperature, clocks, and memory](/assets/img/homelab_grafana.webp)

The lab runs 15 LXC containers and 4 VMs on the one machine, and 15 uptime monitors report to my phone. Adding a new service has become routine: a container, a DNS name, a proxy entry, a dashboard tile, and an uptime monitor.

Claude co-authored 14 of the 15 commits across the Talos and Home Assistant repos, not counting merges, through 11 pull requests that I merged. My review questions mostly happen in chat with Claude rather than as PR comments, so any changes that come from them show up as extra commits with no review thread behind them. It only got its own Forgejo account partway through, so most of them show my account with Claude as co-author. The Home Assistant repo is private, and the Talos repo is the public one linked here.

I haven't cancelled any subscriptions yet. The services that would replace them are either not running yet, like Immich and Plex, or I'm not using them well enough to switch, like Actual Budget. What emerged instead is a way to manage my household that I didn't have before: Homebox tracks inventory, Paperless-ngx holds receipts, and Karakeep saves the job posts from my job search.

## What Could Be Improved

Storage is the biggest gap, followed by redundancy. Backups are still only on-site, so an offsite copy is the more important storage gap to solve. Additionally, multiple services I would like to host to create my own "cloud" storage like Immich, Plex, or Music Assistant, require some kind of NAS / NFS and don't fit into the single NVMe drive on the MS-01. Adding more Proxmox nodes would remove that single point of failure.

The Kubernetes cluster is built but only runs its own system pods so far, with every service still in LXC. The next steps there are Flux for GitOps, MetalLB for load balancing, and local-path storage.
