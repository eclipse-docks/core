# `@eclipse-docks/extension-unkernel`

Boot an aarch64 Linux machine with [unkernel](https://github.com/pithings/unkernel) and attach a terminal. Alpine and Debian are built in. Another extension can register its own root disk and then create machines from it.

Import the service from `@eclipse-docks/extension-unkernel/api`. The extension that contributes an image depends on this package.

## Build a boot image

The page boots an erofs or ext4 disk. The volume label is `kwroot`, the userspace is aarch64, and the browser reads the file with HTTP Range requests. The disk is mounted read-only. Writes go to that machine's own data disk.

Mount folder attaches a connected workspace folder at a path chosen in the guest. The path is remembered for the next start, and a missing directory is created. A folder mounted before paths were stored stays at `/mnt/<name>`.

While a machine is running, its context menu can connect that machine's root as a workspace folder. The folder lasts for this page only and disconnects when the machine stops. File commands in that folder run as root.

Start from the Alpine or Debian disk published for the same unkernel version this package depends on. That disk already boots and already starts the terminal. Add packages to its root and pack a new disk. Leave its init in place: `/sbin/init` and `/etc/inittab` on Alpine, `/usr/local/sbin/kw-init` on Debian. `/usr/bin/kwbox` and `/usr/lib/kw/` are not part of the disk. The kernel's base layer provides them.

```sh
ver=$(node -p "require('unkernel/package.json').version")
curl -fsSL -o alpine.erofs "https://github.com/pithings/unkernel/releases/download/v${ver}/alpine.erofs"
fsck.erofs --extract=root alpine.erofs
docker run --rm --platform linux/arm64 -v "$PWD/root":/root alpine \
  chroot /root apk add --no-cache python3
tar -C root -cf root.tar .
mkfs.erofs --tar=f --aufs -L kwroot python.erofs root.tar
```

`fsck.erofs` has to include the zstd decompressor. The published disk is compressed with it. `--platform linux/arm64` runs the package scripts, which are aarch64 even when the build machine is not. `--aufs` turns whiteout files into overlay metadata, and `--tar=f` reads a tar file, so save the archive before packing it.

Debian is the same, starting from `debian.erofs` of that release and installing with `apt-get` inside that root. An ext4 disk with the same label and the same init boots too. The browser only downloads the finished file.

### Simpler alternative

A plain Alpine image is enough when the published disk's user and package setup are not needed. Busybox is already `/sbin/init`. Its stock `/etc/inittab` starts gettys on `tty1`–`tty6`, so replace that file with one that runs the base setup and keeps the terminal service running. `hvc0` has to be listed in `/etc/securetty`, or the console login is refused.

`inittab`:

```
::sysinit:/usr/lib/kw/rc
::sysinit:/usr/lib/kw/welcome
::sysinit:/usr/lib/kw/net
hvc0::respawn:/usr/bin/kwbox tty login
::respawn:/usr/bin/kwbox tty serve
::shutdown:/usr/lib/kw/shutdown
```

```dockerfile
FROM alpine
RUN apk add --no-cache python3
COPY inittab /etc/inittab
RUN grep -qx hvc0 /etc/securetty || echo hvc0 >> /etc/securetty
```

```sh
docker build --platform linux/arm64 -t python-root .
id=$(docker create --platform linux/arm64 python-root)
docker export "$id" > root.tar
docker rm "$id"
mkfs.erofs --tar=f --aufs -L kwroot python.erofs root.tar
```

Debian's systemd does not read `inittab`. The base runs `/usr/local/sbin/kw-init` when that file is executable, so the same `kwbox` programs have to stay running there instead.

Ship `python.erofs` inside the contributing extension and import it with `?url`, so the bundler emits it as a static asset. The app build downloads Alpine and Debian into `unkernel/` in the output, so a static host can serve them. The dev server and `vite preview` proxy those two paths and serve the Wisp socket at `unkernel/wisp/`. A static host has no process that can accept that socket. In Settings, under Linux, Wisp servers is the list a machine races; leave it empty to use the socket on this page. The list is read the next time a machine starts. A custom image placed under `/unkernel/` is not served.

## Register a boot image

Call `registerBootImage` from the extension loader, before a user opens the new-machine dialog. `name` is the id stored on the machine. `label` is the text in the distro menu. Registering the same `name` again does nothing.

```ts
import imageUrl from './python.erofs?url';
import { linuxService } from '@eclipse-docks/extension-unkernel/api';

linuxService.registerBootImage({
  name: 'python.image',
  label: 'Python',
  url: new URL(imageUrl, import.meta.url).href,
  hardware: { initialMiB: 256, maxMiB: 1024, cpus: 2, diskMiB: 8192 },
});
```

`hardware` is optional. Without it a machine asks for 512 MiB and one CPU. `initialMiB` is the least RAM the image boots with. `maxMiB` is what the machine asks for when the host can allocate it; otherwise it boots at `initialMiB`. The kernel reads that size once at boot and does not grow it later. Either memory field may be omitted. `initialMiB` cannot be greater than `maxMiB`. `cpus` is how many CPUs an SMP kernel gets; each one runs in its own thread. A single-CPU kernel ignores it. Leave `cpus` out to boot with one. `diskMiB` is the persistent data disk. The bundled disk is 4096 MiB and never shrinks, so a smaller value is rejected. A larger value grows the disk the next time the machine starts, and the guest grows its file system at boot. Leave `diskMiB` out to keep the bundled size. The New machine dialog starts from these values. Changing them there applies to that machine only, including the next time it starts. A machine created before this choice follows the image.

The New machine dialog has a Distro menu. This extension registers Alpine and Debian, and each `registerBootImage` call adds one more entry, shown by its `label`. Create a machine with that image id. `exec` runs a program once and returns what it printed:

```ts
const machine = await linuxService.create('Python', 'python.image');
const version = await linuxService.exec(machine.id, '/usr/bin/python3', ['--version']);
console.log(version.stdout);
```

`spawn` is the form that keeps the program running. It returns a `GuestProcess` with `stdin`, `stdout`, and `stderr`, and the machine stays up when that process ends.
