/* *************************************************************************************************
 swift-dependencies.ts
   © 2026 YOCKOW.
     Licensed under MIT License.
     See "LICENSE.txt" for more information.
 ************************************************************************************************ */
import * as common from "./common.js";
const swiftDependencies = {
    // Reference: https://www.swift.org/install/linux/tarball/
    ubuntu: {
        "26.04": [
            "binutils",
            "binutils-gold",
            "git",
            "gnupg2",
            "libc6-dev",
            "libcurl4-openssl-dev",
            "libedit2",
            "libgcc-15-dev",
            "libpython3-dev",
            "libsqlite3-0",
            "libstdc++-15-dev",
            "libxml2-dev",
            "libncurses-dev",
            "libz3-dev",
            "pkg-config",
            "tzdata",
            "unzip",
            "zip",
            "zlib1g-dev",
        ],
        "24.04": [
            "binutils",
            "git",
            "gnupg2",
            "libc6-dev",
            "libcurl4-openssl-dev",
            "libedit2",
            "libgcc-13-dev",
            "libncurses-dev",
            "libpython3-dev",
            "libsqlite3-0",
            "libstdc++-13-dev",
            "libxml2-dev",
            "libz3-dev",
            "pkg-config",
            "tzdata",
            "zip",
            "unzip",
            "zlib1g-dev",
        ],
        "22.04": [
            "binutils",
            "git",
            "gnupg2",
            "libc6-dev",
            "libcurl4-openssl-dev",
            "libedit2",
            "libgcc-11-dev",
            "libpython3-dev",
            "libsqlite3-0",
            "libstdc++-11-dev",
            "libxml2-dev",
            "libz3-dev",
            "pkg-config",
            "python3-lldb-13",
            "tzdata",
            "zip",
            "unzip",
            "zlib1g-dev",
        ]
    }
};
// eslint-disable-next-line @typescript-eslint/require-await
async function _installSwiftDependenciesOnDarwin() {
    // Nothing so far.
    return;
}
async function _installSwiftDependenciesOnUbuntu(releaseNumber) {
    if (!Object.prototype.hasOwnProperty.call(swiftDependencies.ubuntu, releaseNumber)) {
        common.warn(`Unsupported version of Ubuntu: ${releaseNumber}. Installation may fail.`);
        return;
    }
    const dependencies = swiftDependencies.ubuntu[releaseNumber];
    await common.aptInstall(...dependencies);
}
export async function installSwiftDependencies() {
    if (common.osIsDarwin) {
        await _installSwiftDependenciesOnDarwin();
        return;
    }
    const ubuntuReleaseNumber = await common.ubuntuReleaseNumber();
    if (!common.isString(ubuntuReleaseNumber)) {
        common.warn(`Unsupported OS. Installation may fail.`);
        return;
    }
    await _installSwiftDependenciesOnUbuntu(ubuntuReleaseNumber);
}
