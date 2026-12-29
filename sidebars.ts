import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  docsSidebar: [
    // ══ LEARN ══════════════════════════════════════════════════════
    {
      type: "category",
      label: "Learn",
      collapsed: false,
      items: [
        "learn/intro",
        {
          type: "category",
          label: "How it Works",
          collapsed: true,
          items: [
            "learn/architecture",
            "learn/storage-systems",
            "learn/proof-of-storage",
            "learn/encryption",
            "learn/confidential-computing",
            "learn/vm-computing",
            "learn/substrate",
            "learn/substrate-staking",
            "learn/babe-consensus-mechanism",
            "learn/nominated-proof-of-stake-npos",
            "learn/miner",
            "learn/weights",
          ],
        },
      ],
    },

    // ══ USE ════════════════════════════════════════════════════════
    {
      type: "category",
      label: "Use",
      collapsed: false,
      items: [
        // The command line spans every product, so it sits above them. It is also the
        // path a coding agent takes.
        {
          type: "category",
          label: "Command Line & Agents",
          collapsed: true,
          items: [
            "cli/index",
            {
              type: "category",
              label: "For agents",
              collapsed: true,
              link: { type: "doc", id: "cli/agents" },
              items: [
                "cli/agents/accounts",
                "cli/agents/secrets",
                "cli/agents/hub",
                "cli/agents/drive",
                "cli/agents/api",
              ],
            },
            "cli/mcp",
            "cli/examples",
            "cli/commands",
            "cli/usage",
          ],
        },
        {
          type: "html",
          value: "<span style=\"font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;opacity:0.6\">Products</span>",
          defaultStyle: true,
        },
        // Product-level entry point for Drive. The per-app Drive guides stay
        // under Desktop App, Mobile App and Console and are linked from these
        // pages, not listed here, so only one sidebar section is active at a time.
        {
          type: "category",
          label: "Drive",
          collapsed: true,
          items: ["use/drive/quickstart", "use/drive/choose-your-app", "use/drive/agents"],
        },
        {
          type: "category",
          label: "Object Storage",
          collapsed: true,
          items: [
            "use/quickstart",
            "storage/s3/advanced",
            "storage/s3/python",
            "storage/s3/javascript",
            "storage/s3/aws-cli",
            "storage/s3/rclone",
            "storage/s3/compatibility",
            "storage/s3/object-lock",
            "use/troubleshooting",
            "storage/s3/examples/nextcloud",
            "storage/s3/examples/duplicati",
          ],
        },
        {
          type: "category",
          label: "CDN",
          collapsed: true,
          items: [
            { type: "doc", id: "use/cdn", label: "Overview" },
            "use/cdn-firewall",
          ],
        },
        {
          type: "category",
          label: "DNS",
          collapsed: true,
          items: [
            "use/dns/overview",
            "use/dns/quickstart",
            "use/dns/proxy-and-targets",
            "use/dns/cli-and-api",
          ],
        },
        {
          type: "category",
          label: "Hub",
          collapsed: true,
          items: [
            "registry/quickstart",
            "registry/pull",
            "registry/push",
            "registry/mirror",
            "registry/cli",
          ],
        },
        {
          type: "category",
          label: "Confidential Compute",
          collapsed: true,
          items: [
            "use/compute/overview",
            {
              type: "category",
              label: "Virtual Machines",
              collapsed: true,
              items: [
                "use/compute/virtual-machines",
                "use/compute/sealed-customer-keys",
                "use/compute/networking",
                "use/compute/docker",
                "use/compute/resize",
                "use/compute/vm-backups",
                "use/compute/vm-failover",
                "use/compute/dedicated-disks",
              ],
            },
            "use/compute/databases",
            "use/compute/hermes",
            {
              type: "category",
              label: "Kubernetes",
              collapsed: true,
              items: [
                "use/compute/kubernetes",
                "use/compute/kubernetes-worker-pools",
                "use/compute/kubernetes-backups",
              ],
            },
            "use/compute/runners",
            {
              type: "category",
              label: "Confidential Sandboxes",
              collapsed: true,
              items: [
                "use/compute/sandboxes/overview",
                "use/compute/sandboxes/cli-and-api",
                "use/compute/sandboxes/sdk",
                "use/compute/sandboxes/security",
              ],
            },
            {
              type: "category",
              label: "App Engine",
              collapsed: true,
              items: [
                "use/compute/app-engine/overview",
                "use/compute/app-engine/deploy",
                "use/compute/app-engine/verify",
                "use/compute/app-engine/compose-rules",
                "use/compute/app-engine/migrate-from-phala",
              ],
            },
            "use/compute/billing",
            "use/compute/troubleshooting",
          ],
        },
        {
          type: "html",
          value: "<span style=\"font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;opacity:0.6\">Apps</span>",
          defaultStyle: true,
        },
        {
          type: "category",
          label: "Console",
          collapsed: true,
          items: [
            "use/console/getting-started",
            "use/console/overview",
            "use/console/drive",
            "use/console/shared-drives",
            "use/console/unlock-password",
            "use/console/shared-links",
            "use/console/uploads",
            "use/console/s3",
            "use/console/migrations",
            "use/console/virtual-machines",
            "use/console/hub",
            "use/console/billing",
            "use/console/fund-with-alpha",
            "use/console/wallet",
            "use/console/staking",
            "use/console/bridge",
            "use/console/referrals",
            "use/console/settings",
            "use/console/team",
            "use/console/projects",
            "use/console/support",
          ],
        },
        {
          type: "category",
          label: "Desktop App",
          collapsed: true,
          items: [
            "use/desktop/desktop-app",
            "use/desktop/using-the-app",
            "use/desktop/drive",
            "use/desktop/shared-drives",
            "use/desktop/shared-links",
            "use/desktop/share-from-finder",
            "use/desktop/virtual-machines",
            "use/desktop/settings",
            "use/desktop/beta-channel",
            "use/desktop/billing",
            // ⚠️ "Referral System" is coming soon — hidden from the sidebar and
            // marked `draft: true` in referral-system.md to block direct access.
            // Re-enable both together when the feature is live.
            // "use/desktop/referral-system",
            // ⚠️ "Wallet" page is hidden until the feature is live. The page
            // is also marked `draft: true` in wallet.md to block direct access.
            // Re-enable both together when ready to publish.
            // "use/desktop/wallet",
            "use/desktop/notifications",
            "use/help-support",
          ],
        },
        {
          type: "category",
          label: "Mobile App",
          collapsed: true,
          items: [
            "use/mobile/mobile-app",
            "use/mobile/drive",
            "use/mobile/shared-links",
            "use/mobile/shared-drives",
            "use/mobile/camera-uploads",
            "use/mobile/permissions",
            "use/mobile/plans",
            "use/mobile/settings",
            "use/mobile/troubleshooting",
          ],
        },
        {
          type: "category",
          label: "Browser Extension",
          collapsed: true,
          items: [
            "use/browser-extension/overview",
            "use/browser-extension/get-started",
            "use/browser-extension/account",
            "use/browser-extension/screenshots",
            "use/browser-extension/recording",
            "use/browser-extension/sharing",
            "use/browser-extension/captures",
            "use/browser-extension/shortcuts",
            "use/browser-extension/plans",
            "use/browser-extension/privacy",
            "use/browser-extension/troubleshooting",
            "use/browser-extension/faq",
          ],
        },
        {
          type: "category",
          label: "Screenshots & Recording",
          collapsed: true,
          items: [
            "use/captures/overview",
            "use/captures/screenshots",
            "use/captures/recording",
            "use/captures/share-links",
            "use/captures/insights",
            "use/captures/edit",
            "use/captures/plans",
            "use/captures/troubleshooting",
          ],
        },
        {
          type: "category",
          label: "Transfers",
          collapsed: true,
          items: [
            "use/transfers/overview",
            "use/transfers/send",
            "use/transfers/manage",
            "use/transfers/receive",
            "use/transfers/request-files",
            "use/transfers/privacy",
            "use/transfers/plans",
            "use/transfers/troubleshooting",
          ],
        },
        {
          type: "category",
          label: "WordPress Plugin",
          collapsed: true,
          items: [
            "use/wordpress-plugin/overview",
            "use/wordpress-plugin/installation",
            "use/wordpress-plugin/credentials",
            "use/wordpress-plugin/configure",
            "use/wordpress-plugin/migrate",
            "use/wordpress-plugin/troubleshooting",
          ],
        },
        {
          type: "link",
          label: "Pricing",
          href: "https://hippius.com/pricing",
        },
      ],
    },

    // ══ EARN ═══════════════════════════════════════════════════════
    {
      type: "category",
      label: "Earn",
      collapsed: true,
      items: [
        "operators/getting-started",
        "operators/launch-error-codes",
        {
          type: "category",
          label: "Run a Miner",
          collapsed: true,
          items: [
            "earn/arion/running-blockchain-node",
            "earn/arion/running-miner",
            "earn/register-in-blockchain",
            "earn/storage-miner",
          ],
        },
        {
          type: "category",
          label: "Run a Validator",
          collapsed: true,
          items: [
            "earn/installing-validator",
            "earn/register-validator-in-chain",
          ],
        },
      ],
    },

    // ══ DEVELOP ════════════════════════════════════════════════════
    {
      type: "category",
      label: "Develop",
      collapsed: true,
      items: [
        "use/hippius-api",
        "use/api-prices",
        "use/wallet-login",
        "use/pay-with-gamma",
        "blockchain/api",
        {
          type: "category",
          label: "HCFS",
          collapsed: true,
          items: [
            "hcfs/integration-guide",
            "hcfs/architecture-diagrams",
            {
              type: "category",
              label: "REST API",
              collapsed: true,
              items: [
                "hcfs/api/overview",
                "hcfs/api/auth",
                "hcfs/api/errors",
                "hcfs/api/upload",
                "hcfs/api/download",
                "hcfs/api/delete",
                "hcfs/api/s3-gateway",
                "hcfs/api/get-state",
                "hcfs/api/browse",
                "hcfs/api/search-files",
                "hcfs/api/register-relative-paths",
                "hcfs/api/folders",
                "hcfs/api/rename-files",
                "hcfs/api/upload-session",
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default sidebars;
