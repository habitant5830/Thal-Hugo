+++
title = "Void Linux Installation and Configuration"
date = 2026-12-15
categories = ["Linux & Systems"]
tags = ["VOID"]
aliases = ["/posts/void-installation.html"]
+++

This guide assumes the **glibc** ISO and a USB drive of at least 4 GB. Back up important data before changing partitions or installing an operating system. Package availability can vary; check XBPS if a package cannot be found.

## Install Void Linux

1.  Boot from the installation USB and log in to the live environment.
2.  Start the installer:

    ```
    void-installer
    ```

3.  Set the keyboard layout, network, mirror, hostname, locale, timezone, root password, and user account in the installer.
4.  For a UEFI installation, create or select an EFI System Partition and a Linux root partition. Format the EFI partition as FAT32 and mount it at `/boot/efi`. Format the root partition as ext4 (or btrfs) and mount it at `/`. Select the correct disk for the bootloader.
5.  Review the partition choices carefully, then run the installation.
6.  Leave the required default services enabled, reboot, and remove the USB drive.

## LUKS Disk Encryption

To encrypt the root partition with LUKS, set it up before running the installer. This replaces the plain root partition step above.

**1\. Format the partition as LUKS:**

```
sudo cryptsetup luksFormat /dev/sdX
sudo cryptsetup open /dev/sdX cryptroot
```

You will be prompted for a passphrase. Keep it safe — without it, the data is unrecoverable.

**2\. Create a filesystem inside the encrypted container:**

```
sudo mkfs.ext4 /dev/mapper/cryptroot
sudo mount /dev/mapper/cryptroot /mnt
```

(For btrfs, use `mkfs.btrfs` instead.) Mount the EFI partition at `/mnt/boot/efi` as usual, then run `void-installer` pointing at `/mnt`.

**3\. Post-install — configure automatic unlock at boot:**

Get the LUKS UUID:

```
sudo blkid /dev/sdX
```

Add an entry to `/etc/crypttab`:

```
cryptroot UUID=<luks-uuid> none luks
```

Create `/etc/dracut.conf.d/10-crypt.conf`:

```
add_dracutmodules+=" crypt "
```

Regenerate the initramfs:

```
sudo dracut --force
```

Add the kernel parameter to `/etc/default/grub` in the `GRUB_CMDLINE_LINUX_DEFAULT` line:

```
cryptdevice=UUID=<luks-uuid>:cryptroot
```

Regenerate GRUB:

```
sudo grub-mkconfig -o /boot/grub/grub.cfg
```

Reboot. You will be prompted for the LUKS passphrase before the system continues booting. Verify with:

```
sudo cryptsetup status cryptroot
```

## First login and system update

Log in with the user account you created. Update the system:

```
sudo xbps-install -Syu
```

## Network connection

If the installer did not configure networking, use the method appropriate for your setup. For a Wi-Fi connection, NetworkManager is installed in the Plasma section below; connect through Plasma's network settings or use `nmtui`.

For a temporary connection with `wpa_supplicant` (before NetworkManager is available), replace the interface name and network details with your own:

```
ip link
sudo wpa_passphrase "YOUR_SSID" "YOUR_PASSPHRASE" \
  | sudo tee /etc/wpa_supplicant/wpa_supplicant-wlan0.conf
sudo wpa_supplicant -B -i wlan0 \
  -c /etc/wpa_supplicant/wpa_supplicant-wlan0.conf
sudo dhcpcd wlan0
ping -c 4 example.com
```

## Install KDE Plasma and enable services

```
sudo xbps-install -S xorg dbus NetworkManager plasma-desktop kf6-kded plasma-workspace-wallpapers xdg-desktop-portal-kde kinfocenter kscreen powerdevil plasma-thunderbolt bluedevil plasma-nm plasma-pa kgamma kdeplasma-addons breeze-gtk kde-gtk-config kwallet-pam oxygen-qt6 ksshaskpass kwrited sddm-kcm elogind upower udisks2 dolphin kate konsole
```

Enable D-Bus, SDDM, and NetworkManager:

```
sudo ln -s /etc/sv/dbus /var/service/
sudo ln -s /etc/sv/sddm /var/service/
sudo ln -s /etc/sv/NetworkManager /var/service/
```

Reboot to start Plasma. If you were using `dhcpcd` as a separate service, remove it to avoid conflicts:

```
sudo rm /var/service/dhcpcd 2>/dev/null
```

## Applications

Install applications individually or in smaller groups with `sudo xbps-install -S <package>`. If a package is not found, verify its exact name with `xbps-query -s <term>`.

## Flatpak and Flathub

Flatpak provides sandboxed applications not available in XBPS. Install it and add the Flathub repository:

```
sudo xbps-install -S flatpak
flatpak remote-add --if-not-exists flathub \
  https://dl.flathub.org/repo/flathub.flatpakrepo
```

Log out and back in. Install apps with:

```
flatpak install flathub org.mozilla.firefox
```

## Drivers and multimedia

Install the packages that match your hardware. The multimedia packages at the bottom are common to all vendors.

### Intel

```
sudo xbps-install -S intel-ucode linux-firmware-intel mesa-dri intel-video-accel vulkan-loader mesa-vulkan-intel
```

### AMD

```
sudo xbps-install -S linux-firmware-amd mesa-dri amd-video-accel vulkan-loader mesa-vulkan-radeon
```

If you experience power issues on a laptop, add the kernel parameter `amdgpu.runpm=1` to `GRUB_CMDLINE_LINUX_DEFAULT` and regenerate GRUB.

### NVIDIA

```
sudo xbps-install -S nvidia-driver nvidia-utils libvulkan_nvidia mesa-dri
```

After installing, regenerate the initramfs and GRUB:

```
sudo dracut --force
sudo grub-mkconfig -o /boot/grub/grub.cfg
```

### Multimedia (all vendors)

```
sudo xbps-install -S lm_sensors ffmpeg gst-libav gst-plugins-bad1 gst-plugins-good1 gst-plugins-ugly1
```

## Optional: reduce ext4 reserved space

Ext4 reserves 5% of the filesystem for root by default. Reducing this gives more usable space but means root cannot always write when the disk is full. Identify your root partition first:

```
lsblk -f
sudo tune2fs -m 1 /dev/sdXn
```

## Optional: Btrfs zstd compression

If your root filesystem is Btrfs, enable transparent compression. Edit `/etc/fstab` and replace `defaults` with `compress=zstd` on the root line:

```
UUID=<root-uuid>  /  btrfs  compress=zstd,noatime  0  0
```

Apply without rebooting:

```
sudo mount -o remount,compress=zstd /
grep ' / ' /proc/mounts
```

You should see `compress=zstd` in the options for the `/` mount.

## Swap

A swap file is the simplest approach. The size should roughly match your RAM (or be at least 2 GB). Create a 4 GB swap file:

```
sudo fallocate -l 4G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

**Btrfs note:** swap files on Btrfs require a no-COW, non-compressed location. Create a dedicated subvolume first:

```
sudo btrfs subvolume create /swap
sudo chattr +C /swap/swapfile
sudo btrfs property set /swap/swapfile compression none
```

Then create the file at `/swap/swapfile` instead.

Make it persistent in `/etc/fstab`:

```
/swapfile  none  swap  defaults  0  0
```

Verify:

```
swapon --show
free -h
```

## Optional: power management with TLP

TLP provides three power profiles — **performance**, **balanced**, and **power-saver**. By default it auto-switches: performance on AC, balanced on battery. The `tlp-pd` service exposes these profiles over D-Bus, which is what KDE Plasma's system tray uses to show the profile switcher (it replaces `power-profiles-daemon`).

```
sudo xbps-install -S tlp tlp-rdw tlp-pd smartmontools
sudo ln -s /etc/sv/tlp /var/service/
sudo ln -s /etc/sv/tlp-rdw /var/service/
sudo ln -s /etc/sv/tlp-pd /var/service/
```

Check status and current profile:

```
sudo tlp-stat -s
```

Switch profiles manually from the terminal (enters manual mode until reboot or `sudo tlp start`):

```
sudo tlp performance
sudo tlp balanced
sudo tlp power-saver
```

**Note:** Do not install `power-profiles-daemon` alongside TLP — they conflict. `tlp-pd` provides the same D-Bus interface, so KDE's power profile UI works as expected.

## Optional: scheduled filesystem trim

Enable cron, then create a weekly trim job. Confirm that your storage and filesystem support TRIM before using this.

```
sudo xbps-install -S cronie
sudo ln -s /etc/sv/cronie /var/service/
```

Create `/etc/cron.weekly/fstrim`:

```
#!/bin/sh
/sbin/fstrim /
```

```
sudo chmod +x /etc/cron.weekly/fstrim
```

## Optional: zram

zram provides a compressed RAM-based swap device. Useful on systems with limited RAM or alongside a small swap file.

```
sudo xbps-install -S zramen
sudo zramen make
```

Check the current package documentation for setup steps, as package names and configuration may change.

## Optional: virtualization with virt-manager

```
sudo xbps-install -S libvirt virt-manager qemu
sudo ln -s /etc/sv/libvirtd /var/service/
sudo ln -s /etc/sv/virtlockd /var/service/
sudo ln -s /etc/sv/virtlogd /var/service/
```

Add your user to the `kvm` and `libvirt` groups, then log out and back in:

```
sudo usermod -aG kvm,libvirt $USER
```

## PipeWire audio

Install PipeWire and WirePlumber (the session manager). The PulseAudio-compatible layer is included for legacy applications.

```
sudo xbps-install -S pipewire wireplumber
```

PipeWire starts automatically in your user session. Log out and back in, then verify:

```
wpctl status
```

**Switch output device:**

```
wpctl status                          # list available sinks
wpctl set-default <sink-id>            # set active output
```

**Adjust volume:**

```
wpctl set-volume <sink-id> 80%
wpctl set-volume -l 50% <sink-id>      # set to 50%
```

**Switch input device:**

```
wpctl status                          # list available sources
wpctl set-default <source-id>
```

## Bluetooth

Install BlueZ and the PipeWire Bluetooth audio module:

```
sudo xbps-install -S bluez libspa-bluetooth
sudo ln -s /etc/sv/bluetoothd /var/service/
```

**Toggle Bluetooth radio:**

```
rfkill list
sudo rfkill unblock bluetooth
```

**Pair a device:**

```
bluetoothctl
[bluetooth]# power on
[bluetooth]# agent on
[bluetooth]# scan on
[bluetooth]# pair <device-mac>
[bluetooth]# trust <device-mac>
[bluetooth]# connect <device-mac>
[bluetooth]# quit
```

For audio, select the Bluetooth device as a PipeWire sink:

```
wpctl status
wpctl set-default <bt-sink-id>
```

## Change default editor to nano

Add these lines to `~/.bashrc`:

```
export EDITOR=nano
export VISUAL=nano
```

Reload your shell:

```
source ~/.bashrc
```
