---
title: Home network
summary: My house runs on a network built the way a small business would build one, with every router, access point and server defined as code.
order: 1
featured: true
highlights:
  - Separate networks for management, servers and guests, with firewall rules between them
  - Three access points joined by an encrypted wireless mesh
  - Monitoring that spots a failing modem, alerts my phone and reboots it
  - A companion Android app for managing devices
stack: [Proxmox, OpenWrt, OpenTofu, Ansible, Python, Kotlin, Prometheus, Grafana]
links:
  - { label: Source on GitHub, url: https://github.com/rob901/home-network }
---

The router is an OpenWrt virtual machine on a small Proxmox server. Three access points cover the house: one is wired, and the other two connect over an encrypted wireless mesh. If something breaks, I can rebuild it from the repo.

```text
Internet
  └─ Modem
      └─ Proxmox host
          ├─ OpenWrt router VM
          ├─ Service VMs
          └─ AP1 (wired)
              └─ mesh: AP2, AP3
```

## Separate networks

Management, servers and guests each get their own network, with firewall rules between them. Guests reach the internet and nothing else. Management is only reachable over Wi-Fi through a dedicated WPA3 admin network. The repo is public, so secrets and private details are kept outside it.

## It watches its own internet line

Prometheus and Grafana track the cable modem's signal, ping times, speed tests and every host. A watchdog checks the modem every two minutes. When a problem lasts, it sends my phone a notification with **Cancel** and **Reboot now** buttons, then reboots the modem if I don't cancel.

## An Android app to run it

Homenet is a companion Android app. It shows what is connected and where, checks Wi-Fi speed, shares the guest network, and can pause or block a device.

## Next

WireGuard for remote access, and smart queue management to keep latency low when the line is busy.
