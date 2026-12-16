+++
title = "Debian Post Install Guide for Modern Hardware"
date = 2026-12-11
categories = ["Linux & Systems"]
tags = ["DEBIAN"]
aliases = ["/posts/debian-installation.html"]
+++

Debian is a well-known rock-solid Linux distribution. Because of its stability over many rolling and semi-rolling linux distributions, many LTS-based Linux distributions like Ubuntu, Tails, Kali Linux, etc. chose Debian as a base.

Even though Debian is much more mature and stable, by default it is designed for older hardware-based systems and doesn't give a good performance on modern hardware out of the box.

I would like to give you some advice on how to make Debian excellently supported enough to daily drive on your modern laptop or desktop systems. Let's dive in.

## Enable Sudo Access

The first thing to do is enable sudo access for the user currently logged in if you didn't do it while in the installation process.

Open the terminal and log in as root:

```
su -
```

Add the username to the sudo group:

```
usermod -aG sudo <-username->
```

Log out, then log back in or just perform a reboot.

## Modernize APT Sources

If you installed from the netinst ISO, your sources are likely in the legacy one-line format in `/etc/apt/sources.list`. Debian 13 uses the deb822 format (multi-line `.sources` files under `/etc/apt/sources.list.d/`). You can convert everything in one shot:

```
sudo apt modernize-sources
```

This rewrites your legacy entries into `/etc/apt/sources.list.d/debian.sources` in the modern format. After this step, you'll edit that file going forward.

## Configure Repositories

Open the sources file that was just created:

```
sudo nano /etc/apt/sources.list.d/debian.sources
```

Make sure the `Components` line includes `non-free` and `non-free-firmware` alongside `main` and `contrib`. The final file should look like this:

```
Types: deb
URIs: https://deb.debian.org/debian
Suites: trixie trixie-updates
Components: main contrib non-free non-free-firmware
Signed-By: /usr/share/keyrings/debian-archive-keyring.gpg

Types: deb
URIs: https://security.debian.org/debian-security
Suites: trixie-security
Components: main contrib non-free non-free-firmware
Signed-By: /usr/share/keyrings/debian-archive-keyring.gpg
```

`non-free` is where GPU drivers, proprietary codecs, and other binary-only packages live. `non-free-firmware` is where hardware firmware blobs (Wi-Fi cards, Bluetooth, etc.) are stored. You want both enabled for a modern system.

### Add backports

Backports gives you newer kernels, Mesa, and other packages backported from testing without leaving stable. Create a separate file:

```
sudo nano /etc/apt/sources.list.d/debian-backports.sources
```

Paste in:

```
Types: deb
URIs: https://deb.debian.org/debian
Suites: trixie-backports
Components: main contrib non-free non-free-firmware
Signed-By: /usr/share/keyrings/debian-archive-keyring.gpg
```

You don't install from backports by default. It's there so you can pull a specific newer package when you need it, like a newer kernel:

```
sudo apt -t trixie-backports install linux-image-amd64
```

Update and upgrade:

```
sudo apt update && sudo apt upgrade
```

## Install Microcode and Firmware

Microcode patches fix CPU bugs and improve performance. Firmware blobs are required for Wi-Fi, Bluetooth, and other hardware to function properly.

### Microcode

```
# Intel
sudo apt install intel-microcode

# AMD
sudo apt install amd64-microcode
```

### Firmware

```
sudo apt install firmware-linux firmware-linux-nonfree firmware-misc-nonfree
```

After installing firmware, reboot so the new blobs are loaded:

```
sudo reboot
```

## Install GPU Drivers

Which packages you need depends on your GPU vendor. Check what you have:

```
lspci | grep -i vga
```

### Intel

Intel integrated and discrete (Arc) GPUs work out of the box with the open-source Mesa driver. No extra packages needed. If you want a newer Mesa version for newer hardware:

```
sudo apt -t trixie-backports install mesa-utils libgl1-mesa-dri
```

### AMD

AMD GPUs (Radeon and integrated) also work out of the box with Mesa's RADV driver. No extra packages needed. For newer GPUs (RDNA3+):

```
sudo apt -t trixie-backports install mesa-utils libgl1-mesa-dri
```

### NVIDIA

NVIDIA requires the proprietary driver from the non-free repository. Install kernel headers first (required for DKMS to build the module):

```
sudo apt install linux-headers-amd64
```

Then install the driver. For most GPUs (Turing / RTX 20xx and newer), use the open kernel module flavor:

```
sudo apt install nvidia-open-kernel-dkms nvidia-driver
```

For older GPUs (Maxwell, Pascal, Volta), use the proprietary flavor instead:

```
sudo apt install nvidia-kernel-dkms nvidia-driver
```

If you're unsure which one to pick, run `nvidia-detect` first and follow its recommendation.

Reboot after installing the NVIDIA driver.

## Power Management

The right tool depends on your desktop environment. They are mutually exclusive, so pick one.

### GNOME or KDE (power-profiles-daemon)

Both GNOME and KDE integrate with `power-profiles-daemon` by default. You'll see a Performance / Balanced / Battery Saver switch in your power settings. It's usually already installed. If not:

```
sudo apt install power-profiles-daemon
```

You can also control it from the terminal:

```
# List available profiles
powerprofilesctl list

# Set a profile
sudo powerprofilesctl set performance
```

A sensible laptop setup:

State

Profile

On AC Power

performance

On Battery

balanced

On Low Battery

power-saver

### Lighter DEs (TLP)

If you're on XFCE, MATE, Cinnamon, or a bare window manager, install TLP instead. It gives you more granular control (Wi-Fi power save, USB autosuspend, disk spin-down, NVMe APST) and works without DE integration:

```
sudo apt install tlp tlp-rdw
sudo systemctl enable --now tlp
```

TLP works well out of the box for most people. If you want to tweak things, the config is at `/etc/tlp.conf`.

> Note: TLP and power-profiles-daemon conflict. If you install TLP on a system that already has PPD, remove it first: `sudo apt purge power-profiles-daemon`

## Install Multimedia Codecs

With `non-free` enabled, you can install the full codec stack directly from the official repos. No third-party repository needed:

```
sudo apt install \
  libavcodec-extra \
  gstreamer1.0-plugins-good \
  gstreamer1.0-plugins-bad \
  gstreamer1.0-plugins-ugly \
  gstreamer1.0-libav \
  gstreamer1.0-pulseaudio
```

This covers H.264, H.265, AAC, MP4, and most other common formats in browsers and media players.

## Firmware Updates Using fwupd

> If you're on KDE you can do all updates, including apt, flatpak, and firmware, via Plasma Discover. On GNOME, use GNOME Software. If you prefer checking firmware updates manually from the terminal, use this:

Install fwupd:

```
sudo apt install fwupd
```

Check for updates:

```
fwupdmgr refresh
```

Get available updates:

```
fwupdmgr get-updates
```

Apply updates:

```
fwupdmgr update
```

## Install and Set Up Flatpak

Install flatpak:

```
sudo apt install flatpak
```

Add the Flathub integration for your desktop environment:

```
# GNOME
sudo apt install gnome-software-plugin-flatpak

# KDE
sudo apt install plasma-discover-backend-flatpak
```

Add the Flathub repository:

```
sudo flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
```

Now reboot the system. That's it; everything should work perfectly as expected.
