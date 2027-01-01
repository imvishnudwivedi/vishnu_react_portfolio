// Runs a small language model in the visitor's browser, away from the page's main thread.
import { pipeline } from "@huggingface/transformers";
import { examples } from "./examples";
import { rankTeams } from "./rank";

const post = (m: unknown) => self.postMessage(m);

async function load() {
  const embed = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", {
    dtype: "q8",
    device: "wasm",
    progress_callback: (p) => {
      if (p.status === "progress" && p.file.endsWith(".onnx")) post({ type: "progress", loaded: p.loaded });
    },
  });
  const vectors = async (text: string | string[]) =>
    (await embed(text, { pooling: "mean", normalize: true })).tolist() as number[][];
  const known = await vectors(Object.values(examples).flat());
  const labels = Object.entries(examples).flatMap(([team, list]) => list.map(() => team));
  return async (text: string) => rankTeams((await vectors(text))[0], known, labels);
}

let ready: ReturnType<typeof load> | undefined;

self.onmessage = async ({ data }: MessageEvent<{ id: number; text: string }>) => {
  try {
    const rank = await (ready ??= load());
    post({ type: "result", id: data.id, ranking: await rank(data.text) });
  } catch {
    ready = undefined;
    post({ type: "error" });
  }
};
