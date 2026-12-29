---
id: docker
title: Run Docker and Docker Compose on a VM
sidebar_label: Docker and Compose
slug: /use/compute/docker
description: Install Docker and Docker Compose on a Hippius confidential VM, keep images and containers on the VM's encrypted disk, and run a compose file. Tested on Ubuntu 24.04.
---

import Ordered from '@site/src/components/Ordered';

A Hippius VM runs Docker and Docker Compose. Images, containers and volumes stay on the VM's encrypted disk, so they are protected like everything else you store on it. Setup takes three commands.

This guide was tested on the Ubuntu 24.04 image: install, `docker run`, a compose service, and a reboot.

## Why two extra steps

The VM's base system is read-only and checked at every boot, so the processor can attest it. Your own files go to a separate encrypted disk, mounted at `/var/lib/hippius-data`.

Two things follow from this:

<Ordered>
  <li>The usual installer, <code>curl -fsSL https://get.docker.com | sh</code>, stops with <code>Held packages were changed</code>. A few system packages are held on purpose so the attested image stays the same. Install Ubuntu's own Docker packages instead.</li>
  <li>Docker must keep its data on the encrypted disk. With the default location, every container fails to start with <code>failed to mount ... overlay ... invalid argument</code>.</li>
</Ordered>

## Install Docker

Connect to the VM over SSH (see [Virtual machines](/use/virtual-machines)), then run:

```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2
```

Don't use `--allow-change-held-packages` or `apt-mark unhold`: the held packages are part of the attested image.

## Store Docker's data on the encrypted disk

```bash
sudo systemctl stop docker docker.socket containerd
sudo mkdir -p /var/lib/hippius-data/docker /var/lib/hippius-data/containerd /etc/containerd
echo '{"data-root": "/var/lib/hippius-data/docker", "storage-driver": "overlay2", "features": {"containerd-snapshotter": false}}' \
  | sudo tee /etc/docker/daemon.json
containerd config default \
  | sed 's#^root = .*#root = "/var/lib/hippius-data/containerd"#' \
  | sudo tee /etc/containerd/config.toml >/dev/null
sudo systemctl start containerd docker
```

Check it:

```bash
sudo docker info | grep -E 'Storage Driver|Docker Root Dir'
# Storage Driver: overlay2
# Docker Root Dir: /var/lib/hippius-data/docker
sudo docker run --rm hello-world
```

The setting survives a reboot. Containers with a restart policy start again on their own.

To run `docker` without `sudo`, add your user to the `docker` group and log in again: `sudo usermod -aG docker $USER`.

## Run a compose file

```bash
mkdir -p ~/app && cd ~/app
cat > compose.yaml <<'EOF'
services:
  web:
    image: nginx:alpine
    restart: unless-stopped
    ports:
      - "127.0.0.1:8080:80"
EOF
sudo docker compose up -d
curl -s 127.0.0.1:8080 | grep -o 'Welcome to nginx'
```

## Reach your containers from outside

A published container port is not open to the internet on its own. Inbound traffic to a VM goes through its firewall:

- Give the VM a public IPv4 and open the port with a firewall rule, or
- Publish the port on an HTTPS address, with no public IP needed.

Both are explained in [Public IPv4 and firewall](/use/compute/networking).

The example above publishes port 8080 on `127.0.0.1` only, so it is not reachable from outside either way. Publish it as `"8080:80"` first. Anyone with the URL can reach the app, so put your own sign-in in front of anything private. Then, from your own machine, this publishes it on an HTTPS address and prints the `url`:

```bash
hippius compute exposures create VM_ID --port 8080 --yes
hippius compute exposures list VM_ID
hippius compute exposures delete VM_ID EXPOSURE_ID --yes   # take it down
```

## Good to know

- Images and volumes use the VM's disk. Pick a size with room for them: the disk can't grow later, and [a resize](/use/compute/resize) changes only vCPUs and memory.
- [VM backups](/use/compute/vm-backups) copy the whole encrypted disk, Docker data included.
