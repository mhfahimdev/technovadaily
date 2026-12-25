import {defineCliConfig} from "sanity/cli";
import {dataset, projectId} from "./sanity/env";

export default defineCliConfig({
  api: {projectId, dataset},
  deployment: {appId: "gnaeomqlhyv7k6v0e58djqhb", autoUpdates: true},
});
