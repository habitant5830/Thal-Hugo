+++
title = "openSUSE: A Practical Guide"
date = 2026-12-02
categories = ["Linux & Systems"]
tags = ["REVIEW"]
aliases = ["/posts/opensuse.html"]
+++

openSUSE is a Linux distribution family with two main editions: **Leap** (fixed release, tracks SUSE Linux Enterprise) and **Tumbleweed** (rolling release, gated by openQA automated testing). Both use RPM packages, the `zypper` package manager, and Btrfs with Snapper snapshots by default.

| Trait          | Leap 16                           | Tumbleweed                         |
| -------------- | --------------------------------- | ---------------------------------- |
| Release model  | Fixed, annual minor releases      | Rolling snapshots                  |
| Kernel         | 6.12 LTS                          | 7.2 (current)                      |
| Update command | `zypper update`                   | `zypper dup`                       |
| Support window | 24 months per minor release       | Continuous while updating          |
| CPU baseline   | x86-64-v2 (SSE4.2 required)       | x86-64-v1 (wider compatibility)    |
| Stability gate | SLE QA + openQA                   | openQA (staging projects)          |
| Best for       | Servers, predictable workstations | Desktops, new hardware, developers |

## Installation

Two installer options exist:

- **YaST (legacy)** — the traditional text/Qt installer. Still available on standard live ISOs. Being phased out.
- **Agama** — the new web-based installer (latest: v25). Runs in a local browser. Supports storage, network, bootloader selection (GRUB2, systemd-boot, GRUB2-BLS), LVM, NTP, and unattended JSON-based profiles. Use the Agama live ISO to access it.

Netinstall requires a 4 GB USB and an internet connection. Expect 30–90 minutes depending on mirror speed and connection.

## Post-Install Tools

Three tools replace the old YaST monolith:

| Tool        | Role                                                                 | Access                     |
| ----------- | -------------------------------------------------------------------- | -------------------------- |
| **Myrlyn**  | Graphical package manager (install, remove, update, repo management) | Desktop app (Qt6)          |
| **Agama**   | System installer (replaces YaST installer)                           | Web UI on local machine    |
| **Cockpit** | System administration (services, storage, users, logs, network)      | Web UI at `localhost:9090` |

`zypper` remains the CLI package manager. Myrlyn uses the same `libzypp` backend, so anything done in Myrlyn is equivalent to a zypper command.

## GPU Drivers

### AMD

The `amdgpu` kernel driver and Mesa userspace drivers (`radeon` for legacy, `radeonsi` + `RADV` for modern) are in the official repos. Nothing extra to install on a fresh system — they load automatically.

sudo zypper install Mesa Mesa-dri Mesa-vulkan-drivers

For 32-bit compatibility (Steam):

sudo zypper install lib32-Mesa-dri lib32-Mesa-vulkan-drivers

### Intel

The `i915` / `xe` kernel drivers and Mesa (`iris` / `anv`) are in the official repos. Load automatically.

sudo zypper install Mesa Mesa-dri Mesa-vulkan-drivers intel-media-driver

`intel-media-driver` provides VAAPI hardware video decode/encode.

### NVIDIA

Requires the NVIDIA repo. The open driver (G06/G07) is the default recommendation for Turing (RTX 20) and newer.

sudo zypper install openSUSE-repos-Tumbleweed-NVIDIA
sudo zypper install-new-recommends

For Leap:

sudo zypper install openSUSE-repos-Leap-NVIDIA
sudo zypper install-new-recommends

On Tumbleweed, lock the driver to prevent conflicts during kernel updates:

sudo zypper addlock nvidia-open-driver-G06-signed-kmp-meta

## Debloating

A default KDE install ships with pre-installed applications via **patterns**. To remove them cleanly:

### Remove individual apps

\# Dry run first to see what will be removed
sudo zypper rm --dry-run --clean-deps <package-name>

# Actual removal

sudo zypper rm --clean-deps <package-name>

### Remove an entire pattern (e.g. games)

sudo zypper rm --dry-run --clean-deps -t pattern kde_games
sudo zypper rm --clean-deps -t pattern kde_games

### Prevent re-installation on update

Tumbleweed's `zypper dup` can re-add removed packages if they are part of a pattern. Lock them:

sudo zypper addlock <package-name>
sudo zypper addlock -t pattern kde_games

View all locks:

zypper al

### Remove Flatpak

sudo zypper rm --clean-deps flatpak
sudo zypper addlock flatpak

### Remove orphaned packages

zypper packages --unneeded

# Review the list, then:

sudo zypper rm --clean-deps <package1> <package2> ...

### Remove YaST (optional)

sudo zypper rm --clean-deps yast2 yast2-\*
sudo zypper addlock yast2

YaST is no longer actively developed. Myrlyn, Agama, and Cockpit cover its former functions. Removing it is safe but not required.

## Updates

### Tumbleweed

sudo zypper dup

Updates the entire distribution as a single transaction. Packages may be added, removed, or replaced. Snapper creates a pre-update snapshot automatically (if enabled).

### Leap

sudo zypper update

Installs available patches within the current release. Major version upgrades (16.0 → 16.1) use `zypper patch` or the migration tool.

### Rollback (Tumbleweed with Snapper)

sudo snapper list
sudo snapper rollback -1

Reboots into the previous snapshot. Use if a `zypper dup` breaks something.

## Advantages

- **openQA** — automated testing gates every Tumbleweed snapshot. No other rolling distro has an equivalent.
- **Snapper** — Btrfs snapshots with one-command rollback. Available on both editions.
- **Enterprise lineage** — Leap shares source and binaries with SLES. Tumbleweed is the upstream for both.
- **Hardware support** — Tumbleweed's x86-64-v1 baseline runs on older CPUs that Leap 16 (x86-64-v2) cannot.
- **Desktop quality** — KDE Plasma, GNOME, and XFCE are all maintained in official repos with current versions.
- **SELinux** — available on both editions (default on new Leap 16 installs).

## Disadvantages

- **zypper speed** — noticeably slower than apt, dnf, or pacman for both resolution and download. No official fix in progress.
- **NVIDIA + Tumbleweed** — kernel updates can break the proprietary driver if the kmp module lags. Requires locking and occasional manual intervention.
- **Leap 16 CPU requirement** — x86-64-v2 means no pre-2010 CPUs. Tumbleweed still supports x86-64-v1.
- **Tooling transition** — YaST is being replaced by three separate tools (Myrlyn, Agama, Cockpit). The transition is ongoing; documentation and muscle memory lag behind.
- **Smaller community** — fewer tutorials, forum answers, and third-party guides compared to Ubuntu, Fedora, or Arch.
- **RAM floor** — Tumbleweed requires ~384 MB minimum vs ~256 MB for Leap. Negligible on modern hardware but relevant for small VMs.

## Which One to Pick

- **Tumbleweed** — if you want current software, new hardware support, and don't mind running `zypper dup` regularly.
- **Leap** — if you want a fixed, predictable base with 24 months of support per release, or you're running a server.
