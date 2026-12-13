---
title: "Linux 机场客户端与代理配置指南：Clash Verge Rev、sing-box、mihomo 桌面与终端实战"
seoTitle: "Linux机场客户端推荐：Linux代理配置与订阅教程｜机场地图"
description: "系统讲解 Linux 桌面环境（Ubuntu/Debian/Arch/Fedora）与无桌面服务器（Headless）的机场客户端选型与代理配置，涵盖 Clash Verge Rev、mihomo、sing-box、systemd 守护进程、NetworkManager、Docker 代理与排错实战。"
slug: "clients/linux"
permalink: "/clients/linux/"
category: "clients"
categoryLabel: "客户端教程"
pageType: "topic"
primaryKeyword: "Linux机场"
secondaryKeywords: ["Linux代理客户端", "Linux机场订阅", "Linux代理配置", "Linux客户端教程", "Ubuntu代理设置", "Docker代理配置"]
directAnswer: "Linux 桌面用户（Ubuntu、Debian、Fedora、Arch 等）首选带图形界面的 Clash Verge Rev 或 v2rayN Linux 版；无桌面服务器（Headless）、实验室 GPU 主机、树莓派或软路由环境，首选以 systemd 守护进程运行 mihomo 或 sing-box 核心二进制，配合按需终端环境变量、Docker 守护进程代理与 SSH 隧道管理面板。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: false
popular: true
platform: "Linux"
tags: ["Linux", "Linux机场", "mihomo", "sing-box", "systemd", "Docker代理", "NetworkManager"]
relatedPaths:
  - "/clients/clash-verge/"
  - "/clients/clash-meta/"
  - "/clients/sing-box/"
  - "/clients/v2rayn/"
  - "/tutorials/subscription-import/"
  - "/troubleshooting/connection-failed/"
references:
  - "mihomo (Clash.Meta) 官方文档：https://wiki.metacubex.one/"
  - "sing-box Linux 安装文档：https://sing-box.sagernet.org/installation/package-manager/"
  - "Clash Verge Rev Releases：https://github.com/clash-verge-rev/clash-verge-rev/releases"
  - "Docker Daemon 代理配置文档：https://docs.docker.com/engine/daemon/proxy/"
faqs:
  - question: "Linux 桌面版开启了系统代理，为什么 apt、Docker、pip 和 curl 依然不走代理？"
    answer: "GNOME 或 KDE 图形设置里的系统代理只对读取桌面环境配置的浏览器生效。apt 需要单独配置 `/etc/apt/apt.conf.d/99proxy`；Docker 拉取镜像由 `dockerd` 后台守护进程执行，必须在 systemd drop-in 文件里配置环境变量；curl、git、pip 则读取当前 Shell 的 `http_proxy`/`https_proxy`（注意用 `sudo` 时默认会清空环境变量，需加 `sudo -E`）。如果嫌逐个配置太繁琐，在桌面端直接安装服务并开启 TUN 模式接管全机流量最省事。"
  - question: "Ubuntu 或 Debian 安装 Clash Verge Rev 应该选 .deb 还是 .AppImage？"
    answer: "Ubuntu、Debian、Linux Mint 等发行版优先装 `.deb` 包，系统托盘集成、桌面快捷方式和服务模式（Service Mode）权限部署都更顺滑；`.AppImage` 适合不想改动系统包的临时体验，但在 Ubuntu 22.04/24.04 上往往要先手动装 `libfuse2` 才能双击运行，且升级和集成托盘不如原生包省心。"
  - question: "无桌面 Linux 服务器（纯 SSH 命令行环境）怎么可视化切换节点和测速？"
    answer: "在 mihomo 配置文件里把 `external-controller` 设为 `127.0.0.1:9090` 并配置强密码 `secret`（切勿监听 `0.0.0.0` 暴露公网），然后在你自己本地电脑通过 SSH 本地端口转发（`ssh -L 9090:127.0.0.1:9090 用户名@服务器IP`）把远端 9090 端口映射回本机，再用本地浏览器打开 Metacubexd 或 Zashboard 面板连接 `127.0.0.1:9090`，就能像桌面软件一样安全地测速和切节点。"
  - question: "Linux 上运行 TUN 模式必须一直用 root 权限启动程序吗？"
    answer: "创建虚拟网卡（TUN 设备）和修改路由表需要 `CAP_NET_ADMIN` 权限。桌面端客户端通常通过安装 systemd 服务来提权；命令行部署 mihomo 或 sing-box 时，除了用 root 跑 systemd 服务，更优雅的最小权限做法是用普通专用用户运行，并通过 `sudo setcap cap_net_admin,cap_net_bind_service=+ep /usr/local/bin/mihomo` 单独赋予二进制文件所需能力。"
  - question: "为什么远程 Linux 云主机或实验室 GPU 机器一开全局 TUN 就瞬间 SSH 断连、再也连不上？"
    answer: "因为开启全局 TUN 或透明代理会直接改写宿主机默认路由表，一旦规则没有把入站 SSH 回包正确放行直连，服务器发回给你电脑的 SSH 数据包会被送进代理隧道，形成非对称路由直接失联。远程无物理控制台（无 VNC/IPMI）的机器，强烈建议只跑本地监听端口配合 Shell/Docker/apt 局部代理，非必要绝对不要在远程机器上动默认路由表。"
  - question: "Ubuntu 开启 DNS 劫持或 TUN 模式后，宿主机所有域名解析瘫痪怎么办？"
    answer: "Ubuntu 与许多现代 Linux 发行版默认启用了 `systemd-resolved`（监听 `127.0.0.53:53`）。如果你把 mihomo 或 sing-box 的内置 DNS 监听端口硬设成了 `0.0.0.0:53`，就会直接跟 `systemd-resolved` 抢 53 端口导致解析崩溃。正确做法是让代理核心 DNS 监听非 53 端口（如 `1053`），靠 TUN 自动劫持 53 流量，或者按规范停用并接管 `systemd-resolved` 后再监听 53。"
howToSteps:
  - name: "先区分 Linux 桌面工作站与无桌面服务器场景"
    text: "带 GNOME/KDE 图形桌面的日常开发机优先选用 Clash Verge Rev 或 v2rayN Linux 版；纯 SSH 命令行服务器、实验室 GPU 主机或树莓派直接部署 mihomo 或 sing-box 核心二进制。"
  - name: "按发行版安装图形客户端或部署 systemd 守护服务"
    text: "Ubuntu/Debian 用 `.deb`，Fedora 用 `.rpm`，Arch 用 AUR；无桌面环境把对应架构（amd64/arm64）的核心二进制放进 `/usr/local/bin/`，并编写 systemd 单元文件实现开机自启与异常重启。"
  - name: "用正确 User-Agent 拉取机场订阅并做好配置校验"
    text: "桌面端直接粘贴订阅链接导入；命令行用 `curl -L -A \"clash-verge/v2.0\"` 拉取 Clash YAML 到配置目录，先测试语法合法性再覆盖生效，并按需配定时更新脚本。"
  - name: "按场景选择 TUN 模式或分工具局部代理"
    text: "Linux 桌面端建议装服务模式开 TUN 一劳永逸覆盖终端与 IDE；远程服务器则保持本地混合端口监听，分别给 Shell、apt、Docker 与 Git 配置局部代理及完整的 `NO_PROXY`。"
  - name: "通过 SSH 隧道安全接入 Web 面板切换节点"
    text: "将控制接口绑定在 `127.0.0.1:9090` 并设密码，切勿公网裸奔；需要选节点或测速时，从本地电脑建 SSH 端口转发打开在线面板操作。"
  - name: "验证终端、包管理器与容器拉取均正常且不干扰内网"
    text: "依次测试 `curl -I https://www.google.com`、`git ls-remote`、容器镜像拉取以及 `localhost` 本地服务访问，确认内外网分流与 DNS 均正常。"
order: 6
---

Linux 用户配机场天然分成两拨：一拨是跑 Ubuntu、Debian、Fedora、Arch 的**桌面开发工作站**，需要浏览器、IDE、终端和 Docker 顺畅连 GitHub、PyPI 与 Docker Hub；另一拨是**无桌面服务器、实验室 GPU 主机、树莓派或软路由**，全程只有 SSH 终端。桌面机可以放心开 TUN 一键接管，而远程 SSH 机器盲目开全局 TUN 极易直接把自己踢下线。下面把两条路线彻底拆开，结合 `systemd`、`NetworkManager`、`systemd-resolved`、Docker 和 APT 的真实脾气讲透。

## 一、Linux 主流客户端与内核方案对比

| 方案名称 | 适用形态 | 安装方式 | 订阅格式 | 核心优缺点与适用人群 |
| --- | --- | --- | --- | --- |
| **[Clash Verge Rev](/clients/clash-verge/)** | Linux 桌面（GUI） | `.deb` / `.rpm` / AUR / `.AppImage` | Clash YAML | 与 Win/Mac 体验统一、服务模式开 TUN 省心；GNOME Wayland 需装托盘扩展。**桌面首选** |
| **[v2rayN](/clients/v2rayn/)（Linux 版）** | Linux 桌面（GUI） | `.deb` / 压缩包 | Base64 / Clash / 单链接 | Avalonia 轻量原生，多内核切换通吃散装节点；界面偏工具风 |
| **[mihomo](/clients/clash-meta/)（纯内核）** | 无桌面服务器 / 常驻 | 二进制 + `systemd` | Clash YAML | 内存常在几十 MB，直接吃机场订阅配 SSH 隧道切节点。**SSH 服务器首选** |
| **[sing-box](/clients/sing-box/)（纯内核）** | 服务器 / 软路由 | 官方 apt/rpm/AUR 源 | sing-box JSON | 官方源规范、内存极省、透明代理强；手写 JSON 有门槛 |
| **dae / daed** | 进阶透明代理 / 软路由 | 发行版源 / 二进制 | 多格式 | 内核态 eBPF 分流，国内直连零损耗；要求较高内核版本与排错能力 |

结论很干脆：**带桌面的个人机装 [Clash Verge Rev](/clients/clash-verge/)（或 [v2rayN](/clients/v2rayn/)）；无桌面 SSH 机器直接跑 `mihomo` 或 `sing-box`**。

## 二、Linux 桌面端：安装、Wayland 托盘与 TUN 实战

1. **优先原生包，少用 AppImage**：Ubuntu/Debian 用 `.deb`（`sudo apt install ./Clash.Verge_*.deb`），Fedora 用 `.rpm`，Arch 走 AUR（`yay -S clash-verge-rev-bin`）。Ubuntu 22.04/24.04 跑 `.AppImage` 默认缺 `libfuse2`，且服务集成不如原生包稳。
2. **GNOME（Wayland）托盘消失**：GNOME 默认隐藏传统托盘，安装启用扩展 `AppIndicator and KStatusNotifierItem Support`（Ubuntu 可装 `gnome-shell-extension-appindicator`）即可找回图标；KDE Plasma 原生自带托盘。
3. **桌面端更值得直接开 TUN**：Linux 桌面系统代理几乎只管 Firefox 和 Chrome，终端、IDE 插件和 Flatpak 应用普遍不认。装好服务模式开 TUN 最省心；若 NetworkManager 图标变问号，可在 `/etc/NetworkManager/conf.d/` 把虚拟网卡设为 `unmanaged-devices`。

| 桌面环境 / 组件 | 常见专属怪象 | 处理办法 |
| --- | --- | --- |
| **GNOME（Ubuntu / Fedora）** | 关窗口后找不到托盘图标 | 启用 `AppIndicator` 扩展；日常开发优先开 TUN |
| **KDE Plasma** | 强退客户端后浏览器断网 | 进“系统设置 → 网络 → 代理”手动改回无代理 |
| **Nvidia 闭源驱动 + Wayland** | Clash Verge Rev 白屏或闪烁 | 启动前加环境变量 `WEBKIT_DISABLE_DMABUF_RENDERER=1` |
| **Flatpak / Snap 沙盒应用** | 不读系统代理与环境变量 | 直接开 TUN，或在应用内填 `127.0.0.1:7897` |
| **双系统（Linux + Windows）** | 切回 Windows 时间错乱导致代理全挂 | 保持 Linux 用 UTC 时钟，统一把 Windows 改为 UTC |

## 三、无桌面 Linux（Headless / 服务器 / GPU 主机）实战部署

在没有图形界面的云主机、实验室 Ubuntu GPU 训练机或内网开发机上，最稳妥的套路是：**纯 `mihomo` 二进制 + `systemd` 守护进程 + 本地混合端口（不改默认路由） + SSH 隧道远程切节点**。

### 1. 部署核心二进制与最小权限说明

从 mihomo 官方 GitHub Releases 下载对应架构（常见 `linux-amd64-compatible` 或 `linux-arm64`）的压缩包，解压重命名后放进 `/usr/local/bin/mihomo` 并赋予可执行权限（`chmod +x`）。

创建专用配置目录 `/etc/mihomo`，然后拉取机场的 Clash YAML 订阅。这里有个**无数 Linux 新手撞过的墙**：直接用裸 `curl` 去拉机场订阅，很多机场面板一看 User-Agent 是 `curl/8.x`，要么返回 `403`，要么吐出一串 Base64 而不是 Clash YAML。拉取时务必加上 `-L`（跟随重定向）和 `-A`（伪装常见 Clash 客户端 UA）：

```bash
sudo mkdir -p /etc/mihomo
sudo curl -L -A "clash-verge/v2.0" "你的机场订阅链接" -o /etc/mihomo/config.yaml
```

拉完之后用 `head -n 20 /etc/mihomo/config.yaml` 瞄一眼：正常应该能看到 `mixed-port:`、`proxies:`、`proxy-groups:` 这类清晰的 YAML 字段。如果看到 `<html>` 报错页或一整行无规律乱码，说明链接格式不对或被拦了，可对照 [订阅失效排查指南](/troubleshooting/subscription-failed/) 核对。

### 2. 编写安全的 systemd 服务（含配置校验防宕机）

新建 `/etc/systemd/system/mihomo.service`：

```ini
[Unit]
Description=mihomo Proxy Daemon
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
ExecStartPre=/usr/local/bin/mihomo -t -d /etc/mihomo
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
Restart=on-failure
RestartSec=5s

[Install]
WantedBy=multi-user.target
```

注意里面加的那一行 `ExecStartPre=/usr/local/bin/mihomo -t -d /etc/mihomo`：它会在真正启动前先校验配置文件语法，避免定时任务拉到一份损坏的订阅把进程搞进死循环。写完后执行 `sudo systemctl daemon-reload` 和 `sudo systemctl enable --now mihomo` 即可后台常驻，用 `journalctl -u mihomo -f` 可以实时看运行日志。

### 3. 定时更新订阅的“防炸机”小技巧

如果你打算用 `cron` 或 `systemd timer` 每周自动更新服务器上的机场订阅，**千万别直接 `-o /etc/mihomo/config.yaml` 硬覆盖！** 万一某天机场订阅域名临时抽风返回一个空文件或 502 HTML 页面，直接覆盖会把你原本好好的配置彻底冲毁。稳妥的脚本逻辑是：先下载到 `/tmp/config.yaml.new`，用 `mihomo -t -f /tmp/config.yaml.new` 校验通过且文件大小大于 1KB 后，再覆盖 `/etc/mihomo/config.yaml` 并 `systemctl reload` 或 `restart`。

### 4. 通过 SSH 本地端口转发安全切节点

千万不要在服务器的 `config.yaml` 里写 `external-controller: 0.0.0.0:9090` 还不设 `secret`——公网扫描器几分钟内就能扫到你的 9090 控制端口，把你的机场节点偷走或者当成跳板。安全做法是始终保持 `external-controller: 127.0.0.1:9090` 并加上强随机 `secret`。

平时需要测速或切节点时，在**你自己本地电脑**的终端敲一条 SSH 隧道命令：

```bash
ssh -N -L 9090:127.0.0.1:9090 用户名@服务器IP
```

然后打开自己电脑上的浏览器，访问在线静态面板（如 Metacubexd 或 Zashboard），后端地址填 `http://127.0.0.1:9090` 和你设的密码，就能像操作桌面客户端一样可视化测速、切换策略组，用完关掉 SSH 窗口，远端零端口暴露。

### 5. 没有 `sudo` 权限的多用户实验室 GPU 服务器怎么部署？

实验室多卡服务器十几人共用、自己只有普通用户权限时，既写不了 `/etc/systemd/system/` 也动不了系统网卡，且 `7890`/`9090` 常被同门占用。用“全用户态目录 + 错峰高位端口 + 用户级服务”就能干净解决：

1. 把 `mihomo` 二进制放进 `~/.local/bin/mihomo`，订阅拉到 `~/.config/mihomo/config.yaml`。
2. 把 `mixed-port` 改为冷门高位端口（如 `17892`），`external-controller` 设为 `127.0.0.1:19092` 并加密码，避开端口冲突。
3. 把服务写进 `~/.config/systemd/user/mihomo.service` 执行 `systemctl --user enable --now mihomo`，若未开用户驻留（linger），直接开一个 `tmux` 会话后台运行即可。
4. 在自己的 `~/.bashrc` 里把 `proxyon` 指向 `127.0.0.1:17892`，只影响当前终端会话，完全不干扰其他人的训练任务。

### 6. 无桌面环境选 `mihomo` 还是 `sing-box`？

- **直接吃机场订阅、五分钟上线**：选 **`mihomo`**，绝大多数机场直接下发 Clash YAML，改好端口和密码即可开跑。
- **官方包管理源、极低内存或软路由透明代理**：选 **[sing-box](/clients/sing-box/)**，官方维护了规范的 apt/rpm/AUR 源，搭配 `.srs` 规则集在树莓派或小内存主机上极省资源，前提是机场提供 sing-box JSON 或你愿意维护模板。

### 7. 透明代理（TUN / TProxy / eBPF）的适用边界

如果是家里树莓派或迷你主机做内网网关，Linux 常见三种透明代理：**TUN** 配置最省事，适合个人桌面与轻中度网关；**TProxy** 配合 `nftables` 实现全透明转发且不增虚拟网卡，但防火墙规则维护门槛较高；**eBPF（dae / daed）** 直接在内核态完成分流，国内直连零用户态损耗，适合高带宽软路由与熟悉 Linux 网络栈（内核建议 5.17+ 且开启 BTF）的进阶玩家。

## 四、Linux 常见命令行、包管理器与 Docker 代理速查

在无桌面服务器或不想开全局 TUN 的开发机上，不同 Linux 工具读取代理的地方各不相同。先看清下面这张映射表，再按需精准配置（以下假设本地混合端口为 `7890`，如用 Clash Verge Rev 默认则为 `7897`）：

| Linux 工具 / 服务 | 实际读取的代理配置位置 | 常见踩坑提醒 |
| --- | --- | --- |
| **curl / wget / pip / uv / npm / Go / HF** | 当前 Shell 环境变量（`http_proxy` / `https_proxy` / `all_proxy` 及大写版本） | 不同语言库对大小写敏感度不同，建议**大小写同时导出**，且务必配全 `no_proxy` |
| **sudo 执行命令** | 默认**清空**当前用户的代理环境变量！ | 执行 `sudo pip` 或 `sudo curl` 时必须加 `-E` 参数（`sudo -E ...`）保留环境变量 |
| **APT（Ubuntu / Debian）** | `/etc/apt/apt.conf.d/99proxy` | `apt` 降权到 `_apt` 用户运行，不读普通 Shell 环境变量 |
| **DNF / YUM（Fedora / RHEL）** | `/etc/dnf/dnf.conf` 中添加 `proxy=http://127.0.0.1:7890` | 不想全局走代理时，可在命令前按需临时覆盖 |
| **Docker 拉取镜像（`docker pull`）** | `dockerd` 守护进程专属 systemd drop-in 文件 | **不会**读取你当前终端的 `http_proxy`，必须改 `docker.service.d` 并重启 daemon |
| **Docker 容器内部联网（`docker build` / `run`）** | `~/.docker/config.json` 或 `--build-arg` | 容器内如果写 `127.0.0.1:7890` 会指向容器自己而不是宿主机，需用 `--network host` 或宿主机网桥 IP |
| **Git（HTTPS 与 SSH）** | `~/.gitconfig`（HTTPS）与 `~/.ssh/config`（SSH） | `http_proxy` 管不到 `git@github.com:` 的 SSH 协议，需配 `ProxyCommand nc -X 5` |

### 关键配置片段参考

1. **Shell 快捷开关（写入 `~/.bashrc` 或 `~/.zshrc`）**：同时导出大小写变量和内网排除段，避免调用本机微服务、Jupyter、Ollama 或 vLLM 接口时撞上 `502 Bad Gateway`：

```bash
proxyon() {
  export http_proxy="http://127.0.0.1:7890"
  export https_proxy="http://127.0.0.1:7890"
  export all_proxy="socks5://127.0.0.1:7890"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
  export NO_PROXY="$no_proxy"
  echo "Proxy ON (7890)"
}
proxyoff() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "Proxy OFF"
}
```

2. **APT 包管理器代理（`/etc/apt/apt.conf.d/99proxy`）**：

```text
Acquire::http::Proxy "http://127.0.0.1:7890/";
Acquire::https::Proxy "http://127.0.0.1:7890/";
```

3. **Docker Daemon 拉取镜像代理（`/etc/systemd/system/docker.service.d/http-proxy.conf`）**：

```ini
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7890"
Environment="HTTPS_PROXY=http://127.0.0.1:7890"
Environment="NO_PROXY=localhost,127.0.0.1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
```

保存后执行 `sudo systemctl daemon-reload` 和 `sudo systemctl restart docker`，之后拉取 Docker Hub 或 GHCR 镜像就能直接走代理了。需要特别分清：**上面的配置只管宿主机上的 `docker pull`**；如果你在 `docker build` 过程里需要容器内部执行 `apt-get` 或 `pip install` 走代理，可以在构建时加 `--network=host --build-arg http_proxy=http://127.0.0.1:7890 --build-arg https_proxy=http://127.0.0.1:7890`，或者把代理写进 `~/.docker/config.json`（容器内需指向宿主机网桥 IP 且代理客户端开启 `allow-lan: true`）。

### WSL2、Docker 容器与 Ubuntu/Arch 专属边缘场景

- **WSL2 共享 Windows 宿主机代理**：Windows 11（22H2+）在 `.wslconfig` 中开启 `networkingMode=mirrored` 与 `autoProxy=true` 后，WSL2 可直接用 `127.0.0.1:7897` 复用宿主机 Clash Verge Rev；老版 NAT 模式则需用 `ip route show | grep default` 查宿主机网关 IP，同时在 Windows 端打开 `allow-lan` 并在防火墙放行 `vEthernet (WSL)` 入站。
- **Docker `buildx` 与容器内代理**：`docker-container` 驱动的 `buildx` 跑在独立容器内，不继承 `dockerd` 环境变量，建 builder 时需加 `--driver-opt env.http_proxy=...`；普通容器内写 `127.0.0.1` 会指向容器自身，Linux 下建议启动时加 `--add-host=host.docker.internal:host-gateway` 指向宿主机代理端口，并仅放行 `docker0` 网桥入站。
- **Ubuntu 24.04 与 Arch Linux 暗坑**：Ubuntu 执行 `add-apt-repository` 拉 PPA GPG 公钥时走 `gpg` 而非 APT 代理，建议开 TUN 或用 `sudo -E`；Arch 下 `sudo pacman -Syu` 会清空环境变量，在 `/etc/sudoers.d/10-proxy` 写入 `Defaults env_keep += "http_proxy https_proxy all_proxy no_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY NO_PROXY"` 即可一劳永逸。
- **Python 报错 `Missing dependencies for SOCKS support`**：因 `proxyon` 导出了 `all_proxy=socks5://` 而环境未装 `pysocks`，补装 `pip install pysocks` 或删掉 `all_proxy`（只留 HTTP/HTTPS 变量）即可。
- **Git SSH（`git@github.com:`）与国内镜像**：SSH 协议不认 `http_proxy`，需在 `~/.ssh/config` 配 `ProxyCommand nc -X 5 -x 127.0.0.1:7890 %h %p`（装 `netcat-openbsd`）或改走 `ssh.github.com:443`；日常 `apt`/`pip`/`conda` 仍建议保留清华、中科大等国内镜像省流量。

### 内网多台 Linux 机器共享跳板代理

实验室或内网有多台 Linux 主机时，只需在一台常驻跳板机上开启 `allow-lan: true`，并用 `ufw` / `firewalld` 严格限制仅允许内网网段访问 `7890` 端口（切忌对公网放行），其余机器把 `http_proxy` 指向该跳板机内网 IP 即可统一出网。

### 搭配订阅时的务实选型参考

Linux 环境下拉取 Docker 镜像、HuggingFace 权重、GitHub 大型仓库或跑日常开发，流量消耗差异极大。如果你还没选定配套的机场订阅，可以先去 [2026 机场推荐排行榜](/airport-ranking/) 对照当前六家白名单品牌的排名与套餐结构（**光年梯 → 极连云 → 快狸 → 速界 → 边缘节点 → 可信云**）：

- **轻量开发机、偶尔拉依赖或做长期备用（每月 50G–120G）**：可以先对比排名前两位的百元级年付小包，如 [光年梯测评](/reviews/guangnianti/) 的 89 元/年（每月 50G，另有 18 元/120G 月付基础档）与 [极连云测评](/reviews/jilianyun/) 的 96 元/年（每月 60G）；如果服务器只是偶尔跑一次更新、不想按月浪费流量，极连云的 399 元 600G 不限时流量包也很契合运维备用场景。
- **想先按月小额实测机房/宽带出网速度**：可以对比 [快狸测评](/reviews/kuaili/)（15 元/50G 起步、35 元/250G 灵狸档）、[速界测评](/reviews/sujie/)（15 元/50G 起步、25 元/130G 极速版）以及简洁单档的 [边缘节点测评](/reviews/bianyuan-jiedian/)（25 元/100G）。
- **高频拉取多 GB 模型权重、大镜像或整个实验室多机分担**：重点看大流量月付梯度，包括 [极连云测评](/reviews/jilianyun/) 的 60 元/500G、122 元/1T 档位，以及 [可信云测评](/reviews/kexinyun/) 从 15 元/60G 一路覆盖到 200 元/1.2T 的纯月付档位。

站内档案对以上品牌未公开核验的底层线路类型、协议清单与 IP 属性均保持待核验状态；购买后请登录对应官网面板，按面板实际下发的 Clash YAML 或 sing-box 订阅链接及兼容说明导入 Linux 客户端实测。

## 五、Linux 代理环境的六个高频暗坑与排错表

Linux 环境下出了网络问题，日志和症状通常很直白，照着下面这张排错表查比盲猜快十倍：

| Linux 常见故障现象 | 真实根因 | 精准定位与修复手段 |
| --- | --- | --- |
| **开启 TUN / DNS 劫持后，宿主机所有域名解析全挂** | 与 Ubuntu/Fedora 默认的 `systemd-resolved`（占 `127.0.0.53:53`）端口冲突 | 把代理核心的 `dns.listen` 改到非 53 端口（如 `0.0.0.0:1053`），靠 TUN 自动转发 DNS；或用 `ss -tulpn \| grep :53` 排查端口占用 |
| **云主机或远程实验室机器一开 TUN 就 SSH 失联** | TUN 改写默认路由，把远程 SSH 的回程数据包送进了代理隧道导致非对称路由 | 无 VNC/IPMI 救砖手段的远程机器**不要开全局 TUN**，改用本地代理端口 + Shell/Docker/apt 局部代理；若必须开，先加策略路由放行 SSH 来源网段 |
| **本机跑的 Web 服务、Ollama、Jupyter 突然报 `502 Bad Gateway`** | 开了 `http_proxy` 但忘了设 `no_proxy`，本机回环请求被送进了代理端口 | 把 `localhost,127.0.0.1,::1` 与私有网段写进 `no_proxy` 和 `NO_PROXY` |
| **明明敲了 `proxyon`，但 `sudo curl` 或 `sudo pip` 还是超时** | `sudo` 出于安全策略默认抹除了当前用户的环境变量 | 改用 `sudo -E` 保留代理环境变量，或给 `apt` 写独立配置文件 |
| **开了 `allow-lan: true` 给同局域网设备共享，但别人连不上** | Linux 本机防火墙（`ufw` / `firewalld` / `nftables`）拦截了代理端口入站 | 按需仅对内网网段放行端口（如 `sudo ufw allow from 192.168.1.0/24 to any port 7890`），切忌对公网放行 |
| **Linux 终端 `curl` 拉取订阅得到乱码或 403** | 机场面板拦截了默认 `curl` 的 User-Agent，或订阅链接未加引号导致 `&` 符号被 Shell 截断 | URL 务必用双引号包起来，并加上 `-L -A "clash-verge/v2.0"` 重新拉取 |

最后顺手提一条老运维习惯：**给远程服务器上的代理链接加双引号**。很多机场订阅地址里带有 `&flag=clash` 这种符号，在 Bash/Zsh 里如果不加双引号，`&` 会直接把命令丢到后台执行，导致 URL 被拦腰截断，拉下来永远是报错页。

### 三个真实命令行排错现场

1. **`curl -v` 显示走了代理却报 `127.0.0.1:7890 Connection refused`**：用 `ss -tulpn | grep -E 'mihomo|sing-box|clash'` 查实际监听端口，常见是 Clash Verge Rev 默认端口已改为 `7897` 而 `~/.bashrc` 仍写 `7890`，或 `mihomo` 因配置语法错未启动（用 `journalctl -u mihomo -n 30 --no-pager` 看最后三行报错）。
2. **`curl` 访问 GitHub 正常，但 `git clone` 报 `Connection refused` 或 `GnuTLS recv error`**：Git 配置优先级高于 Shell 环境变量，跑 `git config --list --show-origin | grep -i proxy` 揪出 `~/.gitconfig` 里残留的旧端口，用 `git config --global --unset http.proxy` 清理即可。
3. **Ubuntu 开启 `mihomo` TUN 后，本机 Docker 容器全线断网**：TUN 接管默认路由把 `docker0`（`172.17.0.0/16`）流量吸进了虚拟网卡，在 `tun.route-exclude-address` 中排除 `172.17.0.0/16` 或排除 `docker0` 接口后重启核心即恢复。

### 顺带理清 `systemd-resolved` 与 `/etc/resolv.conf` 的常见误区

在 Ubuntu 20.04/22.04/24.04 或较新 Debian/Fedora 上，手动改 `/etc/resolv.conf` 重启后会被 `systemd-resolved` 与 `NetworkManager` 覆盖回 `127.0.0.53`。遇到开 TUN 后解析变慢或失败，先执行 `resolvectl status` 核对各网卡上游 DNS；保持代理核心开启 Fake-IP、内置 DNS 监听非 53 端口（如 `1053`），由 TUN 的 `dns-hijack` 截获 53 查询，既不与 `127.0.0.53` 冲突，关闭代理后系统解析也能自动恢复。

## 六、Linux 配置完成后的五项快速验收

1. **查进程状态**：桌面端看托盘图标与内核版本；无桌面端执行 `systemctl status mihomo` 确认处于 `active (running)` 且 `journalctl` 无反复报错。
2. **验端口与安全**：执行 `ss -tulpn | grep 9090` 确认控制面板仅监听 `127.0.0.1` 而非公网 `0.0.0.0`。
3. **测命令行出网**：开启 `proxyon`（或 TUN）后执行 `curl -I https://www.google.com` 确认返回 `200`/`301`，并测一次 `git ls-remote https://github.com/torvalds/linux.git HEAD` 验证 Git 畅通。
4. **验内网与本地服务**：访问 `curl http://127.0.0.1:你的本地服务端口` 及国内镜像源，确认 `no_proxy` 与国内直连规则生效不绕路。
5. **验容器拉取（如有 Docker）**：执行一次小镜像拉取（如 `docker pull alpine:latest`）确认 `dockerd` 代理生效。

## 七、单品实操与延伸阅读

- Linux 桌面端详尽图文操作：[Clash Verge Rev 完整使用教程](/clients/clash-verge/)
- 深入 mihomo 规则与内核配置：[Clash Meta（mihomo）内核指南](/clients/clash-meta/)
- 下一代全平台与服务器内核：[sing-box 使用教程](/clients/sing-box/)
- 多内核图形客户端方案：[v2rayN 使用教程](/clients/v2rayn/)
- 订阅排错与全平台导航：[机场订阅导入教程](/tutorials/subscription-import/) ｜ [连接失败排查](/troubleshooting/connection-failed/) ｜ [全平台总览](/clients/) ｜ [Windows 客户端](/clients/windows/) ｜ [Mac 客户端](/clients/mac/) ｜ [Android 客户端](/clients/android/) ｜ [iOS 客户端](/clients/ios/)
