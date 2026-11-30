import remoteVelaPlugins from "./plugins.js";
import { moveLocalPluginsToDocs, modifyRemoteContent } from "./utils.js";

// this file acts as the glue for taking a combination of local plugin docs and remote downloaded docs
// to produce a set of final documents that end up in docs/plugins

// the code in this file runs when docusarus builds the static site

const localPluginsSourceDir = "remote-vela-plugins/local";
const allPluginsDestinationDir = "docs/usage/plugins/registry";

moveLocalPluginsToDocs(localPluginsSourceDir, allPluginsDestinationDir);

function fetchRemoteContentPlugin(plugin) {
    return [
        "docusaurus-plugin-remote-content",
        {
            performCleanup: true,
            name: "plugin-content-" + plugin.name,
            sourceBaseUrl: `https://raw.githubusercontent.com/${plugin.sourceRepo}/${plugin.sourceRef}/`,
            outDir: allPluginsDestinationDir,
            documents: [plugin.sourceFileName],
            modifyContent: modifyRemoteContent(plugin),
        },
    ];
}

const remoteContentVelaPlugins = remoteVelaPlugins.map(fetchRemoteContentPlugin);

export default remoteContentVelaPlugins;
