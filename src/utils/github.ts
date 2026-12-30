export interface GithubReleaseAsset {
  name: string;
  browser_download_url: string;
}

export interface GithubRelease {
  tag_name: string;
  assets: GithubReleaseAsset[];
}

export interface DownloadLinks {
  windows: string;
  macos: string;
  linux: string;
  version: string;
}

const LATEST_RELEASE_URL =
  "https://github.com/thenervelab/hippius-desktop/releases/latest";

// Used before the GitHub API answers and when it fails (for example when it
// rate limits). Only the macOS file name has no version in it, so it can be a
// direct link to the latest release. The Windows and Linux file names carry the
// version, so they open the latest release page, never an old version.
export const FALLBACK_DOWNLOAD_URLS: DownloadLinks = {
  windows: LATEST_RELEASE_URL,
  macos: `${LATEST_RELEASE_URL}/download/Hippius_universal.dmg`,
  linux: LATEST_RELEASE_URL,
  version: "latest",
};

export async function getLatestReleaseUrls(): Promise<DownloadLinks> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/thenervelab/hippius-desktop/releases/latest"
    );

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`);
    }

    const release: GithubRelease = await response.json();
    const version = release.tag_name.replace("v", "");

    const findAsset = (patterns: RegExp[]): string => {
      for (const pattern of patterns) {
        const asset = release.assets.find((asset) => pattern.test(asset.name));
        if (asset) return asset.browser_download_url;
      }
      return "";
    };

    return {
      // Installers only. The release also carries build notes such as
      // configure-flags-windows-x86_64.txt, so loose name patterns like
      // /windows/ would match a text file. The setup .exe comes first because
      // the docs tell Windows users to run it.
      windows:
        findAsset([/_x64-setup\.exe$/i, /\.exe$/i, /\.msi$/i]) ||
        FALLBACK_DOWNLOAD_URLS.windows,
      macos: findAsset([/\.dmg$/i]) || FALLBACK_DOWNLOAD_URLS.macos,
      linux:
        findAsset([/_amd64\.deb$/i, /\.deb$/i, /\.AppImage$/i]) ||
        FALLBACK_DOWNLOAD_URLS.linux,
      version,
    };
  } catch (error) {
    console.error("Error fetching latest release:", error);
    return FALLBACK_DOWNLOAD_URLS;
  }
}
